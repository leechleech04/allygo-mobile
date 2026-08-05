import { SymbolView } from "expo-symbols";
import { StyleSheet, Text, View } from "react-native";

import { colors } from "@/theme/tokens";

interface HelperRowProps {
  accent: "green" | "blue";
  details: string;
  name: string;
  rating: string;
  supportMode: string;
}

function HelperRow({
  accent,
  details,
  name,
  rating,
  supportMode,
}: HelperRowProps) {
  const color = accent === "green" ? colors.green : colors.primary;
  const softColor =
    accent === "green" ? "#F0FDF4" : colors.primarySoft;

  return (
    <View style={styles.helperRow}>
      <View
        style={[
          styles.helperAvatar,
          { backgroundColor: softColor, borderColor: `${color}22` },
        ]}
      >
        <Text style={styles.avatarEmoji}>🙋</Text>
        <View style={[styles.verifiedDot, { backgroundColor: color }]}>
          <SymbolView
            name={{ ios: "checkmark", android: "check", web: "check" }}
            size={10}
            tintColor={colors.surface}
          />
        </View>
      </View>
      <View style={styles.helperCopy}>
        <View style={styles.nameRow}>
          <Text style={styles.name}>{name}</Text>
          <Text
            style={[
              styles.verifiedLabel,
              { color, backgroundColor: `${color}16` },
            ]}
          >
            인증됨
          </Text>
        </View>
        <Text style={styles.details}>{details}</Text>
        <View style={styles.ratingRow}>
          <Text style={styles.rating}>★ {rating}</Text>
          <Text style={styles.supportMode}>· {supportMode}</Text>
        </View>
      </View>
      <View style={[styles.chevron, { backgroundColor: `${color}14` }]}>
        <Text style={[styles.chevronText, { color }]}>›</Text>
      </View>
    </View>
  );
}

export function VerifiedHelperIllustration() {
  return (
    <View style={styles.card}>
      <View style={styles.greenOrb} />
      <View style={styles.blueOrb} />
      <HelperRow
        accent="green"
        details="의료 통역 · 한국어 · 영어"
        name="김민준"
        rating="4.9"
        supportMode="현장 도우미"
      />
      <HelperRow
        accent="blue"
        details="서류·행정 · 日本語 · 한국어"
        name="Yuki Tanaka"
        rating="4.8"
        supportMode="원격 도우미"
      />
      <View style={styles.assurance}>
        <SymbolView
          name={{
            ios: "shield.checkered",
            android: "verified_user",
            web: "verified_user",
          }}
          size={14}
          tintColor={colors.green}
        />
        <Text style={styles.assuranceText}>
          신원이 확인된 도우미만 연결돼요
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    height: 247,
    overflow: "hidden",
    gap: 10,
    borderRadius: 24,
    backgroundColor: colors.surface,
    padding: 20,
    shadowColor: colors.textPrimary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.07,
    shadowRadius: 12,
    elevation: 4,
  },
  greenOrb: {
    position: "absolute",
    top: 16,
    right: -8,
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "rgba(34, 197, 94, 0.07)",
  },
  blueOrb: {
    position: "absolute",
    left: -12,
    bottom: -4,
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "rgba(37, 99, 235, 0.06)",
  },
  helperRow: {
    minHeight: 84,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderRadius: 16,
    backgroundColor: colors.surface,
    paddingHorizontal: 16,
    paddingVertical: 14,
    shadowColor: colors.textPrimary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  helperAvatar: {
    width: 48,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderRadius: 15,
  },
  avatarEmoji: {
    fontSize: 22,
  },
  verifiedDot: {
    position: "absolute",
    right: -3,
    bottom: -3,
    width: 18,
    height: 18,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: colors.surface,
    borderRadius: 9,
  },
  helperCopy: {
    flex: 1,
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  name: {
    color: colors.textPrimary,
    fontSize: 13,
    fontWeight: "700",
    lineHeight: 20,
  },
  verifiedLabel: {
    borderRadius: 999,
    fontSize: 10,
    fontWeight: "600",
    lineHeight: 15,
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  details: {
    color: colors.textSecondary,
    fontSize: 11,
    fontWeight: "500",
    lineHeight: 17,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingTop: 3,
  },
  rating: {
    color: "#F59E0B",
    fontSize: 11,
    fontWeight: "600",
    lineHeight: 17,
  },
  supportMode: {
    color: colors.textMuted,
    fontSize: 11,
    lineHeight: 17,
  },
  chevron: {
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
  },
  chevronText: {
    fontSize: 24,
    lineHeight: 26,
  },
  assurance: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  assuranceText: {
    color: colors.green,
    fontSize: 11,
    fontWeight: "500",
    lineHeight: 17,
  },
});
