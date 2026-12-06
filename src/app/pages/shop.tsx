"use client";

import { motion } from "framer-motion";
import { useAuth } from "../../hooks/useAuth";
import { useShopItems } from "../../hooks/useShopItems";
import { FeaturedRow } from "../components/shop/FeaturedRow";
import { DailyGrid } from "../components/shop/DailyGrid";
import { useProfileStore } from "../../stores/profile";
import { useTheme } from "../../hooks/useTheme";

import { useEffect, useState } from "react";

export function Shop() {
  const auth = useAuth.user();
  const { featured, daily, loading, expiration } = useShopItems();

  const colors = useTheme();

  const [timeLeft, setTimeLeft] = useState("∞");

  useEffect(() => {
    if (!expiration) return;

    const end = new Date(expiration).getTime();

    const tick = () => {
      const now = Date.now();
      const diff = end - now;

      if (diff <= 0) {
        setTimeLeft("00:00:00");
        return;
      }

      const totalSeconds = Math.floor(diff / 1000);
      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      if (days > 0) {
        setTimeLeft(`${days}d ${hours.toString().padStart(2, "0")}h`);
        return;
      }

      setTimeLeft(
        `${hours.toString().padStart(2, "0")}:${minutes
          .toString()
          .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`,
      );
    };

    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [expiration]);

  const vbucks =
    useProfileStore(
      (s) =>
        s.profiles?.common_core?.items?.["Currency:MtxPurchased"]?.quantity,
    ) ?? 0;

  if (!auth.isValidSession()) return null;

  if (loading) {
    return (
      <div className="min-h-full min-w-full p-4 flex items-center justify-center">
        <div className="bg-transparent h-5 w-5 border border-white border-t-transparent animate-spin rounded-full" />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        type: "spring",
        damping: 30,
        stiffness: 330,
        duration: 0.2,
      }}
      className="min-h-screen px-4 py-6"
    >
      <h1 className="text-4xl font-semibold text-white">ITEM SHOP</h1>
      <p className="text-white font-normal">
        View the latest cosmetics in the Item Shop!
      </p>

      <div
        className={`absolute top-8 right-8 p-2 ${colors.current.background.primary} flex flex-row items-center gap-3 rounded-lg border ${colors.current.border} font-bold text-white px-4`}
      >
        <div className="flex items-center gap-2">
          <img
            src="https://image.fnbr.co/price/icon_vbucks_50x.png"
            className="w-4.5 h-4.5"
            draggable={false}
          />
          {vbucks}
        </div>

        <div className="h-5 w-px bg-white/20" />

        <div className="flex items-center gap-2 text-sm text-white/90">
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <motion.svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
            >
              <circle
                cx="12"
                cy="12"
                r="9"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M12 7V12L15 14"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </motion.svg>
          </motion.div>

          <span>{timeLeft}</span>
        </div>
      </div>

      <div className="flex flex-row gap-0 max-h-120 mt-12">
        <section className="mb-8">
          <h2 className="text-xl font-bold text-white mb-4">FEATURED</h2>
          <FeaturedRow items={featured} />
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-4">DAILY</h2>
          <DailyGrid items={daily} />
        </section>
      </div>
    </motion.div>
  );
}
