import React, { useState } from "react";
import { C, bodyFont } from "./constants/theme";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import ConfirmModal from "./components/ConfirmModal";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import Dashboard from "./pages/Dashboard";
import CafeList from "./pages/CafeList";
import CafeDetail from "./pages/CafeDetail";
import History from "./pages/History";
import Profile from "./pages/Profile";

const TITLES = {
  dashboard: "Dashboard",
  cafelist: "Daftar Cafe",
  cafedetail: "Detail Cafe",
  history: "Riwayat Reservasi",
  profile: "Profil Saya",
};

export default function App() {
  const [screen, setScreen] = useState("landing"); // landing | login | app
  const [page, setPage] = useState("dashboard");
  const [cafeId, setCafeId] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [confirmData, setConfirmData] = useState(null);

  const openCafe = (id) => {
    setCafeId(id);
    setPage("cafedetail");
  };

  if (screen === "landing") {
    return <LandingPage goLogin={() => setScreen("login")} />;
  }

  if (screen === "login") {
    return (
      <LoginPage
        goApp={() => { setScreen("app"); setPage("dashboard"); }}
        goLanding={() => setScreen("landing")}
      />
    );
  }

  const activeNavKey = page === "cafedetail" ? "cafelist" : page;

  return (
    <div className="flex" style={{ background: C.cream, minHeight: "100vh", ...bodyFont }}>
      <Sidebar
        active={activeNavKey}
        setPage={setPage}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
        goLanding={() => setScreen("landing")}
      />
      <div className="flex-1 min-w-0">
        <Topbar title={TITLES[page]} setMobileOpen={setMobileOpen} />
        {page === "dashboard" && <Dashboard openCafe={openCafe} setPage={setPage} />}
        {page === "cafelist" && <CafeList openCafe={openCafe} />}
        {page === "cafedetail" && (
          <CafeDetail
            cafeId={cafeId}
            back={() => setPage("cafelist")}
            onConfirm={(data) => setConfirmData(data)}
          />
        )}
        {page === "history" && <History />}
        {page === "profile" && <Profile />}
      </div>
      <ConfirmModal
        data={confirmData}
        onClose={() => setConfirmData(null)}
        onSeeHistory={() => { setConfirmData(null); setPage("history"); }}
      />
    </div>
  );
}
