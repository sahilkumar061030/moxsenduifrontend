export default function VariationTabs({ variations, activeId, onSelect }) {
  return (
    <div className="flex gap-2 flex-wrap">
      {variations.map((v, i) => (
        <button
          key={v.id}
          onClick={() => onSelect(v.id)}
          className={`px-4 py-2 rounded-lg text-xs font-semibold border transition-all duration-200
            ${activeId === v.id ? "tab-active" : "tab-inactive"}`}
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          <span className="opacity-50 mr-1">#{i + 1}</span>
          {v.label}
        </button>
      ))}
    </div>
  );
}
