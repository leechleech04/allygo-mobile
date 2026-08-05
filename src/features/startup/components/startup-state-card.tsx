import { SymbolView, SymbolViewProps } from "expo-symbols";
import { PropsWithChildren, ReactNode } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { colors, radii, shadows } from "@/theme/tokens";

type SymbolName = SymbolViewProps["name"];

interface StartupStateCardProps extends PropsWithChildren {
  icon: SymbolName;
  iconColor: string;
  iconBackgroundColor: string;
  title: string;
  description: string;
  primaryLabel: string;
  onPrimaryPress: () => void;
  secondaryLabel?: string;
  onSecondaryPress?: () => void;
  detail?: ReactNode;
}

export function StartupStateCard({
  icon,
  iconColor,
  iconBackgroundColor,
  title,
  description,
  primaryLabel,
  onPrimaryPress,
  secondaryLabel,
  onSecondaryPress,
  detail,
}: StartupStateCardProps) {
  return (
    <View style={styles.card}>
      <View
        style={[
          styles.iconBadge,
          { backgroundColor: iconBackgroundColor },
        ]}
      >
        <SymbolView name={icon} size={22} tintColor={iconColor} />
      </View>

      <View style={styles.copy}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
        {detail}
      </View>

      <View style={styles.actions}>
        <Pressable
          accessibilityRole="button"
          onPress={onPrimaryPress}
          style={({ pressed }) => [
            styles.primaryButton,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.primaryLabel}>{primaryLabel}</Text>
        </Pressable>
        {secondaryLabel && onSecondaryPress ? (
          <Pressable
            accessibilityRole="button"
            onPress={onSecondaryPress}
            style={({ pressed }) => [
              styles.secondaryButton,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.secondaryLabel}>{secondaryLabel}</Text>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "92%",
    maxWidth: 370,
    alignItems: "center",
    gap: 16,
    borderRadius: radii.card,
    backgroundColor: colors.surface,
    padding: 20,
    ...shadows.card,
  },
  iconBadge: {
    width: 52,
    height: 52,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radii.badge,
  },
  copy: {
    width: "100%",
    alignItems: "center",
    gap: 6,
  },
  title: {
    maxWidth: 255,
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: "700",
    lineHeight: 23,
    textAlign: "center",
  },
  description: {
    maxWidth: 286,
    color: colors.textSecondary,
    fontSize: 14,
    fontWeight: "400",
    lineHeight: 23,
    textAlign: "center",
  },
  actions: {
    width: "100%",
  },
  primaryButton: {
    minHeight: 51,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radii.button,
    backgroundColor: colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 13,
  },
  primaryLabel: {
    color: colors.surface,
    fontSize: 15,
    fontWeight: "700",
    letterSpacing: -0.15,
    lineHeight: 23,
  },
  secondaryButton: {
    minHeight: 42,
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 10,
  },
  secondaryLabel: {
    color: colors.textSecondary,
    fontSize: 14,
    fontWeight: "500",
    lineHeight: 21,
  },
  pressed: {
    opacity: 0.75,
  },
});
