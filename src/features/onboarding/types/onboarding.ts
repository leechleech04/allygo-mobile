export type AllyGoPermissionStatus =
  | "NOT_DETERMINED"
  | "GRANTED"
  | "DENIED"
  | "RESTRICTED";

export interface PermissionSnapshot {
  locationStatus: AllyGoPermissionStatus;
  notificationStatus: AllyGoPermissionStatus;
  cameraStatus: AllyGoPermissionStatus;
  microphoneStatus: AllyGoPermissionStatus;
  checkedAt: string;
  updatedAt?: string;
}

export interface InitialSettings {
  nationalityCode: string;
  defaultLanguageCode: string;
  onboardingCompleted: boolean;
  onboardingCompletedAt: string | null;
  settings: {
    currentUiMode: string;
    locationSharingDefault: boolean;
    timezoneName: string;
  };
  notificationPreferences: {
    notificationCategory: string;
    pushEnabled: boolean;
    inAppEnabled: boolean;
  }[];
}
