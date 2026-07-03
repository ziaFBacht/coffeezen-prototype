import React from "react";
import { Coffee } from "lucide-react";

export default function CafePhoto({ hue, className = "" }) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${className}`}
      style={{ background: hue }}
    >
      <Coffee size={40} color="rgba(255,255,255,0.35)" strokeWidth={1.5} />
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.12), transparent 60%)" }}
      />
    </div>
  );
}
