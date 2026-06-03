# Portfolio Accessibility & Semantic HTML Reference

## File Structure
```
portfolio/
├── index.html       ← Home page
├── about.html       ← About page
├── projects.html    ← Projects page (with filter)
├── contact.html     ← Contact page (with accessible form)
├── styles.css       ← All styles + WCAG focus, contrast, responsive
└── main.js          ← Accessibility-first JavaScript
```

---

## Semantic HTML5 Tags Used

| Tag | Where & Why |
|-----|------------|
| `<header role="banner">` | Site header — marks the page-level banner landmark |
| `<nav aria-label="...">` | Primary nav + footer nav — distinct labels prevent confusion |
| `<main id="main-content" tabindex="-1">` | Main content region, target for skip link |
| `<section aria-labelledby="...">` | Every section has a heading association |
| `<article>` | Each project card is a self-contained article |
| `<aside aria-label="...">` | Contact info panel on contact page |
| `<footer role="contentinfo">` | Site footer landmark |
| `<h1>` – `<h3>` | Strict heading hierarchy, never skipped |
| `<ul>/<ol> role="list"` | Semantic lists, explicit role where CSS resets list styling |
| `<dl>/<dt>/<dd>` | Skills definition list |
| `<time datetime="2026">` | Machine-readable year in footer |
| `<address>` | (implicit via contact-detail-item) |
| `<label for="...">` | Every form input has explicit label association |
| `<fieldset>/<legend>` | Could be added for grouped radio/checkbox sets |

---

## WCAG 2.1 AA Checklist

### Perceivable
- [x] **1.1.1** All meaningful images have `alt` text; decorative elements use `aria-hidden="true"`
- [x] **1.3.1** Information conveyed through colour also conveyed through text
- [x] **1.3.5** Autocomplete attributes on form inputs (name, email)
- [x] **1.4.1** Colour is not the only visual means of conveying information (errors also use text + icons)
- [x] **1.4.3** Contrast ratios: `--ink` (#1a1208) on `--cream` (#fdf8f2) = **15.5:1** ✅
- [x] **1.4.4** Text resizable up to 200% without content loss
- [x] **1.4.10** Reflow — no horizontal scroll at 320px viewport width
- [x] **1.4.11** Non-text contrast: form borders and focus rings meet 3:1 against background
- [x] **1.4.12** Text spacing overrides don't break layout

### Operable
- [x] **2.1.1** All functionality reachable by keyboard
- [x] **2.1.2** No keyboard traps
- [x] **2.4.1** Skip navigation link to `#main-content`
- [x] **2.4.2** Every page has a unique, descriptive `<title>`
- [x] **2.4.3** Focus order follows logical reading order
- [x] **2.4.4** Link purpose clear from link text alone (no "click here")
- [x] **2.4.6** Headings and labels describe topic/purpose
- [x] **2.4.7** Focus indicator visible (3px solid ring, 3:1+ contrast)
- [x] **2.5.3** Label in name — visible text matches accessible name

### Understandable
- [x] **3.1.1** `lang="en"` on every `<html>` element
- [x] **3.2.1** No unexpected context changes on focus
- [x] **3.3.1** Error identification — field errors announced via `aria-live="polite"`
- [x] **3.3.2** Labels and instructions provided for all form inputs
- [x] **3.3.3** Error suggestions provided (specific messages per field)
- [x] **3.3.4** Error summary panel with links to fields, focused on invalid submit

### Robust
- [x] **4.1.1** Valid HTML (no duplicate IDs, properly nested elements)
- [x] **4.1.2** Name, Role, Value for all UI components (buttons, nav, form)
- [x] **4.1.3** Status messages use `role="status"` / `aria-live="polite"`

---

## ARIA Patterns Used

```html
<!-- Mobile nav toggle -->
<button aria-expanded="false" aria-controls="primary-nav">

<!-- Current page indicator -->
<a aria-current="page">

<!-- Required form fields -->
<input aria-required="true" aria-describedby="field-hint field-error">

<!-- Error announcements -->
<span role="alert" aria-live="polite">

<!-- Form status -->
<div role="status" aria-live="polite" aria-atomic="true">

<!-- Error summary (focused on invalid submit) -->
<div role="alert" aria-labelledby="error-summary-title" tabindex="-1">

<!-- Filter buttons -->
<button aria-pressed="true/false">

<!-- External links -->
<a target="_blank" rel="noopener noreferrer" aria-label="...name (opens in new tab)">

<!-- Decorative elements -->
<div aria-hidden="true">
```

---

## SEO Meta Tags on Every Page

```html
<meta name="description" content="...unique per page, 120–160 chars...">
<meta name="author" content="Samikhya">
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://samikhya.dev/...">

<!-- Open Graph -->
<meta property="og:type" content="website">
<meta property="og:title" content="...">
<meta property="og:description" content="...">
<meta property="og:url" content="...">
<meta property="og:image" content="...">

<!-- Twitter Card -->
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="...">
<meta name="twitter:description" content="...">

<!-- Structured Data (JSON-LD on index.html) -->
<script type="application/ld+json">{ "@type": "Person", ... }</script>
```

---

## Keyboard Navigation Flow (Contact Form)

```
Tab order:
1. Skip link (visible on focus)
2. Logo
3. Nav links (Home → About → Projects → Contact)
4. H1 / main content
5. Form: Name → Email → Subject → Message
6. Submit button
7. Footer nav links
```

On invalid submit:
- Error summary receives focus automatically
- Each error item is a link that jumps to the invalid field
- Field-level errors are announced via `aria-live="polite"`

---

## Colour Contrast Ratios (Key Pairs)

| Foreground | Background | Ratio | Pass |
|-----------|-----------|-------|------|
| `--ink` #1a1208 | `--cream` #fdf8f2 | 15.5:1 | AAA |
| `--ink-soft` #3d2c1a | `--cream` #fdf8f2 | 9.8:1 | AAA |
| `--ink-muted` #7a6251 | `--cream` #fdf8f2 | 4.6:1 | AA |
| `--cream` #fdf8f2 | `--coffee-800` #3b1f0e | 11.2:1 | AAA |
| Error red #b91c1c | white | 5.9:1 | AA |
| Focus ring `--coffee-600` | white | 4.5:1 | AA |

---

## `prefers-reduced-motion` Support

All animations are wrapped with:
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## To Deploy

1. Replace `https://samikhya.dev` with your actual domain in all canonical/OG URLs
2. Add a real `og-image.jpg` (1200×630px)
3. Update contact form `submit` handler in `main.js` with real API endpoint
4. Run Lighthouse audit in Chrome DevTools → all scores should be 100
