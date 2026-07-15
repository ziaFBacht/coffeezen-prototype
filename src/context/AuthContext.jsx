import React, { createContext, useContext, useEffect, useState } from "react";
import * as api from "../services/api";

const AuthContext = createContext(null);
const TOKEN_KEY = "coffeezen_token";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // Cek token tersimpan saat aplikasi pertama kali dibuka (auto-login)
  useEffect(() => {
    async function init() {
      const saved = localStorage.getItem(TOKEN_KEY);
      if (!saved) {
        setLoading(false);
        return;
      }
      try {
        const res = await api.fetchMe(saved);
        setUser(res.data);
        setToken(saved);
      } catch {
        localStorage.removeItem(TOKEN_KEY);
      } finally {
        setLoading(false);
      }
    }
    init();
  }, []);

  const login = async (email, password) => {
    const res = await api.loginUser({ email, password });
    localStorage.setItem(TOKEN_KEY, res.data.token);
    setToken(res.data.token);
    setUser(res.data);
    return res.data;
  };

  const register = async ({ name, email, password, phone }) => {
    const res = await api.registerUser({ name, email, password, phone });
    localStorage.setItem(TOKEN_KEY, res.data.token);
    setToken(res.data.token);
    setUser(res.data);
    return res.data;
  };

  const logout = async () => {
    try {
      if (token) await api.logoutUser(token);
    } catch {
      // abaikan error logout jaringan, tetap hapus sesi lokal
    }
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setUser(null);
  };

  // Panggil ulang setelah aksi yang mengubah data user (mis. poin bertambah setelah reservasi)
  const refreshUser = async () => {
    if (!token) return;
    try {
      const res = await api.fetchMe(token);
      setUser(res.data);
    } catch {
      // biarkan data lama jika refresh gagal
    }
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth harus dipakai di dalam <AuthProvider>");
  return ctx;
}
