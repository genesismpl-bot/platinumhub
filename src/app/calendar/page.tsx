"use client";

import { useState, useEffect, useCallback } from "react";
import { getNicheLabel, getNicheColor } from "@/lib/constants";
import { PostingGuide } from "@/components/posting-guide";
import type { Niche, Platform } from "@/types";

interface CalendarPost {
  id: string;
  platform: string;
  niche: string;
  templateId: string | null;
  aiEnhanced: boolean;
  pinTitle: string | null;
  pinDescription: string | null;
  pinHashtags: string | null;
  pinImagePrompt: string | null;
  redditTitle: string | null;
  redditBody: string | null;
  redditSubreddits: string | null;
  imageId: string | null;
  imageFilename: string | null;
  createdAt: string;
  product: { name: string; affiliateLink: string };
}

const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [posts, setPosts] = useState<CalendarPost[]>([]);
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [generatingWeek, setGeneratingWeek] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const monthStr = `${year}-${String(month + 1).padStart(2, "0")}`;

  const loadPosts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/calendar?month=${monthStr}`);
      if (!res.ok) {
        throw new Error(`Failed to fetch posts: ${res.status}`);
      }
      const data = await res.json();
      setPosts(data);
    } catch (error) {
      console.error("Error loading posts:", error);
      setPosts([]);
    } finally {
      setLoading(false);
    }
  }, [monthStr]);

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  function getPostsForDay(day: number): CalendarPost[] {
    return posts.filter((p) => {
      const d = new Date(p.createdAt);
      return d.getDate() === day && d.getMonth() === month && d.getFullYear() === year;
    });
  }

  function prevMonth() {
    setCurrentDate(new Date(year, month - 1, 1));
    setSelectedDay(null);
  }

  function nextMonth() {
    setCurrentDate(new Date(year, month + 1, 1));
    setSelectedDay(null);
  }

  function goToday() {
    setCurrentDate(new Date());
    setSelectedDay(null);
  }

  async function handleGenerateWeek() {
    setGeneratingWeek(true);
    try {
      // Get user's products
      const prodRes = await fetch("/api/products");
      const products = await prodRes.json();
      if (products.length === 0) {
        alert("Add at least one product before generating a week of content.");
        return;
      }

      const today = new Date();
      const dayOfWeek = today.getDay();
      const daysUntilEndOfWeek = 6 - dayOfWeek; // days remaining this week (Sun=0 based)

      for (let i = 0; i <= daysUntilEndOfWeek; i++) {
        const targetDate = new Date(today);
        targetDate.setDate(today.getDate() + i);

        // Check if we already have a post for this day
        const dayPosts = getPostsForDay(targetDate.getDate());
        if (dayPosts.length > 0) continue;

        // Simple rotation
        const productIndex = (today.getDate() + i) % products.length;
        const product = products[productIndex];
        const platform: Platform = (today.getDate() + i) % 2 === 0 ? "pinterest" : "reddit";

        // Get templates
        const tplRes = await fetch(
          `/api/templates?niche=${product.niche}&platform=${platform}`
        );
        const templates = await tplRes.json();
        if (templates.length === 0) continue;

        const templateIndex = (today.getDate() + i) % templates.length;
        const template = templates[templateIndex];

        // Generate
        const genRes = await fetch("/api/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            productId: product.id,
            platform,
            templateId: template.id,
            aiEnhance: false,
          }),
        });
        const result = await genRes.json();

        // Save
        const saveBody: Record<string, unknown> = {
          productId: product.id,
          platform,
          niche: product.niche,
          templateId: template.id,
          aiEnhanced: false,
        };

        if (platform === "pinterest") {
          saveBody.pinTitle = result.content.title;
          saveBody.pinDescription = result.content.description;
          saveBody.pinHashtags = result.content.hashtags;
          saveBody.pinImagePrompt = result.content.imagePromptSuggestion;
        } else {
          saveBody.redditTitle = result.content.title;
          saveBody.redditBody = result.content.body;
          saveBody.redditSubreddits = result.content.suggestedSubreddits;
        }

        await fetch("/api/posts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(saveBody),
        });
      }

      await loadPosts();
    } finally {
      setGeneratingWeek(false);
    }
  }

  function copyAll(post: CalendarPost) {
    let text = "";
    if (post.platform === "pinterest") {
      const hashtags = post.pinHashtags ? JSON.parse(post.pinHashtags).join(" ") : "";
      text = `${post.pinTitle}\n\n${post.pinDescription}\n\n${hashtags}`;
    } else {
      text = `${post.redditTitle}\n\n${post.redditBody}`;
    }
    navigator.clipboard.writeText(text);
    setCopied(post.id);
    setTimeout(() => setCopied(null), 2000);
  }

  // Calendar grid math
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date();
  const isCurrentMonth =
    today.getMonth() === month && today.getFullYear() === year;

  const cells: (number | null)[] = [];
  for (let i = 0; i < firstDayOfMonth; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  // Pad end to complete last row
  while (cells.length % 7 !== 0) cells.push(null);

  const selectedDayPosts = selectedDay ? getPostsForDay(selectedDay) : [];

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">Content Calendar</h1>
        <button
          onClick={handleGenerateWeek}
          disabled={generatingWeek}
          className="bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
        >
          {generatingWeek ? "Generating..." : "Generate This Week"}
        </button>
      </div>

      {/* Month Navigation */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-white">
          {currentDate.toLocaleString("default", { month: "long", year: "numeric" })}
        </h2>
        <div className="flex gap-2">
          <button
            onClick={prevMonth}
            className="bg-gray-800 hover:bg-gray-700 text-white px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
          >
            ← Prev
          </button>
          <button
            onClick={goToday}
            className="bg-gray-800 hover:bg-gray-700 text-white px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
          >
            Today
          </button>
          <button
            onClick={nextMonth}
            className="bg-gray-800 hover:bg-gray-700 text-white px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
          >
            Next →
          </button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden mb-6">
        {/* Day headers */}
        <div className="grid grid-cols-7 border-b border-gray-800">
          {DAY_NAMES.map((name) => (
            <div
              key={name}
              className="p-2 text-center text-xs font-semibold text-gray-500 border-r border-gray-800 last:border-r-0"
            >
              {name}
            </div>
          ))}
        </div>

        {/* Day cells */}
        <div className="grid grid-cols-7">
          {cells.map((day, idx) => {
            const dayPosts = day ? getPostsForDay(day) : [];
            const isToday = isCurrentMonth && day === today.getDate();
            const isSelected = day === selectedDay;

            return (
              <div
                key={idx}
                onClick={() => day && setSelectedDay(day === selectedDay ? null : day)}
                className={`min-h-[80px] p-1.5 border-r border-b border-gray-800 last:border-r-0 transition-colors cursor-pointer ${
                  day ? "hover:bg-gray-800/40" : ""
                } ${isSelected ? "bg-purple-950/30" : ""} ${
                  isToday ? "ring-1 ring-inset ring-purple-500/50" : ""
                }`}
              >
                {day && (
                  <>
                    <p
                      className={`text-xs font-medium mb-1 ${
                        isToday ? "text-purple-400" : "text-gray-500"
                      }`}
                    >
                      {day}
                    </p>
                    <div className="space-y-0.5">
                      {dayPosts.map((post) => (
                        <div
                          key={post.id}
                          className={`text-[10px] px-1 py-0.5 rounded truncate ${
                            post.platform === "pinterest"
                              ? "bg-pink-950/50 text-pink-300"
                              : "bg-orange-950/50 text-orange-300"
                          }`}
                        >
                          {post.platform === "pinterest" ? "📌" : "🔗"}{" "}
                          {post.product.name}
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 mb-6">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded bg-pink-950/50 border border-pink-800/50" />
          <span className="text-xs text-gray-500">Pinterest</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded bg-orange-950/50 border border-orange-800/50" />
          <span className="text-xs text-gray-500">Reddit</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded ring-1 ring-purple-500/50" />
          <span className="text-xs text-gray-500">Today</span>
        </div>
      </div>

      {/* Selected Day Detail */}
      {selectedDay !== null && (
        <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
          <div className="px-5 py-3 border-b border-gray-800 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-white">
              {currentDate.toLocaleString("default", { month: "long" })} {selectedDay}
            </h3>
            <button
              onClick={() => setSelectedDay(null)}
              className="text-xs text-gray-500 hover:text-gray-300 transition-colors"
            >
              Close
            </button>
          </div>

          {selectedDayPosts.length === 0 ? (
            <div className="p-8 text-center text-gray-600 text-sm">
              No posts for this day. Use &quot;Generate This Week&quot; to fill your calendar.
            </div>
          ) : (
            <div className="divide-y divide-gray-800">
              {selectedDayPosts.map((post) => (
                <div key={post.id} className="p-5">
                  {/* Post header */}
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-sm">
                      {post.platform === "pinterest" ? "📌" : "🔗"}
                    </span>
                    <span className="text-xs text-gray-400">{post.product.name}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded-full text-white ${getNicheColor(
                        post.niche as Niche
                      )}`}
                    >
                      {getNicheLabel(post.niche as Niche)}
                    </span>
                  </div>

                  {/* Post content */}
                  <div className="space-y-2 mb-3">
                    <div>
                      <p className="text-xs text-gray-500 uppercase mb-0.5">
                        {post.platform === "pinterest" ? "Pin Title" : "Title"}
                      </p>
                      <p className="text-white text-sm font-medium">
                        {post.pinTitle || post.redditTitle}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase mb-0.5">
                        {post.platform === "pinterest" ? "Description" : "Body"}
                      </p>
                      <p className="text-gray-300 text-xs whitespace-pre-wrap line-clamp-4">
                        {post.pinDescription || post.redditBody}
                      </p>
                    </div>
                    {post.platform === "pinterest" && post.pinHashtags && (
                      <div className="flex flex-wrap gap-1">
                        {JSON.parse(post.pinHashtags).map((h: string) => (
                          <span
                            key={h}
                            className="text-[10px] bg-gray-800 text-purple-400 px-1.5 py-0.5 rounded"
                          >
                            {h}
                          </span>
                        ))}
                      </div>
                    )}
                    {post.platform === "reddit" && post.redditSubreddits && (
                      <div className="flex flex-wrap gap-1">
                        {JSON.parse(post.redditSubreddits).map((s: string) => (
                          <span
                            key={s}
                            className="text-[10px] bg-gray-800 text-orange-400 px-1.5 py-0.5 rounded"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <button
                    onClick={() => copyAll(post)}
                    className="text-xs bg-purple-600 hover:bg-purple-700 text-white px-3 py-1.5 rounded-lg font-medium transition-colors"
                  >
                    {copied === post.id ? "Copied!" : "Copy All"}
                  </button>

                  {/* Posting guide */}
                  <PostingGuide platform={post.platform as Platform} />
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
