"use client";
import { useState } from "react";
import { SeasonInfo } from "../../util/seasonInfo";
import { Config } from "../../util/config";
import { useUserStore } from "../../stores/user";
import { api } from "../../lib/api";
import { showToast } from "../components/toaster";
import { useTheme } from "../../hooks/useTheme";

export function Auth() {
  const { image } = SeasonInfo(Config.CURRENT_SEASON.toString());
  const profile = useUserStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const colors = useTheme();

  async function handleLogin() {
    if (!email || !password) {
      showToast.error("Please enter your email and password.");
      return;
    }
    setLoading(true);
    try {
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
      window.location.reload();
    } catch (err: any) {
      console.error("Login failed:", err.message);
      showToast.error(
        err.message || "Login failed. Please check your credentials.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative w-screen h-screen overflow-hidden">
      <div className="absolute inset-0">
        <img
          className="w-full h-full object-cover object-center"
          src={image}
          alt="Background"
        />
        <div className="absolute inset-0 bg-linear-to-br from-black/60 via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-transparent" />
      </div>

      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 h-full flex">
        <div
          className={`w-120 ${colors.current.background.secondary}/40 backdrop-blur-xl border-l border-white/10`}
        >
          <div className="h-full flex flex-col justify-center px-16">
            <div className="mb-12">
              <h1 className="text-3xl font-bold text-white mb-2">Sign in</h1>
              <p className="text-zinc-400 text-sm">
                Login to {Config.NAME} with your Email and Password
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                //  handleLogin();
              }}
              className="space-y-5"
            >
              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2.5"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-white/5 text-white border-2 border-white/10 rounded transition-all duration-200 focus:bg-white/10 focus:border-white/30 focus:outline-none placeholder:text-zinc-600"
                  placeholder="Email"
                  autoComplete="email"
                />
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2.5"
                >
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                  className="w-full px-4 py-3 bg-white/5 text-white border-2 border-white/10 rounded transition-all duration-200 focus:bg-white/10 focus:border-white/30 focus:outline-none placeholder:text-zinc-600"
                  placeholder="Password"
                  autoComplete="current-password"
                />
              </div>

              <button
                type="submit"
                onClick={handleLogin}
                disabled={loading}
                className="w-full bg-white text-black font-bold py-3.5 rounded transition-all duration-200 hover:bg-zinc-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white mt-8 flex items-center justify-center gap-2 group"
              >
                {loading ? (
                  <>
                    <svg
                      className="animate-spin h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    <span>SIGNING IN</span>
                  </>
                ) : (
                  <>
                    <span>SIGN IN</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-1 bg-linear-to-r from-transparent via-white to-transparent opacity-20" />
    </div>
  );
}
