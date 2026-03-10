"use client";

import { getPostingGuide } from "@/lib/posting-guides";
import type { Platform } from "@/types";

export function PostingGuide({ platform }: { platform: Platform }) {
  const guide = getPostingGuide(platform);

  return (
    <details className="group mt-4 bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
      <summary className="flex items-center gap-2 px-5 py-3 cursor-pointer text-sm font-medium text-gray-400 hover:text-white transition-colors select-none">
        <span className="text-xs transition-transform group-open:rotate-90">▶</span>
        {guide.title}
      </summary>

      <div className="px-5 pb-5 space-y-5 border-t border-gray-800 pt-4">
        {/* Steps */}
        <div>
          <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
            Step-by-step
          </h4>
          <ol className="space-y-2.5">
            {guide.steps.map((step, idx) => (
              <li key={idx} className="flex gap-3 text-sm text-gray-300">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-600 text-white flex items-center justify-center text-xs font-bold">
                  {idx + 1}
                </span>
                <span className="pt-0.5">{step}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Warnings */}
        <div>
          <h4 className="text-xs font-semibold text-red-400 uppercase tracking-wider mb-3">
            Important warnings
          </h4>
          <ul className="space-y-2">
            {guide.warnings.map((warning, idx) => (
              <li
                key={idx}
                className="text-sm text-red-300 bg-red-950/40 border border-red-900/50 rounded-lg px-3 py-2.5"
              >
                {warning}
              </li>
            ))}
          </ul>
        </div>

        {/* Tips */}
        <div>
          <h4 className="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-3">
            Pro tips
          </h4>
          <ul className="space-y-2">
            {guide.tips.map((tip, idx) => (
              <li
                key={idx}
                className="text-sm text-blue-300 bg-blue-950/40 border border-blue-900/50 rounded-lg px-3 py-2.5"
              >
                {tip}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </details>
  );
}
