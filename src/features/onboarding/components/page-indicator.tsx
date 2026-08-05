import { useEffect } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import Animated, {
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

import { colors } from "@/theme/tokens";

interface PageIndicatorProps {
  currentIndex: number;
  pageCount: number;
  onPagePress: (index: number) => void;
}

const animationConfig = {
  duration: 240,
};

function IndicatorItem({
  index,
  isActive,
  onPress,
}: {
  index: number;
  isActive: boolean;
  onPress: () => void;
}) {
  const progress = useSharedValue(isActive ? 1 : 0);

  useEffect(() => {
    progress.value = withTiming(isActive ? 1 : 0, animationConfig);
  }, [isActive, progress]);

  const animatedStyle = useAnimatedStyle(() => ({
    width: 7 + 17 * progress.value,
    backgroundColor: interpolateColor(
      progress.value,
      [0, 1],
      [colors.textFaint, colors.primary],
    ),
  }));

  return (
    <Pressable
      accessibilityLabel={`${index + 1}번째 소개 페이지로 이동`}
      accessibilityRole="button"
      accessibilityState={{ selected: isActive }}
      hitSlop={10}
      onPress={onPress}
    >
      <Animated.View style={[styles.dot, animatedStyle]} />
    </Pressable>
  );
}

export function PageIndicator({
  currentIndex,
  pageCount,
  onPagePress,
}: PageIndicatorProps) {
  return (
    <View
      accessibilityLabel={`${pageCount}개 중 ${currentIndex + 1}번째 소개`}
      style={styles.container}
    >
      {Array.from({ length: pageCount }, (_, index) => (
        <IndicatorItem
          key={index}
          index={index}
          isActive={index === currentIndex}
          onPress={() => onPagePress(index)}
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
    alignItems: "center",
    gap: 6,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 999,
    backgroundColor: colors.textFaint,
  },
});
