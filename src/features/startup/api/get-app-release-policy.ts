import { apiClient } from "@/services/api/client";
import { ApiResponse } from "@/types/api";

import { AppPlatform, AppReleasePolicy } from "../types/app-release-policy";

export async function getAppReleasePolicy(
  platform: AppPlatform,
): Promise<AppReleasePolicy> {
  const response = await apiClient.get<ApiResponse<AppReleasePolicy>>(
    "/api/app-release-policy",
    {
      params: { platform },
    },
  );
  return response.data.data;
}
