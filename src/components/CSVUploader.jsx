import { useState, useRef } from "react";
import { generateFromCSV } from "../services/api";
import { useToast } from "./ToastProvider";
import Loader from "./Loader";

function parseCSV(text) {
  const lines = text.trim().split("\n");
  if (lines.length < 2) return [];
  const headers = lines[0].split(",").map((h) => h.trim().toLowerCase().replace(/\s+/g, "_"));
  return lines.slice(1).map((line) => {
    const values = line.split(",").map((v) => v.trim());
    return Object.fromEntries(headers.map((h, i) => [h, values[i] || ""]));
  });
}

export default function CSVUploader() {
  const [rows, setRows] = useState([]);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [fileName, setFileName] = useState("");
  const inputRef = useRef(null);
  const toast = useToast();

  function handleFile(file) {
    if (!file || !file.name.endsWith(".csv")) {
      toast("Please upload a valid .csv file", "error");
      return;
    }
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (e) => {
      const parsed = parseCSV(e.target.result);
      setRows(parsed.slice(0, 20));
      setResults([]);
      toast(`Loaded ${Math.min(parsed.length, 20)} rows from ${file.name}`, "success");
    };
    reader.readAsText(file);
  }

  async function handleGenerate() {
    setLoading(true);
    try {
      const data = await generateFromCSV(rows);
      setResults(data);
      toast(`Generated ${data.length} emails!`, "success");
    } catch {
      toast("Generation failed. Try again.", "error");
    } finally {
      setLoading(false);
    }
  }

  async function copyRow(text) {
    await navigator.clipboard.writeText(text);
    toast("Copied!", "success");
  }

  return (
    <div className="space-y-5">
      {/* Drop zone */}
      <div
        className={`glass-card p-8 flex flex-col items-center justify-center gap-4 cursor-pointer transition-all duration-200 border-2 border-dashed
          ${dragOver ? "border-[rgba(184,255,26,0.5)] bg-[rgba(184,255,26,0.04)]" : "border-[rgba(55,55,99,0.4)]"}`}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => { e.preventDefault(); setDragOver(false); handleFile(e.dataTransfer.files[0]); }}
        onClick={() => inputRef.current?.click()}
      >
        <input ref={inputRef} type="file" accept=".csv" className="hidden"
          onChange={(e) => handleFile(e.target.files[0])} />
        <div className="w-14 h-14 rounded-2xl bg-[rgba(184,255,26,0.08)] border border-[rgba(184,255,26,0.2)] flex items-center justify-center text-2xl">
          📁
        </div>
        {fileName ? (
          <div className="text-center">
            <p className="text-sm font-semibold text-[#b8ff1a]">{fileName}</p>
            <p className="text-xs text-[#4a4a7c] mt-1">{rows.length} rows loaded</p>
          </div>
        ) : (
          <div className="text-center">
            <p className="text-sm text-[#9393b8] font-medium">Drop CSV here or <span className="text-[#b8ff1a]">browse</span></p>
            <p className="text-xs text-[#4a4a7c] mt-1">Columns: first_name, company, industry, email</p>
          </div>
        )}
      </div>


      {rows.length > 0 && !loading && (
        <div className="glass-card p-5 animate-fade-up">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-bold tracking-widest uppercase text-[#6b6b9a]"
              style={{ fontFamily: "'Syne', sans-serif" }}>
              Preview — {rows.length} rows
            </h3>
            <button
              onClick={handleGenerate}
              disabled={loading}
              className="btn-volt px-5 py-2 rounded-lg text-xs flex items-center gap-2"
            >
              ✦ Generate All
            </button>
          </div>

          <div className="overflow-x-auto rounded-lg border border-[rgba(55,55,99,0.3)]">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-[rgba(55,55,99,0.3)] bg-[rgba(13,13,28,0.5)]">
                  {Object.keys(rows[0]).map((h) => (
                    <th key={h} className="text-left px-4 py-2.5 text-[#4a4a7c] font-semibold tracking-wider uppercase">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.slice(0, 5).map((row, i) => (
                  <tr key={i} className="border-b border-[rgba(55,55,99,0.2)] hover:bg-[rgba(55,55,99,0.1)] transition-colors">
                    {Object.values(row).map((val, j) => (
                      <td key={j} className="px-4 py-2.5 text-[#9393b8]">{val}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            {rows.length > 5 && (
              <p className="text-center text-xs text-[#4a4a7c] py-2">
                +{rows.length - 5} more rows
              </p>
            )}
          </div>
        </div>
      )}

      {loading && <Loader />}

      {/* Results */}
      {results.length > 0 && !loading && (
        <div className="space-y-3 animate-fade-up">
          <h3 className="text-xs font-bold tracking-widest uppercase text-[#6b6b9a] px-1"
            style={{ fontFamily: "'Syne', sans-serif" }}>
            Generated — {results.length} emails
          </h3>
          {results.map((r, i) => (
            <div key={i} className="glass-card p-4">
              <div className="flex items-start justify-between gap-3 mb-2">
                <div>
                  <p className="text-xs font-semibold text-[#b8ff1a]">
                    {r.row.first_name} {r.row.last_name || ""} — {r.row.company || "N/A"}
                  </p>
                  <p className="text-xs text-[#4a4a7c] mt-0.5 font-mono">{r.subject}</p>
                </div>
                <button
                  onClick={() => copyRow(`Subject: ${r.subject}\n\n${r.body}`)}
                  className="text-xs text-[#4a4a7c] hover:text-[#b8ff1a] transition-colors flex-shrink-0"
                >
                  📋
                </button>
              </div>
              <pre className="text-xs text-[#6b6b9a] whitespace-pre-wrap leading-relaxed line-clamp-3 font-sans"
                style={{ fontFamily: "'DM Sans', sans-serif" }}>
                {r.body}
              </pre>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
