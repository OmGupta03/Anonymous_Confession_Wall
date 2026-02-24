import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuthStore from "../store/authStore";
import useConfessionStore from "../store/confessionStore";
import ConfessionCard from "../components/ConfessionCard";

export default function Saved() {
  const { isLoggedIn, loading: authLoading } = useAuthStore();
  const { saved, loadSaved }                 = useConfessionStore();
  const navigate                             = useNavigate();
  const [loading, setLoading]                = useState(false);

  useEffect(() => {
    if (!isLoggedIn || authLoading) return;
    setLoading(true);
    loadSaved().finally(() => setLoading(false));
  }, [isLoggedIn, authLoading]);

  if (!authLoading && !isLoggedIn) {
    return (
      <div style={{ textAlign:"center", padding:"70px 20px" }}>
        <div style={{ fontSize:"2.8rem", marginBottom:14 }}>🔖</div>
        <p style={{ fontSize:"0.9rem", color:"#4B5563", fontWeight:600, marginBottom:6 }}>Sign in to see saved posts</p>
        <p style={{ fontSize:"0.76rem", color:"#9CA3AF", marginBottom:22 }}>Tap 🏷️ on any confession to bookmark it.</p>
        <button onClick={() => navigate("/")} style={backBtn}>← Back to Feed</button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth:680, margin:"0 auto" }}>
      <h2 style={pageTitle}>Saved 🔖</h2>
      <p style={pageSub}>Your bookmarked confessions.</p>

      {loading && <div style={{ textAlign:"center", padding:"40px", color:"#9CA3AF", fontSize:"0.8rem" }}>⏳ Loading...</div>}

      {!loading && saved.length === 0 && (
        <div style={{ textAlign:"center", padding:"60px 20px" }}>
          <div style={{ fontSize:"2.5rem", marginBottom:12 }}>🔖</div>
          <p style={{ fontSize:"0.88rem", color:"#4B5563", fontWeight:600 }}>Nothing saved yet</p>
          <p style={{ fontSize:"0.76rem", color:"#9CA3AF", marginTop:4 }}>Tap 🏷️ on any confession to save it here.</p>
        </div>
      )}

      {!loading && saved.map((c,i) => <ConfessionCard key={c._id} confession={c} showActions={false} animIndex={i} />)}
    </div>
  );
}

const pageTitle = { fontFamily:"Lora,Georgia,serif", fontStyle:"italic", fontSize:"1.4rem", color:"#111827", marginBottom:4, fontWeight:600 };
const pageSub   = { fontSize:"0.76rem", color:"#9CA3AF", marginBottom:22 };
const backBtn   = { padding:"10px 22px", borderRadius:9, background:"linear-gradient(135deg,#10B981,#14B8A6)", border:"none", color:"#fff", fontFamily:"Plus Jakarta Sans,sans-serif", fontSize:"0.8rem", fontWeight:700, cursor:"pointer" };