"use client";

import { Info, Palette, Settings as SettingsIcon } from "lucide-react";
import { useTheme } from "../../hooks/useTheme";
import { InformationTab } from "../components/settings/InformationTab";
import { AppearanceTab } from "../components/settings/AppearanceTab";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { OptionGroup } from "../components/settings/OptionGroup";
import { ToggleOption } from "../components/settings/ToggleOption";
import { useConfigStore } from "../../stores/settings";
import { Config } from "../../util/config";

type Tab = "about" | "themes" | "settings";

export function Settings() {
  const colors = useTheme();
  const [activeTab, setActiveTab] = useState<Tab>("about");

  const tabs = [
    { id: "about" as Tab, label: "About", icon: Info },
    { id: "themes" as Tab, label: "Themes", icon: Palette },
    { id: "settings" as Tab, label: "Settings", icon: SettingsIcon },
  ];

  const config = useConfigStore();

  const supportsEdit = Config.LAUNCH_OPTIONS.EDIT_ON_RELEASE_DLL;
  const supportsReset = Config.LAUNCH_OPTIONS.RESET_ON_RELEASE_DLL;

  let label;
  let description;
  if (supportsEdit || supportsReset) {
    label = "Edit & Reset on Release";
    description = "Automatically confirms edit and reset when you release.";

    if (supportsEdit && !supportsReset) {
      label = "Edit on Release";
      description = "Automatically confirms edit when you release.";
    }

    if (!supportsEdit && supportsReset) {
      label = "Reset on Release";
      description = "Automatically confirms reset when you release.";
    }
  }

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.2, damping: 30, stiffness: 330 }}
      className="overflow-hidden h-full w-full"
    >
      <main className={`h-full ${colors.current.background} flex`}>
        <aside
          className={`w-64 flex flex-col items-center justify-between text-start border-r ${colors.current.border} ${colors.current.background.primary} backdrop-blur-xl`}
          style={{
            backgroundColor: `${colors.current.background.secondary}`,
          }}
        >
          <div className="p-6 space-y-2 w-full">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <motion.button
                  key={tab.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative cursor-pointer w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeSidebarTab"
                      className={`absolute inset-0 rounded-xl ${colors.current.border} border`}
                      style={{
                        background: `linear-gradient(90deg, ${colors.current.gradient.from} 0%, ${colors.current.gradient.to} 100%)`,
                      }}
                      transition={{
                        type: "spring",
                        bounce: 0.2,
                        duration: 0.6,
                      }}
                    />
                  )}

                  <Icon
                    size={20}
                    className={`relative z-10 ${
                      isActive
                        ? colors.current.text.primary
                        : colors.current.text.secondary
                    }`}
                  />

                  <span
                    className={`relative z-10 font-medium ${
                      isActive
                        ? colors.current.text.primary
                        : colors.current.text.secondary
                    }`}
                  >
                    {tab.label}
                  </span>
                </motion.button>
              );
            })}
          </div>
          <div className="mb-6">
            <p className="text-zinc-400 text-sm lowercase font-bold">
              {Config.NAME}/stable
            </p>
            <p className="text-zinc-400 text-sm lowercase font-bold">
              Made with ❤️ by Abstract
            </p>
          </div>
        </aside>

        <section className="flex-1 overflow-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="p-8"
            >
              {activeTab === "about" && <InformationTab />}
              {activeTab === "themes" && <AppearanceTab />}
              {activeTab === "settings" && (
                <div className={`rounded-xl`}>
                  <OptionGroup
                    title="Options"
                    description="Configure launcher behaviour and launch options."
                  >
                    {(supportsEdit || supportsReset) && (
                      <ToggleOption
                        label={label!}
                        description={description}
                        value={config.editAndRelease}
                        onChange={(enabled) => {
                          config.setEditAndRelease(enabled);

                          if (supportsEdit) {
                            config.setEditOnRelease(enabled);
                          }
                          if (supportsReset) {
                            config.setResetOnRelease(enabled);
                          }
                        }}
                      />
                    )}

                    {Config.LAUNCH_OPTIONS.BUBBLE_BUILDS != null && (
                      <ToggleOption
                        label="Bubble Builds"
                        description="Enables the bubble builds feature."
                        value={config.bubbleBuilds}
                        onChange={config.setBubbleBuilds}
                      />
                    )}

                    <ToggleOption
                      label="Minimize on Launch"
                      description="Minimizes the launcher when launching Fortnite."
                      value={config.minimizeOnLaunch}
                      onChange={config.setMinimizeOnLaunch}
                    />

                    <ToggleOption
                      label="Always on Top"
                      description="Keeps the launcher always on top of other windows."
                      value={config.alwaysOnTop}
                      onChange={config.setAlwaysOnTop}
                    />
                  </OptionGroup>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </section>
      </main>
    </motion.div>
  );
}
