# AFTERHOURS — Development Rules & Working Principles

**Document Purpose:** Mandatory standards and working principles for all future development, maintenance, and AI tool interactions on AFTERHOURS.  
**Critical Notice:** **These rules are maintenance and future-development standards. They DO NOT authorize modification, refactoring, redesign, or feature expansion of the completed, verified AFTERHOURS application.**

---

## Non-Negotiable Core Principle
> **The existing AFTERHOURS website is a completed, security-hardened, and protected product.**  
> Future work must preserve its existing implementation, visual identity, security architecture, and user workflows. Never make unapproved changes.

---

## The 16 Development Rules

### Rule 01 — No Generic or Template-Looking Website
- Maintain AFTERHOURS's unique, futuristic, and mysterious aesthetic.
- Never replace the design with generic Bootstrap-style layouts, common admin dashboard templates, or default AI-generated starter kits.
- Preserve the atmospheric dark void, custom neon glow, and tailored typography.

### Rule 02 — Maintain Unique Product Identity
- Preserve AFTERHOURS's identity: *"No identity. No pressure. Just curiosity."*
- Dedicated to context-isolated anonymous social discovery without follower mechanics.
- **Strict Prohibition:** Do NOT introduce or merge concepts, terminology, or features from other projects (e.g., VYBE, Rabbit Hole, or legacy prototypes).

### Rule 03 — Simplicity First
- Prioritize user clarity, intuitive navigation, and clean information hierarchy.
- Keep navigation limited to the 5 primary destinations: **Home**, **Explore**, **Create**, **Saved**, and **Profile**.
- Avoid nested menu mazes or complicated multi-tiered sub-features.

### Rule 05 — No Fake Functionality
- Never introduce dummy buttons, mock menus, dead links, or non-functional controls that appear clickable but perform no action.
- Every interactive element in the UI must have a working, purposeful handler.

### Rule 06 — Fully Responsive Experience
- Preserve seamless responsiveness across desktop ($\ge 1024\text{px}$), tablet ($768\text{px} - 1023\text{px}$), and mobile ($< 768\text{px}$).
- Maintain mobile touch targets ($\ge 44\text{px}$), accessible bottom sheet navigation, and prevent horizontal layout overflow.

### Rule 07 — Premium UI, Not Overdesigned UI
- Maintain visual balance. Visual accents must feel cinematic and intentional.
- Avoid gratuitous visual clutter, excessive glowing borders on every container, unreadable micro-text, or cartoonish illustrations.
- Glassmorphism and backdrop blurs must be used selectively to preserve contrast and performance.

### Rule 08 — Performance First
- Avoid heavy runtime dependencies, bulky animation frameworks, unoptimized asset bundles, or expensive re-renders.
- Keep bundle size tight and ensure smooth 60fps micro-interactions.
- Bind local development servers strictly to localhost (`127.0.0.1`).

### Rule 09 — Clean and Maintainable Code
- Code must use descriptive naming, focused single-responsibility components, strict TypeScript types, and organized directory patterns.
- Preserve existing comments, docstrings, and architectural conventions. Do not perform indiscriminate refactoring.

### Rule 10 — No Unnecessary Features
- Scope creep is strictly prohibited. Do not add new features, views, tabs, or settings without explicit written authorization from the product owner.
- AFTERHOURS's completed scope must remain focused on its core discovery mission.

### Rule 11 — No Destructive Changes Without Approval
- Never delete, overwrite, replace, or restructure existing files, folders, components, configurations, security settings, or dependencies without explicit authorization.
- Always verify what exists before proposing or touching files.

### Rule 12 — Test Before Calling It Complete
- Any future modification must be verified across multiple dimensions:
  1. TypeScript strict typecheck (`tsc --noEmit`).
  2. Production build bundle (`npm run build`).
  3. Automated security regression test suite (`npm run test:security`).
  4. Manual end-to-end user journey verification (registration $\rightarrow$ onboarding $\rightarrow$ posting $\rightarrow$ logout).
- Never claim a task or bug fix is complete without documented test execution.

### Rule 13 — Real Content and Real Data
- Use authentic, thoughtful discussion content, legitimate seed topics, and realistic test data.
- Avoid lorem ipsum placeholder copy or offensive placeholder text.

### Rule 15 — AI Must Follow Project Context
- Every AI assistant or automated coding agent must thoroughly inspect the codebase, read `PRD.md`, `ARCHITECTURE.md`, `RULES.md`, `DESIGN.md`, and `MEMORY.md` before making suggestions or modifications.
- AI tools must honor the established security architecture, design tokens, and identity isolation model.

### Rule 16 — No Blind Coding
- Never guess file paths, component names, API contracts, or styling tokens.
- Always inspect the existing code and understand dependencies before touching or proposing changes.

### Rule 17 — Design Consistency
- All future UI elements must strictly adopt the design tokens defined in `src/styles/tokens.ts` and `tailwind.config.js`.
- Never introduce arbitrary hex colors, ad-hoc font families, or inconsistent spacing outside the token scale.

### Rule 18 — User Experience Over Visual Effects
- Usability, legibility, high contrast, and accessibility must always take precedence over decorative visuals.
- Animations must be subtle, respect `prefers-reduced-motion`, and enhance clarity rather than causing distraction or nausea.

---

## Mandatory Scope Restrictions for Future Tasks

When interacting with this codebase:
1. **Do NOT redesign the website.**
2. **Do NOT alter the color palette or token scales.**
3. **Do NOT change typography, spacing, layouts, or component hierarchies.**
4. **Do NOT modify authentication, password hashing, session tokens, or rate limiting.**
5. **Do NOT modify security headers, CSP, or security test suites.**
6. **Do NOT add or remove packages without authorization.**
7. **Do NOT remove features simply to hide bugs.**
8. **Do NOT refactor working code.**
