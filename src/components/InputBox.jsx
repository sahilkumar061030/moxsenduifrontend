import { useState } from "react";

const MAX_CHARS = 500;

export default function InputBox({ onGenerate, loading }) {
  const [value, setValue] = useState("");

  const remaining = MAX_CHARS - value.length;
  const isEmpty = value.trim().length === 0;
  const isOver = remaining < 0;

  function handleSubmit(e) {
    e.preventDefault();
    if (!isEmpty && !loading && !isOver) {
      onGenerate(value.trim());
    }
  }

  return (
    <div className="glass-card p-6 md:p-8 animate-fade-up">
      {/* Label */}
      <div className="flex items-center gap-2 mb-4">
        <span className="w-2 h-2 rounded-full bg-[#b8ff1a] inline-block" />
        <label
          className="text-xs font-semibold tracking-widest uppercase text-[#6b6b9a]"
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          Prompt
        </label>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <textarea
            className="input-field w-full min-h-[140px] px-4 py-3 text-sm leading-relaxed"
            placeholder="e.g. We built an AI scheduling tool for busy startup founders who waste 3+ hours/week on calendar chaos. Target audience: Series A founders, aged 28-45."
            value={value}
            onChange={(e) => setValue(e.target.value.slice(0, MAX_CHARS + 20))}
            disabled={loading}
          />

          {/* Character counter */}
          <div
            className={`absolute bottom-3 right-4 text-xs font-mono transition-colors ${
              isOver
                ? "text-[#ff4757]"
                : remaining < 50
                ? "text-yellow-400"
                : "text-[#4a4a7c]"
            }`}
          >
            {remaining < 0 ? `-${Math.abs(remaining)}` : remaining}
          </div>
        </div>

        {/* Tags row */}
        <div className="flex flex-wrap gap-2">
          {["SaaS tool", "B2B", "E-commerce brand", "Agency", "Newsletter"].map(
            (tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setValue((v) => (v ? v + ` ${tag}` : tag))}
                disabled={loading}
                className="px-3 py-1 text-xs rounded-full border border-[rgba(55,55,99,0.5)] text-[#6b6b9a] hover:border-[rgba(184,255,26,0.3)] hover:text-[#b8ff1a] transition-all"
              >
                {tag}
              </button>
            )
          )}
        </div>

        <div className="flex items-center gap-3 pt-1">
          <button
            type="submit"
            disabled={isEmpty || loading || isOver}
            className="btn-volt flex-1 sm:flex-none sm:px-8 py-3 rounded-xl text-sm flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <span
                  className="w-4 h-4 rounded-full border-2 border-[rgba(13,13,28,0.3)] border-t-[#0d0d1c] inline-block"
                  style={{ animation: "spin 0.7s linear infinite" }}
                />
                Generating…
              </>
            ) : (
              <>
                <span>✦</span>
                Generate Email
              </>
            )}
          </button>

          {value && !loading && (
            <button
              type="button"
              onClick={() => setValue("")}
              className="btn-ghost px-4 py-3 rounded-xl text-sm"
            >
              Clear
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
