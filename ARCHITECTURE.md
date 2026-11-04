# AFTERHOURS — Technical Architecture & System Design

**Document Status:** Live System Architecture (As-Built)  
**Version:** 1.0.0  
**Stack:** React 18, TypeScript 5.6, Vite 5.4, Tailwind CSS 3.4, Supabase JS SDK, Web Crypto API  

---

## 1. System Overview

AFTERHOURS is architectured as a Single-Page Application (SPA) with a decoupled hybrid backend integration:
1. **Live Cloud Backend:** Pre-configured for Supabase Cloud Auth and PostgreSQL through `@supabase/supabase-js`.
2. **Local Development Fallback:** Built-in cryptographic engine leveraging native Web Crypto API (`window.crypto.subtle`) for PBKDF2-HMAC-SHA256 password hashing, token generation, rate limiting, and user-scoped storage isolation.
3. **Strict Context Boundaries:** Distinct React Context layers enforcing complete isolation between private account authentication, anonymous persona management, and discussion data flows.

---

## 2. Directory & File Structure

```
AFTERHOURS - Anonymous social experience/
├── .env.example                     # Environment template for live Supabase keys
├── .gitignore                       # Git ignore configuration
├── index.html                       # HTML entry point with strict CSP & security headers
├── package.json                     # Dependency manifest, scripts & esbuild overrides
├── package-lock.json                # Locked dependency tree
├── postcss.config.js                # PostCSS configuration for Tailwind
├── tailwind.config.js               # Design tokens, color definitions, animations & fonts
├── tsconfig.json                    # TypeScript compiler configuration (strict)
├── tsconfig.node.json               # Node-specific TypeScript config
├── vite.config.ts                   # Vite bundler config (hardened localhost binding: 127.0.0.1)
├── PRD.md                           # Product Requirements Document (As-Built)
├── ARCHITECTURE.md                  # System Architecture Document (As-Built)
├── RULES.md                         # Future Development & Maintenance Standards
├── DESIGN.md                        # Visual Design System & Component Library Spec
├── TASKS.md                         # Project Status & Lifecycle Tracking
├── MEMORY.md                        # Architectural Decisions & AI Guidelines
├── SECURITY_AUDIT_REPORT.md         # Full initial vulnerability audit findings
├── SECURITY_FINAL_REPORT.md         # Post-remediation verification & retest report
├── scripts/
│   └── security-test.mjs            # Automated security regression test suite (npm run test:security)
├── public/
│   └── favicon.svg                  # SVG glowing energy core favicon
└── src/
    ├── main.tsx                     # React root bootstrap & provider nesting
    ├── App.tsx                      # Master route orchestrator & protected shell gating
    ├── vite-env.d.ts                # Vite environment variable types
    ├── index.css                    # Tailwind imports, ambient grid & global scrollbars
    ├── types/
    │   └── index.ts                 # Central TypeScript interfaces, models & enums
    ├── styles/
    │   └── tokens.ts                # Design tokens (colors, gradients, typography, shadows)
    ├── utils/
    │   ├── cn.ts                    # Tailwind class merging utility (clsx + twMerge)
    │   └── crypto.ts                # PBKDF2 hashing, constant-time compare, tokens, sanitizers
    ├── lib/
    │   └── supabase.ts              # Supabase client singleton & auto-detection logic
    ├── context/
    │   ├── AuthContext.tsx          # Private account auth, rate limiting & session lifecycle
    │   ├── PersonaContext.tsx       # Account-scoped anonymous identities & interests
    │   └── PostContext.tsx          # Discussions, user-scoped bookmarks & sanitization
    ├── views/
    │   ├── LandingPageView.tsx      # Public landing page with orbital energy core
    │   ├── AuthView.tsx             # Modal authentication view (Sign In, Sign Up, Recovery)
    │   ├── OnboardingView.tsx       # 3-step first-time persona & interest wizard
    │   ├── HomeView.tsx             # 3-tab feed (For You, Trending, Latest) & topic filters
    │   ├── ExploreView.tsx          # Topic directory & community guidelines
    │   ├── CreatePostView.tsx       # Masked anonymous thought composer
    │   ├── SavedView.tsx            # Private bookmarked discussions list
    │   └── ProfileView.tsx          # Persona inspector, identity editor & account settings
    └── components/
        ├── auth/                    # AuthLayout, LoginForm, SignUpForm, Recovery forms
        ├── common/                  # Button, Input, Textarea, Select, Card, Modal, Badge
        ├── feedback/                # Spinner, Skeleton, EmptyState
        ├── discussion/              # DiscussionCard with reactions & inline comments drawer
        ├── persona/                 # AvatarGlyph, PersonaCard, PersonaForm
        ├── navigation/              # Logo, Navbar, Sidebar, MobileNav, PersonaSwitcher
        ├── layout/                  # AppShell master layout wrapper
        └── landing/                 # Orbital core parallax canvas & visual components
```

---

## 3. Technology Stack & Library Roles

| Technology | Version | Purpose & Architectural Role |
| :--- | :--- | :--- |
| **React** | 18.3.1 | Core UI framework utilizing functional components, hooks, and Context API. |
| **TypeScript** | 5.6.3 | Type safety, domain model definitions, and compile-time contract enforcement. |
| **Vite** | 5.4.21 | Build tool and bundler. Bound to `127.0.0.1:3000` for secure local development. |
| **Tailwind CSS** | 3.4.16 | Utility-first styling configured with AFTERHOURS design tokens and glowing neon effects. |
| **@supabase/supabase-js**| 2.118.0 | Official cloud client for Supabase Auth, PostgreSQL interaction, and session sync. |
| **Lucide React** | 0.468.0 | Consistent icon set for navigation, actions, status indicators, and badges. |
| **clsx + tailwind-merge**| 2.1.1 / 2.5.5 | Dynamic class combination preventing conflicting Tailwind utility specificity. |
| **Web Crypto API** | Native | In-browser cryptographic primitive for PBKDF2-HMAC-SHA256, salts, and random tokens. |

---

## 4. Architectural Layers & Data Flow

```
┌────────────────────────────────────────────────────────────────────────┐
│                              Browser DOM                               │
│                         index.html (Strict CSP)                        │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
┌───────────────────────────────────▼────────────────────────────────────┐
│                             UI Component Layer                         │
│  LandingPageView  │  AuthView  │  OnboardingView  │  5-Tab AppShell    │
└─────────┬─────────────────────────┬───────────────────────────┬────────┘
          │                         │                           │
┌─────────▼─────────┐     ┌─────────▼─────────┐       ┌─────────▼────────┐
│    AuthContext    │     │  PersonaContext   │       │   PostContext    │
│  - User Account   │     │  - Active Persona │       │  - Feed Posts    │
│  - Rate Limiting  │     │  - User Personas  │       │  - User Bookmarks│
│  - Session Token  │     │  - Scoped by UID  │       │  - Sanitized Input│
└─────────┬─────────┘     └─────────┬─────────┘       └─────────┬────────┘
          │                         │                           │
┌─────────▼─────────────────────────▼───────────────────────────▼────────┐
│                           Data & Engine Tier                           │
│  [Live Mode] Supabase Cloud Auth & PostgreSQL                          │
│  [Dev Mode]  Web Crypto API (PBKDF2) + Scoped localStorage Collections │
└────────────────────────────────────────────────────────────────────────┘
```

### Context Hierarchy & Scoping
- **`AuthProvider` (Top Level):**
  - Manages private user credential state (`user.id`, `user.email`).
  - Does NOT leak email or user IDs to public components.
  - Maintains rate-limiting attempt counters and lockout timers.
  - Exposes `signIn`, `signUp`, `signOut`, `sendPasswordReset`, `updatePassword`.
- **`PersonaProvider` (Child of Auth):**
  - Consumes `user.id` from `AuthContext`.
  - Scopes persona storage key: `ah_personas_${user.id}`.
  - Switches persona states cleanly on login/logout so accounts never share identities.
- **`PostProvider` (Child of Persona & Auth):**
  - Consumes active anonymous persona for author metadata (`authorName`, `authorHandle`, `authorAvatarId`, `authorColorHue`).
  - Scopes bookmarks by user: `ah_saved_${user.id}`.
  - Sanitizes all post content (max 500 chars) and comments (max 300 chars).

---

## 5. Security & Cryptographic Specifications

### Password Derivation & Verification
- **Algorithm:** PBKDF2 with HMAC-SHA-256 (NIST SP 800-132).
- **Iterations:** 100,000 iterations.
- **Salt:** 16 bytes (128 bits) cryptographically random salt per user.
- **Verification:** Timing-safe constant-time string comparison (`timingSafeEqual`) to prevent side-channel timing attacks.

### Rate Limiting & Lockout
- **Threshold:** Maximum 5 failed attempts within a 5-minute sliding window.
- **Penalty:** 60-second absolute lockout on subsequent authentication attempts.
- **UI Feedback:** Displays dynamic countdown timer (`Try again in X seconds`).

### Single-Use Expiring Recovery
- **Format:** 6-digit cryptographically random numeric code (`generateOtpCode()`).
- **Validity:** 15 minutes (`Date.now() + 15 * 60 * 1000`).
- **Destruction:** Immediate removal from storage upon first successful password reset.

### Content Security Policy (CSP)
- **Directives:**
  - `default-src 'self'`
  - `script-src 'self' 'unsafe-inline'`
  - `style-src 'self' 'unsafe-inline' https://fonts.googleapis.com`
  - `font-src 'self' https://fonts.gstatic.com data:`
  - `connect-src 'self' https://*.supabase.co https://*.supabase.in wss://*.supabase.co`
  - `img-src 'self' data: https: blob:`
  - `object-src 'none'`
  - `base-uri 'self'`
- **Anti-Framing:** `frame-ancestors 'none'` and `X-Frame-Options: DENY` guidelines.
- **MIME Sniffing:** `X-Content-Type-Options: nosniff`.
- **Referrer:** `Referrer-Policy: strict-origin-when-cross-origin`.

---

## 6. Live Supabase Backend Integration Guide

To connect the application to an active Supabase cloud project:
1. Create a project at [supabase.com](https://supabase.com).
2. Create `.env` in the project root:
   ```env
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key
   ```
3. Restart development server (`npm run dev`).
4. The client automatically detects non-placeholder credentials via `src/lib/supabase.ts` and switches authentication from `Development Mode` to `Supabase Cloud Auth Active`.
