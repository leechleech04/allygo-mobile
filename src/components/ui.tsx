import { SymbolView, SymbolViewProps } from "expo-symbols";
import { PropsWithChildren, ReactNode } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { colors, shadows } from "@/theme/tokens";

export function Screen({ children }: PropsWithChildren) {
  return (
    <SafeAreaView edges={["top", "bottom"]} style={styles.screen}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.flex}
      >
        {children}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

export function ScreenScroll({ children }: PropsWithChildren) {
  return (
    <ScrollView
      contentContainerStyle={styles.scrollContent}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      {children}
    </ScrollView>
  );
}

export function AppHeader({
  title,
  onBack,
}: {
  title: string;
  onBack?: () => void;
}) {
  return (
    <View style={styles.header}>
      {onBack ? (
        <Pressable
          accessibilityLabel="뒤로 가기"
          accessibilityRole="button"
          hitSlop={10}
          onPress={onBack}
          style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
        >
          <SymbolView
            name={{ ios: "chevron.left", android: "arrow_back", web: "chevron_left" }}
            size={20}
            tintColor={colors.textSecondary}
          />
        </Pressable>
      ) : (
        <View style={styles.backButton} />
      )}
      <Text style={styles.headerTitle}>{title}</Text>
      <View style={styles.backButton} />
    </View>
  );
}

export function Card({
  children,
  style,
}: PropsWithChildren<{ style?: ViewStyle }>) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function Field({
  label,
  error,
  right,
  ...props
}: TextInputProps & {
  label: string;
  error?: string | null;
  right?: ReactNode;
}) {
  return (
    <View style={styles.fieldGroup}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <View style={[styles.fieldShell, error ? styles.fieldShellError : null]}>
        <TextInput
          autoCapitalize="none"
          placeholderTextColor={colors.textMuted}
          style={styles.input}
          {...props}
        />
        {right}
      </View>
      {error ? <Text style={styles.fieldError}>{error}</Text> : null}
    </View>
  );
}

export function PrimaryButton({
  label,
  onPress,
  disabled,
  loading,
  secondary,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  secondary?: boolean;
}) {
  const inactive = disabled || loading;
  return (
    <Pressable
      accessibilityRole="button"
      disabled={inactive}
      onPress={onPress}
      style={({ pressed }) => [
        styles.primaryButton,
        secondary && styles.secondaryButton,
        inactive && styles.buttonDisabled,
        pressed && styles.pressed,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={secondary ? colors.primary : colors.surface} />
      ) : (
        <Text style={[styles.primaryLabel, secondary && styles.secondaryLabel]}>
          {label}
        </Text>
      )}
    </Pressable>
  );
}

export function InlineMessage({
  message,
  tone = "danger",
}: {
  message?: string | null;
  tone?: "danger" | "success" | "info";
}) {
  if (!message) return null;
  return (
    <View
      accessibilityRole="alert"
      style={[
        styles.message,
        tone === "success" && styles.messageSuccess,
        tone === "info" && styles.messageInfo,
      ]}
    >
      <Text
        style={[
          styles.messageText,
          tone === "success" && styles.messageTextSuccess,
          tone === "info" && styles.messageTextInfo,
        ]}
      >
        {message}
      </Text>
    </View>
  );
}

export function CheckRow({
  checked,
  label,
  onPress,
  badge,
}: {
  checked: boolean;
  label: string;
  onPress: () => void;
  badge?: string;
}) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      onPress={onPress}
      style={({ pressed }) => [styles.checkRow, pressed && styles.pressed]}
    >
      <View style={[styles.checkbox, checked && styles.checkboxChecked]}>
        {checked ? (
          <SymbolView
            name={{ ios: "checkmark", android: "check", web: "check" }}
            size={14}
            tintColor={colors.surface}
          />
        ) : null}
      </View>
      {badge ? <Text style={styles.badge}>{badge}</Text> : null}
      <Text style={styles.checkLabel}>{label}</Text>
    </Pressable>
  );
}

export function SwitchRow({
  value,
  onValueChange,
  title,
  description,
}: {
  value: boolean;
  onValueChange: (value: boolean) => void;
  title: string;
  description: string;
}) {
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityState={{ checked: value }}
      onPress={() => onValueChange(!value)}
      style={({ pressed }) => [styles.switchRow, pressed && styles.pressed]}
    >
      <View style={styles.switchCopy}>
        <Text style={styles.switchTitle}>{title}</Text>
        <Text style={styles.switchDescription}>{description}</Text>
      </View>
      <View style={[styles.switchTrack, value && styles.switchTrackOn]}>
        <View style={[styles.switchThumb, value && styles.switchThumbOn]} />
      </View>
    </Pressable>
  );
}

export function StepProgress({ active }: { active: 1 | 2 | 3 }) {
  const steps = ["계정 정보", "휴대폰 인증", "초기 설정"];
  return (
    <View style={styles.steps}>
      {steps.map((step, index) => {
        const number = (index + 1) as 1 | 2 | 3;
        const done = number < active;
        const selected = number === active;
        return (
          <View key={step} style={styles.step}>
            <View style={[styles.stepDot, (done || selected) && styles.stepDotActive]}>
              <Text style={[styles.stepNumber, (done || selected) && styles.stepNumberActive]}>
                {done ? "✓" : number}
              </Text>
            </View>
            <Text style={[styles.stepLabel, selected && styles.stepLabelActive]}>{step}</Text>
          </View>
        );
      })}
    </View>
  );
}

export type AppSymbolName = SymbolViewProps["name"];

const styles = StyleSheet.create({
  flex: { flex: 1 },
  screen: { flex: 1, backgroundColor: colors.background },
  scrollContent: { flexGrow: 1, paddingHorizontal: 16, paddingBottom: 28 },
  header: {
    height: 54,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },
  backButton: {
    width: 36,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    backgroundColor: "rgba(226,232,240,0.48)",
  },
  headerTitle: { color: colors.textPrimary, fontSize: 17, fontWeight: "700" },
  card: {
    borderRadius: 20,
    backgroundColor: colors.surface,
    padding: 20,
    ...shadows.card,
  },
  fieldGroup: { gap: 7 },
  fieldLabel: { color: colors.textSecondary, fontSize: 12, fontWeight: "600" },
  fieldShell: {
    minHeight: 52,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    backgroundColor: colors.surface,
    paddingHorizontal: 14,
  },
  fieldShellError: { borderColor: colors.danger },
  input: { flex: 1, color: colors.textPrimary, fontSize: 15, paddingVertical: 13 },
  fieldError: { color: colors.danger, fontSize: 12, lineHeight: 18 },
  primaryButton: {
    minHeight: 52,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 16,
    backgroundColor: colors.primary,
    paddingHorizontal: 20,
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: colors.primary,
    backgroundColor: colors.surface,
  },
  buttonDisabled: { backgroundColor: "#DDE5F0", borderColor: "#DDE5F0" },
  primaryLabel: { color: colors.surface, fontSize: 16, fontWeight: "700" },
  secondaryLabel: { color: colors.primary },
  pressed: { opacity: 0.72 },
  message: {
    borderRadius: 12,
    backgroundColor: colors.dangerSoft,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  messageSuccess: { backgroundColor: "rgba(34,197,94,0.09)" },
  messageInfo: { backgroundColor: colors.primarySoft },
  messageText: { color: colors.danger, fontSize: 12, lineHeight: 18 },
  messageTextSuccess: { color: "#15803D" },
  messageTextInfo: { color: colors.primary },
  checkRow: { minHeight: 40, flexDirection: "row", alignItems: "center", gap: 9 },
  checkbox: {
    width: 20,
    height: 20,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 6,
    backgroundColor: colors.surface,
  },
  checkboxChecked: { borderColor: colors.primary, backgroundColor: colors.primary },
  badge: {
    borderRadius: 6,
    backgroundColor: colors.primarySoft,
    color: colors.primary,
    fontSize: 10,
    fontWeight: "700",
    paddingHorizontal: 5,
    paddingVertical: 2,
  },
  checkLabel: { flex: 1, color: colors.textPrimary, fontSize: 13, lineHeight: 20 },
  switchRow: { flexDirection: "row", alignItems: "center", gap: 16 },
  switchCopy: { flex: 1, gap: 5 },
  switchTitle: { color: colors.textPrimary, fontSize: 15, fontWeight: "700" },
  switchDescription: { color: colors.textSecondary, fontSize: 12, lineHeight: 18 },
  switchTrack: {
    width: 42,
    height: 26,
    justifyContent: "center",
    borderRadius: 13,
    backgroundColor: "#CBD5E1",
    padding: 3,
  },
  switchTrackOn: { backgroundColor: colors.primary },
  switchThumb: { width: 20, height: 20, borderRadius: 10, backgroundColor: colors.surface },
  switchThumbOn: { alignSelf: "flex-end" },
  steps: { flexDirection: "row", justifyContent: "center", gap: 16, paddingVertical: 6 },
  step: { flexDirection: "row", alignItems: "center", gap: 5 },
  stepDot: {
    width: 18,
    height: 18,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 9,
    backgroundColor: "#E2E8F0",
  },
  stepDotActive: { backgroundColor: colors.primary },
  stepNumber: { color: colors.textMuted, fontSize: 10, fontWeight: "700" },
  stepNumberActive: { color: colors.surface },
  stepLabel: { color: colors.textMuted, fontSize: 11 },
  stepLabelActive: { color: colors.primary, fontWeight: "700" },
});
