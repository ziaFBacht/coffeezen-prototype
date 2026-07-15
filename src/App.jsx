import React, { useEffect, useState } from "react";
import { C, bodyFont } from "./constants/theme";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import ConfirmModal from "./components/ConfirmModal";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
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

function AppShell() {
  const auth = useAuth();
  const [screen, setScreen] = useState("landing"); // landing | login | register | app
  const [page, setPage] = useState("dashboard");
  const [cafeId, setCafeId] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [confirmData, setConfirmData] = useState(null);

  // Jika token tersimpan masih valid (auto-login), langsung masuk ke app
  useEffect(() => {
    if (!auth.loading && auth.user && screen !== "app") {
      setScreen("app");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auth.loading, auth.user]);

  const openCafe = (id) => {
    setCafeId(id);
    setPage("cafedetail");
  };

  const handleReserved = (reservation) => {
    setConfirmData(reservation);
    auth.refreshUser(); // poin loyalti bertambah, ambil data user terbaru
  };

  const handleLogout = async () => {
    await auth.logout();
    setScreen("landing");
    setPage("dashboard");
  };

  if (auth.loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: C.cream, ...bodyFont }}>
        <p className="text-sm" style={{ color: C.coffee }}>Memuat CoffeeZen...</p>
      </div>
    );
  }

  if (screen === "landing") {
    return <LandingPage goLogin={() => setScreen("login")} />;
  }

  if (screen === "login") {
    return (
      <LoginPage
        goApp={() => setScreen("app")}
        goLanding={() => setScreen("landing")}
        goRegister={() => setScreen("register")}
      />
    );
  }

  if (screen === "register") {
    return (
      <RegisterPage
        goApp={() => setScreen("app")}
        goLanding={() => setScreen("landing")}
        goLogin={() => setScreen("login")}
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
        onLogout={handleLogout}
      />
      <div className="flex-1 min-w-0">
        <Topbar title={TITLES[page]} setMobileOpen={setMobileOpen} />
        {page === "dashboard" && <Dashboard openCafe={openCafe} setPage={setPage} />}
        {page === "cafelist" && <CafeList openCafe={openCafe} />}
        {page === "cafedetail" && (
          <CafeDetail
            cafeId={cafeId}
            back={() => setPage("cafelist")}
            onConfirm={handleReserved}
          />
        )}
        {page === "history" && <History />}
        {page === "profile" && <Profile onLogout={handleLogout} />}
      </div>
      <ConfirmModal
        data={confirmData}
        onClose={() => setConfirmData(null)}
        onSeeHistory={() => { setConfirmData(null); setPage("history"); }}
      />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppShell />
    </AuthProvider>
  );
}
