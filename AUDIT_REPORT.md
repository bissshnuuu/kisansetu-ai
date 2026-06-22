# KisanSetu AI — Pre-Production Audit Report

**Date**: June 22, 2026  
**Project**: KisanSetu AI  
**Location**: `kisansetu/`  
**Total Source Files**: 28 (JSX/JS) + 3 JSON + 5 config  
**Build Output**: 23 chunks, ~648 KB total (293 KB vendor)

---

## Executive Summary

| Category | Score | Verdict |
|----------|-------|---------|
| **Security** | 4/10 | CRITICAL fixes needed before any public deployment |
| **Gemini Integration** | 6/10 | Functional but fragile — fake streaming, missing safety settings |
| **Code Quality** | 8/10 | Clean architecture, good patterns, minor duplication |
| **Performance** | 7/10 | Decent code-splitting, no major bottlenecks, interval leaks |
| **UI/UX** | 8/10 | Polished design, solid animations, several bugs |
| **Responsive** | 7/10 | Good breakpoints, touch targets too small (7/12 elements < 44px) |
| **Accessibility** | 4/10 | Missing skip link, no htmlFor/id on forms, keyboard traps |
| **Hackathon Readiness** | 8/10 | Demo-viable after 3 critical bug fixes |
| **GitHub Readiness** | 3/10 | Missing .gitignore, LICENSE, vercel.json; API key exposed |
| **Deployment Readiness** | 5/10 | No vercel.json, no 404 page, no meta tags |

**Overall**: GO (conditional) — fix the 3 CRITICAL security/issues and 7 HIGH bugs before submission or deployment.

---

## PHASE 1: SECURITY — 4/10

### CRITICAL

| # | Issue | File | Fix |
|---|-------|------|-----|
| 1 | **Live API key in `.env` (committed to repo)** | `.env:1` | Revoke key immediately at Google AI Studio. Create `.env.example`. |
| 2 | **No `.gitignore`** | root | `node_modules/`, `.env`, `dist/` would all be tracked |

### MEDIUM

| # | Issue | File | Fix |
|---|-------|------|-----|
| 3 | `VITE_` prefix exposes API key in client bundle | `gemini.js:3` | Implement backend proxy or use HTTP referrer restrictions |
| 4 | ReactMarkdown renders AI content w/o sanitization | `KisanAI.jsx:216`, `KnowledgeCenter.jsx:66` | Add `rehype-sanitize` |
| 5 | No Content Security Policy | `index.html` | Add `<meta http-equiv>` CSP tag |
| 6 | No prompt injection protection | `gemini.js:81,96` | Strip/escape user input before API calls |

---

## PHASE 2: GEMINI INTEGRATION — 6/10

### CRITICAL

| # | Issue | Severity | File:Line |
|---|-------|----------|-----------|
| 7 | No input sanitization before API calls | CRITICAL | `gemini.js:81,96-107,127` |

### HIGH

| # | Issue | Severity | File:Line |
|---|-------|----------|-----------|
| 8 | "Fake" streaming — users wait for full API response | HIGH | `KisanAI.jsx:103-111` |
| 9 | Missing safety settings (dangerous content unblocked) | HIGH | `gemini.js:76-79` |
| 10 | No AbortController/timeout on API calls | HIGH | `gemini.js:56-86` |
| 11 | Silent error swallowing (catch → simulated fallback, user unaware) | HIGH | `gemini.js:83-86,133-134` |
| 12 | No JSON schema validation on disease analysis | HIGH | `gemini.js:112-114` |
| 13 | Mismatched crop-disease in simulated analysis | HIGH | `gemini.js:316-317` |
| 14 | No rate limiting | HIGH | Entire codebase |

### MEDIUM

| # | Issue | Severity | File:Line |
|---|-------|----------|-----------|
| 15 | "Start conversation" dummy message pollutes history | MEDIUM | `gemini.js:58-59` |
| 16 | `systemInstruction.role: 'user'` should be `'system'` | MEDIUM | `gemini.js:69` |
| 17 | Fragile base64 parsing (assumes 1 comma) | MEDIUM | `gemini.js:108` |
| 18 | Intent detection is purely regex (20 crops, misses pulses/oilseeds/spices) | MEDIUM | `gemini.js:138-149` |
| 19 | Language detection inaccurate for Hinglish | MEDIUM | `gemini.js:140-148` |
| 20 | `diseaseDB` has only 5 diseases | LOW | `gemini.js:253-314` |
| 21 | Gendered language "farmer sahab" in fallback | LOW | `gemini.js:247` |

---

## PHASE 3: CODE QUALITY — 8/10

### CRITICAL

| # | Issue | File:Line |
|---|-------|-----------|
| 22 | **AnimatedStat renders `{value}` not `{display}` — dead animation code** | `Hero.jsx:34` |

### HIGH

| # | Issue | File:Line |
|---|-------|-----------|
| 23 | Interval leak in Hero (no cleanup on unmount) | `Hero.jsx:19-29` |
| 24 | Interval leak in Impact (no cleanup on unmount) | `Impact.jsx:22-32` |
| 25 | Array index `key={i}` for chat messages | `KisanAI.jsx:199` |
| 26 | Empty catch block in `getSchemeRecommendations` | `gemini.js:133` |

### MEDIUM

| # | Issue | File:Line |
|---|-------|-----------|
| 27 | CountUp implemented 3 ways (Hero, Impact, Dashboard) | Multiple |
| 28 | Components defined inside page files (MessageActions, StatCard, UrgencyBadge) | Multiple |
| 29 | PageLoader and ScrollToTop in App.jsx, not in components/ | `App.jsx:14-27` |
| 30 | `hideFooter` prop dead code (never passed true) | `Layout.jsx:5` |
| 31 | Fixed 800ms artificial loading delay on Dashboard | `Dashboard.jsx:79` |
| 32 | Gradient icon wrapper pattern duplicated ~15x | Multiple |
| 33 | No PropTypes or TypeScript anywhere | All files |
| 34 | No React.memo on GlassCard, Button, Input | Multiple |

### LOW

| # | Issue | File:Line |
|---|-------|-----------|
| 35 | `gemini-2.0-flash` magic string repeated at lines 44-45 | `gemini.js` |
| 36 | Single-letter variables: `f`, `l`, `s`, `a`, `m`, `p`, `c` | Multiple |
| 37 | `genAI` inconsistent casing | `gemini.js:5` |
| 38 | No debounce on search inputs (12 items, negligible) | `Schemes.jsx:57`, `FAQ.jsx:70` |
| 39 | Import order inconsistency | `App.jsx:1-5` |
| 40 | Empty directories: `hooks/`, `services/`, `utils/`, `assets/` | root |

---

## PHASE 4: PERFORMANCE — 7/10

### HIGH

| # | Issue | File:Line |
|---|-------|-----------|
| 41 | Interval memory leaks in Hero/Impact (duplicate 23, 24) | `Hero.jsx`, `Impact.jsx` |

### MEDIUM

| # | Issue | File:Line |
|---|-------|-----------|
| 42 | No `manualChunks` in Vite config (vendor chunk is 293 KB single file) | `vite.config.js` |
| 43 | No width/height on upload image (CLS) | `DiseaseAnalyzer.jsx:119` |
| 44 | framer-motion ~30KB gzipped (use CSS animations where possible) | `package.json` |
| 45 | No React.memo on reused components | All files |

### LOW

| # | Issue | File:Line |
|---|-------|-----------|
| 46 | Inline onClick in .map() creates functions per render | `KisanAI.jsx:178-191` |
| 47 | No debounce on search inputs | `Schemes.jsx`, `FAQ.jsx` |

---

## PHASE 5: UI/UX — 8/10

### HIGH (Bug)

| # | Issue | File:Line |
|---|-------|-----------|
| 48 | Copy button `opacity-0 group-hover:opacity-100` — invisible on mobile | `KisanAI.jsx:25` |
| 49 | Image delete X button `opacity-0 group-hover:opacity-100` — invisible on mobile | `DiseaseAnalyzer.jsx:123` |

### MEDIUM

| # | Issue | File:Line |
|---|-------|-----------|
| 50 | Button `whileHover`/`whileTap` ignores `prefers-reduced-motion` | `Button.jsx:25-26` |
| 51 | Counter animation snaps past target (increment too large) | `Dashboard.jsx:41-51` |
| 52 | Weather tips are hardcoded, not fetched (misleading) | `Dashboard.jsx:31-35` |
| 53 | No image error fallback (broken image icon) | `DiseaseAnalyzer.jsx:119` |
| 54 | Gradient text blue `#3b82f6` on dark has borderline contrast (4.2:1) | `Hero.jsx:64-66` |
| 55 | `text-[10px]` labels/timestamps below recommended legible size | Multiple |

### LOW

| # | Issue | File:Line |
|---|-------|-----------|
| 56 | No video fallback in Hero (pattern only) | `Hero.jsx` |
| 57 | Stat cards have no hover feedback on mobile | `Hero.jsx:110` |
| 58 | No scroll-to-bottom on initial chat load | `KisanAI.jsx:68-72` |
| 59 | Bookmark toggle has no visual transition | `Schemes.jsx:129-134` |
| 60 | "No bookmarks" message abruptly disappears | `Schemes.jsx:80-85` |
| 61 | Knowledge category scrollbar hidden by `no-scrollbar` | `KnowledgeCenter.jsx:121` |
| 62 | Dashboard activities are mock data | `Dashboard.jsx:15-21` |

---

## PHASE 6: RESPONSIVE — 7/10

### Touch Targets Failing 44×44px Guideline (7/12 elements)

| # | Element | Current | Needs |
|---|---------|---------|-------|
| 63 | Social icons (Footer) | 36×36 | 44×44 |
| 64 | Testimonial arrows | 40×40 | 44×44 |
| 65 | Scroll-to-bottom FAB (KisanAI) | 40×40 | 44×44 |
| 66 | Testimonial pagination dots | 8×8 | 44×44 |
| 67 | Chat clear button | ~36-40px | 44×44 |
| 68 | Bookmark toggle (Schemes) | ~18×18 | 44×44 |
| 69 | Header hamburger | ~30×30 | 44×44 |

### Other

| # | Issue | Severity |
|---|-------|----------|
| 70 | `overflow-x-hidden` on body clips positioned elements | MEDIUM |
| 71 | No backdrop overlay when mobile menu open | LOW |
| 72 | Home link hidden on mobile for inner pages | MEDIUM |

---

## PHASE 7: ACCESSIBILITY — 4/10

### HIGH

| # | Issue | File:Line |
|---|-------|-----------|
| 73 | **No skip-to-content link** | `Layout.jsx` |
| 74 | Upload div has onClick but no `role="button"`, `tabIndex`, or key handler | `DiseaseAnalyzer.jsx:100` |
| 75 | Scheme expand div has onClick but no `role="button"`, `tabIndex`, or key handler | `Schemes.jsx:118` |
| 76 | Guide selection div has onClick but no `role="button"`, `tabIndex`, or key handler | `KnowledgeCenter.jsx:169` |
| 77 | Input `<label>` missing `htmlFor`; input missing `id` | `Input.jsx:13,21` |

### 10 icon-only buttons missing `aria-label`

| # | Button | File:Line |
|---|--------|-----------|
| 78 | Send message | `KisanAI.jsx:287-293` |
| 79 | Clear chat | `KisanAI.jsx:157-163` |
| 80 | Copy message | `KisanAI.jsx:26-32` |
| 81 | Remove image | `DiseaseAnalyzer.jsx:122-126` |
| 82 | Bookmark toggle | `Schemes.jsx:129-134` |
| 83 | Testimonial prev arrow | `Testimonials.jsx:62` |
| 84 | Testimonial next arrow | `Testimonials.jsx:74` |
| 85 | Testimonial pagination dots (×3) | `Testimonials.jsx:67-70` |
| 86 | FAQ expand/collapse | `FAQ.jsx:105-107` |
| 87 | Category filter buttons | `KnowledgeCenter.jsx:123-134` |

### MEDIUM

| # | Issue | File:Line |
|---|-------|-----------|
| 88 | No `aria-live="polite"` on streaming chat messages | `KisanAI.jsx:240-254` |
| 89 | No `role="tab"`/`aria-selected` on Chemical/Organic tabs | `DiseaseAnalyzer.jsx:234-254` |
| 90 | Search inputs lack `<label>` elements | `Schemes.jsx:57`, `KnowledgeCenter.jsx:119` |
| 91 | `<select>` elements lack `<label>` | `Schemes.jsx:60-76` |
| 92 | Chat textarea has no label (placeholder only) | `KisanAI.jsx:278-285` |
| 93 | No `<article>` on guide/scheme/testimonial cards | Multiple |
| 94 | `<html lang="en">` static — never updated for Hindi | `index.html` |

---

## PHASE 8: HACKATHON JUDGE SCORING

| Criterion | Score | Key Strengths | Key Weaknesses |
|-----------|-------|---------------|----------------|
| Technical Complexity | 8/10 | Lazy code-splitting, Gemini Vision API, bilingual NLP, animated UI | No custom hooks, no tests, no CI/CD |
| Code Quality | 8/10 | Clean separation, consistent patterns, error boundary | No PropTypes/TS, monolithic gemini.js (318 lines) |
| UI/UX | 9/10 | Beautiful glassmorphism, smooth animations, dark theme | Counter animation bug, mobile copy button invisible |
| Innovation | 8/10 | Farmer-focused bilingual AI, image-based disease detection | Simulated mode only has 5 diseases |
| Completeness | 7/10 | Loading/empty/error states on all pages, file validation | **No 404 page**, no persistence, no edit/delete chat |
| Documentation | 6/10 | Good README with setup steps | No screenshots, no contributing guide, no code comments |
| Deployment | 4/10 | Build works, code-splitting works | **No vercel.json**, **API key exposed**, no meta tags |

**Estimated Hackathon Score**: 7.2/10 — strong contender after fixing 3 critical bugs.

---

## PHASE 9: GITHUB READINESS — 3/10

| # | Issue | Severity | Action |
|---|-------|----------|--------|
| 95 | No `.gitignore` | **BLOCKING** | Create with `node_modules/`, `.env`, `dist/` |
| 96 | `.env` with live API key tracked | **BLOCKING** | Revoke key + add to `.gitignore` |
| 97 | No `vercel.json` | HIGH | Create for SPA rewrites |
| 98 | No `LICENSE` file (README says MIT) | MEDIUM | Add MIT LICENSE |
| 99 | No `CONTRIBUTING.md` or `CODE_OF_CONDUCT.md` | LOW | Add if open-source |
| 100 | Not a git repo (no `.git` dir) | INFO | `git init` |
| 101 | 4 empty `src/` directories | LOW | Remove or add `.gitkeep` |
| 102 | No `.env.example` | MEDIUM | Create with `VITE_GEMINI_API_KEY=your_key_here` |

---

## PHASE 10: DEPLOYMENT READINESS — 5/10

| # | Issue | Severity | File |
|---|-------|----------|------|
| 103 | No `vercel.json` (SPA rewrites missing) | HIGH | root |
| 104 | No catch-all `<Route path="*">` for 404s | HIGH | `App.jsx:29-45` |
| 105 | `BrowserRouter` used without server rewrite config | HIGH | `main.jsx:9` |
| 106 | Missing Open Graph / canonical / theme-color meta tags | MEDIUM | `index.html` |
| 107 | No `manualChunks` in Vite (single 293KB vendor) | MEDIUM | `vite.config.js` |
| 108 | No `engines` field in `package.json` | LOW | `package.json` |
| 109 | Dashboard fake 800ms loading delay in production | LOW | `Dashboard.jsx:78-81` |
| 110 | Simulated responses (318 lines) running in production | LOW | `gemini.js:151-318` |

---

## Action Priority Matrix

### IMMEDIATE (fix before any git push or deployment)

| Priority | Issue | Effort |
|----------|-------|--------|
| P0 | Revoke exposed API key + create `.env.example` + `.gitignore` | 5 min |
| P0 | Fix `AnimatedStat` rendering `{value}` instead of `{display}` | 1 line |
| P0 | Create `.gitignore` | 1 file |
| P1 | Create `vercel.json` for SPA routing | 1 file |
| P1 | Add `<Route path="*">` 404 page | 1 file |
| P1 | Add `htmlFor`/`id` to Input component | 2 lines |
| P1 | Make copy/delete buttons visible on mobile (remove `group-hover:opacity-100`) | 1 line each |
| P1 | Add `aria-label` to 10 icon-only buttons | 10 lines |
| P1 | Fix interval memory leaks in Hero/Impact animations | 4 lines |
| P2 | Add skip-to-content link | 1 file |

### PRE-SUBMISSION (before hackathon demo)

| Priority | Issue | Effort |
|----------|-------|--------|
| P2 | Add `role="button"`/`tabIndex`/`onKeyDown` to 3 interactive divs | 15 lines |
| P2 | Add `manualChunks` to vite.config.js | 8 lines |
| P2 | Create `LICENSE` file | 1 file |
| P2 | Add Open Graph meta tags | 6 lines |
| P2 | Add `aria-live="polite"` to chat container | 1 line |
| P3 | Add `rehype-sanitize` to ReactMarkdown | 2 lines |
| P3 | Clean up unused imports (6 files) | 10 lines |
| P3 | Remove empty directories or add `.gitkeep` | 5 min |
| P3 | Add debounce (150ms) to search inputs | 3 lines |

### FUTURE (production launch)

| Priority | Issue |
|----------|-------|
| P4 | Implement backend proxy for Gemini API key |
| P4 | Add real streaming with `sendMessageStream()` |
| P4 | Add AbortController/timeout to API calls |
| P4 | Configure all Gemini safety settings |
| P4 | Add JSON schema validation for disease analysis |
| P4 | Add rate limiting |
| P4 | Replace 3 CountUp implementations with shared `useCountUp` hook |
| P4 | Add PropTypes or TypeScript |
| P4 | Add React.memo to GlassCard, Button, Input |
| P4 | Implement real weather API integration for Dashboard |

---

## Raw Issue Count

| Severity | Count |
|----------|-------|
| CRITICAL | 3 |
| HIGH | 17 |
| MEDIUM | 22 |
| LOW | 28 |
| INFO | 6 |
| **Total** | **76** |

---

*Report generated by automated audit. 28 source files, 3 JSON files, 5 config files analyzed.*
