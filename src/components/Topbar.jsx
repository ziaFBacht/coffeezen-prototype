import React from "react";
import { Menu, Bell } from "lucide-react";
import { C, displayFont } from "../constants/theme";
import { useAuth } from "../context/AuthContext";

export default function Topbar({ title, setMobileOpen }) {
  const { user } = useAuth();
  const initials = user ? user.name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase() : "";

  return (
    <div
      className="sticky top-0 z-30 flex items-center justify-between px-5 md:px-8 py-4"
      style={{ background: C.cream, borderBottom: `1px solid ${C.latteDeep}` }}
    >
      <div className="flex items-center gap-3">
        <button className="md:hidden" onClick={() => setMobileOpen(true)}>
          <Menu color={C.coffeeDeep} size={22} />
        </button>
        <h1 className="text-xl font-black" style={{ ...displayFont, color: C.ink }}>{title}</h1>
      </div>
      <div className="flex items-center gap-4">
        <button className="relative">
          <Bell size={19} color={C.coffeeDeep} />
          <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full" style={{ background: C.caramel }} />
        </button>
        <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-white" style={{ background: C.coffee }}>
          {initials}
        </div>
      </div>
    </div>
  );
}
