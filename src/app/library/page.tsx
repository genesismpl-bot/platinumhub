"use client";

import { useState, useEffect } from "react";
import { NICHES, PLATFORMS, getNicheLabel, getNicheColor } from "@/lib/constants";
import { PostingGuide } from "@/components/posting-guide";
import type { Niche, Platform } from "@/types";

interface PostItem {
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
  isFavorite: boolean;
  createdAt: string;
  product: { name: string; affiliateLink: string };
}

export default function LibraryPage() {
  const [posts, setPosts] = useState<PostItem[]>([]);
  const [filterPlatform, setFilterPlatform] = useState("");
  const [filterNiche, setFilterNiche] = useState("");
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams();
    if (filterPlatform) params.set("platform", filterPlatform);
    if (filterNiche) params.set("niche", filterNiche);
    fetch(`/api/posts?${params}`)
      .then((r) => r.json())
      .then(setPosts);
  }, [filterPlatform, filterNiche]);

  async function handleDelete(id: string) {
    if (!confirm("Delete this post?")) return;
    await fetch(`/api/posts/${id}`, { method: "DELETE" });
    setPosts((prev) => prev.filter((p) => p.id !== id));
  }

  function copyAll(post: PostItem) {
    let text = "";
    if (post.platform === "pinterest") {
      text = `${post.pinTitle}\n\n${post.pinDescription}\n\n${
        post.pinHashtags ? JSON.parse(post.pinHashtags).join(" ") : ""
      }`;
    } else {
      text = `${post.redditTitle}\n\n${post.redditBody}`;
    }
    navigator.clipboard.writeText(text);
    setCopied(post.id);
    setTimeout(() => setCopied(null), 2000);
  }

  const selectClass =
    "bg-gray-800 border border-gray-700 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:ring-2 focus:ring-purple-500";

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">Post Library</h1>
        <div className="flex gap-2">
          <select value={filterPlatform} onChange={(e) => setFilterPlatform(e.target.value)} className={selectClass}>
            <option value="">All Platforms</option>
            {PLATFORMS.map((p) => (
              <option key={p.value} value={p.value}>{p.label}</option>
            ))}
          </select>
          <select value={filterNiche} onChange={(e) => setFilterNiche(e.target.value)} className={selectClass}>
            <option value="">All Niches</option>
            {NICHES.map((n) => (
              <option key={n.value} value={n.value}>{n.label}</option>
            ))}
          </select>
        </div>
      </div>

      {posts.length === 0 ? (
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-12 text-center text-gray-600 text-sm">
          No posts found. Generate some content first.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {posts.map((post) => (
            <div key={post.id} className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
              {/* Header */}
              <div className="px-4 py-3 border-b border-gray-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xs">{post.platform === "pinterest" ? "📌" : "🔗"}</span>
                  <span className="text-xs text-gray-400">{post.product.name}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full text-white ${getNicheColor(post.niche as Niche)}`}>
                    {getNicheLabel(post.niche as Niche)}
                  </span>
                  {post.aiEnhanced && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-blue-900 text-blue-300">AI</span>
                  )}
                </div>
                <span className="text-xs text-gray-600">
                  {new Date(post.createdAt).toLocaleDateString()}
                </span>
              </div>

              {/* Image */}
              {post.imageFilename && (
                <div className="aspect-video bg-gray-800">
                  <img
                    src={`/uploads/${post.imageFilename}`}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              {/* Content */}
              <div className="p-4">
                <h3 className="text-sm font-medium text-white mb-2">
                  {post.pinTitle || post.redditTitle}
                </h3>
                <p className="text-xs text-gray-400 line-clamp-3">
                  {post.pinDescription || post.redditBody}
                </p>

                {post.platform === "pinterest" && post.pinHashtags && (
                  <div className="flex flex-wrap gap-1 mt-3">
                    {JSON.parse(post.pinHashtags).slice(0, 5).map((h: string) => (
                      <span key={h} className="text-[10px] bg-gray-800 text-purple-400 px-1.5 py-0.5 rounded">{h}</span>
                    ))}
                  </div>
                )}

                {post.platform === "reddit" && post.redditSubreddits && (
                  <div className="flex flex-wrap gap-1 mt-3">
                    {JSON.parse(post.redditSubreddits).slice(0, 3).map((s: string) => (
                      <span key={s} className="text-[10px] bg-gray-800 text-orange-400 px-1.5 py-0.5 rounded">{s}</span>
                    ))}
                  </div>
                )}
              </div>

              {/* Posting Guide */}
              <div className="px-4 pb-2">
                <PostingGuide platform={post.platform as Platform} />
              </div>

              {/* Actions */}
              <div className="px-4 py-2 border-t border-gray-800 flex items-center gap-2">
                <button
                  onClick={() => copyAll(post)}
                  className="text-xs text-gray-500 hover:text-purple-400 transition-colors"
                >
                  {copied === post.id ? "Copied!" : "Copy All"}
                </button>
                <button
                  onClick={() => handleDelete(post.id)}
                  className="text-xs text-gray-500 hover:text-red-400 transition-colors ml-auto"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
