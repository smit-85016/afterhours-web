# AFTERHOURS — Product Requirements Document (PRD)

**Product Name:** AFTERHOURS  
**Tagline:** *"No identity. No pressure. Just curiosity."*  
**Document Status:** Live System Baseline (As-Built)  
**Version:** 1.0.0  
**Owner:** AFTERHOURS Product & Architecture  

---

## 1. Product Purpose & Vision

AFTERHOURS is a premium, privacy-first anonymous social discovery web platform designed for authentic, late-night conversations. It eliminates real-world vanity metrics, follower counts, reputation defense, and personal vanity, allowing ideas and perspectives to compete purely on their intrinsic merit.

The platform provides a safe haven for:
- Sharing unfiltered thoughts daylight forbids.
- Engaging in sensitive, curious, or philosophical discussions without reputation risk.
- Projecting through context-isolated anonymous personas while keeping the underlying authentication account completely decoupled and private.

---

## 2. Problem Statement

Modern social networks create intense social conformity and performance pressure:
1. **Vanity Metrics & Status Anxiety:** Users curate artificial personas tailored for bosses, family, and peers rather than speaking truthfully.
2. **Identity Entanglement:** An opinion voiced on technology or philosophy is tied permanently to a real name, professional career, and social standing.
3. **Follower Bubbles:** Content visibility depends on who you know and how many followers you have, rather than how thoughtful your question or perspective is.
4. **Lack of True Separation:** Existing "anonymous" apps often leak metadata, expose contacts, or sell unhashed device telemetry, leading to de-anonymization.

AFTERHOURS solves this by decoupling authentication from identity and removing follower mechanics in favor of a content-first discovery feed.

---

## 3. Target Users

- **Curious Thinkers & Night Owls:** People looking for meaningful, unfiltered late-night discussions between 2 AM and dawn.
- **Industry Professionals:** Workers wanting to discuss workplace realities, career burnout, or contrarian opinions without corporate retribution.
- **Contrarians & Philosophers:** Individuals with unpopular or nuanced perspectives that mainstream social platforms censor or downvote out of conformity.
- **Privacy-Conscious Individuals:** Users who value verifiable data boundaries, zero follower surveillance, and strict privacy guarantees.

---

## 4. Existing Unique Selling Propositions (USPs)

1. **Complete Identity Decoupling:** The user's login credential (email/password) is stored strictly in private authentication state and is never exposed to public feeds, API payloads, or discussion metadata.
2. **Context-Based Anonymous Personas:** Users interact via ephemeral or persistent anonymous personas (`@handle`, display name, avatar glyph, context hue), which are isolated per authenticated account.
3. **Merit-Based Discovery:** No user follower counts, vanity leaderboards, or profile follower graphs. Discussions are discovered via topics, trending resonance, and chronological feeds.
4. **Futuristic Cinematic Atmosphere:** A bespoke, dark visual identity featuring deep void black, rich violet and magenta energy accents, and interactive orbital parallax cores.
5. **Hardened Defensive Architecture:** Cryptographic PBKDF2-HMAC-SHA256 password security, brute-force rate limiting, anti-enumeration mitigations, expiring OTP recovery, and strict Content Security Policy (CSP).

---

## 5. Existing Product Scope & Feature Set

### A. Public Landing Experience
- **Cinematic Hero:** Features the AFTERHOURS wordmark, headline *"BE UNKNOWN. BE YOURSELF."*, and interactive orbital energy core reacting to cursor parallax.
- **Product Overview Sections:** Explains identity freedom, discovery without following, and privacy guarantees.
- **Entry Points:** Primary *"Enter AFTERHOURS"* CTA and secondary *"Sign In"* access points that open modal authentication without bypassing security boundaries.

### B. Authentication & Account Access
- **Dual Engine Architecture:** Auto-detects live Supabase Cloud Auth when configured; operates a secure Web Crypto PBKDF2 local fallback engine when running in development mode.
- **Sign Up:** Email registration, strict 8+ character password entropy check with common password rejection, confirmation matching, and privacy principle acceptance.
- **Sign In:** Email/password authentication with 5-attempt brute-force lockout (60-second cooldown), uniform error messages to prevent account enumeration, and remember-session option.
- **Password Recovery:** Expiring 6-digit OTP code recovery with 15-minute validity window, email verification, and single-use invalidation.
- **Session Management:** Unguessable 256-bit cryptographic tokens with automatic session hydration and clean logout.

### C. First-Time Onboarding
- **Step 1: Interest Discovery:** Topic selection across 9 core categories:
  - *Technology*, *Deep Thoughts*, *Relationships*, *Career*, *Unpopular Opinions*, *Life*, *Entertainment*, *Philosophy*, *Late Night Thoughts*.
- **Step 2: Default Anonymous Identity Setup:** Creation of the user's primary anonymous persona with display name, unique handle, abstract geometric avatar glyph, color hue, context topic, and bio.
- **Step 3: Welcome & Launch:** Summary card and smooth transition directly to the protected home feed with `isOnboarded: true`.

### D. Core 5-Tab Application Shell
1. **Home Feed (`/home`):**
   - Three feed tabs: *For You* (interest-curated), *Trending* (high reaction volume), and *Latest* (chronological).
   - Topic filter pill bar (*All*, *Deep Thoughts*, *Technology*, etc.).
   - Discussion cards displaying anonymous author glyph, handle, time elapsed, topic tag, content, resonance reactions count, comment count, bookmarking, and link sharing.
   - Inline discussion comments drawer with real-time anonymous reply form.
2. **Explore (`/explore`):**
   - Topic exploration grid displaying active thought counts and trending discussions.
   - Community guidelines and anonymous discussion etiquette.
3. **Create (`/create`):**
   - Dedicated anonymous composer with active mask indicator confirming real identity is concealed.
   - Topic selector matching user interests.
   - 500-character constrained thought composer with character countdown and control-character sanitization.
4. **Saved (`/saved`):**
   - User-scoped bookmarked discussions collection (`ah_saved_${userId}`).
   - Private reading list isolated per account.
5. **Profile (`/profile`):**
   - Active persona details: glyph, hue, display name, handle, bio, and discussion stats.
   - Identity editor modal: allows customizing display name, handle, avatar glyph, accent color, context, and bio.
   - Persona Switcher: switch between available anonymous identities without cross-account leakage.
   - Anonymous Privacy Guarantees checklist.
   - Account settings with masked email and sign-out action.

---

## 6. Existing User Journeys

### Journey 1: New Visitor to Onboarded User
```
Landing Page 
  └─► Click "Enter AFTERHOURS"
        └─► Sign Up Modal (Validates email & strong password)
              └─► Step 1: Select Interests (Topics)
                    └─► Step 2: Choose Handle, Avatar & Bio
                          └─► Step 3: Welcome Screen
                                └─► Direct Entry to Home Feed
```

### Journey 2: Returning User
```
Landing Page
  └─► Click "Sign In"
        └─► Enter Credentials
              └─► Direct Entry to Home Feed (Bypasses onboarding)
```

### Journey 3: Creating and Reacting to Discussions
```
Home / Create Tab
  └─► Select Topic & Type Thought (Max 500 chars)
        └─► Submit Post (Attached only to active anonymous persona)
              └─► Appears in Feed
                    └─► Other users react (Heart) and comment (Max 300 chars)
```

### Journey 4: Identity Switching
```
Profile or Top Navbar Switcher
  └─► Select alternative persona (e.g. @MidnightSoul instead of @CuriousMind)
        └─► Future posts & replies adopt the new persona's handle and context
              └─► Zero public linkage between different personas
```

---

## 7. Out of Scope (What AFTERHOURS Is NOT)
- **NO Real-World Identity Features:** No real names, profile photo uploads, phone numbers, or social media links.
- **NO Follower System:** No follower graphs, friend lists, or vanity status counts.
- **NO Third-Party Ad Trackers:** No behavioral advertising trackers, pixels, or external tracking scripts.
- **NO VYBE or Rabbit Hole Concepts:** AFTERHOURS is strictly an anonymous discussion discovery platform. Features from other products are explicitly excluded.
