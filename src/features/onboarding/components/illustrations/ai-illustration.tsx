import { SymbolView } from "expo-symbols";
import { StyleSheet, Text, View } from "react-native";

import { colors } from "@/theme/tokens";

const inputs = [
  { emoji: "🎙", label: "음성" },
  { emoji: "📝", label: "텍스트" },
  { emoji: "🖼", label: "이미지" },
];

export function AiIllustration() {
  return (
    <View style={styles.card}>
      <View style={styles.blueOrb} />
      <View style={styles.inputRow}>
        {inputs.map((input) => (
          <View key={input.label} style={styles.inputItem}>
            <View style={styles.inputBadge}>
              <Text style={styles.emoji}>{input.emoji}</Text>
            </View>
            <Text style={styles.inputLabel}>{input.label}</Text>
          </View>
        ))}
      </View>
      <Text style={styles.flowArrow}>⌄</Text>
      <View style={styles.analysis}>
        <View style={styles.analysisIcon}>
          <SymbolView
            name={{
              ios: "sparkles",
              android: "auto_awesome",
              web: "auto_awesome",
            }}
            size={18}
            tintColor={colors.surface}
          />
        </View>
        <View style={styles.analysisCopy}>
          <Text style={styles.analysisTitle}>요청 분석</Text>
          <Text style={styles.analysisDescription}>
            맥락을 파악해 도우미에게 전달해요
          </Text>
        </View>
        <Text style={styles.aiBadge}>AI 보조</Text>
      </View>
      <Text style={styles.downArrow}>↓</Text>
      <View style={styles.chatArea}>
        <View style={styles.sentBubble}>
          <Text style={styles.sentText}>병원 가는 길을 알려주세요.</Text>
          <Text style={styles.sentMeta}>한국어 → 번역됨</Text>
        </View>
        <View style={styles.receivedRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarEmoji}>🙋</Text>
          </View>
          <View style={styles.receivedBubble}>
            <Text style={styles.receivedText}>
              I&apos;ll guide you to the nearest hospital.
            </Text>
            <Text style={styles.receivedMeta}>English → 번역됨</Text>
          </View>
        </View>
        <Text style={styles.translationBadge}>실시간 채팅 번역</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    height: 378,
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
    top: -4,
    left: -12,
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "rgba(37, 99, 235, 0.06)",
  },
  inputRow: {
    height: 74,
    flexDirection: "row",
    justifyContent: "center",
    gap: 10,
  },
  inputItem: {
    alignItems: "center",
    gap: 5,
  },
  inputBadge: {
    width: 52,
    height: 52,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    backgroundColor: colors.background,
  },
  emoji: {
    fontSize: 22,
    lineHeight: 33,
  },
  inputLabel: {
    color: colors.textMuted,
    fontSize: 11,
    fontWeight: "500",
    lineHeight: 17,
  },
  flowArrow: {
    height: 26,
    color: "#BFDBFE",
    fontSize: 24,
    textAlign: "center",
  },
  analysis: {
    minHeight: 60,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderRadius: 14,
    backgroundColor: colors.primarySoft,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  analysisIcon: {
    width: 36,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 11,
    backgroundColor: colors.primary,
  },
  analysisCopy: {
    flex: 1,
  },
  analysisTitle: {
    color: "#1D4ED8",
    fontSize: 12,
    fontWeight: "700",
    lineHeight: 18,
  },
  analysisDescription: {
    color: "#3B82F6",
    fontSize: 11,
    lineHeight: 17,
  },
  aiBadge: {
    borderRadius: 999,
    backgroundColor: "rgba(37, 99, 235, 0.12)",
    color: colors.primary,
    fontSize: 10,
    fontWeight: "600",
    lineHeight: 15,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  downArrow: {
    height: 30,
    color: colors.textFaint,
    fontSize: 22,
    textAlign: "center",
  },
  chatArea: {
    gap: 6,
  },
  sentBubble: {
    alignSelf: "flex-end",
    borderTopLeftRadius: 14,
    borderTopRightRadius: 14,
    borderBottomLeftRadius: 14,
    borderBottomRightRadius: 4,
    backgroundColor: colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  sentText: {
    color: colors.surface,
    fontSize: 12,
    lineHeight: 18,
  },
  sentMeta: {
    color: "rgba(255,255,255,0.65)",
    fontSize: 10,
    lineHeight: 15,
  },
  receivedRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 6,
  },
  avatar: {
    width: 28,
    height: 28,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#99F6E4",
    borderRadius: 14,
    backgroundColor: "#F0FDF9",
  },
  avatarEmoji: {
    fontSize: 13,
  },
  receivedBubble: {
    maxWidth: 230,
    borderTopLeftRadius: 14,
    borderTopRightRadius: 14,
    borderBottomRightRadius: 14,
    borderBottomLeftRadius: 4,
    backgroundColor: "#F1F5F9",
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  receivedText: {
    color: colors.textPrimary,
    fontSize: 12,
    lineHeight: 18,
  },
  receivedMeta: {
    color: colors.textMuted,
    fontSize: 10,
    lineHeight: 15,
  },
  translationBadge: {
    alignSelf: "center",
    borderRadius: 999,
    backgroundColor: "rgba(20, 184, 166, 0.10)",
    color: colors.teal,
    fontSize: 10,
    fontWeight: "600",
    lineHeight: 15,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
});
