"use client";

import { useState, useEffect } from "react";

export default function SettingsPage() {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then(setSettings);
  }, []);

  async function handleSave(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setSaved(false);

    const form = new FormData(e.currentTarget);
    const data: Record<string, string> = {
      ai_provider: (form.get("ai_provider") as string) || "openai",
      openai_api_key: (form.get("openai_api_key") as string) || "",
      claude_api_key: (form.get("claude_api_key") as string) || "",
      default_niche: (form.get("default_niche") as string) || "",
      default_platform: (form.get("default_platform") as string) || "pinterest",
    };

    await fetch("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  const inputClass =
    "w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500";
  const labelClass = "block text-sm font-medium text-gray-400 mb-1";

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">Settings</h1>

      <form onSubmit={handleSave} className="max-w-xl space-y-8">
        {/* AI Configuration */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 space-y-4">
          <h2 className="text-sm font-semibold text-white">AI Configuration</h2>
          <p className="text-xs text-gray-500">
            Optional. Add an API key to enable AI-enhanced content generation.
          </p>

          <div>
            <label className={labelClass}>AI Provider</label>
            <select name="ai_provider" defaultValue={settings.ai_provider || "openai"} className={inputClass}>
              <option value="openai">OpenAI</option>
              <option value="claude">Claude (Anthropic)</option>
            </select>
          </div>

          <div>
            <label className={labelClass}>OpenAI API Key</label>
            <input
              name="openai_api_key"
              type="password"
              className={inputClass}
              defaultValue={settings.openai_api_key || ""}
              placeholder="sk-..."
            />
          </div>

          <div>
            <label className={labelClass}>Claude API Key</label>
            <input
              name="claude_api_key"
              type="password"
              className={inputClass}
              defaultValue={settings.claude_api_key || ""}
              placeholder="sk-ant-..."
            />
          </div>
        </div>

        {/* Defaults */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 space-y-4">
          <h2 className="text-sm font-semibold text-white">Defaults</h2>

          <div>
            <label className={labelClass}>Default Niche</label>
            <select name="default_niche" defaultValue={settings.default_niche || ""} className={inputClass}>
              <option value="">None</option>
              <option value="health">Health</option>
              <option value="wealth">Wealth</option>
              <option value="spiritual">Spiritual / Manifestation</option>
            </select>
          </div>

          <div>
            <label className={labelClass}>Default Platform</label>
            <select name="default_platform" defaultValue={settings.default_platform || "pinterest"} className={inputClass}>
              <option value="pinterest">Pinterest</option>
              <option value="reddit">Reddit</option>
            </select>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={saving}
            className="bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white px-5 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            {saving ? "Saving..." : "Save Settings"}
          </button>
          {saved && <span className="text-sm text-green-400">Settings saved.</span>}
        </div>
      </form>
    </div>
  );
}
