import { useState } from "react";
import { useToast } from "./ToastProvider";

function CopyButton({ text, label = "Copy" }) {
  const [copied, setCopied] = useState(false);
  const toast = useToast();

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      toast("Copied to clipboard!", "success");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast("Copy failed — please select manually", "error");
    }
  }

  return (
    <button
      onClick={handleCopy}
      className={`flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg border transition-all duration-200
        ${copied
          ? "border-[rgba(184,255,26,0.5)] bg-[rgba(184,255,26,0.1)] text-[#b8ff1a]"
          : "border-[rgba(55,55,99,0.5)] text-[#6b6b9a] hover:text-[#9393b8] hover:border-[rgba(147,147,184,0.4)]"
        }`}
    >
      {copied ? "✓" : "📋"} {copied ? "Copied!" : label}
    </button>
  );
}

function TagList({ items, color = "volt" }) {
  const colorMap = {
    volt: "bg-[rgba(184,255,26,0.08)] border-[rgba(184,255,26,0.2)] text-[#b8ff1a]",
    blue: "bg-[rgba(99,102,241,0.1)] border-[rgba(99,102,241,0.3)] text-indigo-300",
    purple: "bg-[rgba(168,85,247,0.08)] border-[rgba(168,85,247,0.25)] text-purple-300",
  };
  return (
    <ul className="space-y-2">
      {items.map((item, i) => (
        <li
          key={i}
          className={`flex items-start gap-2 px-3 py-2 rounded-lg border text-xs ${colorMap[color]}`}
        >
          <span className="mt-0.5 opacity-60">→</span>
          <span className="font-mono leading-relaxed">{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function OutputCard({ variation, onRegenerate, onImprove }) {
  return (
    <div className="space-y-5 animate-fade-up">
      {/* Subject Lines */}
      <div className="glass-card p-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-bold tracking-widest uppercase text-[#6b6b9a]"
            style={{ fontFamily: "'Syne', sans-serif" }}>
            Subject Lines
          </h3>
          <CopyButton text={variation.subjectLines.join("\n")} label="Copy all" />
        </div>
        <TagList items={variation.subjectLines} color="volt" />
      </div>


      <div className="glass-card p-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-bold tracking-widest uppercase text-[#6b6b9a]"
            style={{ fontFamily: "'Syne', sans-serif" }}>
            Personalisation Lines
          </h3>
          <CopyButton text={variation.personalizedLines.join("\n")} />
        </div>
        <TagList items={variation.personalizedLines} color="blue" />
      </div>

      {/* Email Body */}
      <div className="glass-card p-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-bold tracking-widest uppercase text-[#6b6b9a]"
            style={{ fontFamily: "'Syne', sans-serif" }}>
            Email Body
          </h3>
          <CopyButton text={variation.body} label="Copy email" />
        </div>
        <pre
          className="whitespace-pre-wrap text-sm text-[#c1c1d6] leading-relaxed font-sans"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          {variation.body}
        </pre>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-3">
        <button
          onClick={onImprove}
          className="btn-volt flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm"
        >
          ✦ Improve this Email
        </button>
        <button
          onClick={onRegenerate}
          className="btn-ghost flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm"
        >
          ↺ Regenerate
        </button>
      </div>
    </div>
  );
}
