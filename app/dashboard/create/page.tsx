"use client";

import { useState } from "react";

export default function CreateLinkPage() {
  const [result, setResult] = useState<string>("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(formData: FormData) {
    setLoading(true);
    setResult("");
    const payload = {
      originalUrl: formData.get("originalUrl"),
      customAlias: formData.get("customAlias") || undefined
    };
    const res = await fetch("/api/links", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) });
    const json = await res.json();
    setLoading(false);
    if (!res.ok) {
      setResult(json.error ?? "Failed to create link");
      return;
    }
    setResult(`${window.location.origin}/s/${json.shortCode}`);
  }

  return (
    <section className="glass p-6 max-w-2xl space-y-4">
      <h1 className="text-2xl font-semibold">Create Short Link</h1>
      <form action={onSubmit} className="space-y-3">
        <input name="originalUrl" required placeholder="https://example.com/very-long-url" className="w-full p-3 rounded-lg bg-black/30 border border-white/20" />
        <input name="customAlias" placeholder="optional-custom-alias" className="w-full p-3 rounded-lg bg-black/30 border border-white/20" />
        <button disabled={loading} className="px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-black font-semibold">{loading ? "Creating..." : "Create Link"}</button>
      </form>
      {result && <p className="break-all text-sm">{result}</p>}
    </section>
  );
}
