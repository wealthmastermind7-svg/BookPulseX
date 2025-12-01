import React, { useEffect } from "react";
import {
  View,
  StyleSheet,
  Dimensions,
  ScrollView,
  Pressable,
  ImageBackground,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RouteProp } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  withRepeat,
  withSequence,
  Easing,
  FadeInDown,
  FadeInUp,
} from "react-native-reanimated";
import { Image } from "expo-image";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { PulseMetricBadge } from "@/components/PulseMetricBadge";
import { GlowPanel } from "@/components/GlowPanel";
import { RootStackParamList } from "@/navigation/RootStackNavigator";
import {
  Colors,
  Spacing,
  NeonColors,
  BorderRadius,
  Shadows,
} from "@/constants/theme";

const { width, height } = Dimensions.get("window");
const COVER_HEIGHT = height * 0.4;

type BookExpansionScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, "BookExpansion">;
  route: RouteProp<RootStackParamList, "BookExpansion">;
};

export default function BookExpansionScreen({
  navigation,
  route,
}: BookExpansionScreenProps) {
  const { book } = route.params;
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();

  const titleWidth = useSharedValue(0);
  const glowOpacity = useSharedValue(0.3);

  useEffect(() => {
    titleWidth.value = withDelay(
      300,
      withTiming(1, { duration: 800, easing: Easing.out(Easing.cubic) })
    );
    glowOpacity.value = withRepeat(
      withSequence(
        withTiming(0.6, { duration: 1500 }),
        withTiming(0.3, { duration: 1500 })
      ),
      -1,
      false
    );
  }, []);

  const underlineStyle = useAnimatedStyle(() => ({
    transform: [{ scaleX: titleWidth.value }],
  }));

  const glowStyle = useAnimatedStyle(() => ({
    opacity: glowOpacity.value,
  }));

  const handleWatchReel = () => {
    navigation.navigate("ReelViewer", { book });
  };

  return (
    <ThemedView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + Spacing["3xl"] },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.coverSection}>
          <ImageBackground
            source={{ uri: book.cover }}
            style={styles.coverBackground}
            blurRadius={30}
          >
            <View style={styles.coverOverlay} />
            <View
              style={[styles.coverContent, { paddingTop: headerHeight + Spacing.xl }]}
            >
              <Animated.View
                entering={FadeInUp.delay(100).duration(500)}
                style={styles.coverImageContainer}
              >
                <Image
                  source={{ uri: book.cover }}
                  style={styles.coverImage}
                  contentFit="cover"
                />
                <Animated.View
                  style={[
                    styles.coverGlow,
                    { shadowColor: book.neonColor },
                    glowStyle,
                  ]}
                />
              </Animated.View>
            </View>
          </ImageBackground>
        </View>

        <View style={styles.detailsSection}>
          <Animated.View
            entering={FadeInDown.delay(200).duration(500)}
            style={styles.titleContainer}
          >
            <ThemedText style={styles.title}>{book.title}</ThemedText>
            <Animated.View
              style={[
                styles.titleUnderline,
                { backgroundColor: book.neonColor },
                underlineStyle,
              ]}
            />
          </Animated.View>

          <Animated.View
            entering={FadeInDown.delay(300).duration(500)}
            style={styles.authorsContainer}
          >
            <ThemedText style={styles.authors}>
              by {book.authors.join(", ")}
            </ThemedText>
          </Animated.View>

          <Animated.View
            entering={FadeInDown.delay(400).duration(500)}
            style={styles.statsRow}
          >
            <PulseMetricBadge
              value={book.popularity}
              label="POPULARITY"
              color={book.neonColor}
            />
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <View style={styles.ratingContainer}>
                <Feather name="star" size={16} color={NeonColors.cyan} />
                <ThemedText style={styles.ratingText}>
                  {book.rating.toFixed(1)}
                </ThemedText>
              </View>
              <ThemedText style={styles.statLabel}>RATING</ThemedText>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <ThemedText style={[styles.categoryBadge, { color: book.neonColor }]}>
                {book.category.toUpperCase()}
              </ThemedText>
              <ThemedText style={styles.statLabel}>CATEGORY</ThemedText>
            </View>
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(500).duration(500)}>
            <GlowPanel color={book.neonColor} style={styles.descriptionPanel}>
              <ThemedText style={styles.descriptionTitle}>About</ThemedText>
              <ThemedText style={styles.description}>
                {book.description}
              </ThemedText>
            </GlowPanel>
          </Animated.View>

          {book.publisher ? (
            <Animated.View
              entering={FadeInDown.delay(600).duration(500)}
              style={styles.metaRow}
            >
              <View style={styles.metaItem}>
                <Feather
                  name="book"
                  size={14}
                  color={Colors.dark.textSecondary}
                />
                <ThemedText style={styles.metaText}>{book.publisher}</ThemedText>
              </View>
              {book.publishedDate ? (
                <View style={styles.metaItem}>
                  <Feather
                    name="calendar"
                    size={14}
                    color={Colors.dark.textSecondary}
                  />
                  <ThemedText style={styles.metaText}>
                    {book.publishedDate}
                  </ThemedText>
                </View>
              ) : null}
              {book.pageCount ? (
                <View style={styles.metaItem}>
                  <Feather
                    name="file-text"
                    size={14}
                    color={Colors.dark.textSecondary}
                  />
                  <ThemedText style={styles.metaText}>
                    {book.pageCount} pages
                  </ThemedText>
                </View>
              ) : null}
            </Animated.View>
          ) : null}
        </View>
      </ScrollView>

      <Animated.View
        entering={FadeInUp.delay(700).duration(500)}
        style={[styles.floatingButton, { bottom: insets.bottom + Spacing["2xl"] }]}
      >
        <Pressable
          onPress={handleWatchReel}
          style={({ pressed }) => [
            styles.watchReelButton,
            {
              borderColor: book.neonColor,
              transform: [{ scale: pressed ? 0.95 : 1 }],
            },
          ]}
        >
          <Feather name="play-circle" size={24} color={book.neonColor} />
          <ThemedText style={[styles.watchReelText, { color: book.neonColor }]}>
            Watch Reel
          </ThemedText>
        </Pressable>
      </Animated.View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark.backgroundRoot,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  coverSection: {
    height: COVER_HEIGHT,
  },
  coverBackground: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  coverOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(3, 0, 19, 0.6)",
  },
  coverContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  coverImageContainer: {
    position: "relative",
  },
  coverImage: {
    width: 160,
    height: 240,
    borderRadius: BorderRadius.md,
  },
  coverGlow: {
    position: "absolute",
    top: -10,
    left: -10,
    right: -10,
    bottom: -10,
    borderRadius: BorderRadius.lg,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 30,
    elevation: 20,
  },
  detailsSection: {
    padding: Spacing.xl,
    marginTop: -Spacing["2xl"],
    backgroundColor: Colors.dark.backgroundRoot,
    borderTopLeftRadius: BorderRadius["2xl"],
    borderTopRightRadius: BorderRadius["2xl"],
  },
  titleContainer: {
    marginBottom: Spacing.md,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: Colors.dark.text,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  titleUnderline: {
    height: 3,
    marginTop: Spacing.sm,
    borderRadius: 2,
    transformOrigin: "left",
    ...Shadows.neonCyan,
  },
  authorsContainer: {
    marginBottom: Spacing.xl,
  },
  authors: {
    fontSize: 16,
    color: Colors.dark.textSecondary,
  },
  statsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: Colors.dark.backgroundDefault,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  statItem: {
    alignItems: "center",
    flex: 1,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: Colors.dark.backgroundSecondary,
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
  },
  ratingText: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.dark.text,
  },
  statLabel: {
    fontSize: 10,
    color: Colors.dark.textSecondary,
    letterSpacing: 1,
    marginTop: Spacing.xs,
  },
  categoryBadge: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1,
  },
  descriptionPanel: {
    marginBottom: Spacing.xl,
  },
  descriptionTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: Colors.dark.text,
    letterSpacing: 1,
    marginBottom: Spacing.md,
    textTransform: "uppercase",
  },
  description: {
    fontSize: 15,
    color: Colors.dark.textSecondary,
    lineHeight: 24,
  },
  metaRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.lg,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  metaText: {
    fontSize: 13,
    color: Colors.dark.textSecondary,
  },
  floatingButton: {
    position: "absolute",
    left: Spacing.xl,
    right: Spacing.xl,
  },
  watchReelButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.md,
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.lg,
    borderWidth: 2,
    backgroundColor: Colors.dark.backgroundDefault,
    ...Shadows.float,
  },
  watchReelText: {
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 1,
  },
});
