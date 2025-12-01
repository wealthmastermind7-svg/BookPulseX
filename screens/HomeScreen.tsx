import React, { useState, useEffect, useCallback } from "react";
import {
  View,
  StyleSheet,
  Dimensions,
  Pressable,
  ActivityIndicator,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  Easing,
  FadeIn,
} from "react-native-reanimated";
import { Feather } from "@expo/vector-icons";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { PulseWaveBackground } from "@/components/PulseWaveBackground";
import { TrendingBookCard } from "@/components/TrendingBookCard";
import { CarouselStream } from "@/components/CarouselStream";
import { FilterChips } from "@/components/FilterChips";
import { RootStackParamList, Book } from "@/navigation/RootStackNavigator";
import { Colors, Spacing, NeonColors, BorderRadius } from "@/constants/theme";
import { fetchTrendingBooks, CATEGORIES } from "@/services/booksApi";

const { width } = Dimensions.get("window");

type HomeScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, "Home">;
};

export default function HomeScreen({ navigation }: HomeScreenProps) {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("fiction");
  const [error, setError] = useState<string | null>(null);

  const pulseScale = useSharedValue(1);

  useEffect(() => {
    pulseScale.value = withRepeat(
      withSequence(
        withTiming(1.05, { duration: 1500, easing: Easing.inOut(Easing.ease) }),
        withTiming(1, { duration: 1500, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      false
    );
  }, []);

  const loadBooks = useCallback(async (category: string) => {
    setLoading(true);
    setError(null);
    try {
      const fetchedBooks = await fetchTrendingBooks(category);
      setBooks(fetchedBooks);
    } catch (err) {
      setError("Failed to load books. Please try again.");
      console.error("Error fetching books:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadBooks(selectedCategory);
  }, [selectedCategory, loadBooks]);

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
  };

  const handleBookPress = (book: Book) => {
    navigation.navigate("BookExpansion", { book });
  };

  const handleBookLongPress = (book: Book) => {
    navigation.navigate("ReelViewer", { book });
  };

  const handleViewCategory = () => {
    navigation.navigate("Category", { category: selectedCategory });
  };

  const titleStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulseScale.value }],
  }));

  return (
    <ThemedView style={styles.container}>
      <PulseWaveBackground />

      <View
        style={[
          styles.content,
          {
            paddingTop: headerHeight + Spacing.lg,
          },
        ]}
      >
        <Animated.View style={[styles.heroSection, titleStyle]}>
          <ThemedText style={styles.heroTitle}>DISCOVER</ThemedText>
          <ThemedText style={styles.heroSubtitle}>Trending Books</ThemedText>
        </Animated.View>

        <View style={styles.filterSection}>
          <FilterChips
            categories={CATEGORIES}
            selectedCategory={selectedCategory}
            onSelectCategory={handleCategoryChange}
          />
        </View>

        <View style={styles.sectionHeader}>
          <ThemedText style={styles.sectionTitle}>
            {selectedCategory.toUpperCase()}
          </ThemedText>
          <Pressable
            onPress={handleViewCategory}
            style={({ pressed }) => [
              styles.viewAllButton,
              { opacity: pressed ? 0.7 : 1 },
            ]}
          >
            <ThemedText style={styles.viewAllText}>View All</ThemedText>
            <Feather name="chevron-right" size={16} color={NeonColors.cyan} />
          </Pressable>
        </View>

        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={NeonColors.cyan} />
            <ThemedText style={styles.loadingText}>
              Loading trending books...
            </ThemedText>
          </View>
        ) : error ? (
          <View style={styles.errorContainer}>
            <Feather name="alert-circle" size={48} color={NeonColors.magenta} />
            <ThemedText style={styles.errorText}>{error}</ThemedText>
            <Pressable
              onPress={() => loadBooks(selectedCategory)}
              style={styles.retryButton}
            >
              <ThemedText style={styles.retryText}>Try Again</ThemedText>
            </Pressable>
          </View>
        ) : (
          <Animated.View entering={FadeIn.duration(500)}>
            <CarouselStream
              books={books}
              onBookPress={handleBookPress}
              onBookLongPress={handleBookLongPress}
            />
          </Animated.View>
        )}

        <View style={styles.statsSection}>
          <View style={styles.statItem}>
            <ThemedText style={styles.statNumber}>{books.length}</ThemedText>
            <ThemedText style={styles.statLabel}>TRENDING</ThemedText>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <ThemedText style={styles.statNumber}>
              {CATEGORIES.length}
            </ThemedText>
            <ThemedText style={styles.statLabel}>CATEGORIES</ThemedText>
          </View>
        </View>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark.backgroundRoot,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.xl,
  },
  heroSection: {
    alignItems: "center",
    marginBottom: Spacing["2xl"],
  },
  heroTitle: {
    fontSize: 42,
    fontWeight: "800",
    color: NeonColors.cyan,
    letterSpacing: 4,
    textShadowColor: NeonColors.cyanGlow,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
  heroSubtitle: {
    fontSize: 16,
    color: Colors.dark.textSecondary,
    letterSpacing: 2,
    textTransform: "uppercase",
    marginTop: Spacing.xs,
  },
  filterSection: {
    marginBottom: Spacing.xl,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: Colors.dark.text,
    letterSpacing: 2,
  },
  viewAllButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
  },
  viewAllText: {
    fontSize: 14,
    color: NeonColors.cyan,
    fontWeight: "600",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    minHeight: 300,
  },
  loadingText: {
    marginTop: Spacing.lg,
    color: Colors.dark.textSecondary,
    fontSize: 14,
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    minHeight: 300,
    gap: Spacing.lg,
  },
  errorText: {
    color: Colors.dark.textSecondary,
    fontSize: 16,
    textAlign: "center",
  },
  retryButton: {
    paddingHorizontal: Spacing["2xl"],
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 2,
    borderColor: NeonColors.cyan,
  },
  retryText: {
    color: NeonColors.cyan,
    fontWeight: "600",
  },
  statsSection: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: "auto",
    paddingVertical: Spacing["2xl"],
  },
  statItem: {
    alignItems: "center",
    paddingHorizontal: Spacing["3xl"],
  },
  statNumber: {
    fontSize: 36,
    fontWeight: "800",
    color: NeonColors.cyan,
    letterSpacing: 2,
  },
  statLabel: {
    fontSize: 10,
    color: Colors.dark.textSecondary,
    letterSpacing: 2,
    marginTop: Spacing.xs,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: Colors.dark.backgroundSecondary,
  },
});
