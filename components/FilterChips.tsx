import React from "react";
import { View, StyleSheet, ScrollView, Pressable } from "react-native";
import Animated, {
  useAnimatedStyle,
  withSpring,
  useSharedValue,
  WithSpringConfig,
} from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing, BorderRadius, NeonColors } from "@/constants/theme";

const springConfig: WithSpringConfig = {
  damping: 15,
  stiffness: 200,
  mass: 0.5,
};

interface FilterChipsProps {
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

interface ChipProps {
  label: string;
  isSelected: boolean;
  onPress: () => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

function Chip({ label, isSelected, onPress }: ChipProps) {
  const scale = useSharedValue(1);

  const handlePressIn = () => {
    scale.value = withSpring(0.95, springConfig);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, springConfig);
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.chip,
        isSelected && styles.chipSelected,
        animatedStyle,
      ]}
    >
      <ThemedText
        style={[styles.chipText, isSelected && styles.chipTextSelected]}
      >
        {label.charAt(0).toUpperCase() + label.slice(1)}
      </ThemedText>
    </AnimatedPressable>
  );
}

export function FilterChips({
  categories,
  selectedCategory,
  onSelectCategory,
}: FilterChipsProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {categories.map((category) => (
        <Chip
          key={category}
          label={category}
          isSelected={category === selectedCategory}
          onPress={() => onSelectCategory(category)}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.sm,
    paddingVertical: Spacing.sm,
  },
  chip: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.dark.backgroundDefault,
    borderWidth: 1,
    borderColor: Colors.dark.backgroundSecondary,
  },
  chipSelected: {
    backgroundColor: NeonColors.cyanGlow,
    borderColor: NeonColors.cyan,
  },
  chipText: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.dark.textSecondary,
  },
  chipTextSelected: {
    color: NeonColors.cyan,
  },
});
