import { useState } from "react";
import { improveEmail } from "../services/api";
import { useToast } from "./ToastProvider";
import Loader from "./Loader";

export default function ImproveSection({ originalEmail, onClose }) {
  const [instructions, setInstructions] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const toast = useToast();

  async function handleImprove() {
    setLoading(true);
    try {
      const data = await improveEmail(originalEmail, instructions);
      setResult(data);
      toast("Email improved successfully!", "success");
    } catch {
      toast("Improvement failed. Try again.", "error");
    } finally {
      setLoading(false);
    }
  }

  async function copyText(text) {
    await navigator.clipboard.writeText(text);
    toast("Copied!", "success");
  }

  return (
    <div className="glass-card p-6 md:p-8 animate-fade-up">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[rgba(184,255,26,0.12)] border border-[rgba(184,255,26,0.2)] flex items-center justify-center text-sm">
            ✦
          </div>
          <div>
            <h2 className="font-bold text-[#e0e0eb]" style={{ fontFamily: "'Syne', sans-serif" }}>
              Improve This Email
            </h2>
            <p className="text-xs text-[#4a4a7c]">AI-powered refinement with side-by-side view</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="w-8 h-8 rounded-full border border-[rgba(55,55,99,0.4)] text-[#4a4a7c] hover:text-[#9393b8] hover:border-[rgba(147,147,184,0.4)] flex items-center justify-center text-sm transition-all"
        >
          ✕
        </button>
      </div>

      {/* Instruction field */}
      {!result && (
        <div className="space-y-4 mb-6">
          <input
            className="input-field w-full px-4 py-3 text-sm"
            placeholder="Optional: 'Make it more direct' / 'Add urgency' / 'Shorten to 5 lines'"
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
            disabled={loading}
          />
          <button
            onClick={handleImprove}
            disabled={loading}
            className="btn-volt w-full py-3 rounded-xl text-sm flex items-center justify-center gap-2"
          >
            {loading ? "Improving…" : "✦ Improve Email"}
          </button>
        </div>
      )}

      {loading && <Loader />}

      {/* Before / After comparison */}
      {result && !loading && (
        <div className="space-y-6 animate-fade-up">
          {/* Improvements list */}
          <div className="p-4 rounded-xl bg-[rgba(184,255,26,0.06)] border border-[rgba(184,255,26,0.15)]">
            <p className="text-xs font-bold text-[#b8ff1a] mb-3 tracking-widest uppercase"
              style={{ fontFamily: "'Syne', sans-serif" }}>
              What was improved
            </p>
            <ul className="space-y-1.5">
              {result.improvements.map((imp, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-[#9393b8]">
                  <span className="text-[#b8ff1a] mt-0.5">✓</span>
                  {imp}
                </li>
              ))}
            </ul>
          </div>

          {/* Side by side */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Before */}
            <div className="diff-before p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-[#ff4757] tracking-widest uppercase"
                  style={{ fontFamily: "'Syne', sans-serif" }}>
                  ← Before
                </span>
                <button
                  onClick={() => copyText(result.before)}
                  className="text-xs text-[#4a4a7c] hover:text-[#9393b8] transition-colors"
                >
                  📋 Copy
                </button>
              </div>
              <pre className="whitespace-pre-wrap text-xs text-[#6b6b9a] leading-relaxed font-sans"
                style={{ fontFamily: "'DM Sans', sans-serif" }}>
                {result.before}
              </pre>
            </div>

            {/* After */}
            <div className="diff-after p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-[#b8ff1a] tracking-widest uppercase"
                  style={{ fontFamily: "'Syne', sans-serif" }}>
                  After →
                </span>
                <button
                  onClick={() => copyText(result.after)}
                  className="text-xs text-[#4a4a7c] hover:text-[#9393b8] transition-colors"
                >
                  📋 Copy
                </button>
              </div>
              <pre className="whitespace-pre-wrap text-xs text-[#c1c1d6] leading-relaxed font-sans"
                style={{ fontFamily: "'DM Sans', sans-serif" }}>
                {result.after}
              </pre>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setResult(null)}
              className="btn-ghost px-5 py-2.5 rounded-xl text-sm"
            >
              Try again
            </button>
            <button
              onClick={onClose}
              className="btn-volt px-5 py-2.5 rounded-xl text-sm"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
