# AFTERHOURS — Futuristic Frontend UI Foundation

> **"No identity. No pressure. Just curiosity."**

AFTERHOURS is a premium anonymous social discovery web application designed for late-night unfiltered conversations, context-isolated identities, and ambient curiosity.

---

## 🌌 Visual Design System

- **Background:** `#08070D` (Deep void black)
- **Secondary Background:** `#100C18` (Atmospheric charcoal)
- **Surface:** `#171020` (Translucent container charcoal)
- **Primary Violet:** `#8B5CF6` (Electric neon accent)
- **Deep Purple:** `#5425A8` (Atmospheric shadow depth)
- **Lavender:** `#C4B5FD` (Subtle text highlights & badges)
- **Primary Text:** `#F5F3FF` (High-contrast clean white)
- **Secondary Text:** `#A49BB5` (Atmospheric lavender grey)
- **Typography:**
  - Headings: `Space Grotesk` (Distinctive, futuristic display font)
  - Body: `Plus Jakarta Sans` (Clean, modern geometric sans-serif)
  - Codes & Identifiers: `Space Mono` (Cryptic anonymized hashes)

---

## 🛠️ Components Built

### 1. Common Foundation Components (`src/components/common/`)
- **`Button`**: Supports variants (`primary`, `secondary`, `ghost`, `outline`, `danger`, `pill`), sizes (`xs`, `sm`, `md`, `lg`, `icon`), loading state with futuristic spinner, left/right icons, and violet focus rings.
- **`Input`**: Text input with icon slots, helper text, error messages, focus glow, and dark surface styling.
- **`Textarea`**: Multiline input with live character counting, auto-styling, and helper notes.
- **`Select`**: Futuristic custom dropdown with option icons, descriptions, and check indicator.
- **`Card`**: Variants include `default`, `glass` (frosted backdrop blur), `interactive` (tactile hover lift & glow), and `featured` (with top laser neon gradient). Subcomponents: `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`.
- **`Modal`**: Fully accessible, animated dialog with backdrop blur, Escape key dismissal, outside click detection, and flexible footer actions.
- **`Badge`**: Pill tags with status variants (`violet`, `purple`, `surface`, `outline`, `live` with pulsing indicator dot).

### 2. Feedback & State Components (`src/components/feedback/`)
- **`Spinner`**: Orbital dual-ring loader with pulsating core and optional status label.
- **`Skeleton`**: Shimmering charcoal loading placeholders for avatars, text, and cards.
- **`EmptyState`**: Atmospheric empty state card with glowing aura, description, and action button.

### 3. Application Shell & Navigation (`src/components/navigation/` & `src/components/layout/`)
- **`Logo`**: Custom SVG emblem and styled wordmark with glowing pulse dot.
- **`PersonaSwitcher`**: Context-isolated anonymous identity switcher with ephemeral mask generation.
- **`NotificationCenter`**: Activity bell with glowing unread badge and dropdown preview of whispers, echoes, and circle alerts.
- **`Navbar`**: Responsive desktop and mobile header with live mind counter, search bar, and actions.
- **`Sidebar`**: Desktop exploration rail with navigation items, live frequency rooms, and privacy shield badge.
- **`MobileNav`**: Dedicated mobile bottom navigation bar and slide-out navigation sheet.
- **`AppShell`**: Master layout container wrapping ambient glow gradients, header, sidebar, and main view.

### 4. Interactive Views (`src/views/`)
- **`DiscoveryFeedView`**: Live demonstration of the anonymous feed, thought composer, resonance sparks, echoes, and frequency filters.
- **`ComponentShowcaseView`**: Complete interactive lab and design system documentation where every token and component can be inspected and tested.

---

## 🚀 Running the Project

To start the Vite development server:

```bash
npm run dev
```

Then open `http://localhost:3000` in your browser.

To build for production:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```
