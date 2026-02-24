import { useState } from "react";

/* ── Overlay ─────────────────────────────────────────────────── */
export function Overlay({ onClose, children }) {
  return (
    <div
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      style={{
        position:"fixed", inset:0, zIndex:200,
        background:"rgba(0,0,0,0.45)", backdropFilter:"blur(8px)",
        display:"flex", alignItems:"center", justifyContent:"center",
      }}
    >
      {children}
    </div>
  );
}

/* ── Modal shell ─────────────────────────────────────────────── */
export function ModalShell({ children }) {
  return (
    <div style={{
      background:"#fff", border:"1.5px solid rgba(0,0,0,0.08)",
      borderRadius:18, width:500, maxWidth:"92vw",
      boxShadow:"0 24px 60px rgba(0,0,0,0.16)", overflow:"hidden",
      animation:"slideUp 0.26s cubic-bezier(0.34,1.4,0.64,1) both",
    }}>
      {children}
    </div>
  );
}

/* ── Modal header ────────────────────────────────────────────── */
export function ModalHeader({ title, sub, danger }) {
  return (
    <div style={{
      padding:"22px 24px 16px",
      borderBottom:"1px solid rgba(0,0,0,0.07)",
      background: danger
        ? "linear-gradient(135deg,rgba(239,68,68,0.05),transparent)"
        : "linear-gradient(135deg,rgba(16,185,129,0.05),rgba(99,102,241,0.03))",
    }}>
      <h2 style={{
        fontFamily:"Lora,Georgia,serif", fontStyle:"italic",
        fontSize:"1.4rem", fontWeight:600, marginBottom:3,
        color: danger ? "#EF4444" : "#111827",
      }}>{title}</h2>
      <p style={{ fontSize:"0.74rem", color:"#9CA3AF" }}>{sub}</p>
    </div>
  );
}

/* ── Modal footer ────────────────────────────────────────────── */
export function ModalFooter({ left, children }) {
  return (
    <div style={{
      padding:"14px 24px 20px",
      display:"flex", alignItems:"center", justifyContent:"space-between",
      borderTop:"1px solid rgba(0,0,0,0.07)",
    }}>
      <div>{left}</div>
      <div style={{ display:"flex", gap:8 }}>{children}</div>
    </div>
  );
}

/* ── Label ───────────────────────────────────────────────────── */
export function Label({ children }) {
  return (
    <div style={{
      fontSize:"0.68rem", fontWeight:700, color:"#4B5563",
      letterSpacing:"0.04em", marginBottom:7,
    }}>{children}</div>
  );
}

/* ── Secret code input ───────────────────────────────────────── */
export function SecretInput({ value, onChange, show, toggleShow, placeholder, hasError }) {
  return (
    <div style={{ position:"relative", marginBottom:5 }}>
      <input
        type={show ? "text" : "password"}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          width:"100%", padding:"10px 38px 10px 13px",
          background:"#F4F6FA",
          border:`1.5px solid ${hasError ? "#EF4444" : "rgba(0,0,0,0.1)"}`,
          borderRadius:9, outline:"none",
          fontSize:"0.82rem", fontFamily:"JetBrains Mono,monospace",
          color:"#111827", letterSpacing:"0.06em", transition:"all 0.18s",
          boxShadow: hasError ? "0 0 0 3px rgba(239,68,68,0.1)" : "none",
        }}
        onFocus={(e) => {
          if (!hasError) e.currentTarget.style.borderColor = "#10B981";
          e.currentTarget.style.boxShadow = hasError
            ? "0 0 0 3px rgba(239,68,68,0.1)"
            : "0 0 0 3px rgba(16,185,129,0.1)";
          e.currentTarget.style.background = "#fff";
        }}
        onBlur={(e) => {
          if (!hasError) e.currentTarget.style.borderColor = "rgba(0,0,0,0.1)";
          e.currentTarget.style.boxShadow = hasError ? "0 0 0 3px rgba(239,68,68,0.1)" : "none";
          e.currentTarget.style.background = "#F4F6FA";
        }}
      />
      <button
        onClick={toggleShow}
        style={{
          position:"absolute", right:11, top:"50%", transform:"translateY(-50%)",
          background:"none", border:"none", cursor:"pointer",
          color:"#9CA3AF", fontSize:"0.9rem", lineHeight:1,
        }}
      >
        {show ? "🙈" : "👁"}
      </button>
    </div>
  );
}

/* ── Cancel button ───────────────────────────────────────────── */
export function CancelBtn({ onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding:"8px 16px", borderRadius:8,
        border:"1.5px solid rgba(0,0,0,0.1)", background:"none",
        color:"#4B5563", fontFamily:"Plus Jakarta Sans,sans-serif",
        fontSize:"0.78rem", fontWeight:600, cursor:"pointer",
      }}
    >
      Cancel
    </button>
  );
}

/* ── Submit button ───────────────────────────────────────────── */
export function SubmitBtn({ onClick, loading, label, danger }) {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      style={{
        padding:"8px 20px", borderRadius:8, border:"none", cursor: loading ? "not-allowed" : "pointer",
        background: danger
          ? "linear-gradient(135deg,#EF4444,#F43F5E)"
          : "linear-gradient(135deg,#10B981,#14B8A6)",
        color:"#fff", fontFamily:"Plus Jakarta Sans,sans-serif",
        fontSize:"0.8rem", fontWeight:700,
        opacity: loading ? 0.65 : 1, transition:"all 0.18s",
        boxShadow: danger ? "none" : "0 3px 12px rgba(16,185,129,0.3)",
      }}
    >
      {loading ? "..." : label}
    </button>
  );
}

/* ── Shared textarea style ───────────────────────────────────── */
export const taStyle = {
  width:"100%", resize:"none", background:"#F4F6FA",
  border:"1.5px solid rgba(0,0,0,0.1)", borderRadius:10,
  padding:"12px 14px", fontSize:"0.87rem",
  fontFamily:"Lora,Georgia,serif", fontStyle:"italic",
  color:"#111827", outline:"none", lineHeight:1.75,
  marginBottom:10, transition:"border-color 0.2s",
};