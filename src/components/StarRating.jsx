import React from "react";
import { Star } from "lucide-react";
import { C } from "../constants/theme";

export default function StarRating({ rating }) {
  return (
    <span className="inline-flex items-center gap-1">
      <Star size={14} fill={C.caramel} color={C.caramel} />
      <span className="text-sm font-semibold" style={{ color: C.ink }}>{rating}</span>
    </span>
  );
}
