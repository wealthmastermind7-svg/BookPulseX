import React, { useState, useEffect, useCallback } from "react";
import {
  View,
  StyleSheet,
  FlatList,
  Dimensions,
  ActivityIndicator,
  Pressable,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RouteProp } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";
import Animated, { FadeInDown } from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { PulseWaveBackground } from "@/components/PulseWaveBackground";
import { TrendingBookCard } from "@/components/TrendingBookCard";
import { RootStackParamList, Book } from "@/navigation/RootStackNavigator";
import { Colors, Spacing, NeonColors, BorderRadius } from "@/constants/theme";
import { fetchTrendingBooks } from "@/services/booksApi";

const { width } = Dimensions.get("window");
const CARD_WIDTH = (width - Spacing.xl * 3) / 2;

type CategoryScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, "Category">;
  route: RouteProp<RootStackParamList, "Category">;
};

export default function CategoryScreen({
  navigation,
  route,
}: CategoryScreenProps) {
  const { category } = route.params;
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadBooks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const fetchedBooks = await fetchTrendingBooks(category, 40);
      setBooks(fetchedBooks);
    } catch (err) {
      setError("Failed to load books. Please try again.");
      console.error("Error fetching books:", err);
    } finally {
      setLoading(false);
    }
  }, [category]);

  useEffect(() => {
    loadBooks();
  }, [loadBooks]);

  const handleBookPress = (book: Book) => {
    navigation.navigate("BookExpansion", { book });
  };

  const handleBookLongPress = (book: Book) => {
    navigation.navigate("ReelViewer", { book });
  };

  const renderItem = ({ item, index }: { item: Book; index: number }) => (
    <Animated.View
      entering={FadeInDown.delay(index * 50).duration(300)}
      style={styles.gridItem}
    >
      <TrendingBookCard
        book={item}
        onPress={() => handleBookPress(item)}
        onLongPress={() => handleBookLongPress(item)}
        style={styles.gridCard}
        compact
      />
    </Animated.View>
  );

  return (
    <ThemedView style={styles.container}>
      <PulseWaveBackground opacity={0.3} />

      {loading ? (
        <View
          style={[
            styles.loadingContainer,
            { paddingTop: headerHeight + Spacing.xl },
          ]}
        >
          <ActivityIndicator size="large" color={NeonColors.cyan} />
          <ThemedText style={styles.loadingText}>
            Loading {category} books...
          </ThemedText>
        </View>
      ) : error ? (
        <View
          style={[
            styles.errorContainer,
            { paddingTop: headerHeight + Spacing.xl },
          ]}
        >
          <Feather name="alert-circle" size={48} color={NeonColors.magenta} />
          <ThemedText style={styles.errorText}>{error}</ThemedText>
          <Pressable onPress={loadBooks} style={styles.retryButton}>
            <ThemedText style={styles.retryText}>Try Again</ThemedText>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={books}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          numColumns={2}
          contentContainerStyle={[
            styles.listContent,
            {
              paddingTop: headerHeight + Spacing.xl,
              paddingBottom: insets.bottom + Spacing.xl,
            },
          ]}
          columnWrapperStyle={styles.row}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <View style={styles.header}>
              <ThemedText style={styles.resultCount}>
                {books.length} books found
              </ThemedText>
            </View>
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Feather name="book-open" size={48} color={NeonColors.magenta} />
              <ThemedText style={styles.emptyText}>
                No books found in this category
              </ThemedText>
            </View>
          }
        />
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark.backgroundRoot,
  },
  listContent: {
    paddingHorizontal: Spacing.xl,
  },
  row: {
    justifyContent: "space-between",
    marginBottom: Spacing.lg,
  },
  gridItem: {
    width: CARD_WIDTH,
  },
  gridCard: {
    width: "100%",
  },
  header: {
    marginBottom: Spacing.xl,
  },
  resultCount: {
    fontSize: 14,
    color: Colors.dark.textSecondary,
    letterSpacing: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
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
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: Spacing["5xl"],
    gap: Spacing.lg,
  },
  emptyText: {
    color: Colors.dark.textSecondary,
    fontSize: 16,
    textAlign: "center",
  },
});
