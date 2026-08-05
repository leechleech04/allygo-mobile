import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { colors } from "@/theme/tokens";

import { AiIllustration } from "../components/illustrations/ai-illustration";
import { SupportIllustration } from "../components/illustrations/support-illustration";
import { VerifiedHelperIllustration } from "../components/illustrations/verified-helper-illustration";
import { OnboardingHeader } from "../components/onboarding-header";
import { PageIndicator } from "../components/page-indicator";
import { SafetyNotice } from "../components/safety-notice";
import { introductionSlides } from "../constants/introduction-slides";
import {
  completeOnboardingIntroduction,
  hasCompletedOnboardingIntroduction,
} from "../model/onboarding-storage";

function SlideIllustration({ index }: { index: number }) {
  if (index === 0) return <SupportIllustration />;
  if (index === 1) return <AiIllustration />;
  return <VerifiedHelperIllustration />;
}

export function OnboardingIntroductionScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isCheckingCompletion, setIsCheckingCompletion] = useState(true);
  const [isCompleting, setIsCompleting] = useState(false);
  const currentSlide = introductionSlides[currentIndex];
  const isLastSlide = currentIndex === introductionSlides.length - 1;

  useEffect(() => {
    let isMounted = true;

    const checkCompletion = async () => {
      try {
        const hasCompleted =
          await hasCompletedOnboardingIntroduction();
        if (!isMounted) return;

        if (hasCompleted) {
          router.replace("/onboarding/policy");
          return;
        }
      } catch {
        // Storage failure should not block the user from onboarding.
      } finally {
        if (isMounted) {
          setIsCheckingCompletion(false);
        }
      }
    };

    void checkCompletion();

    return () => {
      isMounted = false;
    };
  }, []);

  const completeIntroduction = async () => {
    if (isCompleting) return;

    setIsCompleting(true);
    try {
      await completeOnboardingIntroduction();
    } finally {
      router.replace("/onboarding/policy");
    }
  };

  const handlePrimaryPress = () => {
    if (isLastSlide) {
      void completeIntroduction();
      return;
    }
    setCurrentIndex((index) => index + 1);
  };

  if (isCheckingCompletion) {
    return (
      <View style={styles.loadingScreen}>
        <StatusBar style="dark" />
      </View>
    );
  }

  return (
    <SafeAreaView edges={["top", "bottom"]} style={styles.screen}>
      <StatusBar style="dark" />
      <OnboardingHeader
        disabled={isCompleting}
        onSkip={() => {
          void completeIntroduction();
        }}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.copy}>
          <Text style={styles.title}>{currentSlide.title}</Text>
          <Text style={styles.description}>
            {currentSlide.description}
          </Text>
        </View>
        <SlideIllustration index={currentIndex} />
      </ScrollView>

      <View style={styles.footer}>
        <SafetyNotice />
        <PageIndicator
          currentIndex={currentIndex}
          pageCount={introductionSlides.length}
          onPagePress={setCurrentIndex}
        />
        <Pressable
          accessibilityRole="button"
          disabled={isCompleting}
          onPress={handlePrimaryPress}
          style={({ pressed }) => [
            styles.primaryButton,
            pressed && styles.pressed,
            isCompleting && styles.disabled,
          ]}
        >
          <Text style={styles.primaryLabel}>
            {isLastSlide ? "계속하기" : "다음"}
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loadingScreen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: 16,
  },
  copy: {
    minHeight: 107,
    paddingBottom: 20,
  },
  title: {
    color: colors.textPrimary,
    fontSize: 22,
    fontWeight: "700",
    letterSpacing: -0.44,
    lineHeight: 30,
  },
  description: {
    color: colors.textSecondary,
    fontSize: 14,
    fontWeight: "400",
    letterSpacing: -0.14,
    lineHeight: 23,
    paddingTop: 10,
  },
  footer: {
    gap: 12,
    backgroundColor: colors.background,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 10,
  },
  primaryButton: {
    width: "100%",
    maxWidth: 370,
    height: 52,
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 16,
    backgroundColor: colors.primary,
  },
  primaryLabel: {
    color: colors.surface,
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: -0.16,
    lineHeight: 24,
  },
  pressed: {
    opacity: 0.78,
  },
  disabled: {
    opacity: 0.55,
  },
});
