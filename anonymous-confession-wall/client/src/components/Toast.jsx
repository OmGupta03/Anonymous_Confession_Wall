import { useEffect, useState } from "react";
import { create } from "zustand";

// ── store (used internally + exported for imperative calls) ───
const useToastStore = create((set) => ({
  item: null,
  show: (msg, type = "info") => set({ item: { msg, type, id: Date.now() } }),
  clear: () => set({ item: null }),
}));

// ── imperative helpers ────────────────────────────────────────
export const toast = {
  ok:   (msg) => useToastStore.getState().show(msg, "ok"),
  err:  (msg) => useToastStore.getState().show(msg, "err"),
  info: (msg) => useToastStore.getState().show(msg, "info"),
};

// ── UI ────────────────────────────────────────────────────────
const BG   = { ok:"#059669", err:"#DC2626", info:"#2563EB" };
const ICON = { ok:"✅", err:"⚠️", info:"ℹ️" };

export default function Toast() {
  const { item, clear } = useToastStore();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!item) return;
    setVisible(true);
    const t = setTimeout(() => { setVisible(false); setTimeout(clear, 320); }, 3000);
    return () => clearTimeout(t);
  }, [item?.id]);

  if (!item) return null;

  return (
    <div style={{
      position:"fixed", bottom:22, right:22, zIndex:9999,
      display:"flex", alignItems:"center", gap:10,
      padding:"13px 18px", borderRadius:12,
      background: BG[item.type] || "#1F2937",
      color:"#fff", fontFamily:"Plus Jakarta Sans,sans-serif",
      fontSize:"0.78rem", fontWeight:600, minWidth:220,
      boxShadow:"0 8px 32px rgba(0,0,0,0.22)",
      animation: visible ? "slideUp 0.28s cubic-bezier(0.34,1.56,0.64,1) both" : "none",
      opacity: visible ? 1 : 0,
      transition:"opacity 0.32s ease",
    }}>
      <span>{ICON[item.type]}</span>
      <span>{item.msg}</span>
    </div>
  );
}