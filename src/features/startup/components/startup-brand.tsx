import { Image, StyleSheet, Text, View } from "react-native";

import { colors, radii, shadows } from "@/theme/tokens";

export function StartupBrand() {
  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Image
          accessibilityIgnoresInvertColors
          source={require("../../../../assets/images/allygo-logo.png")}
          style={styles.logo}
        />
      </View>
      <View style={styles.copy}>
        <Text style={styles.name}>AllyGo</Text>
        <Text style={styles.tagline}>
          낯선 곳에서도, 믿을 수 있는 도움
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    gap: 16,
  },
  logoContainer: {
    width: 92,
    height: 92,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radii.logo,
    backgroundColor: colors.primarySoft,
    ...shadows.logo,
  },
  logo: {
    width: 50,
    height: 50,
    resizeMode: "contain",
  },
  copy: {
    alignItems: "center",
    gap: 6,
  },
  name: {
    color: colors.textPrimary,
    fontSize: 28,
    fontWeight: "700",
    letterSpacing: -0.7,
    lineHeight: 34,
  },
  tagline: {
    color: colors.textSecondary,
    fontSize: 14,
    fontWeight: "400",
    letterSpacing: -0.14,
    lineHeight: 21,
  },
});
