import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import useAuthStore from "../store/authStore";
import { loginWithGoogle } from "../api/authApi";

const NAV = [
  { to:"/",         icon:"🏠", label:"Home Feed" },
  { to:"/my-posts", icon:"📝", label:"My Posts"  },
];
const YOU = [
  { to:"/profile", icon:"👤", label:"My Profile" },
  { to:"/saved",   icon:"🔖", label:"Saved"       },
];
const MOODS = ["😔","😤","😐","🥰","😰"];

export default function Sidebar({ onPost }) {
  const { user, isLoggedIn } = useAuthStore();
  const navigate = useNavigate();
  const [mood, setMood] = useState(2);

  const handlePost = () => { if (!isLoggedIn) { loginWithGoogle(); return; } onPost(); };

  return (
    <aside style={{
      width:"var(--sidebar)", background:"#fff",
      borderRight:"1px solid rgba(0,0,0,0.07)",
      position:"fixed", top:0, left:0, bottom:0, zIndex:100,
      display:"flex", flexDirection:"column", padding:"20px 12px",
      boxShadow:"2px 0 12px rgba(0,0,0,0.04)",
    }}>

      {/* Logo */}
      <div style={{ padding:"6px 10px", marginBottom:24 }}>
        <span style={{
          fontFamily:"Lora,Georgia,serif", fontSize:"1rem", fontWeight:600,
          fontStyle:"italic", lineHeight:1.3, color:"#111827", display:"block",
        }}>
          Anonymous<br/>
          <span style={{
            background:"linear-gradient(135deg,#10B981,#14B8A6)",
            WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent",
          }}>Confession Wall</span>
        </span>
        <span style={{
          fontSize:"0.56rem", letterSpacing:"0.14em", textTransform:"uppercase",
          color:"#9CA3AF", fontWeight:500, marginTop:3, display:"block",
        }}>say it · be heard</span>
      </div>

      {/* Explore */}
      <Section label="Explore" />
      {NAV.map((n) => <NavItem key={n.to} {...n} />)}

      {/* You */}
      <Section label="You" />
      {YOU.map((n) => <NavItem key={n.to} {...n} />)}

      {/* Mood widget */}
      <div style={{ margin:"16px 0" }}>
        <div style={{
          padding:11, background:"#F4F6FA",
          borderRadius:12, border:"1px solid rgba(0,0,0,0.07)",
        }}>
          <div style={{ fontSize:"0.62rem", color:"#9CA3AF", marginBottom:8, fontWeight:500 }}>
            How are you feeling?
          </div>
          <div style={{ display:"flex", gap:5 }}>
            {MOODS.map((m, i) => (
              <button
                key={i} onClick={() => setMood(i)}
                style={{
                  width:30, height:30, borderRadius:"50%", cursor:"pointer",
                  background: mood===i ? "rgba(16,185,129,0.12)" : "#fff",
                  border:`1.5px solid ${mood===i ? "#10B981" : "rgba(0,0,0,0.1)"}`,
                  display:"flex", alignItems:"center", justifyContent:"center",
                  fontSize:"0.82rem",
                  transform: mood===i ? "scale(1.12)" : "scale(1)",
                  transition:"all 0.18s",
                }}
              >{m}</button>
            ))}
          </div>
        </div>
      </div>

      {/* Post CTA */}
      <button
        onClick={handlePost}
        style={{
          marginTop:"auto", marginBottom:12,
          background:"linear-gradient(135deg,#10B981,#14B8A6)",
          border:"none", cursor:"pointer",
          padding:"12px 14px", borderRadius:11,
          color:"#fff", fontFamily:"Plus Jakarta Sans,sans-serif",
          fontSize:"0.82rem", fontWeight:700,
          width:"100%", display:"flex", alignItems:"center",
          justifyContent:"center", gap:8,
          boxShadow:"0 4px 18px rgba(16,185,129,0.3)",
          transition:"all 0.2s",
        }}
        onMouseEnter={(e) => { e.currentTarget.style.transform="translateY(-2px)"; e.currentTarget.style.boxShadow="0 8px 26px rgba(16,185,129,0.4)"; }}
        onMouseLeave={(e) => { e.currentTarget.style.transform="translateY(0)"; e.currentTarget.style.boxShadow="0 4px 18px rgba(16,185,129,0.3)"; }}
      >
        ✦ Drop a Confession
      </button>

      {/* Profile row */}
      <div
        onClick={() => navigate("/profile")}
        style={{
          display:"flex", alignItems:"center", gap:9, padding:9,
          borderRadius:10, cursor:"pointer",
          border:"1.5px solid rgba(0,0,0,0.07)", transition:"background 0.15s",
        }}
        onMouseEnter={(e) => { e.currentTarget.style.background="#F4F6FA"; }}
        onMouseLeave={(e) => { e.currentTarget.style.background="transparent"; }}
      >
        <div style={{
          width:32, height:32, borderRadius:"50%", flexShrink:0,
          background:"linear-gradient(135deg,#10B981,#14B8A6)",
          display:"flex", alignItems:"center", justifyContent:"center",
          fontSize:"0.76rem", fontWeight:700, color:"#fff", position:"relative",
        }}>
          {isLoggedIn ? (user?.name?.[0]?.toUpperCase() || "A") : "👤"}
          {isLoggedIn && (
            <div style={{
              position:"absolute", bottom:0, right:0,
              width:8, height:8, borderRadius:"50%",
              background:"#22C55E", border:"2px solid #fff",
            }} />
          )}
        </div>
        <div>
          <strong style={{ display:"block", fontSize:"0.75rem", fontWeight:700, color:"#111827" }}>
            My Profile
          </strong>
          <span style={{ fontSize:"0.63rem", color:"#9CA3AF" }}>
            {isLoggedIn ? "Anon · logged in" : "Click to view"}
          </span>
        </div>
      </div>
    </aside>
  );
}

function Section({ label }) {
  return (
    <div style={{
      fontSize:"0.58rem", fontWeight:700, letterSpacing:"0.12em",
      textTransform:"uppercase", color:"#9CA3AF",
      padding:"0 10px", marginBottom:4, marginTop:16,
    }}>{label}</div>
  );
}

function NavItem({ to, icon, label }) {
  return (
    <NavLink
      to={to}
      end={to === "/"}
      style={({ isActive }) => ({
        display:"flex", alignItems:"center", gap:9,
        padding:"9px 10px", borderRadius:9,
        fontSize:"0.8rem", fontWeight:500,
        color: isActive ? "#059669" : "#4B5563",
        background: isActive ? "rgba(16,185,129,0.09)" : "none",
        textDecoration:"none", marginBottom:2, transition:"all 0.14s",
      })}
    >
      <span style={{ fontSize:"0.9rem", width:17, textAlign:"center", flexShrink:0 }}>{icon}</span>
      {label}
    </NavLink>
  );
}