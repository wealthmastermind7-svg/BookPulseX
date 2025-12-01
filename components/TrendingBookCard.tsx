import React, { useEffect } from "react";
import { View, StyleSheet, Pressable, ViewStyle } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withRepeat,
  withSequence,
  withTiming,
  interpolate,
  WithSpringConfig,
} from "react-native-reanimated";
import { Image } from "expo-image";
import { Feather } from "@expo/vector-icons";

import { ThemedText } from "@/components/ThemedText";
import { Book } from "@/navigation/RootStackNavigator";
import { Colors, Spacing, BorderRadius, NeonColors, Shadows } from "@/constants/theme";

const springConfig: WithSpringConfig = {
  damping: 15,
  stiffness: 150,
  mass: 0.5,
};

interface TrendingBookCardProps {
  book: Book;
  onPress: () => void;
  onLongPress?: () => void;
  style?: ViewStyle;
  compact?: boolean;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function TrendingBookCard({
  book,
  onPress,
  onLongPress,
  style,
  compact = false,
}: TrendingBookCardProps) {
  const scale = useSharedValue(1);
  const glowOpacity = useSharedValue(0.2);
  const pulseScale = useSharedValue(1);

  useEffect(() => {
    const intensity = book.popularity / 100;
    const baseOpacity = 0.2 + intensity * 0.4;
    glowOpacity.value = withRepeat(
      withSequence(
        withTiming(baseOpacity + 0.2, { duration: 1500 }),
        withTiming(baseOpacity, { duration: 1500 })
      ),
      -1,
      false
    );
    pulseScale.value = withRepeat(
      withSequence(
        withTiming(1.1, { duration: 1500 }),
        withTiming(1, { duration: 1500 })
      ),
      -1,
      false
    );
  }, [book.popularity]);

  const handlePressIn = () => {
    scale.value = withSpring(0.95, springConfig);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, springConfig);
  };

  const animatedCardStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const glowStyle = useAnimatedStyle(() => ({
    opacity: glowOpacity.value,
  }));

  const pulseRingStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulseScale.value }],
    opacity: interpolate(pulseScale.value, [1, 1.1], [0.6, 0]),
  }));

  const cardWidth = compact ? "100%" : 180;
  const cardHeight = compact ? 200 : 280;
  const coverHeight = compact ? 120 : 180;

  return (
    <AnimatedPressable
      onPress={onPress}
      onLongPress={onLongPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      delayLongPress={400}
      style={[
        styles.container,
        { width: cardWidth, height: cardHeight },
        animatedCardStyle,
        style,
      ]}
    >
      <Animated.View
        style={[
          styles.glowBorder,
          { borderColor: book.neonColor, shadowColor: book.neonColor },
          glowStyle,
        ]}
      />

      <View style={styles.card}>
        <View style={[styles.coverContainer, { height: coverHeight }]}>
          <Image
            source={{ uri: book.cover }}
            style={styles.coverImage}
            contentFit="cover"
            placeholder={require("../assets/images/placeholder-book-cover.png")}
            transition={200}
          />
          <View style={styles.popularityBadge}>
            <Feather name="trending-up" size={10} color={book.neonColor} />
            <ThemedText style={[styles.popularityText, { color: book.neonColor }]}>
              {book.popularity}
            </ThemedText>
          </View>
          <Animated.View
            style={[
              styles.pulseRing,
              { borderColor: book.neonColor },
              pulseRingStyle,
            ]}
          />
        </View>

        <View style={styles.infoContainer}>
          <ThemedText
            style={[styles.title, compact && styles.titleCompact]}
            numberOfLines={2}
          >
            {book.title}
          </ThemedText>
          <ThemedText style={styles.author} numberOfLines={1}>
            {book.authors[0]}
          </ThemedText>
          <View style={styles.metaRow}>
            <View style={styles.ratingContainer}>
              <Feather name="star" size={10} color={NeonColors.cyan} />
              <ThemedText style={styles.rating}>
                {book.rating.toFixed(1)}
              </ThemedText>
            </View>
            <ThemedText
              style={[styles.category, { color: book.neonColor }]}
              numberOfLines={1}
            >
              {book.category}
            </ThemedText>
          </View>
        </View>
      </View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "relative",
  },
  glowBorder: {
    position: "absolute",
    top: -2,
    left: -2,
    right: -2,
    bottom: -2,
    borderRadius: BorderRadius.md + 2,
    borderWidth: 2,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 8,
  },
  card: {
    flex: 1,
    backgroundColor: Colors.dark.backgroundDefault,
    borderRadius: BorderRadius.md,
    overflow: "hidden",
  },
  coverContainer: {
    position: "relative",
    overflow: "hidden",
  },
  coverImage: {
    width: "100%",
    height: "100%",
  },
  popularityBadge: {
    position: "absolute",
    top: Spacing.sm,
    right: Spacing.sm,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: Colors.dark.backgroundRoot,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.xs,
  },
  popularityText: {
    fontSize: 10,
    fontWeight: "700",
  },
  pulseRing: {
    position: "absolute",
    top: "50%",
    left: "50%",
    width: 60,
    height: 60,
    marginTop: -30,
    marginLeft: -30,
    borderRadius: 30,
    borderWidth: 2,
  },
  infoContainer: {
    padding: Spacing.md,
    flex: 1,
  },
  title: {
    fontSize: 14,
    fontWeight: "700",
    color: Colors.dark.text,
    marginBottom: 4,
    textTransform: "uppercase",
  },
  titleCompact: {
    fontSize: 12,
  },
  author: {
    fontSize: 12,
    color: Colors.dark.textSecondary,
    marginBottom: Spacing.sm,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: "auto",
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  rating: {
    fontSize: 11,
    fontWeight: "600",
    color: Colors.dark.text,
  },
  category: {
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
});
