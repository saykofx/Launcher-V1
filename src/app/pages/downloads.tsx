"use client";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Download as DownloadIcon } from "lucide-react";

import { useTheme } from "../../hooks/useTheme";
import { Config } from "../../util/config";
import { useDownloadStore } from "../../stores/download";
import { ChooseDownloadPathModal } from "../components/download/DownloadModal";
import { NotImplemented } from "../components/download/NotImplemented";
import { getBuild } from "../../util/builds";

export function Download() {
  const colors = useTheme();
  const nav = useNavigate();
  const path = useDownloadStore((s) => s.path);
  const startDownload = useDownloadStore((s) => s.startDownload);

  const [modalOpen, setModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const beginDownload = async () => {
    const build = getBuild(Config.CURRENT_VERSION);
    if (!build || !path) return;
    await startDownload(build.url);
    nav("/downloading");
  };

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="min-h-screen px-8 py-8 text-white"
    >
      <div
        className={`mb-6 flex items-center justify-between rounded-lg border border-white/10 px-5 py-4 ${colors.current.background.primary}`}
      >
        <div>
          <h2 className="font-bold text-2xl">{path || "No Path Selected!"}</h2>
          <p className="text-sm text-white/80 max-w-3xl">
            This is the current download path for {Config.NAME}.
          </p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className={`rounded-md cursor-pointer transition px-4 py-2 text-sm font-medium ${colors.current.button.base} ${colors.current.button.hover} `}
        >
          Change Install Path
        </button>
      </div>

      <div className="flex flex-col gap-4">
        <div
          className={`flex items-center justify-between rounded-xl border border-white/10 px-6 py-5 ${colors.current.background.primary}`}
        >
          <div className="flex gap-4">
            <DownloadIcon className="text-white/70" />
            <div>
              <h3 className="text-lg font-semibold">Build Installer</h3>
              <p className="text-sm text-white/60 max-w-xl">
                Downloads and installs the zip (or rar) for{" "}
                {Config.CURRENT_VERSION}. Do not close the launcher during
                installation.
              </p>
            </div>
          </div>
          <button
            disabled={!path}
            onClick={beginDownload}
            className={`rounded-md cursor-pointer transition px-4 py-2 text-sm font-medium ${colors.current.button.base} ${colors.current.button.hover} `}
          >
            Start Download
          </button>
        </div>

        {/*<div
          className={`flex items-center justify-between rounded-xl border border-red-500/20 px-6 py-5 ${colors.current.background.primary}`}
        >
          <div className="flex gap-4">
            <Trash2 className="text-red-400" />
            <div>
              <h3 className="text-lg font-semibold text-red-400">
                Delete {Config.NAME}
              </h3>
              <p className="text-sm text-white/60">
                Remove all files but keep the launcher.
              </p>
            </div>
          </div>
          <button
            onClick={() => setDeleteModalOpen(true)}
            className="rounded-md cursor-pointer bg-red-600 hover:bg-red-500 transition px-4 py-2 text-sm font-medium"
          >
            Delete!
          </button>
        </div>*/}
      </div>

      <ChooseDownloadPathModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
      <NotImplemented
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
      />
    </motion.div>
  );
}
