# Oman Oil + NAMA — Offline-First Monorepo

Production-grade monorepo with **iOS (SwiftUI + Core Data)** and **Web PWA (Next.js + TS + Dexie)**, sharing design tokens.

## Structure
- `/mobile-ios` — SwiftUI app (Core Data, Swift Charts, concave buttons, status chips, CSV/PDF export hooks, Face ID ready).
- `/web-pwa` — Next.js App Router PWA (next-pwa + Workbox, Dexie IndexedDB, offline app shell, manifest & icons).
- `/packages/design-tokens` — shared tokens (JSON, CSS variables, Swift constants).

## Offline-First
- iOS: fully offline via Core Data. Optional CloudKit sync can be wired behind `@AppStorage("useCloudKitSync")` (disabled by default).
- Web: Service Worker (via next-pwa) + App Shell caching + offline fallback `/offline`. IndexedDB via Dexie.

## Run Locally (Web PWA)
```bash
cd web-pwa
npm ci
npm run dev
# Build static export (for Vercel)
npm run build
```
The build outputs to `out/` (because `output: 'export'`).

## Run Locally (iOS)
Requires Xcode and [XcodeGen](https://github.com/yonaskolb/XcodeGen).
```bash
brew install xcodegen
cd mobile-ios
make open   # generates WorkManager.xcodeproj and opens Xcode
```
Run the **WorkManager** scheme on iOS 16+ Simulator.

## GitHub → Vercel
1. Push this repo to GitHub.
2. In Vercel, import the project, set **Root Directory** to `web-pwa/`.
3. Vercel detects Next.js and builds with `next build` (static export). Output directory is `out/`.
4. On push to `main`, Vercel auto-deploys `web-pwa`.

## CI
- **Web**: lint, typecheck, vitest, build.
- **iOS**: XcodeGen + build + unit tests on macOS runners.

## Data Model (unified)
```ts
type RecordItem = {
  id: string;
  company: 'OMAN_OIL' | 'NAMA';
  refType: 'WO' | 'WNSC';
  refNumber: string;
  title?: string; description?: string;
  status?: 'Open'|'WaitForApproval'|'Approved'|'Completed'; // WO only
  startDate?: string; endDate?: string; durationDays?: number; // WNSC
  photosBefore?: string[]; photosAfter?: string[]; tags?: string[];
  createdAt: string; updatedAt: string;
};
```

## Accessibility & Motion
- **Reduce Motion** respected (disables tilt/parallax; keeps minimal scale).
- **Contrast ≥ 4.5:1** colors in tokens.
- RTL-first (Arabic) with English toggle via `lang/dir`.

## Feature Flags
- **Monochrome status mode** (StatusChip uses monochrome blues) — web: prop; iOS: toggle in UI.

## Tests
- Web: unit tests for `computeDuration`, plus PWA build test.
- iOS: simple test validating seed presence.

## Assumptions
- Next.js 14 App Router with `output: 'export'` is acceptable for Vercel static hosting.
- PDF export uses `jsPDF` client-side.
- iOS PDF export hooks can be added via `PDFKit` if needed; CSV export to `ShareLink` is straightforward.
- Face ID lock can be added with `LocalAuthentication` (stub not enabled by default).
- Xcode project is generated with **XcodeGen** to keep the repo clean and reproducible.

## Residual Gaps
- Deep parallax between route transitions on web is approximated; can extend with `framer-motion` if desired.
- CloudKit sync toggles are stubbed; needs CloudKit container setup to enable.
- More comprehensive UI/UITests can be added for interactions/RTL switching.
