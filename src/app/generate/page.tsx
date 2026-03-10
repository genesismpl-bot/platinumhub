"use client";

import { useState, useEffect } from "react";
import { NICHES, PLATFORMS } from "@/lib/constants";
import { PostingGuide } from "@/components/posting-guide";
import type { Niche, Platform, PinterestOutput, RedditOutput } from "@/types";

interface Product {
  id: string;
  name: string;
  niche: string;
}

interface TemplateInfo {
  id: string;
  name: string;
  description: string;
}

interface ImageData {
  id: string;
  filename: string;
}

export default function GeneratePage() {
  const [niche, setNiche] = useState<Niche | "">("");
  const [platform, setPlatform] = useState<Platform>("pinterest");
  const [productId, setProductId] = useState("");
  const [templateId, setTemplateId] = useState("");
  const [aiEnhance, setAiEnhance] = useState(false);

  const [products, setProducts] = useState<Product[]>([]);
  const [templates, setTemplates] = useState<TemplateInfo[]>([]);
  const [generating, setGenerating] = useState(false);
  const [result, setResult] = useState<{
    platform: Platform;
    templateName: string;
    aiEnhanced: boolean;
    content: PinterestOutput | RedditOutput;
  } | null>(null);
  const [productImages, setProductImages] = useState<ImageData[]>([]);
  const [selectedImageId, setSelectedImageId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  // Load products when niche changes
  useEffect(() => {
    if (!niche) { setProducts([]); return; }
    fetch(`/api/products?niche=${niche}`)
      .then((r) => r.json())
      .then(setProducts);
  }, [niche]);

  // Load templates when niche+platform changes
  useEffect(() => {
    if (!niche) { setTemplates([]); return; }
    fetch(`/api/templates?niche=${niche}&platform=${platform}`)
      .then((r) => r.json())
      .then(setTemplates);
  }, [niche, platform]);

  // Load product images when product changes
  useEffect(() => {
    setSelectedImageId(null);
    if (!productId) { setProductImages([]); return; }
    fetch(`/api/images?productId=${productId}`)
      .then((r) => r.json())
      .then(setProductImages);
  }, [productId]);

  // Reset downstream selections
  useEffect(() => { setProductId(""); setTemplateId(""); setResult(null); setSaved(false); }, [niche]);
  useEffect(() => { setTemplateId(""); setResult(null); setSaved(false); }, [platform]);

  async function handleGenerate() {
    if (!productId || !templateId) return;
    setGenerating(true);
    setResult(null);
    setSaved(false);

    const res = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId, platform, templateId, aiEnhance }),
    });

    const data = await res.json();
    setResult(data);
    setGenerating(false);
  }

  async function handleSave() {
    if (!result) return;
    setSaving(true);
    const selectedProduct = products.find((p) => p.id === productId);

    const body: Record<string, unknown> = {
      productId,
      platform,
      niche: selectedProduct?.niche ?? niche,
      templateId,
      aiEnhanced: result.aiEnhanced,
      imageId: selectedImageId,
    };

    if (platform === "pinterest") {
      const c = result.content as PinterestOutput;
      body.pinTitle = c.title;
      body.pinDescription = c.description;
      body.pinHashtags = c.hashtags;
      body.pinImagePrompt = c.imagePromptSuggestion;
    } else {
      const c = result.content as RedditOutput;
      body.redditTitle = c.title;
      body.redditBody = c.body;
      body.redditSubreddits = c.suggestedSubreddits;
    }

    await fetch("/api/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    setSaving(false);
    setSaved(true);
  }

  function copyToClipboard(text: string, label: string) {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 2000);
  }

  const selectClass =
    "w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-purple-500";

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">Generate Content</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Controls */}
        <div className="space-y-5">
          {/* Niche */}
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Niche</label>
            <div className="grid grid-cols-3 gap-2">
              {NICHES.map((n) => (
                <button
                  key={n.value}
                  onClick={() => setNiche(n.value)}
                  className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors border ${
                    niche === n.value
                      ? "bg-purple-600 border-purple-500 text-white"
                      : "bg-gray-800 border-gray-700 text-gray-400 hover:text-white hover:border-gray-600"
                  }`}
                >
                  {n.label}
                </button>
              ))}
            </div>
          </div>

          {/* Platform */}
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Platform</label>
            <div className="grid grid-cols-2 gap-2">
              {PLATFORMS.map((p) => (
                <button
                  key={p.value}
                  onClick={() => setPlatform(p.value)}
                  className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors border ${
                    platform === p.value
                      ? "bg-purple-600 border-purple-500 text-white"
                      : "bg-gray-800 border-gray-700 text-gray-400 hover:text-white hover:border-gray-600"
                  }`}
                >
                  {p.icon} {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Product */}
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Product</label>
            <select value={productId} onChange={(e) => setProductId(e.target.value)} className={selectClass}>
              <option value="">{niche ? "Select a product" : "Select a niche first"}</option>
              {products.map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
            {niche && products.length === 0 && (
              <p className="text-xs text-gray-600 mt-1">No products in this niche yet.</p>
            )}
          </div>

          {/* Template */}
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Template</label>
            <select value={templateId} onChange={(e) => setTemplateId(e.target.value)} className={selectClass}>
              <option value="">Select a template</option>
              {templates.map((t) => (
                <option key={t.id} value={t.id}>{t.name} — {t.description}</option>
              ))}
            </select>
          </div>

          {/* AI Enhance */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setAiEnhance(!aiEnhance)}
              className={`w-10 h-5 rounded-full relative transition-colors ${
                aiEnhance ? "bg-purple-600" : "bg-gray-700"
              }`}
            >
              <span
                className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform ${
                  aiEnhance ? "translate-x-5" : "translate-x-0.5"
                }`}
              />
            </button>
            <span className="text-sm text-gray-400">AI Enhancement {aiEnhance ? "(on)" : "(off)"}</span>
          </div>

          {/* Generate Button */}
          <button
            onClick={handleGenerate}
            disabled={!productId || !templateId || generating}
            className="w-full bg-purple-600 hover:bg-purple-700 disabled:opacity-40 disabled:cursor-not-allowed text-white py-3 rounded-lg text-sm font-semibold transition-colors"
          >
            {generating ? "Generating..." : "Generate Content"}
          </button>
        </div>

        {/* Right: Output */}
        <div>
          {!result ? (
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-12 text-center text-gray-600 text-sm h-full flex items-center justify-center">
              Select options and click Generate to see output here.
            </div>
          ) : (
            <div className="space-y-4">
              {platform === "pinterest" ? (
                <PinterestResult
                  content={result.content as PinterestOutput}
                  templateName={result.templateName}
                  onCopy={copyToClipboard}
                  copied={copied}
                  onSave={handleSave}
                  saving={saving}
                  saved={saved}
                />
              ) : (
                <RedditResult
                  content={result.content as RedditOutput}
                  templateName={result.templateName}
                  onCopy={copyToClipboard}
                  copied={copied}
                  onSave={handleSave}
                  saving={saving}
                  saved={saved}
                />
              )}

              {/* Posting Guide */}
              <PostingGuide platform={platform} />

              {/* Image Selector */}
              <ImageSelector
                images={productImages}
                selectedId={selectedImageId}
                onSelect={setSelectedImageId}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function CopyBtn({ label, text, onCopy, copied }: { label: string; text: string; onCopy: (t: string, l: string) => void; copied: string | null }) {
  return (
    <button
      onClick={() => onCopy(text, label)}
      className="text-xs text-gray-500 hover:text-purple-400 transition-colors"
    >
      {copied === label ? "Copied!" : "Copy"}
    </button>
  );
}

function PinterestResult({
  content,
  templateName,
  onCopy,
  copied,
  onSave,
  saving,
  saved,
}: {
  content: PinterestOutput;
  templateName: string;
  onCopy: (t: string, l: string) => void;
  copied: string | null;
  onSave: () => void;
  saving: boolean;
  saved: boolean;
}) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
      <div className="px-5 py-3 border-b border-gray-800 flex items-center justify-between">
        <span className="text-sm font-medium text-white">Pinterest Pin — {templateName}</span>
        <button
          onClick={onSave}
          disabled={saving || saved}
          className="text-xs bg-gray-800 hover:bg-gray-700 disabled:opacity-50 text-gray-300 px-3 py-1 rounded transition-colors"
        >
          {saved ? "Saved!" : saving ? "Saving..." : "Save to Library"}
        </button>
      </div>

      <div className="p-5 space-y-4">
        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-medium text-gray-500 uppercase">Title</span>
            <CopyBtn label="pin-title" text={content.title} onCopy={onCopy} copied={copied} />
          </div>
          <p className="text-white text-sm">{content.title}</p>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-medium text-gray-500 uppercase">Description</span>
            <CopyBtn label="pin-desc" text={content.description} onCopy={onCopy} copied={copied} />
          </div>
          <p className="text-gray-300 text-sm whitespace-pre-wrap">{content.description}</p>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-medium text-gray-500 uppercase">Hashtags</span>
            <CopyBtn label="pin-hash" text={content.hashtags.join(" ")} onCopy={onCopy} copied={copied} />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {content.hashtags.map((h) => (
              <span key={h} className="text-xs bg-gray-800 text-purple-400 px-2 py-0.5 rounded">{h}</span>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-medium text-gray-500 uppercase">Image Prompt</span>
            <CopyBtn label="pin-img" text={content.imagePromptSuggestion} onCopy={onCopy} copied={copied} />
          </div>
          <p className="text-gray-400 text-xs italic bg-gray-800 rounded-lg p-3">{content.imagePromptSuggestion}</p>
        </div>
      </div>
    </div>
  );
}

function RedditResult({
  content,
  templateName,
  onCopy,
  copied,
  onSave,
  saving,
  saved,
}: {
  content: RedditOutput;
  templateName: string;
  onCopy: (t: string, l: string) => void;
  copied: string | null;
  onSave: () => void;
  saving: boolean;
  saved: boolean;
}) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
      <div className="px-5 py-3 border-b border-gray-800 flex items-center justify-between">
        <span className="text-sm font-medium text-white">Reddit Post — {templateName}</span>
        <button
          onClick={onSave}
          disabled={saving || saved}
          className="text-xs bg-gray-800 hover:bg-gray-700 disabled:opacity-50 text-gray-300 px-3 py-1 rounded transition-colors"
        >
          {saved ? "Saved!" : saving ? "Saving..." : "Save to Library"}
        </button>
      </div>

      <div className="p-5 space-y-4">
        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-medium text-gray-500 uppercase">Title</span>
            <CopyBtn label="reddit-title" text={content.title} onCopy={onCopy} copied={copied} />
          </div>
          <p className="text-white text-sm">{content.title}</p>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-medium text-gray-500 uppercase">Body</span>
            <CopyBtn label="reddit-body" text={content.body} onCopy={onCopy} copied={copied} />
          </div>
          <div className="text-gray-300 text-sm whitespace-pre-wrap bg-gray-800 rounded-lg p-3">{content.body}</div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-medium text-gray-500 uppercase">Suggested Subreddits</span>
            <CopyBtn label="reddit-subs" text={content.suggestedSubreddits.join(", ")} onCopy={onCopy} copied={copied} />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {content.suggestedSubreddits.map((s) => (
              <span key={s} className="text-xs bg-gray-800 text-orange-400 px-2 py-0.5 rounded">{s}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ImageSelector({
  images,
  selectedId,
  onSelect,
}: {
  images: ImageData[];
  selectedId: string | null;
  onSelect: (id: string | null) => void;
}) {
  if (images.length === 0) {
    return (
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 text-center text-gray-600 text-xs">
        No images for this product. Upload images on the product edit page.
      </div>
    );
  }

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
      <div className="px-5 py-3 border-b border-gray-800 flex items-center justify-between">
        <span className="text-sm font-medium text-white">Attach Image</span>
        {selectedId && (
          <button
            onClick={() => onSelect(null)}
            className="text-xs text-gray-500 hover:text-gray-300 transition-colors"
          >
            Clear selection
          </button>
        )}
      </div>
      <div className="p-4 grid grid-cols-4 gap-2">
        {images.map((img) => (
          <button
            key={img.id}
            onClick={() => onSelect(selectedId === img.id ? null : img.id)}
            className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-colors ${
              selectedId === img.id
                ? "border-purple-500 ring-2 ring-purple-500/30"
                : "border-transparent hover:border-gray-600"
            }`}
          >
            <img
              src={`/uploads/${img.filename}`}
              alt=""
              className="w-full h-full object-cover"
            />
            {selectedId === img.id && (
              <div className="absolute inset-0 bg-purple-600/20 flex items-center justify-center">
                <span className="bg-purple-600 text-white text-[10px] px-1.5 py-0.5 rounded font-medium">
                  Selected
                </span>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
