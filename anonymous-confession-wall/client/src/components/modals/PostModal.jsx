import { useState } from "react";
import useConfessionStore from "../../store/confessionStore";
import { toast } from "../Toast";
import {
  Overlay, ModalShell, ModalHeader, ModalFooter,
  Label, SecretInput, CancelBtn, SubmitBtn, taStyle,
} from "./ModalParts";

const MOOD_LABELS = ["❤️ Love", "💙 Anxiety", "😂 Funny", "🩵 Regret", "🖤 Heavy"];
const MOOD_KEY    = { "❤️ Love":"Love","💙 Anxiety":"Anxiety","😂 Funny":"Funny","🩵 Regret":"Regret","🖤 Heavy":"Heavy" };

export default function PostModal({ isOpen, onClose }) {
  const { addConfession }           = useConfessionStore();
  const [mood,    setMood]          = useState("💙 Anxiety");
  const [content, setContent]       = useState("");
  const [code,    setCode]          = useState("");
  const [showCode,setShowCode]      = useState(false);
  const [loading, setLoading]       = useState(false);

  if (!isOpen) return null;

  const charLeft = 500 - content.length;
  const progress = Math.min(100, (content.length / 500) * 100);

  const handleSubmit = async () => {
    if (content.trim().length < 5) return toast.err("Write at least 5 characters");
    if (code.trim().length < 4)    return toast.err("Secret code needs at least 4 characters 🔐");
    setLoading(true);
    try {
      await addConfession({ content: content.trim(), mood: MOOD_KEY[mood], secretCode: code.trim() });
      toast.ok("Confession posted ✦");
      setContent(""); setCode(""); setMood("💙 Anxiety");
      onClose();
    } catch (e) {
      toast.err(e?.response?.data?.message || "Failed to post");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Overlay onClose={onClose}>
      <ModalShell>
        <ModalHeader
          title="Drop a Confession ✦"
          sub="Your Google account verifies you — but you appear fully anonymous here."
        />

        <div style={{ padding:"20px 24px" }}>
          {/* Mood selector */}
          <Label>Mood / Category</Label>
          <div style={{ display:"flex", gap:6, flexWrap:"wrap", marginBottom:16 }}>
            {MOOD_LABELS.map((m) => (
              <button
                key={m}
                onClick={() => setMood(m)}
                style={{
                  padding:"5px 13px", borderRadius:99, cursor:"pointer",
                  border:`1.5px solid ${mood===m ? "#10B981" : "rgba(0,0,0,0.1)"}`,
                  background: mood===m ? "rgba(16,185,129,0.1)" : "#F2F4F8",
                  color: mood===m ? "#059669" : "#4B5563",
                  fontSize:"0.72rem", fontWeight:600,
                  fontFamily:"Plus Jakarta Sans,sans-serif", transition:"all 0.14s",
                }}
              >{m}</button>
            ))}
          </div>

          {/* Text area */}
          <Label>Your Confession</Label>
          <textarea
            rows={4}
            maxLength={500}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's the thing you've never said out loud..."
            style={taStyle}
            onFocus={(e) => { e.currentTarget.style.borderColor="#10B981"; e.currentTarget.style.background="#fff"; e.currentTarget.style.boxShadow="0 0 0 3px rgba(16,185,129,0.1)"; }}
            onBlur={(e)  => { e.currentTarget.style.borderColor="rgba(0,0,0,0.1)"; e.currentTarget.style.background="#F4F6FA"; e.currentTarget.style.boxShadow="none"; }}
          />
          {/* Progress bar */}
          <div style={{ height:3, background:"#E8ECF2", borderRadius:99, overflow:"hidden", marginBottom:16 }}>
            <div style={{ width:`${progress}%`, height:"100%", background:"linear-gradient(90deg,#10B981,#14B8A6)", borderRadius:99, transition:"width 0.2s" }} />
          </div>

          {/* Divider */}
          <div style={{ height:1, background:"rgba(0,0,0,0.07)", margin:"4px 0 16px" }} />

          {/* Secret code */}
          <Label>🔐 Create a Secret Code</Label>
          <SecretInput
            value={code} onChange={setCode}
            show={showCode} toggleShow={() => setShowCode(!showCode)}
            placeholder="Min 4 characters — needed to edit or delete"
          />
          <div style={{
            fontSize:"0.67rem", color:"#4B5563", lineHeight:1.55,
            padding:"9px 12px", marginBottom:4,
            background:"rgba(245,158,11,0.07)",
            borderRadius:8, borderLeft:"3px solid #F59E0B",
          }}>
            ⚠️ Save this code somewhere safe. It <strong>cannot be recovered</strong> if lost.
          </div>
        </div>

        <ModalFooter
          left={<span style={{ fontSize:"0.68rem", color:"#9CA3AF", fontFamily:"JetBrains Mono,monospace" }}>{charLeft} left</span>}
        >
          <CancelBtn onClick={onClose} />
          <SubmitBtn onClick={handleSubmit} loading={loading} label="Post Confession ✦" />
        </ModalFooter>
      </ModalShell>
    </Overlay>
  );
}