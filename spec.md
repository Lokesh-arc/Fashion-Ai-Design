# Specification

## Summary
**Goal:** Build the StyleSense app shell with per-user (Internet Identity) fashion preferences, image uploads, and deterministic “AI-like” outfit recommendations with history, using a cohesive fashion-oriented theme.

**Planned changes:**
- Create top-level navigation and pages: Preferences, Visual Inputs, Recommendations, History (English UI text only).
- Add Internet Identity sign-in/out and gate personalized features; store all user data scoped to the signed-in Principal.
- Implement a Fashion Preferences form (create/view/edit) capturing style keywords/tags, sizes, occasions, budget range, preferred/disliked colors, season/climate, and constraints; persist to backend.
- Implement Visual Inputs image upload with optional per-image notes; persist blobs + metadata per user; list, edit notes, and delete; enforce and display a maximum upload size limit.
- Add a backend recommendation generator endpoint that returns a structured result (3–5 outfits, styling guidance, trend/seasonal insights) using deterministic rules/templates based on saved preferences and selected image notes/metadata; keep the API contract stable for later swap-in.
- Build the Recommendations page to select occasion, optionally select uploaded images, generate recommendations, render results in cards, and save each run to per-user history.
- Build the History page to list past recommendation runs and reopen/view saved results.
- Apply a consistent, distinct Tailwind theme across the app with non-blue/non-purple primary accents and fashion-oriented styling.
- Add static generated brand assets (logo + hero/cover illustration) under `frontend/public/assets/generated` and render them in the header and at least one prominent empty/landing state.

**User-visible outcome:** Users can sign in with Internet Identity, save and edit fashion preferences, upload and manage outfit/wardrobe images with notes, generate readable outfit recommendations with guidance and trend insights, and revisit past recommendation results—within a consistently themed StyleSense UI featuring a logo and hero illustration.
