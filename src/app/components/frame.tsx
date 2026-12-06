"use client";
import { X, Minus } from "lucide-react";
import { getCurrentWindow } from "@tauri-apps/api/window";
import { useState } from "react";
import { useTheme } from "../../hooks/useTheme";

export function Frame() {
  const [isHoveringClose, setIsHoveringClose] = useState(false);
  const [isHoveringMin, setIsHoveringMin] = useState(false);

  const appWindow = getCurrentWindow();
  const colors = useTheme();

  const handleMinimize = async () => {
    await appWindow.minimize();
  };

  const handleClose = async () => {
    await appWindow.close();
  };

  return (
    <div
      data-tauri-drag-region
      className={`fixed top-0 left-0 right-0 h-12 ${colors.current.background.primary} border-b ${colors.current.border} flex items-center justify-between px-2 z-50 select-none`}
    >
      <img src="/icon.png" className="h-10 w-10" />

      <div className="flex items-center gap-1">
        <button
          onClick={handleMinimize}
          onMouseEnter={() => setIsHoveringMin(true)}
          onMouseLeave={() => setIsHoveringMin(false)}
          className={`w-9 h-9 flex items-center justify-center rounded-md cursor-pointer transition-all duration-150 ${colors.current.button.hover}`}
          aria-label="Minimize"
        >
          <Minus
            size={16}
            className={`transition-colors duration-150 ${
              isHoveringMin ? "text-white" : "text-zinc-500"
            }`}
            strokeWidth={2}
          />
        </button>

        <button
          onClick={handleClose}
          onMouseEnter={() => setIsHoveringClose(true)}
          onMouseLeave={() => setIsHoveringClose(false)}
          className={`w-9 h-9 flex items-center justify-center rounded-md cursor-pointer transition-all duration-150 ${colors.current.button.hover}`}
          aria-label="Close"
        >
          <X
            size={16}
            className={`transition-colors duration-150 ${
              isHoveringClose ? "text-white" : "text-zinc-500"
            }`}
            strokeWidth={2}
          />
        </button>
      </div>
    </div>
  );
}
