const PULSE = [
  { emoji:"❤️", label:"Love",    pct:78, color:"#F43F5E" },
  { emoji:"💙", label:"Anxiety", pct:64, color:"#6366F1" },
  { emoji:"😂", label:"Joy",     pct:41, color:"#F59E0B" },
  { emoji:"🩵", label:"Regret",  pct:35, color:"#14B8A6" },
  { emoji:"🖤", label:"Pain",    pct:28, color:"#9CA3AF" },
];

export default function RightPanel() {
  return (
    <div style={{ padding:"20px 16px", display:"flex", flexDirection:"column", gap:14 }}>

      {/* 1. Community Pulse */}
      <div style={card}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:14 }}>
          <h3 style={cardTitle}>Community Pulse</h3>
          <div style={{ display:"flex", alignItems:"center", gap:5 }}>
            <div style={{ width:7, height:7, borderRadius:"50%", background:"#10B981", animation:"pulse-dot 1.5s infinite" }} />
            <span style={{ fontSize:"0.61rem", fontWeight:700, color:"#059669", fontFamily:"JetBrains Mono,monospace", letterSpacing:"0.06em" }}>LIVE</span>
          </div>
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:9 }}>
          {PULSE.map((p) => (
            <div key={p.label} style={{ display:"flex", alignItems:"center", gap:8 }}>
              <span style={{ fontSize:"0.72rem", width:18, textAlign:"center" }}>{p.emoji}</span>
              <span style={{ fontSize:"0.67rem", color:"#4B5563", width:50, fontWeight:500, flexShrink:0 }}>{p.label}</span>
              <div style={{ flex:1, height:5, background:"#F2F4F8", borderRadius:99, overflow:"hidden" }}>
                <div style={{ width:`${p.pct}%`, height:"100%", background:p.color, borderRadius:99 }} />
              </div>
              <span style={{ fontSize:"0.62rem", color:"#9CA3AF", fontFamily:"JetBrains Mono,monospace", width:30, textAlign:"right", flexShrink:0 }}>{p.pct}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* 2. AI Insight */}
      <div style={{
        background:"linear-gradient(135deg,rgba(16,185,129,0.06),rgba(99,102,241,0.04))",
        border:"1.5px solid rgba(16,185,129,0.2)", borderRadius:14, padding:"14px 16px",
      }}>
        <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:10 }}>
          <div style={{ width:7, height:7, borderRadius:"50%", background:"#10B981", animation:"pulse-dot 2s infinite" }} />
          <span style={{ fontSize:"0.64rem", fontWeight:700, letterSpacing:"0.08em", textTransform:"uppercase", color:"#059669" }}>AI Insight</span>
        </div>
        <p style={{ fontSize:"0.8rem", color:"#374151", lineHeight:1.65, fontFamily:"Lora,Georgia,serif", fontStyle:"italic" }}>
          "This week the community is{" "}
          <strong style={{ color:"#111827", fontStyle:"normal" }}>38% more anxious</strong>
          {" "}than last week. The dominant theme is fear of being truly known. You are not alone."
        </p>
      </div>

      {/* 3. About */}
      <div style={card}>
        <h3 style={{ ...cardTitle, marginBottom:12 }}>About this space</h3>
        <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
          {[
            ["🔐","100% Anonymous","Your Google account is only for login. Nothing links back to you."],
            ["🔑","Secret Codes","Set a code when posting. Use it to edit or delete anytime."],
            ["✦","Echo System","React to posts that resonate — show others they're not alone."],
          ].map(([icon, title, desc]) => (
            <div key={title} style={{ display:"flex", gap:10, alignItems:"flex-start" }}>
              <span style={{ fontSize:"1rem", width:22, flexShrink:0, textAlign:"center", marginTop:1 }}>{icon}</span>
              <div>
                <p style={{ fontSize:"0.72rem", fontWeight:700, color:"#111827", marginBottom:2 }}>{title}</p>
                <p style={{ fontSize:"0.67rem", color:"#9CA3AF", lineHeight:1.5 }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Mood of the day */}
      <div style={{
        background:"linear-gradient(135deg,#111827,#1F2937)",
        borderRadius:14, padding:16, color:"#fff",
      }}>
        <p style={{ fontSize:"0.62rem", fontWeight:700, letterSpacing:"0.1em", textTransform:"uppercase", color:"rgba(255,255,255,0.45)", marginBottom:8 }}>
          Mood of the day
        </p>
        <p style={{ fontFamily:"Lora,Georgia,serif", fontStyle:"italic", fontSize:"0.87rem", lineHeight:1.6, color:"rgba(255,255,255,0.88)" }}>
          "It's okay to not have it all figured out."
        </p>
        <div style={{ marginTop:10, display:"flex", alignItems:"center", gap:6 }}>
          <span style={{ fontSize:"1.1rem" }}>💭</span>
          <span style={{ fontSize:"0.62rem", color:"rgba(255,255,255,0.38)" }}>Anonymous · just now</span>
        </div>
      </div>

    </div>
  );
}

const card = {
  background:"#fff", border:"1.5px solid rgba(0,0,0,0.07)",
  borderRadius:14, padding:16,
  boxShadow:"0 1px 3px rgba(0,0,0,0.05)",
};
const cardTitle = { fontSize:"0.78rem", fontWeight:700, color:"#111827" };