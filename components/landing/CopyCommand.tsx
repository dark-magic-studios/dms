"use client";

import { useState } from "react";
import { trackEvent } from "@/lib/gtag";

type CopyCommandProps = {
  command: string;
};

const CopyCommand = ({ command }: CopyCommandProps) => {
  const [status, setStatus] = useState("Copy");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setStatus("Copied");
      trackEvent("copy_command", { category: "products", label: command });
    } catch {
      // Clipboard access can be denied. The command stays selectable.
      setStatus("Select it");
    }
    window.setTimeout(() => setStatus("Copy"), 1800);
  };

  return (
    <div className="command">
      <code>{command}</code>
      <button type="button" onClick={copy} aria-label={`Copy command: ${command}`}>
        <span aria-live="polite">{status}</span>
      </button>
    </div>
  );
};

export default CopyCommand;
