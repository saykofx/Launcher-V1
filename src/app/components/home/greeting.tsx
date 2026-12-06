import { useProfileStore } from "../../../stores/profile";
import { useUserStore } from "../../../stores/user";
import { useTheme } from "../../../hooks/useTheme";

const VBUCKS_ICON = "/fortnite-v-bucks.png";
const BATTLE_PASS_ICON = "/battlepass_premium.png";

const cardBaseClasses =
  "flex items-center gap-4 rounded-lg w-full min-w-[280px]";

function GreetingCard() {
  const favoriteCharacter =
    useProfileStore((s) => s.getFavoriteCharacter()) ||
    "cid_001_athena_commando_f_default";
  const displayName = useUserStore((s) => s.displayName);

  const colors = useTheme();

  const iconUrl = `https://fortnite-api.com/images/cosmetics/br/${favoriteCharacter.toLowerCase()}/icon.png`;

  return (
    <div
      className={`${cardBaseClasses} ${colors.current.background.primary} text-white`}
      style={{ height: 80 }}
    >
      <img
        src={iconUrl}
        alt={favoriteCharacter}
        className="w-20 h-20 rounded-md object-cover shadow-md flex-shrink-0"
        draggable={false}
      />
      <div className="flex flex-col justify-center leading-tight w-full">
        <span className="text-xs text-gray-300">Welcome,</span>
        <span className="text-lg font-bold truncate">{displayName}</span>
      </div>
    </div>
  );
}

function TierCard() {
  const tier =
    useProfileStore((s) => s.profiles?.athena?.stats?.attributes?.level) ?? 0;

  return (
    <div
      className={`${cardBaseClasses} bg-linear-to-r px-2 from-[#c77e27] to-[#993e19] text-white`}
      style={{ height: 80 }}
    >
      <img
        src={BATTLE_PASS_ICON}
        className="w-17 h-15 flex-shrink-0"
        draggable={false}
      />
      <div className="flex flex-col justify-center leading-tight w-full">
        <span className="text-xs uppercase text-[#d8fd8db6]">Battle Pass</span>
        <span className="text-lg font-bold truncate">
          Tier {tier.toLocaleString()}
        </span>
      </div>
    </div>
  );
}

function VbucksCard() {
  const vbucks =
    useProfileStore(
      (s) =>
        s.profiles?.common_core?.items?.["Currency:MtxPurchased"]?.quantity,
    ) ?? 0;

  return (
    <div
      className={`${cardBaseClasses} bg-linear-to-r pl-2 from-cyan-500 via-cyan-600 to-cyan-700 text-white`}
      style={{ height: 80 }}
    >
      <img
        src={VBUCKS_ICON}
        alt="V-Bucks"
        className="w-20 h-20 shrink-0"
        draggable={false}
      />
      <div className="flex flex-col justify-center leading-tight w-full">
        <span className="text-xs uppercase text-cyan-100/90">V-Bucks</span>
        <span className="text-lg font-bold truncate">
          {vbucks.toLocaleString()}
        </span>
      </div>
    </div>
  );
}

export function ProfileCardsRow() {
  return (
    <div className="flex gap-4 justify-center items-center">
      <GreetingCard />
      <TierCard />
      <VbucksCard />
    </div>
  );
}
