import React from "react";
import { C } from "../constants/theme";

export function Badge({ children, tone = "latte" }) {
  const styles = {
    latte: { background: C.latte, color: C.coffeeDeep },
    success: { background: C.successBg, color: C.success },
    danger: { background: C.dangerBg, color: C.danger },
    caramel: { background: C.caramelSoft, color: C.coffeeDark },
  };
  return (
    <span
      className="px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap"
      style={styles[tone]}
    >
      {children}
    </span>
  );
}

export function StatusBadge({ status }) {
  if (status === "Akan Datang") return <Badge tone="caramel">Akan Datang</Badge>;
  if (status === "Selesai") return <Badge tone="success">Selesai</Badge>;
  return <Badge tone="danger">Dibatalkan</Badge>;
}
