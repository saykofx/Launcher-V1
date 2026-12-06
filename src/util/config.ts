type Config = {
  NAME: string;
  VERSION: string;
  BACKEND_URL: string;
  CURRENT_SEASON: number;
  CURRENT_VERSION: string;
  ALLOW_ALL_VERSIONS: boolean;
  DISCORD_LINK: string;
  LEADERBOARD_ENABLED: boolean;
  DONATE_LINK: string;
  LAUNCH_OPTIONS: {
    REDIRECT_DOWNLOAD: string;
    DOWNLOAD_PAKS: boolean;
    PAK_LINKS?: string[];

    DOWNLOAD_EXTRA_DLLS: boolean;
    DLL_LINKS?: string[];

    BUBBLE_BUILDS: string[];

    EDIT_ON_RELEASE_DLL?: string;
    RESET_ON_RELEASE_DLL?: string;
  };
};

export const Config: Config = {
  NAME: "OG",
  VERSION: "1.0.0",
  BACKEND_URL: "http://127.0.0.1:3551",
  CURRENT_SEASON: 12,
  CURRENT_VERSION: "12.41",
  ALLOW_ALL_VERSIONS: false, // for importing it wont let u launch
  DISCORD_LINK: "https://discord.gg/VJRaGjAg",
  LEADERBOARD_ENABLED: false, // if ur not using reload set this to false unless u have the fortnite leaderboard setup
  DONATE_LINK: "",
  LAUNCH_OPTIONS: {
    REDIRECT_DOWNLOAD:
      "https://ttttttttttttttttttttttttttttttttttt.vercel.app/Tellurium.dll", // if u dont know what this is, leave it AS IS...
    DOWNLOAD_PAKS: false,
    PAK_LINKS: [
      "https://cdn.discordapp.com/attachments/1463393025534197907/1470996017250959561/testtt.pak?ex=698d534c&is=698c01cc&hm=1b721bc044066cb427429ca92a2928e58a4d4e7a97d54fb023f63d5162f99a46&",
      "https://cdn.discordapp.com/attachments/1463393025534197907/1470996017598955552/testtt.sig?ex=698d534c&is=698c01cc&hm=efa2bbaaf27fba9601a3b3ff92f54f9fed42371c3f0028197e3ad79c0f374926&",
    ],
    DOWNLOAD_EXTRA_DLLS: false,
    DLL_LINKS: [
      "https://cdn.discordapp.com/attachments/1463393025534197907/1470982479618768946/testdll.dll?ex=698f40f0&is=698def70&hm=ea8227fb4b77c80d8b2530e49dc14472ea381dc626fd8382d4a06f36bab5674b&",
    ],

    BUBBLE_BUILDS: [""],

    EDIT_ON_RELEASE_DLL: "",
    RESET_ON_RELEASE_DLL: "",
  },
};
