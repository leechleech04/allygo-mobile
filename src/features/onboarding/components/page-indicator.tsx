import { StyleSheet, View } from "react-native";

import { colors } from "@/theme/tokens";

interface PageIndicatorProps {
  currentIndex: number;
  pageCount: number;
}

export function PageIndicator({
  currentIndex,
  pageCount,
}: PageIndicatorProps) {
  return (
    <View
      accessibilityLabel={`${pageCount}개 중 ${currentIndex + 1}번째 소개`}
      style={styles.container}
    >
      {Array.from({ length: pageCount }, (_, index) => (
        <View
          key={index}
          style={[
            styles.dot,
            index === currentIndex && styles.activeDot,
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 7,
    flexDirection: "row",
    justifyContent: "center",
    gap: 6,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 999,
    backgroundColor: colors.textFaint,
  },
  activeDot: {
    width: 24,
    backgroundColor: colors.primary,
  },
});
