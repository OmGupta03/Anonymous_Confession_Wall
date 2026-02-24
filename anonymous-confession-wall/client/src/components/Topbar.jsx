import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import useAuthStore from "../store/authStore";
import { loginWithGoogle } from "../api/authApi";
import { toast } from "./Toast";

const TITLES = {
  "/":         "Home Feed",
  "/my-posts": "My Posts",
  "/saved":    "Saved",
  "/profile":  "My Profile",
};

export default function Topbar({ onSearch }) {
  const { isLoggedIn, logout } = useAuthStore();
  const location  = useLocation();
  const navigate  = useNavigate();
  const [q, setQ] = useState("");

  const title = TITLES[location.pathname] || "Home Feed";

  const handleSearch = (e) => { setQ(e.target.value); onSearch?.(e.target.value); };
  const clearSearch  = ()    => { setQ(""); onSearch?.(""); };

  const handleLogout = async () => {
    await logout();
    toast.info("Signed out 👋");
    navigate("/");
  };

  return (
    <header style={{
      position:"sticky", top:0, zIndex:50, height:57,
      background:"rgba(255,255,255,0.97)", backdropFilter:"blur(20px)",
      borderBottom:"1px solid rgba(0,0,0,0.07)",
      padding:"0 22px", display:"flex", alignItems:"center", gap:12,
      boxShadow:"0 1px 0 rgba(0,0,0,0.05)",
    }}>

      {/* Page title */}
      <span style={{
        fontFamily:"Lora,Georgia,serif", fontSize:"0.95rem", fontStyle:"italic",
        color:"#111827", whiteSpace:"nowrap", flexShrink:0, fontWeight:600,
      }}>{title}</span>

      {/* Search */}
      <div style={{
        flex:1, display:"flex", alignItems:"center", gap:8,
        background:"#F2F4F8", border:"1.5px solid rgba(0,0,0,0.09)",
        borderRadius:99, padding:"8px 16px", margin:"0 10px",
        transition:"all 0.2s",
      }}
        onFocus={(e) => { e.currentTarget.style.borderColor="#10B981"; e.currentTarget.style.background="#fff"; e.currentTarget.style.boxShadow="0 0 0 3px rgba(16,185,129,0.1)"; }}
        onBlur={(e)  => { e.currentTarget.style.borderColor="rgba(0,0,0,0.09)"; e.currentTarget.style.background="#F2F4F8"; e.currentTarget.style.boxShadow="none"; }}
      >
        <svg width="14" height="14" fill="none" stroke="#9CA3AF" viewBox="0 0 24 24" style={{ flexShrink:0 }}>
          <circle cx="11" cy="11" r="8"/>
          <path strokeLinecap="round" d="M21 21l-4.35-4.35"/>
        </svg>
        <input
          type="text" value={q} onChange={handleSearch}
          placeholder="Search confessions, moods..."
          style={{
            background:"none", border:"none", outline:"none",
            fontFamily:"Plus Jakarta Sans,sans-serif", fontSize:"0.8rem",
            color:"#111827", flex:1, minWidth:0,
          }}
        />
        {q && (
          <button onClick={clearSearch} style={{ background:"none", border:"none", cursor:"pointer", color:"#9CA3AF", fontSize:"1.1rem", lineHeight:1, flexShrink:0 }}>×</button>
        )}
      </div>

      {/* Streak */}
      {isLoggedIn && (
        <div style={{
          display:"flex", alignItems:"center", gap:5,
          background:"rgba(245,158,11,0.1)", border:"1.5px solid rgba(245,158,11,0.25)",
          borderRadius:99, padding:"5px 11px",
          fontSize:"0.68rem", fontWeight:700, color:"#D97706",
          fontFamily:"JetBrains Mono,monospace", flexShrink:0,
        }}>🔥 streak</div>
      )}

      {/* ── Sign in — exact Google button style ── */}
      {!isLoggedIn ? (
        <button
          onClick={loginWithGoogle}
          style={{
            display:"flex", alignItems:"center", gap:10,
            padding:"8px 16px 8px 10px", borderRadius:8,
            background:"#fff", border:"1px solid #dadce0",
            cursor:"pointer", flexShrink:0, whiteSpace:"nowrap",
            boxShadow:"0 1px 2px rgba(60,64,67,0.10)",
            transition:"box-shadow 0.18s, background 0.18s",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background="#f8f9fa"; e.currentTarget.style.boxShadow="0 2px 8px rgba(60,64,67,0.18)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background="#fff"; e.currentTarget.style.boxShadow="0 1px 2px rgba(60,64,67,0.10)"; }}
        >
          {/* Google G */}
          <svg width="18" height="18" viewBox="0 0 24 24" style={{ flexShrink:0 }}>
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          <span style={{ fontFamily:"Plus Jakarta Sans,sans-serif", fontSize:"0.82rem", fontWeight:600, color:"#3c4043" }}>
            Sign in
          </span>
        </button>
      ) : (
        <button
          onClick={handleLogout}
          style={{
            display:"flex", alignItems:"center", gap:6, padding:"8px 14px",
            borderRadius:8, background:"rgba(239,68,68,0.06)",
            border:"1.5px solid rgba(239,68,68,0.2)", color:"#EF4444",
            fontFamily:"Plus Jakarta Sans,sans-serif", fontSize:"0.76rem",
            fontWeight:600, cursor:"pointer", flexShrink:0, transition:"all 0.18s",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background="rgba(239,68,68,0.12)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background="rgba(239,68,68,0.06)"; }}
        >
          Sign out
        </button>
      )}
    </header>
  );
}