import { Config } from "../util/config";
import { ContentPagesResult } from "../vite-env";

const URL =
  import.meta.env.NODE_ENV === "development"
    ? "http://127.0.0.1:3551"
    : Config.BACKEND_URL;

type ApiResponse<T> = {
  success: boolean;
  data?: T;
  error?: string;
};

async function request<T>(
  endpoint: string,
  options?: RequestInit,
): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(`${URL}${endpoint}`, {
      ...options,
      headers: {
        ...(options?.headers ?? {}),
      },
    });

    if (!response.ok) {
      const text = await response.text();
      return {
        success: false,
        error: text || `Request failed: ${response.status}`,
      };
    }

    const contentType = response.headers.get("content-type") || "";
    const data = contentType.includes("application/json")
      ? await response.json()
      : await response.text();

    return { success: true, data };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Unknown error",
    };
  }
}

export const ENDPOINTS = {
  CONTENT_PAGES: "/content/api/pages/fortnite-game",
  SHOP: "/fortnite/api/storefront/v2/catalog",
  LOGIN: "/account/api/oauth/token",

  MCP_QUERY_PROFILE: "/fortnite/api/game/v2/profile",

  LEADERBOARD_STATSV2: "/fortnite/api/statsv2/leaderboards",
  LEADERBOARD_GLOBAL: "/fortnite/api/leaderboards/type/global/stat",
} as const;

export const api = {
  getContentPages: () => request<ContentPagesResult>(ENDPOINTS.CONTENT_PAGES),

  getShopCatalog: () => request<any>(ENDPOINTS.SHOP),

  login: (email: string, password: string) =>
    request<any>(ENDPOINTS.LOGIN, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: `Basic ${btoa(`${email}:${password}`)}`,
      },
      body: `grant_type=password&username=${email}&password=${password}`,
    }),

  postQueryProfile: (
    accountId: string,
    profileId: "athena" | "common_core",
    token: string,
    rvn: number = -1,
  ) =>
    request<any>(
      `${ENDPOINTS.MCP_QUERY_PROFILE}/${accountId}/client/QueryProfile?profileId=${profileId}&rvn=${rvn}`,
      {
        method: "POST",
        headers: {
          Authorization: `bearer ${token}`,
          "Content-Type": "application/json",
        },
      },
    ),

  getStatsV2Leaderboard: (leaderboardName: string, maxSize: number = 100) =>
    request<{
      maxSize: number;
      entries: {
        displayName: string;
        account: string;
        value: number;
      }[];
    }>(
      `${ENDPOINTS.LEADERBOARD_STATSV2}/${leaderboardName}?maxSize=${maxSize}`,
    ),

  postGlobalLeaderboard: (
    leaderboardName: string,
    window: "alltime" | "weekly" | "daily" = "alltime",
  ) =>
    request<{
      statName: string;
      statWindow: string;
      entries: {
        accountId: string;
        displayName: string;
        rank: number;
        value: number;
      }[];
    }>(`${ENDPOINTS.LEADERBOARD_GLOBAL}/${leaderboardName}/window/${window}`, {
      method: "POST",
    }),

  getPaks: () =>
    request<
      {
        name: string;
        size: number;
      }[]
    >("/api/launcher/paks"),
};
