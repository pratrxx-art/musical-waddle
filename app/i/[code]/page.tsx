"use client";

import { useEffect, useState } from "react";

export default function InterstitialPage({ params }: { params: { code: string } }) {
  const [count, setCount] = useState(5);
  const [target, setTarget] = useState<string>("");

  useEffect(() => {
    const t = setInterval(() => setCount((v) => Math.max(v - 1, 0)), 1000);
    return () => clearInterval(t);
  }, []);

  async function continueFlow() {
    const res = await fetch(`/api/r/${params.code}?preview=1`);
    const data = await res.json();
    setTarget(data.target || "");
    if (data.target) {
      window.location.href = data.target;
    }
  }

  return (
    <div className="max-w-xl mx-auto glass p-6 space-y-4">
      <h1 className="text-2xl font-bold">Please wait...</h1>
      <div className="h-32 rounded-xl bg-gradient-to-r from-violet-500/30 to-cyan-500/30 flex items-center justify-center">Ad placement</div>
      <p>Continue in {count}s</p>
      <button disabled={count > 0} onClick={continueFlow} className="px-4 py-2 rounded bg-emerald-400 text-black disabled:opacity-50">Continue</button>
      {target && <p className="text-xs break-all">Redirecting: {target}</p>}
    </div>
  );
}
