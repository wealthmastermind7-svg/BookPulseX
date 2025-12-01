# BookPulseX

## Overview
BookPulseX is a cinematic mobile app for discovering trending books, built with Expo and React Native. It features a stunning neon pulse aesthetic with animated backgrounds, 60fps carousels, and immersive book reel previews.

## Current State
- **Phase**: Frontend complete, ready for testing
- **API Integration**: Google Books API (free tier, no API key required)
- **Platform**: Expo Go compatible for iOS and Android

## Tech Stack
- **Framework**: Expo SDK 54+ with React Native
- **Navigation**: React Navigation 7+ (Native Stack)
- **Animations**: React Native Reanimated 3 (60fps)
- **Media**: expo-av for reel previews
- **Styling**: StyleSheet with custom theme system

## Project Architecture

### Screens
- `HomeScreen.tsx` - Main discovery screen with trending carousel
- `CategoryScreen.tsx` - Grid view for category browsing
- `BookExpansionScreen.tsx` - Detailed book view with parallax
- `ReelViewerScreen.tsx` - Cinematic book reel modal

### Components
- `PulseWaveBackground.tsx` - Animated neon wave background
- `TrendingBookCard.tsx` - Book card with glow effects
- `CarouselStream.tsx` - 60fps horizontal carousel
- `FilterChips.tsx` - Category filter chips
- `PulseMetricBadge.tsx` - Animated popularity badge
- `GlowPanel.tsx` - Glowing container component
- `HeaderTitle.tsx` - App header with logo

### Services
- `booksApi.ts` - Google Books API integration with popularity scoring

### Theme
- **Primary**: Neon Cyan (#00FFE6)
- **Secondary**: Neon Magenta (#FF00FB)
- **Background**: Deep Cosmic Black-Purple (#030013)

## User Preferences
- Dark mode only (cinematic aesthetic)
- No authentication required
- Stack navigation (no tabs)

## Recent Changes
- Initial build: December 2024
- Implemented cinematic neon design system
- Added Google Books API integration
- Created animated 60fps carousel
- Built reel viewer with parallax effects
