"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { NICHES, getNicheLabel, getNicheColor } from "@/lib/constants";
import { PRODUCT_CATALOG } from "@/lib/product-catalog";
import type { CatalogProduct, Niche } from "@/types";

export function ProductCatalog() {
  const router = useRouter();
  const [filterNiche, setFilterNiche] = useState<Niche | "">("");
  const [adding, setAdding] = useState<string | null>(null);
  const [added, setAdded] = useState<Set<string>>(new Set());

  const products = filterNiche
    ? PRODUCT_CATALOG.filter((p) => p.niche === filterNiche)
    : PRODUCT_CATALOG;

  async function handleAdd(product: CatalogProduct) {
    setAdding(product.name);
    try {
      await fetch("/api/products", {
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
      setAdded((prev) => new Set(prev).add(product.name));
      router.refresh();
    } finally {
      setAdding(null);
    }
  }

  const selectClass =
    "bg-gray-800 border border-gray-700 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:ring-2 focus:ring-purple-500";

  return (
    <div className="mt-10">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-bold text-white">Product Catalog</h2>
          <p className="text-xs text-gray-500 mt-0.5">
            Proven products you can start promoting right away
          </p>
        </div>
        <select
          value={filterNiche}
          onChange={(e) => setFilterNiche(e.target.value as Niche | "")}
          className={selectClass}
        >
          <option value="">All Niches</option>
          {NICHES.map((n) => (
            <option key={n.value} value={n.value}>
              {n.label}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {products.map((product) => {
          const isAdded = added.has(product.name);
          const isAdding = adding === product.name;

          return (
            <div
              key={product.name}
              className="bg-gray-900 border border-gray-800 rounded-xl p-4"
            >
              <div className="flex items-center gap-2 mb-2">
                <h3 className="text-sm font-semibold text-white truncate">
                  {product.name}
                </h3>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full text-white flex-shrink-0 ${getNicheColor(
                    product.niche
                  )}`}
                >
                  {getNicheLabel(product.niche)}
                </span>
              </div>
              <p className="text-xs text-gray-500 line-clamp-2 mb-3">
                {product.description}
              </p>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xs text-gray-400">${product.price}</span>
                <span className="text-xs text-green-400 font-medium">
                  ${product.commissionAmount}/sale
                </span>
                <span className="text-xs text-gray-600 capitalize">
                  {product.affiliateNetwork}
                </span>
              </div>
              <p className="text-[10px] text-purple-400 mb-3">
                {product.salesForFiftyPerDay} sale
                {product.salesForFiftyPerDay > 1 ? "s" : ""}/day = $50/day
              </p>
              <button
                onClick={() => handleAdd(product)}
                disabled={isAdding || isAdded}
                className={`w-full text-xs py-1.5 rounded-lg font-medium transition-colors ${
                  isAdded
                    ? "bg-green-900/30 text-green-400 border border-green-800/50"
                    : "bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white"
                }`}
              >
                {isAdded ? "Added!" : isAdding ? "Adding..." : "Add to My Products"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
