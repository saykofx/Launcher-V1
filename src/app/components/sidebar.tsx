"use client";

import {
  Download,
  Home,
  Library,
  Settings,
  ShoppingCart,
  Trophy,
} from "lucide-react";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useTheme } from "../../hooks/useTheme";
import { Config } from "../../util/config";

type NavItem =
  | "home"
  | "library"
  | "shop"
  | "leaderboard"
  | "settings"
  | "download";

export function Sidebar({ isDownloading }: { isDownloading: boolean }) {
  const [hoveredItem, setHoveredItem] = useState<NavItem | null>(null);
  const nav = useNavigate();
  const location = useLocation();
  const colors = useTheme();

  const navItems = [
    { id: "home" as NavItem, path: "/", icon: Home, label: "Home" },
    {
      id: "library" as NavItem,
      path: "/library",
      icon: Library,
      label: "Library",
    },
    {
      id: "shop" as NavItem,
      path: "/shop",
      icon: ShoppingCart,
      label: "Shop",
    },
  ];

  if (Config.LEADERBOARD_ENABLED) {
    navItems.push({
      id: "leaderboard" as NavItem,
      path: "/leaderboard",
      icon: Trophy,
      label: "Leaderboard",
    });
  }

  const isHovered = (id: NavItem) => hoveredItem === id;

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  const routeTo = (path: string) => {
    nav(path);
  };

  if (isDownloading) return null;

  return (
    <div
      className={`fixed left-0 top-12 bottom-0 w-18 ${colors.current.background.primary} border-r ${colors.current.border} flex flex-col items-center py-4 z-40`}
    >
      <nav className="flex flex-col gap-2 flex-1">
        {navItems.map(({ id, path, icon: Icon, label }) => (
          <button
            key={id}
            onClick={() => routeTo(path)}
            onMouseEnter={() => setHoveredItem(id)}
            onMouseLeave={() => setHoveredItem(null)}
            className="relative group cursor-pointer"
            aria-label={label}
          >
            <div
              className={`w-12 h-12 flex items-center justify-center rounded-xl transition-all duration-200 ${
                isActive(path)
                  ? `${colors.current.button.active} text-white`
                  : isHovered(id)
                    ? `${colors.current.button.hover}`
                    : "bg-transparent"
              }`}
            >
              <Icon
                size={20}
                className={`transition-colors duration-200 ${
                  isActive(path)
                    ? "text-white"
                    : isHovered(id)
                      ? "text-white"
                      : "text-zinc-600"
                }`}
                strokeWidth={2}
              />
            </div>

            <div
              className={`absolute left-full ml-4 top-1/2 -translate-y-1/2 px-3 py-1.5 ${colors.current.background.primary} text-white text-xs font-medium rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap border ${colors.current.border}`}
            >
              {label}
            </div>
          </button>
        ))}
      </nav>

      <button
        onClick={() => routeTo("/download")}
        onMouseEnter={() => setHoveredItem("download")}
        onMouseLeave={() => setHoveredItem(null)}
        className="relative group cursor-pointer mb-1"
        aria-label="Settings"
      >
        <div
          className={`w-12 h-12 flex items-center justify-center rounded-xl transition-all duration-200 ${
            isActive("/download")
              ? `${colors.current.button.active} text-white`
              : isHovered("download")
                ? `${colors.current.button.hover}`
                : "bg-transparent"
          }`}
        >
          <Download
            size={20}
            className={`transition-colors duration-200 ${
              isActive("/download")
                ? "text-white"
                : isHovered("download")
                  ? "text-white"
                  : "text-zinc-600"
            }`}
            strokeWidth={2}
          />
        </div>

        <div
          className={`absolute left-full ml-4 top-1/2 -translate-y-1/2 px-3 py-1.5 ${colors.current.background.primary} text-white text-xs font-medium rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap border ${colors.current.border}`}
        >
          Downloads
        </div>
      </button>
      <button
        onClick={() => routeTo("/settings")}
        onMouseEnter={() => setHoveredItem("settings")}
        onMouseLeave={() => setHoveredItem(null)}
        className="relative group cursor-pointer"
        aria-label="Settings"
      >
        <div
          className={`w-12 h-12 flex items-center justify-center rounded-xl transition-all duration-200 ${
            isActive("/settings")
              ? `${colors.current.button.active} text-white`
              : isHovered("settings")
                ? `${colors.current.button.hover}`
                : "bg-transparent"
          }`}
        >
          <Settings
            size={20}
            className={`transition-colors duration-200 ${
              isActive("/settings")
                ? "text-white"
                : isHovered("settings")
                  ? "text-white"
                  : "text-zinc-600"
            }`}
            strokeWidth={2}
          />
        </div>

        <div
          className={`absolute left-full ml-4 top-1/2 -translate-y-1/2 px-3 py-1.5 ${colors.current.background.primary} text-white text-xs font-medium rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap border ${colors.current.border}`}
        >
          Settings
        </div>
      </button>
    </div>
  );
}
