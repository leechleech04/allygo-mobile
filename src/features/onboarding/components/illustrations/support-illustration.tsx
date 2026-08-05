import { SymbolView } from "expo-symbols";
import { StyleSheet, Text, View } from "react-native";

import { colors } from "@/theme/tokens";

const supportTags = ["통역 지원", "길 찾기", "서류 도움", "현장 동행"];

function Person({
  helper = false,
}: {
  helper?: boolean;
}) {
  return (
    <View style={styles.personColumn}>
      <View
        style={[
          styles.personBadge,
          helper && styles.helperBadge,
        ]}
      >
        <SymbolView
          name={{ ios: "person.fill", android: "person", web: "person" }}
          size={34}
          tintColor={helper ? colors.teal : colors.primary}
        />
      </View>
      <Text style={styles.personTitle}>{helper ? "도우미" : "여행객"}</Text>
      <Text style={styles.personCaption}>
        {helper ? "지원 제공" : "도움 요청"}
      </Text>
    </View>
  );
}

export function SupportIllustration() {
  return (
    <View style={styles.card}>
      <View style={styles.blueOrb} />
      <View style={styles.tealOrb} />
      <View style={styles.peopleRow}>
        <Person />
        <View style={styles.connection}>
          <View style={styles.connectionLine} />
          <View style={styles.checkBadge}>
            <SymbolView
              name={{
                ios: "checkmark",
                android: "check",
                web: "check",
              }}
              size={14}
              tintColor={colors.surface}
            />
          </View>
          <View style={styles.supportMode}>
            <Text style={styles.remoteMode}>원격 지원</Text>
            <Text style={styles.onSiteMode}>현장 지원</Text>
          </View>
        </View>
        <Person helper />
      </View>
      <View style={styles.tags}>
        {supportTags.map((tag) => (
          <View key={tag} style={styles.tag}>
            <Text style={styles.tagText}>{tag}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    height: 214,
    overflow: "hidden",
    borderRadius: 24,
    backgroundColor: colors.surface,
    padding: 20,
    shadowColor: colors.textPrimary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.07,
    shadowRadius: 12,
    elevation: 4,
  },
  blueOrb: {
    position: "absolute",
    top: 12,
    right: 8,
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: "rgba(37, 99, 235, 0.07)",
  },
  tealOrb: {
    position: "absolute",
    bottom: -8,
    left: 8,
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "rgba(20, 184, 166, 0.08)",
  },
  peopleRow: {
    height: 112,
    flexDirection: "row",
    alignItems: "flex-start",
  },
  personColumn: {
    flex: 1,
    alignItems: "center",
    gap: 3,
  },
  personBadge: {
    width: 64,
    height: 64,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 5,
    borderRadius: 20,
    backgroundColor: colors.primarySoft,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.14,
    shadowRadius: 8,
    elevation: 3,
  },
  helperBadge: {
    backgroundColor: "#F0FDF9",
    shadowColor: colors.teal,
  },
  personTitle: {
    color: colors.textPrimary,
    fontSize: 12,
    fontWeight: "700",
    lineHeight: 18,
  },
  personCaption: {
    color: colors.textMuted,
    fontSize: 11,
    lineHeight: 17,
  },
  connection: {
    width: 72,
    alignItems: "center",
    paddingTop: 15,
  },
  connectionLine: {
    position: "absolute",
    top: 31,
    width: 72,
    height: 1,
    backgroundColor: colors.textFaint,
  },
  checkBadge: {
    width: 28,
    height: 28,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 14,
    backgroundColor: colors.green,
  },
  supportMode: {
    alignItems: "center",
    gap: 4,
    paddingTop: 8,
  },
  remoteMode: {
    color: colors.teal,
    fontSize: 10,
    fontWeight: "600",
    lineHeight: 15,
  },
  onSiteMode: {
    color: colors.primary,
    fontSize: 10,
    fontWeight: "600",
    lineHeight: 15,
  },
  tags: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 6,
    paddingTop: 12,
  },
  tag: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    backgroundColor: "#F1F5F9",
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  tagText: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: "500",
    lineHeight: 18,
  },
});
