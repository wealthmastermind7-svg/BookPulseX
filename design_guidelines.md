# BookPulseX Design Guidelines

## Authentication
**No authentication required.** This is a discovery/utility app with local-only interactions. Users browse trending books without accounts.

## Navigation Architecture
**Stack-Only Navigation** with modal overlays:
- **Root Screen:** Home/Trending (primary discovery screen)
- **Modal Screens:** Category Browser, Book Expansion, Reel Viewer
- No tab bar or drawer needed - single-purpose discovery flow

## Screen Specifications

### 1. Home / Trending Screen
**Purpose:** Primary discovery interface for trending books

**Layout:**
- **Header:** Custom transparent header
  - Massive glowing title: "BOOKPULSEX" in Inter ExtraBold uppercase
  - No navigation buttons
  - Header height: 120px with neon pulse animation
- **Main Content:** Non-scrollable root with animated background
  - Neon pulse-wave background (cyan/magenta oscillating waves)
  - 60fps horizontal carousel overlay
  - Books stream continuously with momentum physics
- **Floating Elements:** None
- **Safe Area Insets:**
  - Top: insets.top + 140px (for animated header)
  - Bottom: insets.bottom + 24px

**Components:**
- PulseWaveBackground (animated wave layer)
- TrendingBookCard (horizontal scrolling)
- CarouselStream (60fps physics-based scroller)

**Interactions:**
- Tap card → Navigate to Book Expansion
- Press-and-hold card → Open Reel Viewer modal

---

### 2. Category Screen
**Purpose:** Browse books by genre/category

**Layout:**
- **Header:** Custom header with neon underline animation
  - Category title in Inter ExtraBold uppercase
  - Back button (left) with neon glow
- **Main Content:** Scrollable grid
  - 2-column grid of book cards
  - Magnetic scrolling (snaps to cards)
  - Filter pills at top (glowing on active state)
- **Safe Area Insets:**
  - Top: Spacing.xl (header is non-transparent)
  - Bottom: insets.bottom + Spacing.xl

**Components:**
- GlowPanel (for header underline)
- TrendingBookCard (grid layout)
- Filter chips with neon active state

---

### 3. Book Expansion Screen
**Purpose:** Detailed view of selected book

**Layout:**
- **Header:** Minimal transparent header
  - Close button (left) with neon glow
  - Share button (right) - optional
- **Main Content:** Scrollable fullscreen panel
  - Parallax background using blurred cover art
  - Giant title (60-80pt Inter ExtraBold uppercase)
  - Animated neon underline beneath title
  - Stats row (popularity pulse badge, rating, category chips)
  - Description text with fade-in animation
  - "Watch Reel" button (floating, neon border, drop shadow)
- **Safe Area Insets:**
  - Top: headerHeight + Spacing.xl
  - Bottom: insets.bottom + Spacing.xl

**Components:**
- ParallaxScroll (background layer)
- NeonTitleBanner
- PulseMetricBadge (for popularity score)
- GlowPanel (for content sections)

---

### 4. Reel Viewer (Modal)
**Purpose:** Cinematic preview of book summary

**Layout:**
- **Header:** None (fullscreen modal)
- **Main Content:** Non-scrollable centered view
  - BlurBackdrop (dimmed background)
  - expo-av video player (centered, 70% screen width)
  - Book cover rotates slowly in center
  - Category flashes with neon glow
  - 1-2 sentence summary overlaid
  - Neon spotlight animates behind content
- **Close:** Tap backdrop or swipe down to dismiss

**Components:**
- BlurBackdrop
- BookReelViewer (expo-av integration)
- NeonTitleBanner (for category flashes)

---

## Design System

### Color Palette (Neon Pulse Style)
```
Primary Neon Cyan: #00FFE6
Secondary Neon Magenta: #FF00FB
Base Background: #030013 (deep cosmic black-purple)
Text Primary: #FFFFFF
Text Secondary: #B8B8D1 (muted purple-gray)
Card Background: #0A0520 (slightly lighter than base)
Glow Overlay: rgba(0, 255, 230, 0.15) for cyan glow
             rgba(255, 0, 251, 0.15) for magenta glow
```

### Typography
**Primary Font:** Inter ExtraBold
- **Giant Titles:** 60-80pt, uppercase, letter-spacing: 2px
- **Trending Numbers:** 48pt, tabular numerals
- **Book Titles:** 24-32pt, uppercase, line-height: 1.1
- **Body Text:** Inter Regular, 16pt, line-height: 1.5
- **Metadata:** Inter Medium, 12pt, uppercase, letter-spacing: 1px

### Visual Design
**Icons:** Feather icons only, no emojis
- All icons tinted with neon cyan or magenta
- Standard size: 24px, Large: 32px

**Book Cards:**
- Border radius: 16px
- Neon stroke glow (2px border with glow effect)
- Glow intensity scales with popularity (0.2 to 0.8 opacity)
- Subtle floating animation (translateY: -4px on hover)
- Drop shadow for floating cards:
  - shadowOffset: { width: 0, height: 2 }
  - shadowOpacity: 0.10
  - shadowRadius: 2

**Buttons:**
- Primary: Neon border with transparent fill, glow on press
- "Watch Reel" button: Floating with drop shadow (specs above)
- Press feedback: Scale to 0.95 + increase glow opacity

**Pulse Wave Background:**
- 3-5 horizontal waves with different frequencies
- Cyan and magenta alternating
- Amplitude: 40-80px oscillation
- Speed: 2-4 second cycles
- Blur: 20-40px for soft edges
- Opacity: 0.15-0.3 per wave

**Popularity Pulse:**
- Animated ring expanding from card center
- Color matches book's assigned neon color
- Scale from 1.0 to 1.2 and fade out over 1.5s
- Repeat infinitely with 2s delay

### Animation Specifications (60fps with Reanimated 3)

**Carousel Stream:**
- Horizontal momentum scrolling
- Friction: 0.985
- Mass: 1.2
- Snap interval: cardWidth + 16px
- 3D tilt on active card: rotateY(5deg)

**Card Interactions:**
- Tap: Scale 0.98 + increase border glow (duration: 100ms)
- Press-and-hold (400ms): Dim surrounding, scale to 1.05, open reel
- Release: Spring back with damping: 0.8, stiffness: 150

**Book Expansion Animations:**
- Title slides in from left with fade (duration: 500ms, easing: ease-out)
- Underline draws from left to right (duration: 800ms)
- Stats badges cascade in with 100ms stagger
- Description fades in after 300ms delay

**Reel Viewer:**
- Backdrop fade-in: 200ms
- Content scale-in with spring: { damping: 15, stiffness: 200 }
- Cover rotation: continuous 360deg over 20s (linear)
- Category text pulses: scale 1.0 to 1.15 every 3s

### Accessibility Requirements
- All interactive elements minimum 44x44pt touch target
- Neon colors provide 4.5:1 contrast ratio against dark background
- Reduce motion support: disable pulse waves and rotation if enabled
- VoiceOver labels for all book cards, buttons, and navigation
- Dynamic type support for body text (titles remain fixed for cinematic effect)

### Critical Assets
**Generate 1 placeholder book cover** for fallback when API images fail:
- Aesthetic: Minimal geometric composition with neon gradients
- Format: 400x600px PNG with transparency
- Style: Cyan/magenta gradient background with subtle grid pattern

**No other custom assets required** - use Google Books API cover images and Feather icons for all UI elements.