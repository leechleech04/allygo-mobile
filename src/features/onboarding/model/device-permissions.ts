import * as Camera from "expo-camera";
import * as Location from "expo-location";
import * as Notifications from "expo-notifications";
import {
  getRecordingPermissionsAsync,
  requestRecordingPermissionsAsync,
} from "expo-audio";
import { Platform } from "react-native";

import {
  AllyGoPermissionStatus,
  PermissionSnapshot,
} from "../types/onboarding";

type PermissionResponse = { status: string; granted: boolean; canAskAgain?: boolean };

function mapStatus(response: PermissionResponse): AllyGoPermissionStatus {
  if (response.granted || response.status === "granted") return "GRANTED";
  if (response.status === "undetermined") return "NOT_DETERMINED";
  if (response.canAskAgain === false) return "RESTRICTED";
  return "DENIED";
}

async function getNotificationStatus(): Promise<AllyGoPermissionStatus> {
  const response = await Notifications.getPermissionsAsync();
  if (
    response.granted ||
    response.ios?.status === Notifications.IosAuthorizationStatus.PROVISIONAL
  ) {
    return "GRANTED";
  }
  return mapStatus(response);
}

export async function getDevicePermissionSnapshot(): Promise<PermissionSnapshot> {
  if (Platform.OS === "web") {
    const checkedAt = new Date().toISOString();
    return {
      locationStatus: "NOT_DETERMINED",
      notificationStatus: "NOT_DETERMINED",
      cameraStatus: "NOT_DETERMINED",
      microphoneStatus: "NOT_DETERMINED",
      checkedAt,
    };
  }

  const [location, notificationStatus, camera, microphone] = await Promise.all([
    Location.getForegroundPermissionsAsync(),
    getNotificationStatus(),
    Camera.Camera.getCameraPermissionsAsync(),
    getRecordingPermissionsAsync(),
  ]);
  return {
    locationStatus: mapStatus(location),
    notificationStatus,
    cameraStatus: mapStatus(camera),
    microphoneStatus: mapStatus(microphone),
    checkedAt: new Date().toISOString(),
  };
}

export type PermissionKey = "location" | "notification" | "camera" | "microphone";

export async function requestSelectedPermissions(selected: PermissionKey[]) {
  if (Platform.OS === "web") return getDevicePermissionSnapshot();

  for (const key of selected) {
    if (key === "location") await Location.requestForegroundPermissionsAsync();
    if (key === "notification") {
      if (Platform.OS === "android") {
        await Notifications.setNotificationChannelAsync("default", {
          name: "기본 알림",
          importance: Notifications.AndroidImportance.DEFAULT,
        });
      }
      await Notifications.requestPermissionsAsync();
    }
    if (key === "camera") await Camera.Camera.requestCameraPermissionsAsync();
    if (key === "microphone") await requestRecordingPermissionsAsync();
  }
  return getDevicePermissionSnapshot();
}
