import { useEffect } from "react";

const Toast = ({ message, type = "success", onClose }) => {
  useEffect(() => {
    const t = setTimeout(onClose, 3000);
    return () => clearTimeout(t);
  }, [onClose]);

  const styles = {
    success: "bg-ink text-cream dark:bg-cream dark:text-ink",
    error:   "bg-accent text-cream",
  };

  return (
    <div
      className={`
        fixed bottom-6 right-6 z-50 px-5 py-3 rounded-2xl shadow-glow
        font-body text-sm animate-fadeUp
        ${styles[type]}
      `}
    >
      {message}
    </div>
  );
};

export default Toast;