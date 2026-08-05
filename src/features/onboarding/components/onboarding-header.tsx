import { Image, Pressable, StyleSheet, Text, View } from "react-native";

import { colors } from "@/theme/tokens";

interface OnboardingHeaderProps {
  disabled?: boolean;
  onSkip: () => void;
}

export function OnboardingHeader({
  disabled,
  onSkip,
}: OnboardingHeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Image
          accessibilityIgnoresInvertColors
          source={require("../../../../assets/images/allygo-logo.png")}
          style={styles.logo}
        />
      </View>
      <Pressable
        accessibilityRole="button"
        disabled={disabled}
        hitSlop={10}
        onPress={onSkip}
        style={({ pressed }) => [
          styles.skipButton,
          pressed && styles.pressed,
        ]}
      >
        <Text style={styles.skipLabel}>건너뛰기</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 52,
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 12,
  },
  logoContainer: {
    width: 34,
    height: 34,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
    backgroundColor: colors.primarySoft,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.14,
    shadowRadius: 4,
    elevation: 2,
  },
  logo: {
    width: 22,
    height: 22,
    resizeMode: "contain",
  },
  skipButton: {
    minHeight: 29,
    justifyContent: "center",
    paddingVertical: 4,
  },
  skipLabel: {
    color: colors.textMuted,
    fontSize: 14,
    fontWeight: "500",
    letterSpacing: -0.14,
    lineHeight: 21,
  },
  pressed: {
    opacity: 0.6,
  },
});
