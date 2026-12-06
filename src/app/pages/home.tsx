import { ExternalLink } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import { SmallShop } from "../components/home/smallShop";
import { useTheme } from "../../hooks/useTheme";

import { motion } from "framer-motion";
import { ProfileCardsRow } from "../components/home/greeting";
import { News } from "../components/home/news";
import { open } from "@tauri-apps/plugin-shell";
import { Config } from "../../util/config";

export function Home() {
  const auth = useAuth.user();
  const colors = useTheme();

  if (!auth.isValidSession()) {
    console.log("User is unauthenticated");
    return null;
  }

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.2, damping: 30, stiffness: 330 }}
      className={`p-4 w-full h-full text-white ${colors.current.background.secondary}`}
    >
      <div
        className={`w-full relative rounded-lg overflow-hidden text-white h-max mb-6`}
      >
        <ProfileCardsRow />
      </div>
      <News />
      <div className="flex flex-row gap-2 w-full">
        <div className="w-full">
          <div className="relative rounded-lg overflow-hidden bg-gray-900 text-white h-62.5 mb-6">
            <img
              src="https://cdn2.unrealengine.com/Fortnite%2Fblog%2Ftwitch-prime-faq%2FTwitchPrime_Header-1920x400-ed1189e37bb3de62f1fa09beda11d48859964c98.jpg"
              className="w-full h-full object-cover opacity-50"
            />
            <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/0 to-transparent">
              <div className="h-full flex flex-col justify-center p-6">
                <h3 className="text-2xl font-bold mb-2">Support Us!</h3>
                <p className="text-sm text-gray-200 mb-4 max-w-lg">
                  Help keep our servers running and support ongoing development.
                  Every contribution makes a difference!
                </p>
                <button
                  onClick={() => open(Config.DONATE_LINK)}
                  className="bg-white hover:bg-gray-200 active:bg-gray-300 rounded-md text-black font-medium cursor-pointer transition-colors px-5 py-2 text-sm inline-flex items-center gap-2 w-fit"
                >
                  Donate Now
                  <ExternalLink size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
        <SmallShop />
      </div>
      <div className="h-5 w-full" />
    </motion.div>
  );
}
