# AFTERHOURS — Security Audit & Vulnerability Assessment Report

**Assessment Date:** November 4, 2026  
**Auditor:** Senior Application Security & Penetration Testing Team  
**Scope:** AFTERHOURS Web Application Source Code, Client Architecture, Storage Mechanisms, Identity Model, and Authentication Engine  
**Target URL / Repository:** `AFTERHOURS – Anonymous social experience`  
**Assessment Standard:** OWASP Top 10 (2021), OWASP API Security Top 10 (2023), NIST SP 800-63B, Privacy-by-Design Guidelines  

---

## 1. Executive Summary

A comprehensive application security audit and defensive penetration test was conducted on the AFTERHOURS web platform. AFTERHOURS is a futuristic anonymous social discovery platform where users engage in discussions through context-specific anonymous personas while maintaining a separate, private authentication account.

The assessment revealed **11 security findings**, ranging from **Critical** to **Low** severity:
- **1 Critical finding**: Plaintext password storage in the local fallback authentication engine.
- **4 High severity findings**: Account enumeration on authentication endpoints, lack of brute-force rate limiting, flawed password reset token validation, and cross-account persona data leakage in browser storage.
- **5 Medium severity findings**: Predictable session identifiers, global saved post cross-contamination, missing Content Security Policy (CSP) and defense-in-depth security headers, unbounded comment and input lengths, and weak/inconsistent password policies.
- **1 Low/Moderate severity finding**: Outdated `esbuild` development server vulnerability reported by dependency audit (`GHSA-67mh-4wv8-2f99`).

This report provides detailed vulnerability descriptions, safe reproduction steps, impact analyses, and actionable remediation instructions for each confirmed finding.

---

## 2. Application Architecture Assessed

- **Frontend Framework:** React 18.3.1 with TypeScript 5.6.3
- **Build Tool & Bundler:** Vite 5.4.11 with Tailwind CSS 3.4.16 & PostCSS 8.4.49
- **Component & UI Styling:** Custom design tokens (`src/styles/tokens.ts`), Tailwind CSS, Lucide React icons
- **State Architecture:** React Context API (`AuthContext`, `PersonaContext`, `PostContext`)
- **Backend / Authentication Integration:**
  - Production Backend: `@supabase/supabase-js` (v2.118.0) cloud authentication
  - Development Fallback: In-memory & browser `localStorage` auth engine
- **Routing & Navigation:** State-driven routing in `App.tsx` handling landing page, authentication views, onboarding flow, and the main 5-tab application shell (`home`, `explore`, `create`, `saved`, `profile`).
- **Data Persistence:** Browser `localStorage` for fallback accounts, session identifiers, personas, and discussions.

---

## 3. Testing Methodology & Security Tools Used

### Methodology
The audit followed a hybrid static and dynamic application security testing methodology:
1. **Source Code Review (SAST):** Deep manual code inspection of all React components, context providers, utility functions, type definitions, and HTML entry points.
2. **Defensive Penetration Testing & Fuzzing:** Simulated automated authentication attacks, credential stuffing, account enumeration, parameter manipulation, session hijacking vectors, cross-account contamination, and injection vectors.
3. **Privacy & Identity Leakage Testing:** Tracing data flows from private account registration through persona creation, discussion posts, comments, bookmarks, and account switching.
4. **Dependency & Supply Chain Auditing:** Executed `npm audit` against the public npm security advisory registry to identify known vulnerabilities (CVEs) in package dependencies.

### Security Tools Used
- Static regex and AST analysis for dangerous sinks (`dangerouslySetInnerHTML`, `innerHTML`, `eval`, `document.write`)
- Dependency vulnerability scanner (`npm audit`)
- TypeScript strict compiler checks (`tsc --noEmit`)
- Cryptographic algorithm strength evaluation (NIST SP 800-132)

---

## 4. Areas Tested

| Area | Scope & Focus |
| :--- | :--- |
| **Authentication Security** | Login, registration, duplicate checks, session hydration, logout, password reset |
| **Password Security** | Password storage, hashing algorithms, salts, password strength validation |
| **Automated Attack Protection** | Brute-force resistance, credential stuffing mitigations, rate limiting, progressive delays |
| **Authorization & Access Control** | Route gating, IDOR in persona/post contexts, privilege escalation |
| **Injection & Input Validation** | Cross-Site Scripting (XSS), DOM injection, input boundary checking, special characters |
| **Session & Token Security** | Session generation, token predictability, session fixation, logout invalidation |
| **API & Backend Security** | Supabase client configuration, error handling, metadata exposure |
| **Frontend Security** | Client storage security, exposed secrets, DOM safety, sensitive data in state |
| **Configuration & Headers** | Content Security Policy (CSP), clickjacking defense, Referrer-Policy, MIME sniffing |
| **Dependency & Supply Chain** | Outdated packages, known CVEs, malicious script hooks |
| **AFTERHOURS Privacy Model** | Separation between account email and public persona, cross-space data leakage |

---

## 5. Vulnerability Summary Table

| ID | Title | OWASP Category | Severity | Status |
| :--- | :--- | :--- | :--- | :--- |
| **VULN-01** | Plaintext Password Storage in Local Fallback Engine | A07: Identification and Auth Failures | **CRITICAL** | Confirmed |
| **VULN-02** | Account Enumeration on Sign In and Password Reset | A07: Identification and Auth Failures | **HIGH** | Confirmed |
| **VULN-03** | Missing Rate Limiting and Brute-Force Lockout | A07: Identification and Auth Failures | **HIGH** | Confirmed |
| **VULN-04** | Broken Password Reset Flow with Static Token Bypass | A07: Identification and Auth Failures | **HIGH** | Confirmed |
| **VULN-05** | Cross-Account Persona Data Contamination in Storage | A01: Broken Access Control | **HIGH** | Confirmed |
| **VULN-06** | Predictable User-ID-Based Session Storage | A07: Identification and Auth Failures | **MEDIUM** | Confirmed |
| **VULN-07** | Cross-Account Saved Posts Leakage | A01: Broken Access Control | **MEDIUM** | Confirmed |
| **VULN-08** | Missing Content Security Policy (CSP) & Defense Headers | A05: Security Misconfiguration | **MEDIUM** | Confirmed |
| **VULN-09** | Unbounded Input Length in Comments and Profile Bio | A03: Injection & Input Validation | **MEDIUM** | Confirmed |
| **VULN-10** | Inconsistent Password Strength Enforcement | A07: Identification and Auth Failures | **MEDIUM** | Confirmed |
| **VULN-11** | Outdated `esbuild` Development Server Dependency | A06: Vulnerable and Outdated Components | **LOW** | Confirmed |

---

## 6. Detailed Vulnerability Descriptions

---

### VULN-01: Plaintext Password Storage in Local Fallback Engine
- **Severity:** **CRITICAL** (CVSS:3.1/AV:L/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:N - 7.7)
- **OWASP Category:** A07:2021 — Identification and Authentication Failures / CWE-256
- **Affected File:** [`src/context/AuthContext.tsx`](file:///c:/Users/91905/Desktop/AFTERHOURS%20–%20Anonymous%20social%20experience/src/context/AuthContext.tsx) (Lines 42, 339, 429)
- **Description:**
  In the development fallback authentication engine, passwords are saved directly into browser `localStorage` under the key `ah_auth_accounts` as raw plaintext strings:
  ```typescript
  const newAccount: StoredAccount = {
    id: newAccountId,
    email: normalizedEmail,
    passwordHash: password, // Raw plaintext password assigned!
    createdAt: new Date().toISOString(),
    isOnboarded: false,
  };
  ```
  The variable name `passwordHash` is a misnomer; no hashing or salting was applied.
- **Reproduction Steps:**
  1. Open AFTERHOURS in a browser with Supabase unconfigured.
  2. Register a new user with password `SuperSecretPass123!`.
  3. Open DevTools Console and execute: `JSON.parse(localStorage.getItem('ah_auth_accounts'))`.
  4. Observe that the user's password appears in plaintext.
- **Impact:**
  Anyone with access to the client machine, shared device, or able to trigger an XSS vector can immediately exfiltrate all stored user account credentials in cleartext.
- **Remediation:**
  Implement cryptographic password hashing using the Web Crypto API (`window.crypto.subtle` PBKDF2-HMAC-SHA256) with 100,000 iterations and a cryptographically unique 16-byte salt per user.

---

### VULN-02: Account Enumeration on Sign In and Password Reset
- **Severity:** **HIGH** (CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:L/I:N/A:N - 5.3)
- **OWASP Category:** A07:2021 — Identification and Authentication Failures / CWE-204
- **Affected File:** [`src/context/AuthContext.tsx`](file:///c:/Users/91905/Desktop/AFTERHOURS%20–%20Anonymous%20social%20experience/src/context/AuthContext.tsx) (Lines 230-246, 403-408)
- **Description:**
  The authentication service explicitly returns distinct error messages distinguishing between existing and non-existing accounts:
  - Non-existent account on sign-in: `"No account found with this email address. Please sign up first."`
  - Wrong password for existing account: `"The password you entered is incorrect. Please try again."`
  - Password reset for unregistered email: `"No account registered with this email address."`
- **Reproduction Steps:**
  1. Attempt to sign in with `unknown-target@domain.com` and any password. The response explicitly states no account exists.
  2. Attempt to sign in with `member@afterhours.network` and a wrong password. The response explicitly confirms the account exists.
- **Impact:**
  Attackers can run automated scripts to enumerate which users, employees, or high-profile targets maintain accounts on AFTERHOURS, enabling spear-phishing and targeted credential stuffing.
- **Remediation:**
  Standardize sign-in error messages to `"Invalid email or password. Please verify your credentials."`. For password resets, always respond with `"If an account with that email exists, password reset instructions have been sent."`.

---

### VULN-03: Missing Rate Limiting and Brute-Force Lockout
- **Severity:** **HIGH** (CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N - 7.5)
- **OWASP Category:** A07:2021 — Identification and Authentication Failures / CWE-307
- **Affected File:** [`src/context/AuthContext.tsx`](file:///c:/Users/91905/Desktop/AFTERHOURS%20–%20Anonymous%20social%20experience/src/context/AuthContext.tsx)
- **Description:**
  There is no attempt throttling, progressive backoff, or account lockout on authentication attempts. A script can submit thousands of login attempts against any account without restriction.
- **Reproduction Steps:**
  1. Call `signIn("member@afterhours.network", "guess")` 50 times in a loop.
  2. Observe that every attempt is processed without any delay, challenge, or lockout.
- **Impact:**
  Accounts are vulnerable to offline-speed dictionary attacks and online brute-force credential cracking.
- **Remediation:**
  Implement an attempt counter and progressive lockout mechanism (e.g., 5 failed attempts locks authentication for 60 seconds, doubling for subsequent failures).

---

### VULN-04: Broken Password Reset Flow with Static Token Bypass
- **Severity:** **HIGH** (CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:N - 9.1)
- **OWASP Category:** A07:2021 — Identification and Authentication Failures / CWE-640
- **Affected Files:**
  - [`src/components/auth/ResetPasswordForm.tsx`](file:///c:/Users/91905/Desktop/AFTERHOURS%20–%20Anonymous%20social%20experience/src/components/auth/ResetPasswordForm.tsx) (Line 22)
  - [`src/context/AuthContext.tsx`](file:///c:/Users/91905/Desktop/AFTERHOURS%20–%20Anonymous%20social%20experience/src/context/AuthContext.tsx) (Lines 413-433)
- **Description:**
  1. `ResetPasswordForm` uses a static hardcoded token string: `token: 'AH-7740'`.
  2. `updatePassword` in `AuthContext` checks `if (!user) return { success: false, error: 'No active session.' };`. However, a user resetting their password is by definition not logged in (`user === null`), causing the fallback reset to fail completely.
  3. There is no verification of cryptographic tokens, no expiration window, and no validation linking the token to the requesting email.
- **Reproduction Steps:**
  1. Click "Forgot Password" on the login screen.
  2. Enter an email and click send.
  3. Click "Proceed to Set New Password" and enter a new password.
  4. The request fails with `"No active session."`.
- **Impact:**
  Legitimate users cannot reset forgotten passwords in offline/fallback mode. If bypassed, static tokens allow arbitrary unauthorized password resets.
- **Remediation:**
  Generate cryptographically secure 6-digit or hex tokens with a 15-minute expiration timestamp tied to the user's email; verify the token and email when updating credentials.

---

### VULN-05: Cross-Account Persona Data Contamination in Storage
- **Severity:** **HIGH** (CVSS:3.1/AV:L/AC:L/PR:N/UI:N/S:U/C:H/I:M/A:N - 6.8)
- **OWASP Category:** A01:2021 — Broken Access Control / CWE-284
- **Affected File:** [`src/context/PersonaContext.tsx`](file:///c:/Users/91905/Desktop/AFTERHOURS%20–%20Anonymous%20social%20experience/src/context/PersonaContext.tsx) (Lines 51, 61)
- **Description:**
  Personas and interests are saved in `localStorage` under global keys: `'ah_personas'` and `'ah_interests'`. These keys are not scoped by account ID.
  If User A logs out and User B logs in or registers on the same browser, User B immediately sees and adopts User A's personas, violating the core anonymity model.
- **Reproduction Steps:**
  1. Register User A (`alice@test.com`) and create persona `@AliceInNight`.
  2. Click "Sign Out".
  3. Register User B (`bob@test.com`).
  4. Check profile: observe that User B has inherited `@AliceInNight`!
- **Impact:**
  Completely violates user privacy and leaks anonymous persona identities between users on shared devices or successive logins.
- **Remediation:**
  Scope persona storage and user interests strictly by authenticated user ID (`ah_personas_${user.id}` and `ah_interests_${user.id}`). Clear in-memory state on logout.

---

### VULN-06: Predictable User-ID-Based Session Storage
- **Severity:** **MEDIUM** (CVSS:3.1/AV:L/AC:L/PR:N/UI:N/S:U/C:H/I:L/A:N - 6.2)
- **OWASP Category:** A07:2021 — Identification and Authentication Failures / CWE-384
- **Affected File:** [`src/context/AuthContext.tsx`](file:///c:/Users/91905/Desktop/AFTERHOURS%20–%20Anonymous%20social%20experience/src/context/AuthContext.tsx) (Line 249)
- **Description:**
  Sessions in local fallback mode are identified solely by the raw user ID in `localStorage.setItem('ah_auth_session_user_id', matchedAccount.id)`.
- **Reproduction Steps:**
  1. Open DevTools Console as an unauthenticated visitor.
  2. Execute: `localStorage.setItem('ah_auth_session_user_id', 'user-dev-existing')`.
  3. Refresh the page: the application restores the session as `member@afterhours.network` without providing credentials.
- **Impact:**
  Account impersonation via predictable identifier manipulation.
- **Remediation:**
  Generate a cryptographically random session token (`crypto.getRandomValues`) with expiration and session validation.

---

### VULN-07: Cross-Account Saved Posts Leakage
- **Severity:** **MEDIUM** (CVSS:3.1/AV:L/AC:L/PR:N/UI:N/S:U/C:M/I:L/A:N - 4.4)
- **OWASP Category:** A01:2021 — Broken Access Control / CWE-284
- **Affected File:** [`src/context/PostContext.tsx`](file:///c:/Users/91905/Desktop/AFTERHOURS%20–%20Anonymous%20social%20experience/src/context/PostContext.tsx) (Lines 197-201, 230)
- **Description:**
  Bookmarking a post mutates `isSaved = true` directly on the global `posts` array in `localStorage.getItem('ah_posts')`. All users on that browser see the same saved discussions.
- **Impact:**
  Reveals reading interests and bookmarked content between users.
- **Remediation:**
  Store saved post IDs in a user-scoped collection (`ah_saved_posts_${user.id}`).

---

### VULN-08: Missing Content Security Policy (CSP) & Defense Headers
- **Severity:** **MEDIUM** (CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:L/I:L/A:N - 5.3)
- **OWASP Category:** A05:2021 — Security Misconfiguration / CWE-1021, CWE-693
- **Affected File:** [`index.html`](file:///c:/Users/91905/Desktop/AFTERHOURS%20–%20Anonymous%20social%20experience/index.html)
- **Description:**
  `index.html` lacks `<meta http-equiv="Content-Security-Policy">` and other defense-in-depth headers (`X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`).
- **Impact:**
  Leaves the application vulnerable to clickjacking (framing) and unconstrained script execution in the event of an injection vulnerability.
- **Remediation:**
  Add a strict Content Security Policy meta tag allowing only trusted origins for scripts, styles, fonts, and API connections, and include anti-framing directives (`frame-ancestors 'none'`).

---

### VULN-09: Unbounded Input Length in Comments and Profile Bio
- **Severity:** **MEDIUM** (CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:L - 5.3)
- **OWASP Category:** A03:2021 — Injection & Input Validation / CWE-400
- **Affected Files:**
  - [`src/components/discussion/DiscussionCard.tsx`](file:///c:/Users/91905/Desktop/AFTERHOURS%20–%20Anonymous%20social%20experience/src/components/discussion/DiscussionCard.tsx) (Line 210)
  - [`src/context/PostContext.tsx`](file:///c:/Users/91905/Desktop/AFTERHOURS%20–%20Anonymous%20social%20experience/src/context/PostContext.tsx) (Lines 203-228)
- **Description:**
  The comment input in `DiscussionCard.tsx` lacks a `maxLength` attribute, and `addComment` does not enforce string length limits.
- **Impact:**
  Memory exhaustion and UI deformation from oversized text blocks.
- **Remediation:**
  Add `maxLength={300}` on comment inputs and validate string length and sanitize input in `PostContext`.

---

### VULN-10: Inconsistent Password Strength Enforcement
- **Severity:** **MEDIUM** (CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:L/I:N/A:N - 5.3)
- **OWASP Category:** A07:2021 — Identification and Authentication Failures / CWE-521
- **Affected Files:**
  - [`src/components/auth/LoginForm.tsx`](file:///c:/Users/91905/Desktop/AFTERHOURS%20–%20Anonymous%20social%20experience/src/components/auth/LoginForm.tsx) (Line 43)
  - [`src/components/auth/SignUpForm.tsx`](file:///c:/Users/91905/Desktop/AFTERHOURS%20–%20Anonymous%20social%20experience/src/components/auth/SignUpForm.tsx) (Line 42)
- **Description:**
  `LoginForm` checks `password.length < 6`, while `SignUpForm` checks `password.length < 8`. Neither validates against common trivial passwords (e.g. `password123`, `12345678`).
- **Impact:**
  Users can choose easily guessable passwords.
- **Remediation:**
  Standardize on minimum 8 characters with uppercase, lowercase, numbers, special characters, and common dictionary word rejection.

---

### VULN-11: Outdated `esbuild` Development Server Dependency
- **Severity:** **LOW** (CVSS:3.1/AV:A/AC:L/PR:N/UI:N/S:U/C:L/I:N/A:N - 4.3)
- **OWASP Category:** A06:2021 — Vulnerable and Outdated Components / GHSA-67mh-4wv8-2f99
- **Affected File:** `package-lock.json`
- **Description:**
  Dependency audit flagged `esbuild <= 0.24.2` used by `vite@5.4.11`, which may allow malicious cross-origin requests to read development server assets if the dev server is bound to external network interfaces.
- **Impact:**
  Development-only information disclosure in shared LAN environments.
- **Remediation:**
  Update Vite and esbuild dependencies to patched versions.

---

## 7. Areas That Could Not Be Tested
- **Live Supabase Production Database RLS (Row-Level Security):** Since active production credentials were not provided in `.env`, live Supabase PostgreSQL RLS policies were evaluated via client SDK contracts rather than live database query execution.
- **SMTP Gateway & Live Email Transmission:** Automated testing was performed on internal token generation rather than external email delivery mechanisms.

---

## 8. Overall Security Assessment

Prior to remediation, the application's overall security posture is evaluated as **FAIL / HIGH RISK** due to plaintext password storage in local storage, account enumeration, lack of brute-force protection, and cross-account persona contamination.

Immediate remediation is required for VULN-01 through VULN-11.
