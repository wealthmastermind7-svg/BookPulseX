import React from "react";
import { StyleSheet, Dimensions, FlatList, View } from "react-native";
import Animated, {
  useAnimatedScrollHandler,
  useSharedValue,
  useAnimatedStyle,
  interpolate,
  Extrapolation,
  SharedValue,
} from "react-native-reanimated";

import { TrendingBookCard } from "@/components/TrendingBookCard";
import { Book } from "@/navigation/RootStackNavigator";
import { Spacing } from "@/constants/theme";

const { width } = Dimensions.get("window");
const CARD_WIDTH = 180;
const CARD_SPACING = Spacing.lg;
const SNAP_INTERVAL = CARD_WIDTH + CARD_SPACING;

interface CarouselStreamProps {
  books: Book[];
  onBookPress: (book: Book) => void;
  onBookLongPress: (book: Book) => void;
}

const AnimatedFlatList = Animated.createAnimatedComponent(
  FlatList<Book>
);

interface AnimatedCardProps {
  book: Book;
  index: number;
  scrollX: SharedValue<number>;
  onPress: () => void;
  onLongPress: () => void;
}

function AnimatedCard({
  book,
  index,
  scrollX,
  onPress,
  onLongPress,
}: AnimatedCardProps) {
  const animatedStyle = useAnimatedStyle(() => {
    const inputRange = [
      (index - 2) * SNAP_INTERVAL,
      (index - 1) * SNAP_INTERVAL,
      index * SNAP_INTERVAL,
      (index + 1) * SNAP_INTERVAL,
      (index + 2) * SNAP_INTERVAL,
    ];

    const scale = interpolate(
      scrollX.value,
      inputRange,
      [0.85, 0.92, 1, 0.92, 0.85],
      Extrapolation.CLAMP
    );

    const rotateY = interpolate(
      scrollX.value,
      inputRange,
      [10, 5, 0, -5, -10],
      Extrapolation.CLAMP
    );

    const opacity = interpolate(
      scrollX.value,
      inputRange,
      [0.5, 0.8, 1, 0.8, 0.5],
      Extrapolation.CLAMP
    );

    return {
      transform: [
        { perspective: 1000 },
        { scale },
        { rotateY: `${rotateY}deg` },
      ],
      opacity,
    };
  });

  return (
    <Animated.View style={[styles.cardContainer, animatedStyle]}>
      <TrendingBookCard
        book={book}
        onPress={onPress}
        onLongPress={onLongPress}
      />
    </Animated.View>
  );
}

export function CarouselStream({
  books,
  onBookPress,
  onBookLongPress,
}: CarouselStreamProps) {
  const scrollX = useSharedValue(0);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollX.value = event.contentOffset.x;
    },
  });

  const renderItem = ({ item, index }: { item: Book; index: number }) => (
    <AnimatedCard
      book={item}
      index={index}
      scrollX={scrollX}
      onPress={() => onBookPress(item)}
      onLongPress={() => onBookLongPress(item)}
    />
  );

  return (
    <AnimatedFlatList
      data={books}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      horizontal
      showsHorizontalScrollIndicator={false}
      snapToInterval={SNAP_INTERVAL}
      decelerationRate="fast"
      contentContainerStyle={styles.listContent}
      onScroll={scrollHandler}
      scrollEventThrottle={16}
    />
  );
}

const styles = StyleSheet.create({
  listContent: {
    paddingLeft: (width - CARD_WIDTH) / 2,
    paddingRight: (width - CARD_WIDTH) / 2,
    paddingVertical: Spacing.lg,
  },
  cardContainer: {
    width: CARD_WIDTH,
    marginRight: CARD_SPACING,
  },
});
