"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { NICHES } from "@/lib/constants";
import type { Niche, CatalogProduct, PinterestOutput, RedditOutput } from "@/types";

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [selectedNiche, setSelectedNiche] = useState<Niche | null>(null);
  const [catalogProducts, setCatalogProducts] = useState<CatalogProduct[]>([]);
  const [selectedCatalog, setSelectedCatalog] = useState<CatalogProduct | null>(null);
  const [addedProductId, setAddedProductId] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [generatedResult, setGeneratedResult] = useState<{
    platform: string;
    templateName: string;
    content: PinterestOutput | RedditOutput;
  } | null>(null);
  const [generating, setGenerating] = useState(false);
  const [finishing, setFinishing] = useState(false);

  // Load catalog when niche is selected
  useEffect(() => {
    if (selectedNiche) {
      fetch(`/api/catalog?niche=${selectedNiche}`)
        .then((r) => r.json())
        .then(setCatalogProducts);
    }
  }, [selectedNiche]);

  async function handleAddProduct(product: CatalogProduct) {
    setAdding(true);
    setSelectedCatalog(product);
    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: product.name,
          niche: product.niche,
          affiliateNetwork: product.affiliateNetwork,
          affiliateLink: product.affiliateLink,
          description: product.description,
          price: product.price,
          commission: product.commissionAmount,
        }),
      });
      const data = await res.json();
      setAddedProductId(data.id);
      setStep(4);
    } catch {
      alert("Failed to add product. Please try again.");
    } finally {
      setAdding(false);
    }
  }

  async function handleGenerateFirst() {
    if (!addedProductId || !selectedNiche) return;
    setGenerating(true);
    try {
      // Get templates for the niche
      const templateRes = await fetch(
        `/api/templates?niche=${selectedNiche}&platform=pinterest`
      );
      const templates = await templateRes.json();
      if (templates.length === 0) return;

      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: addedProductId,
          platform: "pinterest",
          templateId: templates[0].id,
          aiEnhance: false,
        }),
      });
      const data = await res.json();
      setGeneratedResult(data);

      // Auto-save the generated post
      const content = data.content as PinterestOutput;
      await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: addedProductId,
          platform: "pinterest",
          niche: selectedNiche,
          templateId: templates[0].id,
          aiEnhanced: false,
          pinTitle: content.title,
          pinDescription: content.description,
          pinHashtags: content.hashtags,
          pinImagePrompt: content.imagePromptSuggestion,
        }),
      });
    } catch {
      alert("Failed to generate. Please try again.");
    } finally {
      setGenerating(false);
    }
  }

  async function handleComplete() {
    setFinishing(true);
    await fetch("/api/onboarding", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: true }),
    });
    router.push("/");
  }

  const nicheDescriptions: Record<Niche, { emoji: string; tagline: string; examples: string }> = {
    health: {
      emoji: "💚",
      tagline: "Help people feel amazing",
      examples: "Supplements, weight loss, sleep, focus, gut health",
    },
    wealth: {
      emoji: "💰",
      tagline: "Help people earn more money",
      examples: "Side hustles, passive income, online business, investing",
    },
    spiritual: {
      emoji: "✨",
      tagline: "Help people find inner peace",
      examples: "Manifestation, meditation, angel numbers, chakras",
    },
  };

  return (
    <div className="fixed inset-0 bg-gray-950 z-50 overflow-y-auto">
      <div className="min-h-screen flex items-center justify-center p-4 py-12">
        <div className="w-full max-w-2xl">
          {/* Progress bar */}
          <div className="mb-8">
            <div className="flex gap-1 mb-2">
              {[1, 2, 3, 4, 5].map((s) => (
                <div
                  key={s}
                  className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
                    s <= step ? "bg-purple-600" : "bg-gray-800"
                  }`}
                />
              ))}
            </div>
            <p className="text-xs text-gray-600">Step {step} of 5</p>
          </div>

          {/* Step Content */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8">
            {/* ── Step 1: Welcome ── */}
            {step === 1 && (
              <div className="text-center">
                <div className="text-5xl mb-4">🚀</div>
                <h2 className="text-2xl font-bold text-white mb-3">
                  Welcome to Post Generator
                </h2>
                <p className="text-gray-400 mb-2 text-lg">
                  Your path to earning <span className="text-white font-semibold">$50 a day</span> online
                </p>
                <div className="bg-gray-800/50 rounded-xl p-5 mt-6 mb-6 text-left space-y-3">
                  <p className="text-gray-300 text-sm">Here&apos;s how this works:</p>
                  <div className="flex items-start gap-3">
                    <span className="text-purple-400 font-bold text-sm mt-0.5">1.</span>
                    <p className="text-gray-400 text-sm">You pick a niche and a product to promote</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-purple-400 font-bold text-sm mt-0.5">2.</span>
                    <p className="text-gray-400 text-sm">This app generates ready-to-post content for Pinterest & Reddit</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-purple-400 font-bold text-sm mt-0.5">3.</span>
                    <p className="text-gray-400 text-sm">You copy-paste and post it — takes 5 minutes a day</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-purple-400 font-bold text-sm mt-0.5">4.</span>
                    <p className="text-gray-400 text-sm">When someone buys through your link, you earn a commission</p>
                  </div>
                </div>
                <p className="text-gray-500 text-xs">
                  No experience needed. Let&apos;s set you up in under 2 minutes.
                </p>
                <button
                  onClick={() => setStep(2)}
                  className="mt-6 w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-xl text-sm font-semibold transition-colors"
                >
                  Let&apos;s Get Started
                </button>
              </div>
            )}

            {/* ── Step 2: Pick Niche ── */}
            {step === 2 && (
              <div>
                <h2 className="text-xl font-bold text-white mb-2">Pick Your Niche</h2>
                <p className="text-gray-500 text-sm mb-6">
                  Choose the topic you&apos;ll create content about. Pick what interests you most — you can always add more later.
                </p>
                <div className="space-y-3">
                  {NICHES.map((n) => {
                    const info = nicheDescriptions[n.value];
                    const isSelected = selectedNiche === n.value;
                    return (
                      <button
                        key={n.value}
                        onClick={() => {
                          setSelectedNiche(n.value);
                          setStep(3);
                        }}
                        className={`w-full text-left p-5 rounded-xl border transition-all ${
                          isSelected
                            ? "bg-purple-600/10 border-purple-500"
                            : "bg-gray-800/50 border-gray-700 hover:border-gray-600"
                        }`}
                      >
                        <div className="flex items-center gap-3 mb-1">
                          <span className="text-2xl">{info.emoji}</span>
                          <span className="text-white font-semibold">{n.label}</span>
                        </div>
                        <p className="text-gray-400 text-sm ml-10">{info.tagline}</p>
                        <p className="text-gray-600 text-xs ml-10 mt-1">{info.examples}</p>
                      </button>
                    );
                  })}
                </div>
                <button
                  onClick={() => setStep(1)}
                  className="mt-4 text-sm text-gray-600 hover:text-gray-400 transition-colors"
                >
                  ← Back
                </button>
              </div>
            )}

            {/* ── Step 3: Add First Product ── */}
            {step === 3 && (
              <div>
                <h2 className="text-xl font-bold text-white mb-2">Choose Your First Product</h2>
                <p className="text-gray-500 text-sm mb-6">
                  These are proven products in the{" "}
                  <span className="text-white font-medium">
                    {NICHES.find((n) => n.value === selectedNiche)?.label}
                  </span>{" "}
                  niche. Pick one to start promoting — you earn a commission every time someone buys through your link.
                </p>
                <div className="space-y-3">
                  {catalogProducts.map((product) => (
                    <div
                      key={product.name}
                      className="bg-gray-800/50 border border-gray-700 rounded-xl p-4"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <h3 className="text-white font-semibold text-sm">{product.name}</h3>
                          <p className="text-gray-500 text-xs mt-1 line-clamp-2">
                            {product.description}
                          </p>
                          <div className="flex items-center gap-3 mt-2">
                            <span className="text-xs text-gray-400">
                              ${product.price} product
                            </span>
                            <span className="text-xs text-green-400 font-medium">
                              ${product.commissionAmount} per sale
                            </span>
                          </div>
                          <p className="text-xs text-purple-400 mt-1">
                            {product.salesForFiftyPerDay} sale{product.salesForFiftyPerDay > 1 ? "s" : ""}/day = $50/day
                          </p>
                        </div>
                        <button
                          onClick={() => handleAddProduct(product)}
                          disabled={adding}
                          className="flex-shrink-0 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white text-xs px-4 py-2 rounded-lg font-medium transition-colors"
                        >
                          {adding && selectedCatalog?.name === product.name
                            ? "Adding..."
                            : "Choose This"}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => setStep(2)}
                  className="mt-4 text-sm text-gray-600 hover:text-gray-400 transition-colors"
                >
                  ← Change niche
                </button>
              </div>
            )}

            {/* ── Step 4: Generate First Post ── */}
            {step === 4 && (
              <div>
                <h2 className="text-xl font-bold text-white mb-2">Generate Your First Post</h2>
                <p className="text-gray-500 text-sm mb-6">
                  Let&apos;s create your first Pinterest post for{" "}
                  <span className="text-white font-medium">{selectedCatalog?.name}</span>.
                  One click and it&apos;s done!
                </p>

                {!generatedResult ? (
                  <div className="text-center py-6">
                    <button
                      onClick={handleGenerateFirst}
                      disabled={generating}
                      className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 text-white px-8 py-4 rounded-xl text-lg font-bold transition-all"
                    >
                      {generating ? "Creating your post..." : "Generate My First Post"}
                    </button>
                    <p className="text-gray-600 text-xs mt-3">
                      This will create a Pinterest pin ready to post
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="bg-green-950/30 border border-green-800/50 rounded-xl p-4 text-center">
                      <p className="text-green-400 font-semibold text-sm">
                        Your first post is ready!
                      </p>
                      <p className="text-green-500/70 text-xs mt-1">
                        Saved to your library automatically
                      </p>
                    </div>

                    <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-4 space-y-3">
                      <div>
                        <p className="text-xs text-gray-500 uppercase mb-1">Pin Title</p>
                        <p className="text-white text-sm">
                          {(generatedResult.content as PinterestOutput).title}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase mb-1">Description</p>
                        <p className="text-gray-300 text-xs whitespace-pre-wrap">
                          {(generatedResult.content as PinterestOutput).description}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase mb-1">Hashtags</p>
                        <div className="flex flex-wrap gap-1">
                          {(generatedResult.content as PinterestOutput).hashtags.map((h) => (
                            <span
                              key={h}
                              className="text-[10px] bg-gray-700 text-purple-400 px-1.5 py-0.5 rounded"
                            >
                              {h}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => setStep(5)}
                      className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-xl text-sm font-semibold transition-colors"
                    >
                      Continue
                    </button>
                  </div>
                )}

                <button
                  onClick={() => setStep(3)}
                  className="mt-4 text-sm text-gray-600 hover:text-gray-400 transition-colors"
                >
                  ← Back
                </button>
              </div>
            )}

            {/* ── Step 5: You're Ready ── */}
            {step === 5 && (
              <div className="text-center">
                <div className="text-5xl mb-4">🎉</div>
                <h2 className="text-2xl font-bold text-white mb-3">You&apos;re All Set!</h2>
                <p className="text-gray-400 mb-6">
                  Here&apos;s your daily routine to reach $50/day:
                </p>
                <div className="bg-gray-800/50 rounded-xl p-5 text-left space-y-3 mb-6">
                  <div className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-600 text-white flex items-center justify-center text-xs font-bold">
                      1
                    </span>
                    <div>
                      <p className="text-white text-sm font-medium">Open your dashboard</p>
                      <p className="text-gray-500 text-xs">Check your daily action plan</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-600 text-white flex items-center justify-center text-xs font-bold">
                      2
                    </span>
                    <div>
                      <p className="text-white text-sm font-medium">Click &quot;Generate Today&apos;s Posts&quot;</p>
                      <p className="text-gray-500 text-xs">The app picks the best product and template for you</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-600 text-white flex items-center justify-center text-xs font-bold">
                      3
                    </span>
                    <div>
                      <p className="text-white text-sm font-medium">Copy and post on Pinterest & Reddit</p>
                      <p className="text-gray-500 text-xs">
                        Follow the step-by-step posting guides included with each post
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-600 text-white flex items-center justify-center text-xs font-bold">
                      4
                    </span>
                    <div>
                      <p className="text-white text-sm font-medium">
                        Repeat daily — consistency is key
                      </p>
                      <p className="text-gray-500 text-xs">
                        Most people see their first commission within 2-4 weeks
                      </p>
                    </div>
                  </div>
                </div>

                {selectedCatalog && (
                  <div className="bg-purple-950/30 border border-purple-800/50 rounded-xl p-4 mb-6">
                    <p className="text-purple-300 text-sm">
                      With <span className="font-semibold text-white">{selectedCatalog.name}</span>,
                      you earn <span className="font-semibold text-white">${selectedCatalog.commissionAmount}</span> per sale.
                      That&apos;s just{" "}
                      <span className="font-semibold text-white">
                        {selectedCatalog.salesForFiftyPerDay} sale{selectedCatalog.salesForFiftyPerDay > 1 ? "s" : ""}
                      </span>{" "}
                      per day to hit $50/day.
                    </p>
                  </div>
                )}

                <button
                  onClick={handleComplete}
                  disabled={finishing}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 text-white py-3.5 rounded-xl text-sm font-bold transition-all"
                >
                  {finishing ? "Setting up..." : "Go to My Dashboard →"}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
