"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import type { DailyActionPlan, Platform, PinterestOutput, RedditOutput } from "@/types";
import type { RotationResult } from "@/lib/daily-planner";
import { PostingGuide } from "@/components/posting-guide";

interface DailyPlanResponse {
  plan: DailyActionPlan;
  rotation: RotationResult | null;
}

interface GenerateResult {
  platform: Platform;
  templateName: string;
  aiEnhanced: boolean;
  content: PinterestOutput | RedditOutput;
}

export default function Dashboard() {
  const [data, setData] = useState<DailyPlanResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [lastGenerated, setLastGenerated] = useState<GenerateResult | null>(null);
  const [manualChecks, setManualChecks] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const today = new Date().toISOString().split("T")[0];
    const stored = localStorage.getItem(`daily-checks-${today}`);
    if (stored) setManualChecks(JSON.parse(stored));
    loadPlan();
  }, []);

  async function loadPlan() {
    setLoading(true);
    try {
      const res = await fetch("/api/daily-plan");
      const json = await res.json();
      setData(json);
    } finally {
      setLoading(false);
    }
  }

  function toggleManualCheck(taskId: string) {
    const today = new Date().toISOString().split("T")[0];
    setManualChecks((prev) => {
      const next = { ...prev, [taskId]: !prev[taskId] };
      localStorage.setItem(`daily-checks-${today}`, JSON.stringify(next));
      return next;
    });
  }

  async function handleGenerate() {
    if (!data?.rotation) return;
    setGenerating(true);
    setLastGenerated(null);
    try {
      const { productId, platform, templateId, niche } = data.rotation;

      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, platform, templateId, aiEnhance: false }),
      });
      const result: GenerateResult = await res.json();
      setLastGenerated(result);

      // Auto-save
      const saveBody: Record<string, unknown> = {
        productId,
        platform,
        niche,
        templateId,
        aiEnhanced: false,
      };
      if (platform === "pinterest") {
        const c = result.content as PinterestOutput;
        saveBody.pinTitle = c.title;
        saveBody.pinDescription = c.description;
        saveBody.pinHashtags = c.hashtags;
        saveBody.pinImagePrompt = c.imagePromptSuggestion;
      } else {
        const c = result.content as RedditOutput;
        saveBody.redditTitle = c.title;
        saveBody.redditBody = c.body;
        saveBody.redditSubreddits = c.suggestedSubreddits;
      }
      await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(saveBody),
      });

      await loadPlan();
    } finally {
      setGenerating(false);
    }
  }

  function copyToClipboard(text: string) {
    navigator.clipboard.writeText(text);
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <p className="text-gray-600 text-sm">Loading your daily plan...</p>
      </div>
    );
  }

  const plan = data?.plan;
  const rotation = data?.rotation;

  if (!plan || plan.stats.productCount === 0) {
    return (
      <div className="max-w-lg mx-auto text-center py-16">
        <div className="text-5xl mb-4">📦</div>
        <h1 className="text-2xl font-bold text-white mb-3">Add Your First Product</h1>
        <p className="text-gray-400 mb-6 text-sm">
          You need at least one product to start generating content and earning commissions.
        </p>
        <Link
          href="/products"
          className="inline-block bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl text-sm font-semibold transition-colors"
        >
          Browse Product Catalog →
        </Link>
      </div>
    );
  }

  // Calculate progress including manual checks
  const allTasks = plan.tasks.map((t) => ({
    ...t,
    completed: t.completed || manualChecks[t.id] || false,
  }));
  const completedCount = allTasks.filter((t) => t.completed).length;
  const progress = Math.round((completedCount / allTasks.length) * 100);

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold text-white mb-1">Daily Action Plan</h1>
      <p className="text-gray-500 text-sm mb-6">
        {new Date().toLocaleDateString("en-US", {
          weekday: "long",
          month: "long",
          day: "numeric",
        })}
      </p>

      {/* Generate Button */}
      {rotation && (
        <button
          onClick={handleGenerate}
          disabled={generating}
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 text-white px-6 py-4 rounded-xl text-lg font-bold mb-6 transition-all shadow-lg shadow-purple-900/30"
        >
          {generating
            ? "Generating..."
            : `Generate Today's ${rotation.platform === "pinterest" ? "Pinterest Pin" : "Reddit Post"}`}
        </button>
      )}

      {/* Last Generated Result */}
      {lastGenerated && (
        <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden mb-6">
          <div className="px-5 py-3 border-b border-gray-800 flex items-center justify-between">
            <span className="text-sm font-medium text-white">
              {lastGenerated.platform === "pinterest" ? "📌" : "🔗"}{" "}
              Just Generated — {lastGenerated.templateName}
            </span>
            <span className="text-xs text-green-400 font-medium">Saved to Library</span>
          </div>
          <div className="p-5 space-y-3">
            {lastGenerated.platform === "pinterest" ? (
              <>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-xs text-gray-500 uppercase">Title</p>
                    <button
                      onClick={() =>
                        copyToClipboard((lastGenerated.content as PinterestOutput).title)
                      }
                      className="text-xs text-gray-500 hover:text-purple-400 transition-colors"
                    >
                      Copy
                    </button>
                  </div>
                  <p className="text-white text-sm">
                    {(lastGenerated.content as PinterestOutput).title}
                  </p>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-xs text-gray-500 uppercase">Description</p>
                    <button
                      onClick={() =>
                        copyToClipboard(
                          (lastGenerated.content as PinterestOutput).description
                        )
                      }
                      className="text-xs text-gray-500 hover:text-purple-400 transition-colors"
                    >
                      Copy
                    </button>
                  </div>
                  <p className="text-gray-300 text-sm whitespace-pre-wrap">
                    {(lastGenerated.content as PinterestOutput).description}
                  </p>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-xs text-gray-500 uppercase">Hashtags</p>
                    <button
                      onClick={() =>
                        copyToClipboard(
                          (lastGenerated.content as PinterestOutput).hashtags.join(" ")
                        )
                      }
                      className="text-xs text-gray-500 hover:text-purple-400 transition-colors"
                    >
                      Copy
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {(lastGenerated.content as PinterestOutput).hashtags.map((h) => (
                      <span
                        key={h}
                        className="text-xs bg-gray-800 text-purple-400 px-2 py-0.5 rounded"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-xs text-gray-500 uppercase">Title</p>
                    <button
                      onClick={() =>
                        copyToClipboard((lastGenerated.content as RedditOutput).title)
                      }
                      className="text-xs text-gray-500 hover:text-purple-400 transition-colors"
                    >
                      Copy
                    </button>
                  </div>
                  <p className="text-white text-sm">
                    {(lastGenerated.content as RedditOutput).title}
                  </p>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-xs text-gray-500 uppercase">Body</p>
                    <button
                      onClick={() =>
                        copyToClipboard((lastGenerated.content as RedditOutput).body)
                      }
                      className="text-xs text-gray-500 hover:text-purple-400 transition-colors"
                    >
                      Copy
                    </button>
                  </div>
                  <div className="text-gray-300 text-sm whitespace-pre-wrap bg-gray-800 rounded-lg p-3">
                    {(lastGenerated.content as RedditOutput).body}
                  </div>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase mb-1">Suggested Subreddits</p>
                  <div className="flex flex-wrap gap-1">
                    {(lastGenerated.content as RedditOutput).suggestedSubreddits.map((s) => (
                      <span
                        key={s}
                        className="text-xs bg-gray-800 text-orange-400 px-2 py-0.5 rounded"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
          <div className="px-5 pb-4">
            <PostingGuide platform={lastGenerated.platform} />
          </div>
        </div>
      )}

      {/* Motivation Card */}
      {plan.motivation.avgCommission > 0 && (
        <div className="bg-gradient-to-br from-purple-950/50 to-pink-950/30 border border-purple-800/40 rounded-xl p-5 mb-6">
          <p className="text-gray-400 text-xs mb-2 uppercase tracking-wider font-medium">
            Your $50/day target
          </p>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-white">
              {plan.motivation.salesPerDay}
            </span>
            <span className="text-gray-400 text-sm">
              sale{plan.motivation.salesPerDay > 1 ? "s" : ""} per day at $
              {plan.motivation.avgCommission} avg commission
            </span>
          </div>
          <p className="text-gray-500 text-xs mt-2">
            That&apos;s {plan.motivation.salesPerMonth} sales per month. Consistent daily posting
            gets you there.
          </p>
        </div>
      )}

      {/* Daily Checklist */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-white">Today&apos;s Tasks</h2>
          <span className="text-xs text-gray-500">
            {completedCount}/{allTasks.length} done
          </span>
        </div>
        <div className="space-y-2">
          {allTasks.map((task) => (
            <div
              key={task.id}
              className={`flex items-center gap-3 p-4 rounded-xl border transition-all ${
                task.completed
                  ? "bg-gray-800/30 border-gray-800"
                  : "bg-gray-900 border-gray-800"
              }`}
            >
              <button
                onClick={() => toggleManualCheck(task.id)}
                className={`flex-shrink-0 w-5 h-5 rounded-md border-2 flex items-center justify-center transition-colors ${
                  task.completed
                    ? "bg-purple-600 border-purple-600 text-white"
                    : "border-gray-600 hover:border-gray-400"
                }`}
              >
                {task.completed && (
                  <svg
                    className="w-3 h-3"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={3}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
              </button>
              <div className="flex-1 min-w-0">
                <p
                  className={`text-sm font-medium ${
                    task.completed ? "text-gray-500 line-through" : "text-white"
                  }`}
                >
                  {task.title}
                </p>
                <p className="text-xs text-gray-600 mt-0.5">{task.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Progress Bar */}
        <div className="mt-4">
          <div className="w-full bg-gray-800 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-purple-600 to-pink-600 h-full rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-xs text-gray-600 mt-2 text-center">
            {progress === 100
              ? "All done for today! Great work!"
              : `${progress}% complete — keep going!`}
          </p>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-3 pt-6 border-t border-gray-800">
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
          <p className="text-xs text-gray-500">Products</p>
          <p className="text-2xl font-bold text-white mt-1">{plan.stats.productCount}</p>
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
          <p className="text-xs text-gray-500">This Week</p>
          <p className="text-2xl font-bold text-white mt-1">{plan.stats.postsThisWeek}</p>
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
          <p className="text-xs text-gray-500">Total Posts</p>
          <p className="text-2xl font-bold text-white mt-1">{plan.stats.totalPosts}</p>
        </div>
      </div>

      {/* Quick Links */}
      <div className="flex gap-3 mt-6">
        <Link
          href="/generate"
          className="flex-1 text-center bg-gray-800 hover:bg-gray-700 text-white px-4 py-2.5 rounded-lg text-xs font-medium transition-colors"
        >
          Custom Generate
        </Link>
        <Link
          href="/calendar"
          className="flex-1 text-center bg-gray-800 hover:bg-gray-700 text-white px-4 py-2.5 rounded-lg text-xs font-medium transition-colors"
        >
          Content Calendar
        </Link>
        <Link
          href="/products"
          className="flex-1 text-center bg-gray-800 hover:bg-gray-700 text-white px-4 py-2.5 rounded-lg text-xs font-medium transition-colors"
        >
          Add Products
        </Link>
      </div>
    </div>
  );
}
