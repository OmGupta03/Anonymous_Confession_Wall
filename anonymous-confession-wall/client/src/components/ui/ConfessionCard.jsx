import useAuthStore from "../store/authStore";
import useConfessionStore from "../store/confessionStore";
import { toast } from "./Toast";

const MOOD_COLORS = {
  Love:    { bar: "#F43F5E", tag: "rgba(244,63,94,0.1)",    text: "#F43F5E" },
  Anxiety: { bar: "#6366F1", tag: "rgba(99,102,241,0.1)",   text: "#6366F1" },
  Funny:   { bar: "#F59E0B", tag: "rgba(245,158,11,0.1)",   text: "#D97706" },
  Regret:  { bar: "#14B8A6", tag: "rgba(20,184,166,0.1)",   text: "#14B8A6" },
  Heavy:   { bar: "#9CA3AF", tag: "rgba(156,163,175,0.15)", text: "#4B5563" },
};

const AV_COLORS = [
  "linear-gradient(135deg,#10B981,#14B8A6)",
  "linear-gradient(135deg,#6366F1,#8B5CF6)",
  "linear-gradient(135deg,#F59E0B,#EF4444)",
  "linear-gradient(135deg,#F43F5E,#EC4899)",
  "linear-gradient(135deg,#3B82F6,#6366F1)",
];

// Deterministic color from anonymousId
function avColor(anonId = "") {
  const n = parseInt(anonId.replace("#","")) || 0;
  return AV_COLORS[n % AV_COLORS.length];
}

function timeAgo(dateStr) {
  const diff = (Date.now() - new Date(dateStr)) / 1000;
  if (diff < 60)   return "just now";
  if (diff < 3600) return `${Math.floor(diff/60)}m ago`;
  if (diff < 86400)return `${Math.floor(diff/3600)}h ago`;
  return `${Math.floor(diff/86400)}d ago`;
}

export default function ConfessionCard({ confession, showActions = false, onEdit, onDelete }) {
  const { user } = useAuthStore();
  const { react, toggleSavePost } = useConfessionStore();
  const mc = MOOD_COLORS[confession.mood] || MOOD_COLORS.Anxiety;
  const isSaved = confession.savedBy?.includes(user?._id);

  const handleReact = async (type) => {
    try {
      await react(confession._id, type);
    } catch {
      toast.err("Reaction failed");
    }
  };

  const handleSave = async () => {
    if (!user) { toast.info("Sign in to save posts"); return; }
    try {
      await toggleSavePost(confession._id, user._id);
      toast.ok(isSaved ? "Removed from Saved" : "Saved! 🔖");
    } catch {
      toast.err("Could not save post");
    }
  };

  return (
    <div style={{
      background: "var(--surface)", border: "1.5px solid var(--border)",
      borderRadius: "var(--r)", padding: 18, marginBottom: 12,
      boxShadow: "var(--shadow)", transition: "all 0.2s",
      animation: "fadeUp 0.4s ease forwards", opacity: 0,
      position: "relative", overflow: "hidden",
    }}
      onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "var(--shadow-lg)"; e.currentTarget.style.borderColor = "var(--border2)"; }}
      onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "var(--shadow)"; e.currentTarget.style.borderColor = "var(--border)"; }}
    >
      {/* Mood left bar */}
      <div style={{
        position: "absolute", top: 0, left: 0, bottom: 0, width: 3,
        borderRadius: "3px 0 0 3px",
        background: `linear-gradient(180deg,${mc.bar},transparent)`,
      }} />

      {/* Card header */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
        <div style={{
          width: 34, height: 34, borderRadius: "50%",
          background: avColor(confession.anonymousId),
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "0.72rem", fontWeight: 700, color: "#fff", flexShrink: 0,
          boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
        }}>
          {confession.anonymousId?.slice(1,3) || "??"}
        </div>
        <div>
          <span style={{ fontSize: "0.7rem", fontWeight: 700, color: "var(--ink)", fontFamily: "var(--fw-mono)" }}>
            {confession.anonymousId || "#0000"}
          </span>
          <span style={{ fontSize: "0.62rem", color: "var(--ink3)", marginLeft: 5 }}>
            · {timeAgo(confession.createdAt)}
          </span>
        </div>
        <span style={{
          marginLeft: "auto", fontSize: "0.6rem", fontWeight: 700,
          letterSpacing: "0.06em", padding: "3px 9px", borderRadius: 99,
          textTransform: "uppercase", background: mc.tag, color: mc.text,
        }}>
          {confession.mood}
        </span>
      </div>

      {/* Content */}
      <p style={{
        fontFamily: "var(--fw-head)", fontStyle: "italic",
        fontSize: "0.93rem", lineHeight: 1.8, color: "var(--ink2)",
        marginBottom: 10, paddingLeft: 12, borderLeft: "2px solid var(--border2)",
      }}>
        "{confession.content}"
      </p>

      {/* Echo count */}
      <div style={{
        fontSize: "0.67rem", color: "var(--emerald2)", marginBottom: 10,
        fontFamily: "var(--fw-mono)", fontWeight: 500,
        display: "flex", alignItems: "center", gap: 4,
      }}>
        ✦ {(confession.reactions?.like || 0) + (confession.reactions?.love || 0)} people felt this
      </div>

      {/* Footer */}
      <div style={{ display: "flex", alignItems: "center", gap: 5, flexWrap: "wrap" }}>
        <ReactionBtn emoji="👍" count={confession.reactions?.like  || 0} type="like"  onReact={handleReact} />
        <ReactionBtn emoji="❤️" count={confession.reactions?.love  || 0} type="love"  onReact={handleReact} />
        <ReactionBtn emoji="😂" count={confession.reactions?.laugh || 0} type="laugh" onReact={handleReact} />

        <span style={{ fontSize: "0.62rem", color: "var(--ink3)", fontFamily: "var(--fw-mono)", marginLeft: "auto" }}>
          {timeAgo(confession.createdAt)}
        </span>

        <button onClick={handleSave} title={isSaved ? "Remove" : "Save"} style={{
          display: "flex", alignItems: "center", justifyContent: "center",
          width: 30, height: 30, borderRadius: 8,
          background: isSaved ? "rgba(245,158,11,0.1)" : "none",
          border: `1.5px solid ${isSaved ? "rgba(245,158,11,0.35)" : "var(--border)"}`,
          color: isSaved ? "var(--amber2)" : "var(--ink3)",
          cursor: "pointer", fontSize: "1rem", transition: "all 0.2s",
        }}>{isSaved ? "🔖" : "🏷️"}</button>
      </div>

      {/* Edit/Delete — only shown on My Posts / Profile pages */}
      {showActions && (
        <div style={{
          display: "flex", alignItems: "center", gap: 6, marginTop: 10,
          paddingTop: 10, borderTop: "1px solid var(--border)",
        }}>
          <span style={{ fontSize: "0.63rem", color: "var(--emerald2)", fontFamily: "var(--fw-mono)", flex: 1, fontWeight: 600 }}>
            ✦ Your confession
          </span>
          <button onClick={() => onEdit(confession)} style={actBtn}>✎ Edit</button>
          <button onClick={() => onDelete(confession)} style={{ ...actBtn, color: "var(--ink2)" }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(239,68,68,0.08)"; e.currentTarget.style.color = "var(--red)"; e.currentTarget.style.borderColor = "rgba(239,68,68,0.3)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "none"; e.currentTarget.style.color = "var(--ink2)"; e.currentTarget.style.borderColor = "var(--border)"; }}
          >🗑 Delete</button>
        </div>
      )}
    </div>
  );
}

function ReactionBtn({ emoji, count, type, onReact }) {
  return (
    <button onClick={() => onReact(type)} style={{
      display: "flex", alignItems: "center", gap: 4,
      background: "var(--surface2)", border: "1.5px solid var(--border)",
      color: "var(--ink2)", padding: "5px 10px", borderRadius: 99,
      fontSize: "0.74rem", cursor: "pointer", fontFamily: "var(--fw-mono)",
      fontWeight: 500, transition: "all 0.15s",
    }}
      onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.06)"; e.currentTarget.style.borderColor = "var(--border2)"; }}
      onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.borderColor = "var(--border)"; }}
    >
      {emoji} <span>{count >= 1000 ? (count/1000).toFixed(1)+"k" : count}</span>
    </button>
  );
}

const actBtn = {
  display: "flex", alignItems: "center", gap: 4, padding: "5px 11px",
  borderRadius: 7, border: "1.5px solid var(--border)", background: "none",
  fontSize: "0.7rem", cursor: "pointer", fontFamily: "var(--fw-body)",
  transition: "all 0.14s", fontWeight: 600, color: "var(--ink2)",
};
