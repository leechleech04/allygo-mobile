import { StyleSheet, Text, View } from "react-native";

import { colors } from "@/theme/tokens";

export function LoadingStatus() {
  return (
    <View
      accessibilityLabel="앱 시작 정보를 불러오는 중"
      accessibilityRole="progressbar"
      style={styles.container}
    >
      <View style={styles.dots}>
        <View style={[styles.dot, styles.primaryDot]} />
        <View style={[styles.dot, styles.tealDot]} />
        <View style={[styles.dot, styles.greenDot]} />
      </View>
      <Text style={styles.label}>안전한 연결을 준비하고 있어요</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    gap: 10,
  },
  dots: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    height: 8,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  primaryDot: {
    backgroundColor: colors.primary,
    opacity: 0.7,
    transform: [{ scale: 1.15 }],
  },
  tealDot: {
    backgroundColor: colors.teal,
    opacity: 0.45,
  },
  greenDot: {
    backgroundColor: colors.green,
    opacity: 0.25,
    transform: [{ scale: 0.8 }],
  },
  label: {
    color: colors.textMuted,
    fontSize: 12,
    fontWeight: "500",
    letterSpacing: -0.06,
    lineHeight: 18,
  },
});
