import React, { useEffect } from "react";
import { View, StyleSheet, Dimensions, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RouteProp } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withRepeat,
  withSequence,
  Easing,
  FadeIn,
  FadeInUp,
  interpolate,
} from "react-native-reanimated";
import { Image } from "expo-image";

import { ThemedText } from "@/components/ThemedText";
import { RootStackParamList } from "@/navigation/RootStackNavigator";
import { Colors, Spacing, NeonColors, BorderRadius, Shadows } from "@/constants/theme";

const { width, height } = Dimensions.get("window");
const COVER_SIZE = width * 0.6;

type ReelViewerScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, "ReelViewer">;
  route: RouteProp<RootStackParamList, "ReelViewer">;
};

export default function ReelViewerScreen({
  navigation,
  route,
}: ReelViewerScreenProps) {
  const { book } = route.params;
  const insets = useSafeAreaInsets();

  const rotation = useSharedValue(0);
  const categoryPulse = useSharedValue(1);
  const spotlightX = useSharedValue(0);
  const glowOpacity = useSharedValue(0.5);

  useEffect(() => {
    rotation.value = withRepeat(
      withTiming(360, { duration: 20000, easing: Easing.linear }),
      -1,
      false
    );
    categoryPulse.value = withRepeat(
      withSequence(
        withTiming(1.15, { duration: 1500 }),
        withTiming(1, { duration: 1500 })
      ),
      -1,
      false
    );
    spotlightX.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 3000 }),
        withTiming(-1, { duration: 3000 })
      ),
      -1,
      false
    );
    glowOpacity.value = withRepeat(
      withSequence(
        withTiming(0.8, { duration: 2000 }),
        withTiming(0.4, { duration: 2000 })
      ),
      -1,
      false
    );
  }, []);

  const coverRotationStyle = useAnimatedStyle(() => ({
    transform: [
      { perspective: 1000 },
      { rotateY: `${rotation.value}deg` },
    ],
  }));

  const categoryPulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: categoryPulse.value }],
  }));

  const spotlightStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: interpolate(spotlightX.value, [-1, 1], [-100, 100]) },
    ],
    opacity: glowOpacity.value,
  }));

  const handleClose = () => {
    navigation.goBack();
  };

  const getSummary = () => {
    const desc = book.description;
    if (desc.length <= 150) return desc;
    const sentences = desc.split(". ");
    let summary = sentences[0];
    if (sentences.length > 1) {
      summary += ". " + sentences[1];
    }
    return summary.length > 150 ? summary.substring(0, 147) + "..." : summary + ".";
  };

  return (
    <View style={styles.container}>
      <Pressable style={styles.backdrop} onPress={handleClose}>
        <BlurView intensity={50} tint="dark" style={StyleSheet.absoluteFill} />
        <View style={styles.backdropOverlay} />
      </Pressable>

      <Animated.View style={[styles.spotlight, spotlightStyle]}>
        <View
          style={[
            styles.spotlightGlow,
            { backgroundColor: book.neonColor, shadowColor: book.neonColor },
          ]}
        />
      </Animated.View>

      <Animated.View
        entering={FadeIn.duration(300)}
        style={[styles.content, { paddingTop: insets.top + Spacing["2xl"] }]}
      >
        <Pressable
          onPress={handleClose}
          style={[styles.closeButton, { top: insets.top + Spacing.lg }]}
        >
          <View style={styles.closeButtonInner}>
            <Feather name="x" size={24} color={Colors.dark.text} />
          </View>
        </Pressable>

        <View style={styles.reelContent}>
          {book.cover ? (
            <Animated.View style={styles.coverContainer}>
              <View style={styles.coverShadow}>
                <Image
                  source={{ uri: book.cover }}
                  style={styles.coverImage}
                  contentFit="cover"
                  cachePolicy="memory-disk"
                />
              </View>
              <Animated.View
                style={[
                  styles.coverGlow,
                  { shadowColor: book.neonColor },
                  spotlightStyle,
                ]}
              />
            </Animated.View>
          ) : (
            <View
              style={[
                styles.coverPlaceholder,
                { backgroundColor: book.neonColor, opacity: 0.3 },
              ]}
            />
          )}

          <Animated.View
            entering={FadeInUp.delay(300).duration(500)}
            style={styles.infoContainer}
          >
            <Animated.View style={[styles.categoryBadge, categoryPulseStyle]}>
              <ThemedText
                style={[styles.categoryText, { color: book.neonColor }]}
              >
                {book.category.toUpperCase()}
              </ThemedText>
            </Animated.View>

            <ThemedText style={styles.title} numberOfLines={2}>
              {book.title}
            </ThemedText>

            <ThemedText style={styles.authors}>
              by {book.authors.join(", ")}
            </ThemedText>

            <View style={styles.summaryContainer}>
              <ThemedText style={styles.summary}>{getSummary()}</ThemedText>
            </View>

            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Feather name="trending-up" size={16} color={book.neonColor} />
                <ThemedText style={styles.statValue}>{book.popularity}</ThemedText>
                <ThemedText style={styles.statLabel}>Popularity</ThemedText>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Feather name="star" size={16} color={NeonColors.cyan} />
                <ThemedText style={styles.statValue}>
                  {book.rating.toFixed(1)}
                </ThemedText>
                <ThemedText style={styles.statLabel}>Rating</ThemedText>
              </View>
            </View>
          </Animated.View>
        </View>

        <View style={[styles.footer, { paddingBottom: insets.bottom + Spacing.lg }]}>
          <ThemedText style={styles.footerText}>
            Tap anywhere to close
          </ThemedText>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "transparent",
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  backdropOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(3, 0, 19, 0.7)",
  },
  spotlight: {
    position: "absolute",
    top: height * 0.2,
    left: width * 0.3,
    width: 200,
    height: 200,
  },
  spotlightGlow: {
    width: 200,
    height: 200,
    borderRadius: 100,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 100,
    elevation: 20,
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "space-between",
  },
  closeButton: {
    position: "absolute",
    right: Spacing.xl,
    zIndex: 10,
  },
  closeButtonInner: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.dark.backgroundDefault,
    alignItems: "center",
    justifyContent: "center",
    ...Shadows.float,
  },
  reelContent: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: Spacing.xl,
  },
  coverContainer: {
    position: "relative",
    marginBottom: Spacing["3xl"],
  },
  coverShadow: {
    ...Shadows.float,
  },
  coverImage: {
    width: COVER_SIZE,
    height: COVER_SIZE * 1.5,
    borderRadius: BorderRadius.lg,
  },
  coverGlow: {
    position: "absolute",
    top: -20,
    left: -20,
    right: -20,
    bottom: -20,
    borderRadius: BorderRadius["2xl"],
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 40,
  },
  coverPlaceholder: {
    width: COVER_SIZE,
    height: COVER_SIZE * 1.5,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing["3xl"],
  },
  infoContainer: {
    alignItems: "center",
    width: "100%",
  },
  categoryBadge: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.dark.backgroundDefault,
    marginBottom: Spacing.lg,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 2,
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    color: Colors.dark.text,
    textAlign: "center",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: Spacing.sm,
  },
  authors: {
    fontSize: 14,
    color: Colors.dark.textSecondary,
    textAlign: "center",
    marginBottom: Spacing.xl,
  },
  summaryContainer: {
    backgroundColor: Colors.dark.backgroundDefault,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.xl,
    width: "100%",
  },
  summary: {
    fontSize: 14,
    color: Colors.dark.textSecondary,
    lineHeight: 22,
    textAlign: "center",
    fontStyle: "italic",
  },
  statsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing["2xl"],
  },
  statItem: {
    alignItems: "center",
    gap: Spacing.xs,
  },
  statValue: {
    fontSize: 20,
    fontWeight: "700",
    color: Colors.dark.text,
  },
  statLabel: {
    fontSize: 10,
    color: Colors.dark.textSecondary,
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: Colors.dark.backgroundSecondary,
  },
  footer: {
    paddingTop: Spacing.lg,
  },
  footerText: {
    fontSize: 12,
    color: Colors.dark.textSecondary,
    opacity: 0.6,
  },
});
