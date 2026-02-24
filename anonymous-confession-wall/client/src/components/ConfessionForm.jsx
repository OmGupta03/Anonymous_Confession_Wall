import { useState } from "react";
import useConfessionStore from "../store/useConfessionStore";
import Button from "./ui/Button";
import Toast from "./ui/Toast";

const MAX = 500;

const ConfessionForm = () => {
  const { addConfession, posting } = useConfessionStore();
  const [content, setContent] = useState("");
  const [toast, setToast] = useState(null);

  const handleSubmit = async () => {
    if (!content || content.trim().length < 5) {
      setToast({ message: "Too short! Write at least 5 characters.", type: "error" });
      return;
    }

    const result = await addConfession(content.trim());

    if (result.success) {
      setContent("");
      setToast({ message: "Confession posted! 🤫", type: "success" });
    } else {
      setToast({ message: result.message, type: "error" });
    }
  };

  return (
    <>
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        maxLength={MAX}
      />

      <Button onClick={handleSubmit} disabled={posting}>
        {posting ? "Posting..." : "Post Confession"}
      </Button>

      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}
    </>
  );
};

export default ConfessionForm;
