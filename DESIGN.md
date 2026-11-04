# AFTERHOURS — Design System & Visual Specification

**Design Identity:** Premium Violet + Magenta Neon Energy inside Void Darkness  
**Document Status:** Live Design System Baseline (As-Built)  
**Token Source:** [`src/styles/tokens.ts`](file:///c:/Users/91905/Desktop/AFTERHOURS%20–%20Anonymous%20social%20experience/src/styles/tokens.ts) & [`tailwind.config.js`](file:///c:/Users/91905/Desktop/AFTERHOURS%20–%20Anonymous%20social%20experience/tailwind.config.js)  

---

## 1. Visual Atmosphere & Philosophy

The AFTERHOURS aesthetic is crafted to evoke an immersive, mysterious late-night digital sanctuary:
- **Deep Void Darkness:** Surfaces descend into near-absolute blacks (`#08060D`), establishing depth, intimacy, and high readability.
- **Atmospheric Glow & Energy:** Rich violet (`#8B5CF6`) and vivid magenta (`#E83ECA`) provide a flowing neon signature that feels alive, not harsh.
- **Selective Glassmorphism:** Translucent charcoal containers with subtle frosted blurs (`backdrop-blur-xl`) applied sparingly to maintain 60fps performance.
- **Sophisticated Micro-Interactions:** Gentle cursor parallax, tactile hover lifts, and smooth state transitions.

---

## 2. Color Palette & Token Scale

### A. Foundations (Dark Void)
| Token | Hex / Value | Purpose |
| :--- | :--- | :--- |
| `bg.primary` / `ah-bg` | `#08060D` | Canvas foundation, main page background |
| `bg.secondary` / `ah-bg-secondary` | `#100B18` | Atmospheric secondary background, headers & drawer bars |
| `bg.surface` / `ah-surface` | `#171020` | Container surface, cards, input backgrounds |
| `bg.surfaceHover` / `ah-surface-hover` | `#21182E` | Interactive hover state for cards & list items |
| `bg.surfaceActive` / `ah-surface-active` | `#2B1F3C` | Active/selected card background |
| `bg.glass` | `rgba(23, 16, 32, 0.72)` | Frosted glass containers with backdrop filter |

### B. Brand & Neon Energy Accents
| Token | Hex / Value | Purpose |
| :--- | :--- | :--- |
| `accent.violet` / `ah-violet` | `#8B5CF6` | Primary brand violet, active tabs, buttons |
| `accent.brightViolet` / `ah-bright-violet`| `#A855F7` | Glowing highlights, active borders |
| `accent.deepPurple` / `ah-purple` | `#5425A8` | Radial shadows, subtle gradient anchors |
| `accent.magenta` / `ah-magenta` | `#E83ECA` | Resonance reactions, energy cores, badges |
| `accent.lavender` / `ah-lavender` | `#C4B5FD` | High-contrast secondary text, icons, pills |

### C. Text Hierarchy
| Token | Hex / Value | Purpose |
| :--- | :--- | :--- |
| `text.primary` / `ah-text-primary` | `#F5F3FF` | Primary headings, post body copy, high contrast |
| `text.secondary` / `ah-text-secondary` | `#A49BB5` | Supporting descriptions, metadata, subtitles |
| `text.muted` / `ah-text-muted` | `#6D637E` | Timestamps, handle prefixes, disabled placeholders |

### D. Borders & Outlines
| Token | Value | Purpose |
| :--- | :--- | :--- |
| `border.subtle` / `ah-border-subtle` | `rgba(255, 255, 255, 0.06)` | Minimal divider lines |
| `border.default` / `ah-border` | `rgba(139, 92, 246, 0.16)` | Card borders, inputs, dropdowns |
| `border.active` / `ah-border-focus` | `rgba(196, 181, 253, 0.45)` | Focus rings, active inputs |
| `border.magenta` / `ah-border-magenta`| `rgba(232, 62, 202, 0.35)` | Featured card borders, reaction glows |

---

## 3. Typography System

| Font Role | Font Family | Fallbacks | Usage |
| :--- | :--- | :--- | :--- |
| **Display / Headings** | `Space Grotesk` | `system-ui, sans-serif` | Page titles, hero banners, modal headlines, stats counters |
| **Body / Sans** | `Plus Jakarta Sans`| `system-ui, sans-serif` | Post content, descriptions, button labels, form fields |
| **Monospace / Hashes** | `Space Mono` | `monospace` | Handles (`@handle`), timestamps, verification codes, system tags |

---

## 4. Component Catalog

### 1. Common Foundation Components (`src/components/common/`)
- **`Button`:** Supports 6 variants (`primary` with violet-magenta gradient, `secondary`, `ghost`, `outline`, `danger`, `pill`) and 5 sizes (`xs`, `sm`, `md`, `lg`, `icon`). Features loading spinner slot and accessible focus rings.
- **`Input`:** Dark background container with optional left/right icons, error alert slot, and violet focus state.
- **`Textarea`:** Multiline composer with character count tracking and auto-resizing.
- **`Select`:** Dark custom dropdown with option icons, active indicators, and keyboard navigation.
- **`Card`:** Structural container with `default`, `glass`, `interactive`, and `featured` top-laser gradient variants. Subcomponents: `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`.
- **`Modal`:** Accessible animated modal with backdrop blur, Escape key dismissal, and outside click listeners.
- **`Badge`:** Pill tags with status variants (`violet`, `magenta`, `purple`, `surface`, `outline`, `live`).

### 2. Feedback & State Components (`src/components/feedback/`)
- **`Spinner`:** Orbital dual-ring loader with pulsating core.
- **`Skeleton`:** Shimmering dark charcoal placeholders for avatars, headings, and cards.
- **`EmptyState`:** Atmospheric card with glowing ambient aura, icon, and call-to-action button.

### 3. Identity & Persona Components (`src/components/persona/`)
- **`AvatarGlyph`:** Abstract geometric SVG glyph renderer supporting 6 distinct shapes (`prism`, `vortex`, `aperture`, `crescent`, `matrix`, `phantom`) paired with customizable hues.
- **`PersonaCard`:** Showcase card displaying persona stats, context tag, handle, and active mask badge.
- **`PersonaForm`:** Interactive composer for creating or customizing anonymous personas.

### 4. Discussion & Social Components (`src/components/discussion/`)
- **`DiscussionCard`:** Master card displaying author glyph, handle, timestamp, topic tag, post body, reaction counter (Heart with glow), comment toggle button, bookmark toggle, link copy share button, and expandable inline comment list with response composer.

### 5. Layout & Navigation (`src/components/navigation/` & `src/components/layout/`)
- **`Logo`:** Custom SVG emblem with orbital dot and AFTERHOURS wordmark.
- **`Navbar`:** Responsive header with search bar, notification center, and active persona switcher.
- **`Sidebar`:** Desktop navigation rail for quick switching between Home, Explore, Create, Saved, and Profile.
- **`MobileNav`:** Mobile bottom navigation bar and slide-out navigation sheet.
- **`AppShell`:** Master layout container wrapping ambient lighting grids, header, navigation, and active views.

---

## 5. Animation & Interaction Patterns

- **`TheAfterhoursCore` (Orbital Core):** Canvas + SVG orbital energy system on the landing page featuring multi-layered concentric rings that tilt dynamically according to cursor coordinates (3D parallax).
- **`fade-in`:** Smooth 300ms cubic-bezier entrance animation (`cubic-bezier(0.16, 1, 0.3, 1)`).
- **`pulse-glow`:** Gentle 5s looping glow pulsation on neon accents.
- **`float-slow`:** Subtle 6s floating vertical translation for atmospheric background elements.
