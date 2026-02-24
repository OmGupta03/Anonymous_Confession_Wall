import { useEffect } from "react";
import { useOutletContext } from "react-router-dom";
import useConfessionStore from "../store/confessionStore";
import useAuthStore from "../store/authStore";
import { loginWithGoogle } from "../api/authApi";
import ConfessionCard from "../components/ConfessionCard";

function SkeletonCard() {
  const s = { background:"linear-gradient(90deg,#F2F4F8 25%,#E8ECF2 50%,#F2F4F8 75%)", backgroundSize:"200% 100%", animation:"shimmer 1.4s infinite", borderRadius:6 };
  return (
    <div style={{ background:"#fff", border:"1.5px solid rgba(0,0,0,0.07)", borderRadius:14, padding:"18px 18px 14px 22px", marginBottom:12, boxShadow:"0 1px 3px rgba(0,0,0,0.05)" }}>
      <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:14 }}>
        <div style={{ ...s, width:36, height:36, borderRadius:"50%" }} />
        <div><div style={{ ...s, width:65, height:10, marginBottom:5 }} /><div style={{ ...s, width:45, height:8 }} /></div>
        <div style={{ ...s, width:60, height:22, borderRadius:99, marginLeft:"auto" }} />
      </div>
      <div style={{ ...s, width:"100%", height:13, marginBottom:7 }} />
      <div style={{ ...s, width:"85%",  height:13, marginBottom:7 }} />
      <div style={{ ...s, width:"70%",  height:13, marginBottom:16 }} />
      <div style={{ display:"flex", gap:6 }}>
        {[0,1,2].map(i=><div key={i} style={{ ...s, width:58, height:30, borderRadius:99 }} />)}
      </div>
    </div>
  );
}

export default function Home() {
  const { search }                              = useOutletContext() || {};
  const { confessions, loading, error, loadAll } = useConfessionStore();
  const { isLoggedIn } = useAuthStore();

  useEffect(() => { loadAll(); }, []);

  const q        = (search||"").trim().toLowerCase();
  const filtered = q
    ? confessions.filter((c) =>
        c.content?.toLowerCase().includes(q) ||
        c.mood?.toLowerCase().includes(q)    ||
        c.anonymousId?.toLowerCase().includes(q)
      )
    : confessions;

  return (
    <div style={{ width:"100%" }}>
      <style>{`@keyframes shimmer{0%{background-position:200% 0}100%{background-position:-200% 0}}`}</style>

      {/* Tab bar */}
      <div style={{ display:"flex", justifyContent:"center", marginBottom:22, paddingBottom:1, borderBottom:"1px solid rgba(0,0,0,0.07)" }}>
        <div style={{ position:"relative", padding:"8px 36px" }}>
          <span style={{ fontSize:"0.82rem", fontWeight:600, color:"#059669", fontFamily:"Plus Jakarta Sans,sans-serif" }}>✦ For You</span>
          <div style={{ position:"absolute", bottom:-1, left:"12%", right:"12%", height:2.5, borderRadius:99, background:"linear-gradient(90deg,#10B981,#14B8A6)" }} />
        </div>
      </div>

      {/* Loading */}
      {loading && [1,2,3].map(i=><SkeletonCard key={i} />)}

      {/* Error */}
      {!loading && error && (
        <div style={{ background:"rgba(239,68,68,0.06)", border:"1.5px solid rgba(239,68,68,0.2)", borderRadius:12, padding:"14px 18px", marginBottom:16, fontSize:"0.8rem", color:"#EF4444", display:"flex", gap:8 }}>
          ⚠️ {error} — <button onClick={loadAll} style={{ background:"none", border:"none", color:"#EF4444", fontWeight:700, cursor:"pointer", textDecoration:"underline" }}>Retry</button>
        </div>
      )}

      {/* Cards - only show when logged in */}
      {!loading && isLoggedIn && filtered.map((c,i) => <ConfessionCard key={c._id} confession={c} showActions={false} animIndex={i} />)}
      
      {/* Not logged in - show sign in prompt */}
      {!loading && !isLoggedIn && !error && (
        <NotLoggedIn />
      )}
    </div>
  );
}

function Empty({ icon, title, sub }) {
  return (
    <div style={{ textAlign:"center", padding:"60px 20px" }}>
      <div style={{ fontSize:"2.6rem", marginBottom:12 }}>{icon}</div>
      <p style={{ fontSize:"0.9rem", color:"#4B5563", fontWeight:600, marginBottom:5 }}>{title}</p>
      <p style={{ fontSize:"0.76rem", color:"#9CA3AF" }}>{sub}</p>
    </div>
  );
}

function NotLoggedIn() {
  return (
    <div style={{ 
      textAlign:"center", 
      padding:"50px 20px",
      background:"linear-gradient(135deg,rgba(16,185,129,0.04),rgba(99,102,241,0.04))",
      border:"1.5px solid rgba(16,185,129,0.15)",
      borderRadius:16,
      marginTop:20,
    }}>
      <div style={{ fontSize:"2.8rem", marginBottom:16 }}>🔐</div>
      <h3 style={{ fontSize:"1rem", fontWeight:700, color:"#111827", marginBottom:8, fontFamily:"var(--fw-head)" }}>
        Sign in to View Confessions
      </h3>
      <p style={{ fontSize:"0.82rem", color:"#6B7280", marginBottom:20, lineHeight:1.6 }}>
        The community is sharing anonymously.<br/>Sign in to see what they're saying.
      </p>
      <button
        onClick={() => loginWithGoogle()}
        style={{
          display:"inline-flex",
          alignItems:"center",
          gap:10,
          padding:"12px 28px",
          background:"linear-gradient(135deg,#10B981,#14B8A6)",
          border:"none",
          borderRadius:11,
          color:"#fff",
          fontSize:"0.85rem",
          fontWeight:700,
          cursor:"pointer",
          boxShadow:"0 4px 18px rgba(16,185,129,0.3)",
          transition:"all 0.2s",
        }}
        onMouseEnter={(e) => { e.currentTarget.style.transform="translateY(-2px)"; e.currentTarget.style.boxShadow="0 8px 26px rgba(16,185,129,0.4)"; }}
        onMouseLeave={(e) => { e.currentTarget.style.transform="translateY(0)"; e.currentTarget.style.boxShadow="0 4px 18px rgba(16,185,129,0.3)"; }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24">
          <path fill="#fff" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
          <path fill="#fff" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
          <path fill="#fff" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
          <path fill="#fff" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
        </svg>
        Sign in with Google
      </button>
      <p style={{ fontSize:"0.68rem", color:"#9CA3AF", marginTop:16 }}>
        Your identity stays completely anonymous • No data shared
      </p>
    </div>
  );
}
