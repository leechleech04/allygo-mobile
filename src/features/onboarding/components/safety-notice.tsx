import { SymbolView } from "expo-symbols";
import { StyleSheet, Text, View } from "react-native";

import { colors } from "@/theme/tokens";

export function SafetyNotice() {
  return (
    <View
      accessibilityRole="text"
      style={styles.container}
    >
      <SymbolView
        name={{ ios: "shield", android: "shield", web: "shield" }}
        size={13}
        tintColor="#D97706"
      />
      <Text style={styles.text}>
        AllyGo는 긴급 구조기관을 대신하지 않습니다. 긴급 상황에서는
        현지 공식 기관에 연락하세요.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    minHeight: 55,
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    borderWidth: 1,
    borderColor: "rgba(245, 158, 11, 0.18)",
    borderRadius: 12,
    backgroundColor: "rgba(245, 158, 11, 0.07)",
    paddingHorizontal: 13,
    paddingVertical: 11,
  },
  text: {
    flex: 1,
    color: colors.textSecondary,
    fontSize: 11,
    fontWeight: "400",
    letterSpacing: -0.055,
    lineHeight: 17,
  },
});
