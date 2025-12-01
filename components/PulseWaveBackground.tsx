import React, { useEffect } from "react";
import { View, StyleSheet, Dimensions } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withDelay,
  Easing,
  interpolate,
} from "react-native-reanimated";

import { NeonColors, Colors } from "@/constants/theme";

const { width, height } = Dimensions.get("window");

interface PulseWaveBackgroundProps {
  opacity?: number;
}

interface WaveProps {
  color: string;
  delay: number;
  duration: number;
  amplitude: number;
  yOffset: number;
  blurRadius: number;
  opacity: number;
}

function Wave({
  color,
  delay,
  duration,
  amplitude,
  yOffset,
  blurRadius,
  opacity,
}: WaveProps) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withDelay(
      delay,
      withRepeat(
        withTiming(1, { duration, easing: Easing.inOut(Easing.ease) }),
        -1,
        true
      )
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: interpolate(progress.value, [0, 1], [0, amplitude]) },
      { scaleX: interpolate(progress.value, [0, 0.5, 1], [1, 1.05, 1]) },
    ],
    opacity: interpolate(progress.value, [0, 0.5, 1], [opacity, opacity * 1.2, opacity]),
  }));

  return (
    <Animated.View
      style={[
        styles.wave,
        {
          backgroundColor: color,
          top: yOffset,
          shadowColor: color,
          shadowRadius: blurRadius,
        },
        animatedStyle,
      ]}
    />
  );
}

export function PulseWaveBackground({ opacity = 1 }: PulseWaveBackgroundProps) {
  return (
    <View style={[styles.container, { opacity }]}>
      <Wave
        color={NeonColors.cyanGlow}
        delay={0}
        duration={3000}
        amplitude={60}
        yOffset={height * 0.1}
        blurRadius={40}
        opacity={0.2}
      />
      <Wave
        color={NeonColors.magentaGlow}
        delay={500}
        duration={3500}
        amplitude={80}
        yOffset={height * 0.25}
        blurRadius={50}
        opacity={0.15}
      />
      <Wave
        color={NeonColors.cyanGlow}
        delay={1000}
        duration={4000}
        amplitude={50}
        yOffset={height * 0.45}
        blurRadius={35}
        opacity={0.18}
      />
      <Wave
        color={NeonColors.magentaGlow}
        delay={1500}
        duration={3200}
        amplitude={70}
        yOffset={height * 0.65}
        blurRadius={45}
        opacity={0.12}
      />
      <Wave
        color={NeonColors.cyanGlow}
        delay={800}
        duration={3800}
        amplitude={55}
        yOffset={height * 0.8}
        blurRadius={30}
        opacity={0.15}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    overflow: "hidden",
    backgroundColor: Colors.dark.backgroundRoot,
  },
  wave: {
    position: "absolute",
    left: -50,
    right: -50,
    height: 200,
    borderRadius: 100,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    elevation: 10,
  },
});
