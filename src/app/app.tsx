import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

import { Auth } from "./pages/auth";
import { Home } from "./pages/home";
import { Library } from "./pages/library";
import { Settings } from "./pages/settings";
import { Shop } from "./pages/shop";

import "./styles/app.css";
import { Frame } from "./components/frame";
import { Sidebar } from "./components/sidebar";
import { CustomToaster } from "./components/toaster";
import { useTheme } from "../hooks/useTheme";
import { Leaderboard } from "./pages/leaderboard";
import { Download } from "./pages/downloads";
import { Downloading } from "./pages/downloading";
import { useEffect, useState } from "react";
import { api } from "../lib/api";
import { useUserStore } from "../stores/user";
import { useProfileStore } from "../stores/profile";
import { useDownloadStore } from "../stores/download";

function App() {
  const auth = useAuth.user();
  const isDownloading = useDownloadStore((s) => s.isDownloading);
  const profile = useUserStore();
  const colors = useTheme();

  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    setDownloading(isDownloading);
  }, [isDownloading]);

  if (!auth.hydrated) {
    return null;
  }

  async function AttemptLogin() {
    const email = profile.email;
    const password = profile.password;

    if (!email || !password) {
      return;
    }

    const res = await api.login(email, password);
    if (!res.success || !res.data) {
      throw new Error(res.error || "Login failed");
    }
    profile.login({
      accountId: res.data.account_id,
      accessToken: res.data.access_token,
      displayName: res.data.displayName,
      email,
      password,
    });
  }

  useEffect(() => {
    if (auth.isValidSession()) {
      if (auth.accessToken && auth.accountId) {
        AttemptLogin();
      }
      if (auth.accessToken && auth.accountId)
        useProfileStore
          .getState()
          .fetchProfile(auth.accountId, "athena", auth.accessToken);

      if (auth.accessToken && auth.accountId)
        useProfileStore
          .getState()
          .fetchProfile(auth.accountId, "common_core", auth.accessToken);
    }
  }, []);

  return (
    <div className="w-full h-full overflow-hidden">
      <BrowserRouter>
        <Frame />
        {!auth.isValidSession() ? (
          <Routes>
            <Route path="*" element={<Auth />} />
          </Routes>
        ) : (
          <>
            <Sidebar isDownloading={downloading} />
            <main
              className={`fixed top-12 left-18 right-0 bottom-0 overflow-auto ${colors.current.background.secondary}`}
            >
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/library" element={<Library />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/leaderboard" element={<Leaderboard />} />
                <Route path="/download" element={<Download />} />
                <Route path="/downloading" element={<Downloading />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
          </>
        )}
        <CustomToaster />
      </BrowserRouter>
    </div>
  );
}

export default App;
