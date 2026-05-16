import { useEffect, useState } from "react";

export default function Toast({ message, type = "success", onClose }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (!message) return;
    setVisible(true);

    const hideTimer = setTimeout(() => setVisible(false), 3000);
    const removeTimer = setTimeout(() => onClose?.(), 3300);

    return () => {
      clearTimeout(hideTimer);
      clearTimeout(removeTimer);
    };
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div className={`toast toast-${type} ${visible ? 'toast-enter' : 'toast-exit'}`}>
      {type === "success" ? "✓ " : "✕ "}
      {message}
    </div>
  );
}