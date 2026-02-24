import { useEffect, useState } from "react";
import useAuthStore from "../store/authStore";
import useConfessionStore from "../store/confessionStore";
import { loginWithGoogle } from "../api/authApi";
import ConfessionCard from "../components/ConfessionCard";
import EditModal from "../components/modals/EditModal";
import DeleteModal from "../components/modals/DeleteModal";

export default function Profile() {
  const { user, isLoggedIn, loading: authLoading, logout } = useAuthStore();
  const { myPosts, saved, loadMine, loadSaved }             = useConfessionStore();
  const [editTarget,   setEditTarget]                       = useState(null);
  const [deleteTarget, setDeleteTarget]                     = useState(null);
  const [loading,      setLoading]                          = useState(false);

  useEffect(() => {
    if (!isLoggedIn || authLoading) return;
    setLoading(true);
    Promise.all([loadMine(), loadSaved()]).finally(() => setLoading(false));
  }, [isLoggedIn, authLoading]);

  const totalEchoes = myPosts.reduce((a,c) => a+(c.reactions?.like||0)+(c.reactions?.love||0), 0);

  return (
    <div style={{ maxWidth:680, margin:"0 auto", paddingTop:8 }}>

      {/* Hero */}
      <div style={{ background:"linear-gradient(135deg,rgba(16,185,129,0.07),rgba(99,102,241,0.04))", border:"1.5px solid rgba(16,185,129,0.18)", borderRadius:16, padding:"22px", marginBottom:14, display:"flex", alignItems:"center", gap:18 }}>
        <div style={{ position:"relative", flexShrink:0 }}>
          <div style={{ width:66, height:66, borderRadius:"50%", background:"linear-gradient(135deg,#10B981,#14B8A6)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.6rem", fontWeight:700, color:"#fff", boxShadow:"0 4px 16px rgba(16,185,129,0.3)" }}>
            {isLoggedIn ? (user?.name?.[0]?.toUpperCase()||"A") : "👤"}
          </div>
          {isLoggedIn && <div style={{ position:"absolute", bottom:2, right:2, width:14, height:14, borderRadius:"50%", background:"#22C55E", border:"2.5px solid #fff" }} />}
        </div>
        <div>
          <h2 style={{ fontFamily:"Lora,Georgia,serif", fontStyle:"italic", fontSize:"1.25rem", color:"#111827", fontWeight:600, marginBottom:3 }}>
            {isLoggedIn ? "Anonymous" : "My Profile"}
          </h2>
          <p style={{ fontSize:"0.73rem", color:"#9CA3AF", marginBottom: isLoggedIn ? 9 : 0 }}>
            {isLoggedIn ? "Signed in via Google · fully anonymous on the wall" : "Sign in to access your full profile"}
          </p>
          {isLoggedIn && (
            <div style={{ display:"flex", gap:5 }}>
              <Badge bg="rgba(16,185,129,0.1)" c="#059669">Overthinker 💭</Badge>
              <Badge bg="rgba(99,102,241,0.1)"  c="#6366F1">Empath 🤍</Badge>
            </div>
          )}
        </div>
      </div>

      {/* Stats */}
      {isLoggedIn && !loading && (
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10, marginBottom:18 }}>
          <Stat label="Confessions" value={myPosts.length} />
          <Stat label="Echoes"      value={totalEchoes}    />
          <Stat label="Saved"       value={saved.length}   />
        </div>
      )}

      {/* My Confessions */}
      {isLoggedIn && (
        <div style={{ marginBottom:18 }}>
          <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:14 }}>
            <h3 style={{ fontSize:"0.82rem", fontWeight:700, color:"#111827" }}>My Confessions</h3>
            <span style={{ background:"#10B981", color:"#fff", fontSize:"0.6rem", padding:"2px 8px", borderRadius:99, fontWeight:700 }}>{myPosts.length}</span>
          </div>
          {loading && <div style={{ textAlign:"center", padding:"30px", color:"#9CA3AF", fontSize:"0.8rem" }}>⏳ Loading...</div>}
          {!loading && myPosts.length === 0 && <div style={{ textAlign:"center", padding:"30px 20px" }}><div style={{ fontSize:"2rem", marginBottom:8 }}>📝</div><p style={{ fontSize:"0.8rem", color:"#9CA3AF" }}>No confessions yet.</p></div>}
          {!loading && myPosts.map((c,i) => <ConfessionCard key={c._id} confession={c} showActions={true} onEdit={setEditTarget} onDelete={setDeleteTarget} animIndex={i} />)}
        </div>
      )}

      {/* Account */}
      <div style={{ background:"#fff", border:"1.5px solid rgba(0,0,0,0.07)", borderRadius:14, padding:"18px 20px", boxShadow:"0 1px 3px rgba(0,0,0,0.05)" }}>
        {isLoggedIn ? (
          <>
            <h3 style={secTitle}>Account</h3>
            <p style={secSub}>Signed in via Google · your identity is completely anonymous on the wall.</p>
            <button onClick={logout} style={logoutBtn} onMouseEnter={(e)=>{e.currentTarget.style.background="rgba(239,68,68,0.12)";}} onMouseLeave={(e)=>{e.currentTarget.style.background="rgba(239,68,68,0.06)";}}>
              Sign Out
            </button>
          </>
        ) : (
          <>
            <h3 style={secTitle}>Sign In</h3>
            <p style={secSub}>Login with Google to post, track your posts, and bookmark others. You remain fully anonymous.</p>
            <button onClick={loginWithGoogle} style={googleBtn} onMouseEnter={(e)=>{e.currentTarget.style.transform="translateY(-1px)";e.currentTarget.style.boxShadow="0 4px 16px rgba(0,0,0,0.1)";}} onMouseLeave={(e)=>{e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="0 1px 3px rgba(0,0,0,0.06)";}}>
              <svg width="16" height="16" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
              Continue with Google
            </button>
          </>
        )}
      </div>

      {editTarget   && <EditModal   confession={editTarget}   onClose={() => setEditTarget(null)}   />}
      {deleteTarget && <DeleteModal confession={deleteTarget} onClose={() => setDeleteTarget(null)} />}
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div style={{ background:"#fff", border:"1.5px solid rgba(0,0,0,0.07)", borderRadius:12, padding:14, textAlign:"center" }}>
      <strong style={{ display:"block", fontFamily:"Lora,Georgia,serif", fontSize:"1.4rem", color:"#111827" }}>{value}</strong>
      <span style={{ fontSize:"0.65rem", color:"#9CA3AF", fontWeight:500 }}>{label}</span>
    </div>
  );
}

function Badge({ children, bg, c }) {
  return <span style={{ fontSize:"0.66rem", padding:"3px 9px", borderRadius:99, fontWeight:600, background:bg, color:c }}>{children}</span>;
}

const secTitle  = { fontSize:"0.82rem", fontWeight:700, color:"#111827", marginBottom:4, fontFamily:"Plus Jakarta Sans,sans-serif" };
const secSub    = { fontSize:"0.72rem", color:"#9CA3AF", marginBottom:14, lineHeight:1.55 };
const logoutBtn = { width:"100%", display:"flex", alignItems:"center", justifyContent:"center", gap:7, padding:11, borderRadius:9, background:"rgba(239,68,68,0.06)", border:"1.5px solid rgba(239,68,68,0.2)", color:"#EF4444", fontFamily:"Plus Jakarta Sans,sans-serif", fontSize:"0.8rem", fontWeight:700, cursor:"pointer", transition:"background 0.2s" };
const googleBtn = { width:"100%", display:"flex", alignItems:"center", justifyContent:"center", gap:8, padding:11, borderRadius:9, background:"#fff", border:"1.5px solid rgba(0,0,0,0.12)", fontFamily:"Plus Jakarta Sans,sans-serif", fontSize:"0.8rem", fontWeight:700, cursor:"pointer", boxShadow:"0 1px 3px rgba(0,0,0,0.06)", transition:"all 0.2s", color:"#111" };