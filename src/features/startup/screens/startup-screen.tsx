import Constants from "expo-constants";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useMemo, useState } from "react";
import {
  Image,
  Linking,
  Platform,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useAuthStore } from "@/features/auth";
import { colors } from "@/theme/tokens";

import { LoadingStatus } from "../components/loading-status";
import { StartupBrand } from "../components/startup-brand";
import { StartupStateCard } from "../components/startup-state-card";
import { useAppReleasePolicy } from "../hooks/use-app-release-policy";
import { compareSemanticVersions } from "../model/compare-semantic-versions";

type StartupState =
  | "loading"
  | "network-error"
  | "maintenance"
  | "force-update"
  | "optional-update"
  | "ready";

const currentVersion = Constants.expoConfig?.version ?? "1.0.0";

const symbols = {
  network: {
    ios: "wifi.slash",
    android: "wifi_off",
    web: "wifi_off",
  },
  maintenance: {
    ios: "wrench.and.screwdriver.fill",
    android: "build",
    web: "build",
  },
  update: {
    ios: "arrow.down.circle.fill",
    android: "download",
    web: "download",
  },
} as const;

async function openStore() {
  const androidPackage =
    Constants.expoConfig?.android?.package ?? "com.lch2023.allygomobile";
  const url =
    Platform.OS === "ios"
      ? "https://apps.apple.com/kr/search?term=AllyGo"
      : `https://play.google.com/store/apps/details?id=${androidPackage}`;

  await Linking.openURL(url);
}

export function StartupScreen() {
  const insets = useSafeAreaInsets();
  const releasePolicyQuery = useAppReleasePolicy();
  const authStatus = useAuthStore((auth) => auth.status);
  const session = useAuthStore((auth) => auth.session);
  const initializeAuth = useAuthStore((auth) => auth.initialize);
  const [optionalUpdateSkipped, setOptionalUpdateSkipped] = useState(false);

  useEffect(() => {
    void initializeAuth();
  }, [initializeAuth]);

  const state = useMemo<StartupState>(() => {
    if (
      releasePolicyQuery.isPending ||
      authStatus === "idle" ||
      authStatus === "loading"
    ) {
      return "loading";
    }
    if (releasePolicyQuery.isError || !releasePolicyQuery.data) {
      return "network-error";
    }

    const policy = releasePolicyQuery.data;
    if (policy.maintenanceEnabled) return "maintenance";
    if (
      compareSemanticVersions(
        currentVersion,
        policy.minimumSupportedVersion,
      ) < 0
    ) {
      return "force-update";
    }
    if (
      !optionalUpdateSkipped &&
      compareSemanticVersions(currentVersion, policy.latestVersion) < 0
    ) {
      return "optional-update";
    }
    return "ready";
  }, [
    optionalUpdateSkipped,
    authStatus,
    releasePolicyQuery.data,
    releasePolicyQuery.isError,
    releasePolicyQuery.isPending,
  ]);

  useEffect(() => {
    if (state === "ready") {
      if (authStatus !== "authenticated" || !session) {
        router.replace("/onboarding");
        return;
      }

      if (!session.user.onboardingCompleted) {
        router.replace("/(protected)/initial-setup");
        return;
      }

      router.replace(
        session.user.currentUiMode === "HELPER"
          ? "/(protected)/(helper-tabs)"
          : "/(protected)/(traveler-tabs)",
      );
    }
  }, [authStatus, session, state]);

  const cardBottom = Math.max(insets.bottom + 72, 88);
  const versionBottom = Math.max(insets.bottom + 14, 30);

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />

      <Image
        accessibilityIgnoresInvertColors
        source={require("../../../../assets/images/onboarding-background.png")}
        style={styles.decorativeBackground}
      />

      <View style={styles.brand}>
        <StartupBrand />
      </View>

      {state === "loading" || state === "ready" ? (
        <View style={[styles.loading, { bottom: versionBottom }]}>
          <LoadingStatus />
        </View>
      ) : (
        <>
          <View style={[styles.cardContainer, { bottom: cardBottom }]}>
            {state === "network-error" ? (
              <StartupStateCard
                description={
                  "연결 상태를 확인한 후\n다시 시도해 주세요."
                }
                icon={symbols.network}
                iconBackgroundColor={colors.dangerSoft}
                iconColor={colors.danger}
                onPrimaryPress={() => {
                  void releasePolicyQuery.refetch();
                }}
                primaryLabel="다시 시도"
                title="인터넷 연결을 확인해 주세요"
              />
            ) : null}

            {state === "maintenance" ? (
              <StartupStateCard
                description={
                  "더 나은 서비스를 위해 점검을 진행 중이에요.\n불편을 드려 죄송합니다."
                }
                detail={
                  releasePolicyQuery.data?.maintenanceMessage ? (
                    <View style={styles.maintenanceDetail}>
                      <Text style={styles.maintenanceMessage}>
                        {releasePolicyQuery.data.maintenanceMessage}
                      </Text>
                    </View>
                  ) : null
                }
                icon={symbols.maintenance}
                iconBackgroundColor={colors.warningSoft}
                iconColor={colors.warning}
                onPrimaryPress={() => {
                  void releasePolicyQuery.refetch();
                }}
                primaryLabel="다시 확인"
                title="서비스 점검 중이에요"
              />
            ) : null}

            {state === "force-update" ? (
              <StartupStateCard
                description={
                  "안전하고 원활한 서비스 이용을 위해\n최신 버전이 필요해요."
                }
                icon={symbols.update}
                iconBackgroundColor="rgba(37, 99, 235, 0.08)"
                iconColor={colors.primary}
                onPrimaryPress={() => {
                  void openStore();
                }}
                primaryLabel="업데이트하기"
                title={"새로운 버전으로\n업데이트해 주세요"}
              />
            ) : null}

            {state === "optional-update" ? (
              <StartupStateCard
                description={
                  "더 편리하고 안정적인 AllyGo를 위해\n최신 버전을 이용해 보세요."
                }
                icon={symbols.update}
                iconBackgroundColor="rgba(37, 99, 235, 0.08)"
                iconColor={colors.primary}
                onPrimaryPress={() => {
                  void openStore();
                }}
                onSecondaryPress={() => setOptionalUpdateSkipped(true)}
                primaryLabel="업데이트하기"
                secondaryLabel="다음에 할게요"
                title="새로운 버전이 있어요"
              />
            ) : null}
          </View>

          <Text style={[styles.version, { bottom: versionBottom }]}>
            AllyGo v{currentVersion}
          </Text>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    overflow: "hidden",
    backgroundColor: colors.background,
  },
  decorativeBackground: {
    position: "absolute",
    top: "19.5%",
    left: "50%",
    width: 340,
    height: 340,
    resizeMode: "contain",
    transform: [{ translateX: -170 }],
  },
  brand: {
    position: "absolute",
    top: "29.5%",
    left: 0,
    right: 0,
    alignItems: "center",
  },
  loading: {
    position: "absolute",
    left: 0,
    right: 0,
    alignItems: "center",
  },
  cardContainer: {
    position: "absolute",
    left: 0,
    right: 0,
    alignItems: "center",
  },
  maintenanceDetail: {
    width: "100%",
    marginTop: 2,
    borderRadius: 12,
    backgroundColor: "rgba(245, 158, 11, 0.08)",
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  maintenanceMessage: {
    color: colors.warning,
    fontSize: 13,
    fontWeight: "500",
    lineHeight: 20,
    textAlign: "center",
  },
  version: {
    position: "absolute",
    left: 0,
    right: 0,
    color: colors.textFaint,
    fontSize: 12,
    fontWeight: "400",
    letterSpacing: 0.12,
    lineHeight: 18,
    textAlign: "center",
  },
});
