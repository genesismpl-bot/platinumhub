"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { NICHES, NETWORKS } from "@/lib/constants";

interface ProductFormProps {
  product?: {
    id: string;
    name: string;
    niche: string;
    affiliateNetwork: string;
    affiliateLink: string;
    description: string;
    price: number | null;
    commission: number | null;
  };
}

export function ProductForm({ product }: ProductFormProps) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const isEdit = !!product;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setError("");

    const form = new FormData(e.currentTarget);
    const data = {
      name: form.get("name") as string,
      niche: form.get("niche") as string,
      affiliateNetwork: form.get("affiliateNetwork") as string,
      affiliateLink: form.get("affiliateLink") as string,
      description: form.get("description") as string,
      price: form.get("price") ? Number(form.get("price")) : null,
      commission: form.get("commission") ? Number(form.get("commission")) : null,
    };

    const url = isEdit ? `/api/products/${product.id}` : "/api/products";
    const method = isEdit ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      const err = await res.json();
      setError(JSON.stringify(err.error));
      setSaving(false);
      return;
    }

    router.push("/products");
    router.refresh();
  }

  const inputClass =
    "w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent";
  const labelClass = "block text-sm font-medium text-gray-400 mb-1";

  return (
    <form onSubmit={handleSubmit} className="max-w-xl space-y-5">
      {error && (
        <div className="bg-red-900/30 border border-red-800 rounded-lg p-3 text-sm text-red-300">
          {error}
        </div>
      )}

      <div>
        <label className={labelClass}>Product Name *</label>
        <input name="name" required className={inputClass} defaultValue={product?.name} placeholder="e.g. Divine Wealth Code" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Niche *</label>
          <select name="niche" required className={inputClass} defaultValue={product?.niche}>
            <option value="">Select niche</option>
            {NICHES.map((n) => (
              <option key={n.value} value={n.value}>{n.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass}>Affiliate Network *</label>
          <select name="affiliateNetwork" required className={inputClass} defaultValue={product?.affiliateNetwork}>
            <option value="">Select network</option>
            {NETWORKS.map((n) => (
              <option key={n.value} value={n.value}>{n.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className={labelClass}>Affiliate Link *</label>
        <input name="affiliateLink" type="url" required className={inputClass} defaultValue={product?.affiliateLink} placeholder="https://..." />
      </div>

      <div>
        <label className={labelClass}>Description</label>
        <textarea name="description" rows={3} className={inputClass} defaultValue={product?.description} placeholder="Brief description of the product..." />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Price ($)</label>
          <input name="price" type="number" step="0.01" className={inputClass} defaultValue={product?.price ?? ""} placeholder="29.99" />
        </div>
        <div>
          <label className={labelClass}>Commission (%)</label>
          <input name="commission" type="number" step="0.01" className={inputClass} defaultValue={product?.commission ?? ""} placeholder="75" />
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={saving}
          className="bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white px-5 py-2 rounded-lg text-sm font-medium transition-colors"
        >
          {saving ? "Saving..." : isEdit ? "Update Product" : "Add Product"}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="bg-gray-800 hover:bg-gray-700 text-gray-300 px-5 py-2 rounded-lg text-sm transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
