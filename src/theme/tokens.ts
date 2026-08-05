export const colors = {
  background: "#F8FAFC",
  surface: "#FFFFFF",
  primary: "#2563EB",
  primarySoft: "#EFF6FF",
  textPrimary: "#0F172A",
  textSecondary: "#475569",
  textMuted: "#94A3B8",
  textFaint: "#CBD5E1",
  border: "#E2E8F0",
  danger: "#EF4444",
  dangerSoft: "rgba(239, 68, 68, 0.08)",
  warning: "#B45309",
  warningSoft: "rgba(245, 158, 11, 0.10)",
  teal: "#14B8A6",
  green: "#22C55E",
} as const;

export const radii = {
  button: 14,
  badge: 16,
  card: 20,
  logo: 28,
} as const;

export const shadows = {
  card: {
    shadowColor: colors.textPrimary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 5,
  },
  logo: {
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 14,
    elevation: 6,
  },
} as const;
