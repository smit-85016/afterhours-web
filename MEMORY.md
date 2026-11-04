# AFTERHOURS — Architectural Memory & Context for Future AI Agents

**Target System:** AFTERHOURS Anonymous Social Experience  
**Status:** Completed, Verified, and Security-Hardened  
**Last Updated:** November 4, 2026  

---

## 1. Core Architectural Decisions

### Decision 1: Complete Decoupling of Real Account from Anonymous Personas
- **Rationale:** Most anonymous applications fail because user IDs, emails, or device tokens are passed down into discussion objects or public API queries.
- **Rule:** The user's account entity (`id`, `email`, `createdAt`, `isOnboarded`) resides strictly in `AuthContext`. Discussions (`Post`, `PostComment`) reference ONLY the active persona's display name, `@handle`, `avatarId`, and `colorHue`. Under no circumstances should account emails or private user IDs be included in public feed objects.

### Decision 2: Hybrid Cloud & Web Crypto Development Engine
- **Rationale:** Developers and automated testers need to verify full user journeys without requiring live third-party cloud credentials or paid databases.
- **Rule:** When `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are provided in `.env`, the client initializes live Supabase cloud auth. When omitted, the app operates a local cryptographic engine using native `window.crypto.subtle` (PBKDF2-HMAC-SHA256, 100,000 iterations, unique salts). The UI displays a transparent mode indicator (`Supabase Cloud Auth Active` vs `Development Mode`) to prevent deceptive demo claims.

### Decision 3: Account-Scoped Storage Isolation
- **Rationale:** Storing personas, bookmarks, and preferences under global `localStorage` keys causes cross-account contamination when different users register or log in on the same browser.
- **Rule:** All persona state, user interests, and bookmarks MUST be scoped by the authenticated user ID (`ah_personas_${userId}`, `ah_interests_${userId}`, `ah_saved_${userId}`). State cleanly resets on logout and switches when a new user signs in.

### Decision 4: Simplicity First — 5 Primary Core Destinations
- **Rationale:** Social discovery platforms often suffer from feature overload and fragmented navigation.
- **Rule:** The primary navigation consists of exactly 5 destinations:
  1. `home` — 3-tab feed (*For You*, *Trending*, *Latest*) and topic filtering.
  2. `explore` — Topic directory and community etiquette.
  3. `create` — Anonymous thought composer (max 500 characters).
  4. `saved` — Account-scoped bookmarks.
  5. `profile` — Active persona details, identity switcher, privacy guarantees, and account sign-out.
- **Strict Prohibition:** Do NOT add VYBE or Rabbit Hole concepts, rooms, or vanity follower systems.

### Decision 5: Violet + Magenta Flowing Neon Aesthetic
- **Rationale:** AFTERHOURS requires a distinct, futuristic late-night atmosphere that feels premium and mysterious rather than a generic social network.
- **Rule:** Preserve the design tokens defined in `src/styles/tokens.ts` and `tailwind.config.js`:
  - Canvas: `#08060D`
  - Container Surface: `#171020`
  - Primary Accent: Violet `#8B5CF6`
  - Energy Highlight: Magenta `#E83ECA`
  - Display Font: `Space Grotesk`
  - Body Font: `Plus Jakarta Sans`
  - Mono / Handles: `Space Mono`

---

## 2. Hardened Security Baseline

The application has undergone a full defensive security audit and automated remediation:
- **Password Hashing:** Native Web Crypto PBKDF2-HMAC-SHA256 with 100,000 iterations and unique 16-byte cryptographic salt per user.
- **Rate Limiting:** 5 failed login attempts triggers a 60-second progressive lockout with visible UI countdown timer.
- **Account Enumeration Defense:** Sign-in and recovery endpoints return uniform, non-revealing error messages with constant-time fallback checks.
- **Single-Use Expiring Recovery:** 6-digit OTP codes expire after 15 minutes and are destroyed upon use.
- **Session Tokens:** 256-bit unguessable random hex tokens with 7-day expiration.
- **Content Security Policy (CSP):** Strict `<meta>` CSP directives restricting script, style, font, and connect origins with anti-framing rules.
- **Input Boundaries:** Comments are capped at 300 characters, posts at 500 characters, and control characters are stripped.
- **Local Dev Server:** Bound strictly to `127.0.0.1` in `vite.config.ts`.

---

## 3. Mandatory Instructions for Future AI Agents

When assisting with the AFTERHOURS codebase:

1. **Read Before Acting:** Read `PRD.md`, `ARCHITECTURE.md`, `RULES.md`, `DESIGN.md`, `TASKS.md`, and this file (`MEMORY.md`) before proposing or making changes.
2. **Do Not Touch Completed Code:** The existing website is completed, functional, responsive, and security-hardened. Do not refactor, rewrite, optimize, or redesign working code.
3. **No Unapproved Features:** Do not add new features, views, tabs, or settings without explicit approval from the product owner.
4. **Preserve Privacy & Security Contracts:** Never weaken password hashing, never remove rate limiting, never remove CSP headers, and never leak account emails into public components.
5. **Mandatory Verification:** Always run `npm run test:security` and `npm run build` after making any approved change to ensure zero regressions.
