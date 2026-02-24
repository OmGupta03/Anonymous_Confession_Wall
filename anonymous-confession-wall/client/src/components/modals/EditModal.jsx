import { useState } from "react";
import useConfessionStore from "../../store/confessionStore";
import { toast } from "../Toast";
import {
  Overlay, ModalShell, ModalHeader, ModalFooter,
  Label, SecretInput, CancelBtn, SubmitBtn, taStyle,
} from "./ModalParts";

export default function EditModal({ confession, onClose }) {
  const { updateConfession }            = useConfessionStore();
  const [content,  setContent]          = useState(confession?.content || "");
  const [code,     setCode]             = useState("");
  const [show,     setShow]             = useState(false);
  const [hasError, setHasError]         = useState(false);
  const [loading,  setLoading]          = useState(false);

  if (!confession) return null;

  const handleSubmit = async () => {
    setHasError(false);
    if (content.trim().length < 5) return toast.err("Write at least 5 characters");
    if (code.trim().length < 4)    { setHasError(true); return toast.err("Code must be at least 4 characters"); }
    setLoading(true);
    try {
      await updateConfession(confession._id, { content: content.trim(), secretCode: code.trim() });
      toast.ok("Confession updated ✦");
      onClose();
    } catch (e) {
      const msg = e?.response?.data?.message || "Failed to update";
      setHasError(true);
      toast.err(msg.toLowerCase().includes("wrong") ? "❌ Wrong secret code" : msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Overlay onClose={onClose}>
      <ModalShell>
        <ModalHeader title="Edit Confession ✎" sub="Enter your secret code to verify ownership, then save." />

        <div style={{ padding:"20px 24px" }}>
          <Label>Updated Confession</Label>
          <textarea
            rows={4} maxLength={500} value={content}
            onChange={(e) => setContent(e.target.value)}
            style={taStyle}
            onFocus={(e) => { e.currentTarget.style.borderColor="#10B981"; e.currentTarget.style.background="#fff"; e.currentTarget.style.boxShadow="0 0 0 3px rgba(16,185,129,0.1)"; }}
            onBlur={(e)  => { e.currentTarget.style.borderColor="rgba(0,0,0,0.1)"; e.currentTarget.style.background="#F4F6FA"; e.currentTarget.style.boxShadow="none"; }}
          />

          <div style={{ height:1, background:"rgba(0,0,0,0.07)", margin:"8px 0 16px" }} />

          <Label>🔐 Enter Your Secret Code</Label>
          <SecretInput
            value={code} onChange={setCode}
            show={show} toggleShow={() => setShow(!show)}
            placeholder="The code you set when posting"
            hasError={hasError}
          />
          <p style={{ fontSize:"0.66rem", color: hasError ? "#EF4444" : "#9CA3AF", marginBottom:4, fontWeight: hasError ? 600 : 400 }}>
            {hasError ? "❌ Wrong secret code — try again" : "Must be at least 4 characters"}
          </p>
        </div>

        <ModalFooter>
          <CancelBtn onClick={onClose} />
          <SubmitBtn onClick={handleSubmit} loading={loading} label="Save Changes ✦" />
        </ModalFooter>
      </ModalShell>
    </Overlay>
  );
}