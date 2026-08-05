export type AppPlatform = "IOS" | "ANDROID";

export interface AppReleasePolicy {
  releasePolicyId: number;
  platform: AppPlatform;
  minimumSupportedVersion: string;
  latestVersion: string;
  maintenanceEnabled: boolean;
  maintenanceMessage: string | null;
  updatedAt: string;
}
