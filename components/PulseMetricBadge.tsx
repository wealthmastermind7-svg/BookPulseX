import React, { useEffect } from "react";
import { View, StyleSheet } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  interpolate,
} from "react-native-reanimated";
import { Feather } from "@expo/vector-icons";

import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing, NeonColors } from "@/constants/theme";

interface PulseMetricBadgeProps {
  value: number;
  label: string;
  color: string;
}

export function PulseMetricBadge({ value, label, color }: PulseMetricBadgeProps) {
  const pulseScale = useSharedValue(1);
  const pulseOpacity = useSharedValue(0.6);

  useEffect(() => {
    pulseScale.value = withRepeat(
      withSequence(
        withTiming(1.2, { duration: 1500 }),
        withTiming(1, { duration: 1500 })
      ),
      -1,
      false
    );
    pulseOpacity.value = withRepeat(
      withSequence(
        withTiming(0, { duration: 1500 }),
        withTiming(0.6, { duration: 0 }),
        withTiming(0, { duration: 1500 })
      ),
      -1,
      false
    );
  }, []);

  const pulseRingStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulseScale.value }],
    opacity: interpolate(pulseScale.value, [1, 1.2], [0.6, 0]),
  }));

  return (
    <View style={styles.container}>
      <View style={styles.valueContainer}>
        <Animated.View
          style={[styles.pulseRing, { borderColor: color }, pulseRingStyle]}
        />
        <View style={[styles.iconContainer, { backgroundColor: color + "20" }]}>
          <Feather name="trending-up" size={16} color={color} />
        </View>
        <ThemedText style={[styles.value, { color }]}>{value}</ThemedText>
      </View>
      <ThemedText style={styles.label}>{label}</ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    flex: 1,
  },
  valueContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    position: "relative",
  },
  iconContainer: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  pulseRing: {
    position: "absolute",
    left: -6,
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
  },
  value: {
    fontSize: 18,
    fontWeight: "700",
  },
  label: {
    fontSize: 10,
    color: Colors.dark.textSecondary,
    letterSpacing: 1,
    marginTop: Spacing.xs,
  },
});
