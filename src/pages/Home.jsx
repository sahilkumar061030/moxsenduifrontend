import { useState } from "react";
import InputBox from "../components/InputBox";
import OutputCard from "../components/OutputCard";
import VariationTabs from "../components/VariationTabs";
import ImproveSection from "../components/ImproveSection";
import CSVUploader from "../components/CSVUploader";
import Loader from "../components/Loader";
import { generateEmail } from "../services/api";
import { useToast } from "../components/ToastProvider";

export default function Home() {
  const [result, setResult] = useState(null);
  const [activeTab, setActiveTab] = useState("generate");
  const [activeVariation, setActiveVariation] = useState(null);
  const [showImprove, setShowImprove] = useState(false);
  const [loading, setLoading] = useState(false);
  const toast = useToast();

  async function handleGenerate(prompt) {
    setLoading(true);
    setResult(null);
    setShowImprove(false);
    try {
      const data = await generateEmail(prompt);
      setResult(data);
      setActiveVariation(data.variations[0].id);
      toast("3 email variations generated!", "success");
    } catch (e) {
      toast(e.message || "Something went wrong", "error");
    } finally {
      setLoading(false);
    }
  }

  const currentVariation =
    result?.variations.find((v) => v.id === activeVariation);

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      {/* Ambient background blobs */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div
          className="absolute top-0 left-1/4 w-96 h-96 rounded-full opacity-20"
          style={{
            background:
              "radial-gradient(circle, rgba(99,102,241,0.4) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-15"
          style={{
            background:
              "radial-gradient(circle, rgba(184,255,26,0.3) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
        <div
          className="absolute top-1/2 left-0 w-64 h-64 rounded-full opacity-10"
          style={{
            background:
              "radial-gradient(circle, rgba(168,85,247,0.4) 0%, transparent 70%)",
            filter: "blur(70px)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 py-8 md:py-12 space-y-6">
        {/* ── Navbar ── */}
        <nav className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2.5">
            <div
              className="w-8 h-8 rounded-lg bg-[#b8ff1a] flex items-center justify-center text-sm font-black text-[#0d0d1c]"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              M
            </div>
            <span
              className="font-bold text-lg text-[#e0e0eb]"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Moxsend
            </span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-[rgba(184,255,26,0.1)] border border-[rgba(184,255,26,0.2)] text-[#b8ff1a] font-semibold">
              beta
            </span>
          </div>

          {/* Tab switcher */}
          <div className="flex gap-2">
            {[
              { key: "generate", label: "✦ Generate" },
              { key: "bulk", label: "📁 Bulk CSV" },
            ].map((t) => (
              <button
                key={t.key}
                onClick={() => setActiveTab(t.key)}
                className={`px-4 py-1.5 rounded-lg text-xs font-semibold border transition-all duration-200
                  ${activeTab === t.key ? "tab-active" : "tab-inactive"}`}
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                {t.label}
              </button>
            ))}
          </div>
        </nav>

        {/* ── Generate Tab ── */}
        {activeTab === "generate" && (
          <>
            {/* Hero */}
            <div className="text-center mb-10 animate-fade-up">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[rgba(184,255,26,0.08)] border border-[rgba(184,255,26,0.2)] text-[#b8ff1a] text-xs font-semibold mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#b8ff1a] animate-pulse inline-block" />
                AI-Powered Cold Email Generator
              </div>
              <h1
                className="text-4xl md:text-5xl font-black text-[#e0e0eb] leading-tight"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                Write cold emails that
                <br />
                <span className="shimmer-text">actually convert.</span>
              </h1>
              <p className="text-[#6b6b9a] mt-4 text-sm max-w-md mx-auto leading-relaxed">
                Describe your product and audience. Get 3 battle-tested email
                variants with subject lines and personalisation — in seconds.
              </p>

              {/* Stats row */}
              <div className="flex items-center justify-center gap-6 mt-6">
                {[
                  { val: "3 variants", label: "per generation" },
                  { val: "~2 sec", label: "generation time" },
                  { val: "Free", label: "no credit card" },
                ].map((s, i) => (
                  <div key={i} className="text-center">
                    <p
                      className="text-sm font-bold text-[#e0e0eb]"
                      style={{ fontFamily: "'Syne', sans-serif" }}
                    >
                      {s.val}
                    </p>
                    <p className="text-xs text-[#4a4a7c]">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Input */}
            <InputBox onGenerate={handleGenerate} loading={loading} />

            {/* Loader */}
            {loading && (
              <div className="glass-card p-8">
                <Loader />
              </div>
            )}

            {/* Output */}
            {result && !loading && (
              <div className="space-y-5 animate-fade-up">
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <VariationTabs
                    variations={result.variations}
                    activeId={activeVariation}
                    onSelect={(id) => {
                      setActiveVariation(id);
                      setShowImprove(false);
                    }}
                  />
                  <span className="text-xs text-[#4a4a7c]">
                    Generated {new Date().toLocaleTimeString()}
                  </span>
                </div>

                {currentVariation && !showImprove && (
                  <OutputCard
                    variation={currentVariation}
                    onRegenerate={() => handleGenerate(result.prompt)}
                    onImprove={() => setShowImprove(true)}
                  />
                )}

                {showImprove && currentVariation && (
                  <ImproveSection
                    originalEmail={currentVariation.body}
                    onClose={() => setShowImprove(false)}
                  />
                )}
              </div>
            )}
          </>
        )}

        {/* ── Bulk CSV Tab ── */}
        {activeTab === "bulk" && (
          <div className="animate-fade-up">
            <div className="mb-6">
              <h2
                className="text-2xl font-bold text-[#e0e0eb]"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                Bulk Generation
              </h2>
              <p className="text-sm text-[#4a4a7c] mt-1">
                Upload a CSV with contact data and generate personalised emails
                at scale.
              </p>
            </div>
            <CSVUploader />
          </div>
        )}


      </div>
    </div>
  );
}
