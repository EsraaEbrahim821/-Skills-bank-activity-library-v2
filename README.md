# Skills Bank Activity Library

A static, internal-facing library of ready-to-run digital training activities. Trainers and learning designers can search for an activity, open its detail page, launch the participant experience, open the trainer dashboard, scan a QR code, and download the facilitator guide or source HTML.

No build step, backend, database, or external services are required. The whole site is HTML, CSS, and vanilla JavaScript.

---

## 1. Project structure

```
activity-library/
├── index.html                  Library home page (search + activity grid)
├── activity.html                Reusable activity detail template (?id=...)
├── css/
│   └── styles.css               All styling, light + dark themes
├── js/
│   ├── activities-data.js       Single source of truth for all activity records
│   ├── theme.js                 Theme toggle (shared by both pages)
│   ├── library.js               Home page rendering + live search
│   └── activity-detail.js       Detail page rendering + missing-resource handling
├── assets/
│   ├── logo/
│   │   └── skills-bank-logo.svg
│   ├── activities/
│   │   └── mission-control/
│   │       ├── thumbnail.svg    Designed placeholder graphic (see note below)
│   │       └── qr-code.png      Uploaded QR code, used as-is
│   └── icons/                   (reserved — icons are inline SVG, not files)
├── downloads/
│   └── mission-control/
│       ├── Mission_Control_Multi_Chat_Facilitator_Guide_AUDITED_FINAL_v2.docx
│       └── mission-control-firebase.html
└── README.md
```

## 2. Preview locally

No build tools are needed. From inside `activity-library/`, run any static file server, for example:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080/index.html`. Opening `index.html` directly via `file://` also works for a quick look, but a local server is closer to how GitHub Pages will serve it.

## 3. Publish on GitHub Pages

1. Push the contents of `activity-library/` to a repository (the folder can be the repo root, or a subfolder — all paths in this project are relative, so both work).
2. In the repository settings, enable GitHub Pages for the branch/folder you pushed to.
3. Visit the published URL. No further configuration is required.

Because every link and asset path is relative, the site works whether it's hosted at the domain root or inside a repository subdirectory (e.g. `username.github.io/activity-library/`).

## 4. Add a new activity

Open `js/activities-data.js` and add a new object to the `ACTIVITIES` array:

```js
{
  id: "your-activity-id",              // used in the URL: activity.html?id=your-activity-id
  name: "Activity Name",
  trainingTitle: "Training Title",
  topic: "Topic",
  description: "One or two sentence summary shown on the card and detail page.",
  learningObjective: "What the participant should be able to do afterward.",
  mechanic: "Interactive simulation and decision-making",
  mode: "Individual",                  // or "Pairs", "Small group", etc.
  duration: "10–15 minutes",
  language: "English",
  tags: ["keyword one", "keyword two"],
  thumbnail: "assets/activities/your-activity-id/thumbnail.jpg",
  thumbnailAlt: "Descriptive alt text",
  qrCode: "assets/activities/your-activity-id/qr-code.png",
  playUrl: "https://...",
  trainerDashboardUrl: "https://...",  // omit or leave "" if there is no dashboard
  githubUrl: "",                       // omit or leave "" if there is no public repo yet
  facilitatorGuideUrl: "downloads/your-activity-id/facilitator-guide.docx",
  facilitatorGuideFilename: "facilitator-guide.docx",
  sourceFileUrl: "downloads/your-activity-id/your-activity-id.html",
  sourceFileFilename: "your-activity-id.html",
  status: "available"                  // "soon" for a quiet Coming Soon placeholder
}
```

That's the only file you need to touch. Both pages render entirely from this array — no HTML needs to be duplicated or edited.

Any field left empty (`""`) or omitted for `trainerDashboardUrl`, `githubUrl`, `facilitatorGuideUrl`, `sourceFileUrl`, or `thumbnail` is automatically hidden in the UI rather than producing a broken link or button.

## 5. Add or remove a trainer dashboard link

Set or clear `trainerDashboardUrl` on the activity's record in `js/activities-data.js`. The "Trainer Dashboard" button on the detail page only renders when this field is present.

## 6. Replace a thumbnail

1. Add the new image file under `assets/activities/<activity-id>/`.
2. Update `thumbnail` (and `thumbnailAlt`) on that activity's record.

Recommended: a 4:3 image, optimized/compressed, ideally WebP or JPEG for a real screenshot.

## 7. Update a QR code

1. Replace the file at `assets/activities/<activity-id>/qr-code.png` (or update the `qrCode` path to point at a new file).
2. Confirm the code actually decodes to the activity's `playUrl` before publishing — the site does not verify this automatically.

## 8. Update search tags

Edit the `tags` array on the relevant activity record in `js/activities-data.js`. Search also matches against `name`, `trainingTitle`, `topic`, `description`, `learningObjective`, and `mechanic`, so tags only need to cover additional keywords not already present in those fields.

## 9. Which uploaded files were used

| Uploaded file | Used as |
|---|---|
| `default_1781703240696 (1).svg` | `assets/logo/skills-bank-logo.svg` — inlined in both page headers, recolored via CSS `currentColor` so it works in both themes |
| `Color (3).pdf` | Source of the six brand hex values used throughout `css/styles.css` |
| `mission-control-firebase.html` (inside `files (5).zip`) | Copied unmodified into `downloads/mission-control/mission-control-firebase.html` for the "Download Source HTML" action. **Not edited or re-hosted** — the "Launch Activity" button still points at the live URL you provided |
| `Mission_Control_Multi_Chat_Facilitator_Guide_AUDITED_FINAL_v2.docx` | Copied unmodified into `downloads/mission-control/` for the "Download Facilitator Guide" action, filename preserved |
| `qrcode_376440988_...png` | Used as-is on the activity detail page. **Note:** this QR code decodes to a short-link redirect (`q.me-qr.com/...`), not directly to the participant URL — worth confirming the redirect target before publishing |
| `trainer-dashboard.html` (inside the zip) | Not copied as a download; it's already live at the trainer dashboard URL supplied in the prompt, which is what the "Trainer Dashboard" button links to |

### Genuinely missing assets

- **No activity screenshot or thumbnail image was uploaded.** `assets/activities/mission-control/thumbnail.svg` is an original, brand-colored abstract graphic (a stylized chat queue) designed to represent the activity honestly without claiming to be a real screenshot. Swap in an actual screenshot any time using the steps in section 6.
- **No GitHub repository URL was supplied** for Mission Control. `githubUrl` is left empty on purpose, so the "View on GitHub" action stays hidden rather than pointing at a guessed link. Fill it in once you have the exact URL.

## 10. Version 2 — premium UI pass

This round of work was a focused visual-quality upgrade, not a redesign. The information architecture, search logic, activity data, page structure, URLs, and all functionality from version 1 are unchanged. What changed is entirely in `css/styles.css`, plus two small non-structural touch-ups:

- **Typography**: replaced the Georgia/serif heading treatment with the system sans-serif stack throughout, with clearer weight/size roles per element (platform title, section heading, card title, labels, buttons, metadata).
- **Surfaces & depth**: page background, header, cards, and panels now use distinct tonal layers derived from the brand palette (instead of one flat background), with restrained shadows instead of heavy or flat ones.
- **Search field**: rebuilt as a full boxed control (~58px tall, bordered, rounded, elevated) instead of an underline-only field, per the brief's request for a stronger search presence — the search logic and markup IDs are untouched.
- **Activity card**: thumbnail ratio moved from 4:3 to 16:9; refined spacing, type hierarchy, border, shadow, and a smaller/quieter hover treatment.
- **Coming Soon cards**: replaced the clock icon (which read as a loading spinner) with a quiet dot-grid pattern on a dashed-border card, so they read as "future, intentional" rather than "broken" — this only touched `js/library.js` (removed one icon insertion) and CSS, not the underlying data or click-through behavior (still a non-interactive `<div>`, still excluded from search).
- **Light mode**: rebuilt as its own tonal system (light brand-tinted surfaces, no washed-out grays, no colors copied from dark mode) rather than an inverted dark theme.
- **Dark mode**: refined with layered navy surfaces instead of one flat background, so cards and panels read as distinct elevations.
- **Buttons/links**: contrast-checked against WCAG AA in both themes; the primary/secondary/resource-link hierarchy from v1 is preserved exactly.
- `assets/activities/mission-control/thumbnail.svg` was regenerated at a 16:9 canvas (same abstract design, same "not a real screenshot" caveat as before) to match the new card ratio without cropping oddly.

No JavaScript logic, IDs, data fields, file paths, or the activity record itself were changed.

## 11. Design notes

- Colors are derived only from the uploaded brand palette (`#4D88E8`, `#F26A44`, `#FFBC3A`, `#40BDA9`, `#080828`, `#EBF4FF`) plus accessible tints/shades of those same hues — no unrelated colors were introduced.
- Typography uses system fonts only: a serif (Georgia stack) for headings, system sans-serif for UI and body text — no external font loading.
- All interface icons are inline SVG; no icon library or emoji is used.
- Both themes were checked against WCAG AA contrast (4.5:1 for body/button text, 3:1 for UI borders and large text).
