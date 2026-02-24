import { useState } from "react";
import useAuthStore from "../store/authStore";
import useConfessionStore from "../store/confessionStore";
import { toast } from "./Toast";

const MOOD_MAP = {
  Love:    { bar:"#F43F5E", bg:"rgba(244,63,94,0.08)",   text:"#E11D48", border:"rgba(244,63,94,0.2)"   },
  Anxiety: { bar:"#6366F1", bg:"rgba(99,102,241,0.08)",  text:"#4F46E5", border:"rgba(99,102,241,0.2)"  },
  Funny:   { bar:"#F59E0B", bg:"rgba(245,158,11,0.08)",  text:"#B45309", border:"rgba(245,158,11,0.2)"  },
  Regret:  { bar:"#14B8A6", bg:"rgba(20,184,166,0.08)",  text:"#0D9488", border:"rgba(20,184,166,0.2)"  },
  Heavy:   { bar:"#6B7280", bg:"rgba(107,114,128,0.10)", text:"#374151", border:"rgba(107,114,128,0.2)" },
};

const AV = [
  "linear-gradient(135deg,#10B981,#14B8A6)",
  "linear-gradient(135deg,#6366F1,#8B5CF6)",
  "linear-gradient(135deg,#F59E0B,#F97316)",
  "linear-gradient(135deg,#F43F5E,#EC4899)",
  "linear-gradient(135deg,#3B82F6,#6366F1)",
];
const avGrad = (id="") => { const n=parseInt((id||"").replace(/\D/g,""))||0; return AV[n%AV.length]; };

function ago(iso) {
  if (!iso) return "";
  const s=(Date.now()-new Date(iso))/1000;
  if (s<60)    return "just now";
  if (s<3600)  return `${Math.floor(s/60)}m ago`;
  if (s<86400) return `${Math.floor(s/3600)}h ago`;
  return `${Math.floor(s/86400)}d ago`;
}

// ONLY these 3 — match backend exactly
const BTNS = [
  { type:"like",  emoji:"👍" },
  { type:"love",  emoji:"❤️" },
  { type:"laugh", emoji:"😂" },
];

export default function ConfessionCard({ confession, showActions=false, onEdit, onDelete, animIndex=0 }) {
  const { user }                  = useAuthStore();
  const { react, toggleSavePost } = useConfessionStore();

  // Always treat reactions as object
  const rawR = confession?.reactions;
  const initR = (!rawR || Array.isArray(rawR))
    ? { like:0, love:0, laugh:0 }
    : { like:Number(rawR.like||0), love:Number(rawR.love||0), laugh:Number(rawR.laugh||0) };

  const [reactions, setReactions] = useState(initR);
  const [clicked,   setClicked]   = useState({});
  const [hovered,   setHovered]   = useState(false);

  const mood = confession?.mood || "Anxiety";
  const mc   = MOOD_MAP[mood] || MOOD_MAP.Anxiety;

  const isSaved = user?._id && Array.isArray(confession?.savedBy)
    ? confession.savedBy.includes(user._id) : false;

  const echoCount = (reactions.like||0)+(reactions.love||0);

  const handleReact = async (type) => {
    const was = clicked[type];
    const d   = was ? -1 : 1;
    setClicked((p)   => ({ ...p, [type]: !was }));
    setReactions((p) => ({ ...p, [type]: Math.max(0,(p[type]||0)+d) }));
    try { await react(confession._id, type); }
    catch {
      setClicked((p)   => ({ ...p, [type]: was }));
      setReactions((p) => ({ ...p, [type]: Math.max(0,(p[type]||0)-d) }));
      toast.err("Reaction failed");
    }
  };

  const handleSave = async () => {
    if (!user) { toast.info("Sign in to save posts"); return; }
    try { await toggleSavePost(confession._id, user._id); toast.ok(isSaved?"Removed":"Saved! 🔖"); }
    catch { toast.err("Could not save"); }
  };

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background:"#fff",
        border:`1.5px solid ${hovered?"rgba(0,0,0,0.12)":"rgba(0,0,0,0.07)"}`,
        borderRadius:14, padding:"18px 18px 14px 22px", marginBottom:12,
        position:"relative", overflow:"hidden",
        transition:"transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease",
        transform: hovered?"translateY(-2px)":"translateY(0)",
        boxShadow: hovered
          ? "0 8px 28px rgba(0,0,0,0.10)"
          : "0 1px 3px rgba(0,0,0,0.06),0 4px 14px rgba(0,0,0,0.04)",
        animation:`fadeUp 0.36s ${animIndex*0.055}s ease both`,
      }}
    >
      {/* Mood bar */}
      <div style={{ position:"absolute", top:0, left:0, bottom:0, width:4, borderRadius:"4px 0 0 4px", background:`linear-gradient(180deg,${mc.bar} 0%,transparent 110%)` }} />

      {/* Header */}
      <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:12 }}>
        <div style={{
          width:36, height:36, borderRadius:"50%", flexShrink:0,
          background:avGrad(confession?.anonymousId),
          display:"flex", alignItems:"center", justifyContent:"center",
          fontSize:"0.72rem", fontWeight:700, color:"#fff",
          boxShadow:"0 2px 8px rgba(0,0,0,0.13)", userSelect:"none",
        }}>
          {(confession?.anonymousId||"#00").slice(1,3)}
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:1 }}>
          <span style={{ fontSize:"0.72rem", fontWeight:700, color:"#111827", fontFamily:"JetBrains Mono,monospace" }}>
            {confession?.anonymousId||"#0000"}
          </span>
          <span style={{ fontSize:"0.61rem", color:"#9CA3AF" }}>{ago(confession?.createdAt)}</span>
        </div>
        <span style={{
          marginLeft:"auto", flexShrink:0,
          fontSize:"0.6rem", fontWeight:700, letterSpacing:"0.08em", textTransform:"uppercase",
          padding:"3px 10px", borderRadius:99,
          background:mc.bg, color:mc.text, border:`1px solid ${mc.border}`,
        }}>{mood}</span>
      </div>

      {/* Content */}
      <div style={{
        fontFamily:"Lora,Georgia,serif", fontStyle:"italic",
        fontSize:"0.92rem", lineHeight:1.85, color:"#4B5563",
        marginBottom:10, paddingLeft:12,
        borderLeft:`2px solid ${mc.bar}33`,
      }}>
        "{confession?.content}"
      </div>

      {/* Echo count */}
      {echoCount>0 && (
        <div style={{ display:"flex", alignItems:"center", gap:5, marginBottom:10, fontSize:"0.67rem", fontWeight:600, color:"#059669", fontFamily:"JetBrains Mono,monospace" }}>
          <span style={{ fontSize:"0.55rem" }}>✦</span>
          {echoCount.toLocaleString()} {echoCount===1?"person":"people"} felt this
        </div>
      )}

      {/* Reactions + save */}
      <div style={{ display:"flex", alignItems:"center", gap:6, flexWrap:"wrap" }}>
        {BTNS.map(({ type, emoji }) => {
          const count  = reactions[type]||0;
          const active = !!clicked[type];
          return (
            <button key={type} onClick={() => handleReact(type)} style={{
              display:"flex", alignItems:"center", gap:5,
              padding:"5px 12px", borderRadius:99, cursor:"pointer",
              border:`1.5px solid ${active?mc.border:"rgba(0,0,0,0.08)"}`,
              background: active?mc.bg:"#F2F4F8",
              color: active?mc.text:"#4B5563",
              fontFamily:"JetBrains Mono,monospace", fontSize:"0.74rem", fontWeight:600,
              transition:"all 0.14s ease", userSelect:"none",
            }}
              onMouseEnter={(e) => { e.currentTarget.style.transform="scale(1.05)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform="scale(1)"; }}
            >
              <span style={{ lineHeight:1, fontSize:"0.88rem" }}>{emoji}</span>
              <span>{count>=1000?(count/1000).toFixed(1)+"k":count}</span>
            </button>
          );
        })}

        <div style={{ flex:1 }} />

        <button onClick={handleSave} title={isSaved?"Remove":"Save"} style={{
          width:32, height:32, borderRadius:8, flexShrink:0,
          display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1rem",
          background: isSaved?"rgba(245,158,11,0.1)":"transparent",
          border: isSaved?"1.5px solid rgba(245,158,11,0.4)":"1.5px solid rgba(0,0,0,0.08)",
          color: isSaved?"#D97706":"#9CA3AF", cursor:"pointer", transition:"all 0.18s ease",
        }}
          onMouseEnter={(e) => { e.currentTarget.style.background="rgba(245,158,11,0.1)"; e.currentTarget.style.borderColor="rgba(245,158,11,0.4)"; e.currentTarget.style.color="#D97706"; e.currentTarget.style.transform="scale(1.1)"; }}
          onMouseLeave={(e) => { if (!isSaved) { e.currentTarget.style.background="transparent"; e.currentTarget.style.borderColor="rgba(0,0,0,0.08)"; e.currentTarget.style.color="#9CA3AF"; } e.currentTarget.style.transform="scale(1)"; }}
        >
          {isSaved?"🔖":"🏷️"}
        </button>
      </div>

      {/* Edit/Delete */}
      {showActions && (
        <div style={{ display:"flex", alignItems:"center", gap:6, marginTop:12, paddingTop:12, borderTop:"1px solid rgba(0,0,0,0.07)" }}>
          <span style={{ flex:1, fontSize:"0.63rem", fontWeight:600, color:"#059669", fontFamily:"JetBrains Mono,monospace" }}>✦ Your confession</span>
          <Btn label="✎ Edit"    onClick={() => onEdit?.(confession)}   hbg="rgba(16,185,129,0.08)" hc="#059669" hb="rgba(16,185,129,0.3)" />
          <Btn label="🗑 Delete" onClick={() => onDelete?.(confession)} hbg="rgba(239,68,68,0.08)"  hc="#EF4444" hb="rgba(239,68,68,0.3)"  />
        </div>
      )}
    </div>
  );
}

function Btn({ label, onClick, hbg, hc, hb }) {
  return (
    <button onClick={onClick} style={{
      display:"flex", alignItems:"center", gap:4,
      padding:"5px 12px", borderRadius:7, cursor:"pointer",
      border:"1.5px solid rgba(0,0,0,0.08)", background:"none",
      fontSize:"0.7rem", fontWeight:600, color:"#4B5563",
      fontFamily:"Plus Jakarta Sans,sans-serif", transition:"all 0.14s ease",
    }}
      onMouseEnter={(e) => { Object.assign(e.currentTarget.style, { background:hbg, color:hc, borderColor:hb }); }}
      onMouseLeave={(e) => { Object.assign(e.currentTarget.style, { background:"none", color:"#4B5563", borderColor:"rgba(0,0,0,0.08)" }); }}
    >{label}</button>
  );
}