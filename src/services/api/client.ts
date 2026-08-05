import { create } from "axios";

import { env } from "@/config/env";

export const apiClient = create({
  baseURL: env.apiBaseUrl,
  timeout: 10_000,
  headers: {
    Accept: "application/json",
  },
});
