import { createContext, useContext, useState, useCallback } from "react";

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = "success") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type, exiting: false }]);
    setTimeout(() => {
      setToasts((prev) =>
        prev.map((t) => (t.id === id ? { ...t, exiting: true } : t))
      );
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 300);
    }, 3000);
  }, []);

  return (
    <ToastContext.Provider value={addToast}>
      {children}
      <ToastContainer toasts={toasts} />
    </ToastContext.Provider>
  );
}

function ToastContainer({ toasts }) {
  if (!toasts.length) return null;
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 pointer-events-none">
      {toasts.map((t) => (
        <Toast key={t.id} toast={t} />
      ))}
    </div>
  );
}

function Toast({ toast }) {
  const isSuccess = toast.type === "success";
  return (
    <div
      className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium
        ${toast.exiting ? "animate-toast-out" : "animate-toast-in"}
        ${isSuccess ? "border border-[rgba(184,255,26,0.3)] bg-[rgba(13,13,28,0.95)]" : "border border-[rgba(255,71,87,0.3)] bg-[rgba(13,13,28,0.95)]"}`}
      style={{ backdropFilter: "blur(20px)", boxShadow: "0 8px 32px rgba(0,0,0,0.5)" }}
    >
      <span className={`text-base ${isSuccess ? "text-[#b8ff1a]" : "text-[#ff4757]"}`}>
        {isSuccess ? "✓" : "✕"}
      </span>
      <span className="text-[#c1c1d6]">{toast.message}</span>
    </div>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
