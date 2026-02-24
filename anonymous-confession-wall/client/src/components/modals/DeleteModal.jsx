import { useState } from "react";
import useConfessionStore from "../../store/confessionStore";
import { toast } from "../Toast";
import {
  Overlay, ModalShell, ModalHeader, ModalFooter,
  Label, SecretInput, CancelBtn, SubmitBtn,
} from "./ModalParts";

export default function DeleteModal({ confession, onClose }) {
  const { removeConfession }            = useConfessionStore();
  const [code,     setCode]             = useState("");
  const [show,     setShow]             = useState(false);
  const [hasError, setHasError]         = useState(false);
  const [loading,  setLoading]          = useState(false);

  if (!confession) return null;

  const handleDelete = async () => {
    setHasError(false);
    if (code.trim().length < 4) { setHasError(true); return toast.err("Code must be at least 4 characters"); }
    setLoading(true);
    try {
      await removeConfession(confession._id, { secretCode: code.trim() });
      toast.info("Confession deleted");
      onClose();
    } catch (e) {
      const msg = e?.response?.data?.message || "Failed to delete";
      setHasError(true);
      toast.err(msg.toLowerCase().includes("wrong") ? "❌ Wrong secret code" : msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Overlay onClose={onClose}>
      <ModalShell>
        <ModalHeader
          title="Delete Confession 🗑"
          sub="This cannot be undone. Enter your secret code to confirm."
          danger
        />

        <div style={{ padding:"20px 24px" }}>
          <Label>🔐 Enter Your Secret Code</Label>
          <SecretInput
            value={code} onChange={setCode}
            show={show} toggleShow={() => setShow(!show)}
            placeholder="The code you set when posting"
            hasError={hasError}
          />
          <p style={{ fontSize:"0.66rem", color: hasError ? "#EF4444" : "#9CA3AF", fontWeight: hasError ? 600 : 400 }}>
            {hasError ? "❌ Wrong secret code — try again" : "This action is permanent and cannot be undone"}
          </p>
        </div>

        <ModalFooter>
          <CancelBtn onClick={onClose} />
          <SubmitBtn onClick={handleDelete} loading={loading} label="Yes, Delete It" danger />
        </ModalFooter>
      </ModalShell>
    </Overlay>
  );
}