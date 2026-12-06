# CartIQ — Detailed Design & UI Specification Blueprint

This document contains the complete and exact design specifications, user interface details, components, layout properties, themes, styles, states, and micro-animations for the **CartIQ** production website. It serves as a pixel-perfect reference blueprint for frontend development in Next.js.

---

## 1. Design System & Style Guide

CartIQ is designed with a premium, editorial, and organic aesthetic inspired by modern wellness platforms (such as Seed.com). It combines warm earthy tones, clean editorial serifs, and soft sage greens with modern glassmorphism.

### 1.1 Color Tokens (CSS Variables)
All color properties reference the following CSS variables declared in `src/app/globals.css`:

| CSS Variable | Hex Code / Value | Visual Application |
| :--- | :--- | :--- |
| **Page Backgrounds** | | |
| `--bg-page` | `#F7F6F2` | Main page background (warm off-white) |
| `--bg-surface` | `#FFFFFF` | Card and component surfaces (pure white) |
| `--bg-muted` | `#F0EFE9` | Image backing cards, subtle containers |
| `--bg-input` | `#F5F4F0` | Default inputs, table row striping |
| `--bg-footer` | `#1A1916` | Footers and admin sidebar (earthy dark charcoal) |
| `--bg-hero-gradient` | `linear-gradient(135deg, #F7F6F2 0%, #EAF3DE 50%, #F7F6F2 100%)` | Landing and onboarding hero backdrop |
| `--bg-feature-gradient`| `linear-gradient(180deg, #F7F6F2 0%, #FAFAF7 100%)` | Alternate section background strips |
| **Brand Colors** | | |
| `--accent-primary` | `#3B5E35` | Main brand color (Deep Sage Green) |
| `--accent-dark` | `#2A4526` | Hover state brand color |
| `--accent-light` | `#EAF3DE` | Light brand background (Pill badges, highlight cards) |
| `--accent-lighter` | `#F3F8EC` | Subtle green highlights, active nav list links |
| `--accent-border` | `rgba(59, 94, 53, 0.2)`| Accent borders |
| `--accent-glow` | `rgba(59, 94, 53, 0.08)`| Soft focus glows, shadow accents |
| **Glassmorphism** | | |
| `--glass-bg` | `rgba(255, 255, 255, 0.72)`| Sticky navigation headers |
| `--glass-border` | `rgba(255, 255, 255, 0.3)`| Borders for glass overlay panels |
| `--glass-blur` | `blur(20px)` | Backdrop filter strength |
| `--glass-dark-bg` | `rgba(26, 25, 22, 0.85)`| Overlays and dark modals |
| **Score Ring Colors** | | |
| `--score-high` | `#3B5E35` | Health Scores $\ge 8.0$ (Deep Sage Green) |
| `--score-mid` | `#B8860B` | Health Scores $6.0 - 7.9$ (Dark Goldenrod) |
| `--score-low` | `#A0522D` | Health Scores $< 6.0$ (Sienna Brown) |
| **Ingredient Statuses**| | |
| `--status-safe-bg` | `#EAF3DE` | Safe ingredients background badge |
| `--status-safe-text` | `#27500A` | Safe ingredients label |
| `--status-caution-bg` | `#FFF8E1` | Cautionary ingredients background badge |
| `--status-caution-text`| `#7A5C00` | Cautionary ingredients label |
| `--status-avoid-bg` | `#FCEAEA` | Avoid-list ingredients background badge |
| `--status-avoid-text` | `#7A2020` | Avoid-list ingredients label |
| **Typography Colors** | | |
| `--text-primary` | `#1C1C1A` | Headings, active menu texts, primary indicators |
| `--text-body` | `#3A3836` | General paragraph copy |
| `--text-secondary` | `#5A5752` | Subtitles, label texts, description tabs |
| `--text-muted` | `#9A9690` | Placeholder texts, ratings counts, breadcrumbs |
| `--text-on-brand` | `#FFFFFF` | Brand button texts, tags |
| `--text-on-dark` | `#F0EFE9` | Dark background sub-headers |
| `--text-footer` | `#8A857E` | Footer paragraph copy |
| `--text-footer-link` | `#B0ACA5` | Footer clickable nav items |
| **Borders** | | |
| `--border-default` | `rgba(0, 0, 0, 0.07)` | Soft borders for card lists and components |
| `--border-subtle` | `rgba(0, 0, 0, 0.04)` | Subtle dividers inside components |
| `--border-medium` | `rgba(0, 0, 0, 0.10)` | Input fields borders, default buttons |
| `--border-strong` | `rgba(0, 0, 0, 0.14)` | Checkbox icons and controls outlines |
| `--border-accent` | `rgba(59, 94, 53, 0.15)`| Brand highlights borders |
| `--border-active` | `rgba(59, 94, 53, 0.35)`| Focus and hover borders |

### 1.2 Elevation Shadows
*   **Extra Small (`--shadow-xs`)**: `0 1px 2px rgba(0, 0, 0, 0.04)` — Small pill badges
*   **Small (`--shadow-sm`)**: `0 2px 8px rgba(0, 0, 0, 0.04), 0 1px 2px rgba(0, 0, 0, 0.02)` — Focus inputs, small dropdowns
*   **Medium (`--shadow-md`)**: `0 4px 16px rgba(0, 0, 0, 0.06), 0 2px 4px rgba(0, 0, 0, 0.02)` — Hovered list cards, tooltips
*   **Large (`--shadow-lg`)**: `0 8px 32px rgba(0, 0, 0, 0.08), 0 4px 8px rgba(0, 0, 0, 0.02)` — Dropdowns, popular pricing card
*   **Extra Large (`--shadow-xl`)**: `0 16px 48px rgba(0, 0, 0, 0.10), 0 8px 16px rgba(0, 0, 0, 0.03)` — Dialogs, login/signup forms, wizard cards
*   **Accent Glow (`--shadow-accent`)**: `0 4px 20px rgba(59, 94, 53, 0.15)` — Active brand primary buttons

### 1.3 Corner Radius System
*   **`--radius-xs`**: `6px` — Image cells, table headers, tiny badges
*   **`--radius-sm`**: `10px` — Score indicators, price drop info boxes, system alert items
*   **`--radius-md`**: `14px` — Cards list items, input fields, standard button grids
*   **`--radius-lg`**: `20px` — Feature containers, price widgets, testimonials
*   **`--radius-xl`**: `28px` — Live mockup cards, login cards, banners
*   **`--radius-pill`**: `100px` — Rounded pill badges, CTA buttons, search inputs

### 1.4 Typography Specs
Fonts are loaded dynamically via `next/font/google` in `RootLayout`:
*   **Serif Display (`--font-display`)**: `'Playfair Display', Georgia, serif`
    *   *Usage*: Main site title, secondary headings (`h1` or large `h2`) where an editorial, premium look is desired.
*   **Body Sans (`--font-body`)**: `'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif`
    *   *Usage*: Site-wide copy, paragraphs, table rows, button labels.
*   **UI Sans (`--font-ui`)**: `'Inter', -apple-system, BlinkMacSystemFont, sans-serif`
    *   *Usage*: Numerical values (prices, ratings, dates), metadata pill tags, small labels.

---

## 2. Animation & Transition System

Animations are implemented via CSS keyframes with cubic-bezier easings to create a smooth, responsive, physical feel:

```css
--ease-default: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
--ease-spring:  all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
--ease-smooth:  all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
```

### 2.1 CSS Keyframes

#### `fadeInUp`
Animate elements rising up slightly on entry.
*   `from`: `opacity: 0; transform: translateY(24px);`
*   `to`: `opacity: 1; transform: translateY(0);`
*   *Easing*: `cubic-bezier(0.16, 1, 0.3, 1)` over `0.6s`.

#### `fadeInDown`
Dropdown drawers sliding down.
*   `from`: `opacity: 0; transform: translateY(-16px);`
*   `to`: `opacity: 1; transform: translateY(0);`

#### `fadeIn`
Generic fade.
*   `from`: `opacity: 0;`
*   `to`: `opacity: 1;`
*   *Duration*: `0.4s` or `0.5s`.

#### `scaleIn`
Enlarge slightly from a smaller pivot on mount.
*   `from`: `opacity: 0; transform: scale(0.92);`
*   `to`: `opacity: 1; transform: scale(1);`
*   *Duration*: `0.5s`.

#### `float`
Floating effect for badge mockups.
*   `0%, 100%`: `transform: translateY(0);`
*   `50%`: `transform: translateY(-8px);`
*   *Duration*: `4s` infinite loop.

#### `floatSlow`
*   `0%, 100%`: `transform: translateY(0) rotate(0deg);`
*   `50%`: `transform: translateY(-12px) rotate(1deg);`
*   *Duration*: `6s` infinite loop.

#### `pulse`
Warning/pulse effect.
*   `0%, 100%`: `transform: scale(1); opacity: 1;`
*   `50%`: `transform: scale(1.4); opacity: 0.7;`
*   *Duration*: `1.8s` loop (applied to AI status dots).

#### `shimmer`
Skeleton and loading indicator pulsers.
*   `0%, 100%`: `opacity: 0.4;`
*   `50%`: `opacity: 1;`
*   *Duration*: `0.8s` (cursor) or `1.5s` (skeleton card shimmer).

#### `gradientShift`
Text/background shifts.
*   `0%, 100%`: `background-position: 0% 50%;`
*   `50%`: `background-position: 100% 50%;`
*   *Duration*: `6s` (background) or `4s` (text highlight gradient).

#### `ringFill`
For circular score indicators.
*   `from`: `stroke-dashoffset: 283;` (for radius=45 size, adapt proportionally to circumference).

---

## 3. Shared Components

### 3.1 Sticky Navigation Header (`src/components/Navbar.js`)
*   **Positioning**: `sticky`, `top: 0`, `z-index: 100`, `width: 100%`.
*   **Scroll Logic**: Uses event listener on scroll. If `window.scrollY > 8`:
    *   *Background*: `var(--glass-bg)` (`rgba(255, 255, 255, 0.72)`) with `backdrop-filter: blur(20px)`.
    *   *Divider*: `1px solid var(--border-default)`.
    *   If scrolled is false, background is solid `var(--bg-surface)` with `--border-subtle`.
*   **Search Input Field**:
    *   Pill shape (`--radius-pill`), width max `480px`, flex grow.
    *   *Default*: Background `var(--bg-input)`, border `1.5px solid var(--border-medium)`.
    *   *Focus State*: Background switches to `#FFFFFF`, border is `1.5px solid var(--accent-primary)`, shadow is `var(--shadow-sm)`.
    *   Right badge: Includes keycap shortcut `<kbd>` indicating `⌘K` (hidden on mobile).
*   **Profile Dropdown Panel**:
    *   Trigger: Circular avatar containing initials (`AS`), background gradient.
    *   Dropdown popup is active on toggle, aligned `right: 0`, uses `fadeIn` animation.
    *   Contains profile summary, current subscription plan badge (`Pro Plan`), navigation items with left icons (Lucide icons), and a separate red `Sign Out` button (`#DC4B4B`).
*   **Mobile Mode**:
    *   Responsive visibility: Media queries hide links under `1024px`, showing a Lucide Hamburger menu trigger.

### 3.2 Global Footer (`src/components/Footer.js`)
*   **Background**: Deep dark grey (`var(--bg-footer)`).
*   **Newsletter Bar**:
    *   Row layout (flexbox wraps to column on tablet).
    *   *Form details*: Left text input with border `1px solid rgba(255,255,255,0.1)`, rounded `var(--radius-pill) 0 0 var(--radius-pill)`. Right primary button with `var(--accent-primary)` background, rounded `0 var(--radius-pill) var(--radius-pill) 0`.
*   **Links Matrix**:
    *   Responsive columns (grid: 1.5fr on branding, 1fr on Product, Categories, Company, and Legal).
    *   On hover, footer links transition from `--text-footer-link` to `--text-on-dark` over `0.2s`.

---

## 4. Page-by-Page UI Specs

### 4.1 Home Page (Landing Page) (`src/app/page.js`)

#### A. Hero Section
*   **Gradient**: Backdrop using `--bg-hero-gradient`.
*   **Left Column**:
    *   *Sub-badge*: Sage tag outline ("Powered by GPT-4o & RAG Pipeline") with Sparkles icon.
    *   *Headline*: Playfair Display font, size `54px` (scaled to `28px` on mobile), with animated text gradient shift highlighting "you're buying."
    *   *Hero Search*: Dual-part pill bar (Analyse button is fused right with no border-left).
    *   *Social proof stats*: Shows avatar overlap stacks, active counter (`52,847` users), and golden stars ratings summary.
*   **Right Column (Live Preview Card)**:
    *   Floating mockup: Contains an animated browser window header.
    *   *Typing loop*: Types out `"Minimalist Sunscreen SPF 50"` character-by-character, followed by a simulated results fade-in.
    *   *Safety bar*: Shows ingredient safety percentage (`96/100`), filling the horizontal green bar indicator on load.
    *   *Score widget*: Includes `ScoreRing` component showing `9.1`.
    *   *Floating badges*: Floating details panel with pulse status indicators ("AI verdict: Safe to buy", "Lowest price in 3 months").

#### B. Platform Strip
*   Background surface strip showing names of Indian platforms: Amazon, Flipkart, Myntra, Nykaa, BigBasket, Meesho. Opacity is `0.5`, spacing is `48px`.

#### C. How It Works
*   Three numbered cards (`01`, `02`, `03`) in a horizontal grid (stacks on mobile).
*   *Interaction*: Hover transitions borders to active green, elevates card `-3px` with `--shadow-card-hover`.
*   *Visual detail*: Bottom mock output box inside each card with a left green vertical border highlight (`3px solid var(--accent-primary)`).

#### D. Features Showcase
*   Three main columns focusing on: "Nutrition Intelligence", "Price Comparison", and "AI Personalized Verdicts".
*   Each feature card lists benefits with a matching status icon (Check).

#### E. Social Proof Bar
*   Forest green strip (`var(--accent-primary)`) featuring numerical counters that trigger an counting animation from `0` to targets (`52,847`, `3.2M`, etc.) when scrolled into view.

#### F. Product Grid Section
*   **Category Pills**: Active states use light green backing with dark green borders. Inactive states use transparent backgrounds with `--border-medium`.
*   **Product Card**:
    *   *Card structure*: Image nested inside a light grey backing block (`var(--bg-muted)`), followed by text info.
    *   *Hover action*: Product image scales up slightly (`scale(1.06)`), heart button and score rings slide/fade in, card rises up `-3px` with shadow glow.
    *   *Labels*: Brands display in tiny uppercase letters (`letter-spacing: 0.08em`), titles occupy up to 2 lines, prices display alongside original struck-through prices and green discount percentages.

#### G. Testimonials, Pricing & FAQ Accordions
*   **Testimonials Slider**: Quote layout, transition fade on dots navigation, profile circles colored dynamically.
*   **Pricing Grid**: Three columns. The middle "Pro" plan is highlighted with an absolute badge, rises above others by `-8px`, and has a solid green button instead of an outlined one.
*   **FAQ Accordion**: Panel list where only one item is expanded at a time. Expanding slides open an answer tray with a `fadeIn` transition and rotates the arrow icon `180°`.

---

### 4.2 Product Detail Page (`src/app/product/[slug]/page.js`)

#### A. Breadcrumbs
*   Background surface, thin divider. Simple text path pointing back to home, category folder, and current product page title.

#### B. Main Detail Column (Left, 58% Width)
*   **Product Info Panel**:
    *   Displays brand header, title, star rating, badges (Vegan, Fiber, Organic, etc. with Leaf icons), large main image with grey padding, and full description.
*   **Nutrition serving grids**:
    *   Lists key components (Calories, Protein, Sugars, Fiber, Fat, etc.).
    *   Includes a horizontal micro-progress indicator under each block showing the nutrition percentage (e.g. green block filling up to the serving ratio).
*   **Ingredient safety accordion**:
    *   A breakdown of list items, color-coded based on safety scores:
        *   *Safe*: Green checkmark (`var(--status-safe-bg)` / `var(--status-safe-text)`).
        *   *Caution*: Orange warning (`var(--status-caution-bg)` / `var(--status-caution-text)`).
        *   *Avoid*: Red warning shield (`var(--status-avoid-bg)` / `var(--status-avoid-text)`).
*   **Price History Chart**:
    *   Recharts `AreaChart` with double lines. Amazon is a solid green area chart with a gradient fill, and Flipkart is a dotted orange line.
    *   Bottom summary details the price change trend ("Price dropped ₹26 on Amazon...").
*   **Side-by-Side Comparison Table**:
    *   Lists the current product side-by-side with 3 better alternatives.
    *   Metrics compared: Price, Score, Protein, Sugar. Winning values are highlighted in green bold with arrow tags.
*   **AI Verdict Stream Box**:
    *   Simulates real-time streaming of an analysis paragraphs with an active cursor indicator.
    *   A bottom banner reveals a green highlight recommendation ("BUY ALTERNATIVE: Quaker Oats - Save ₹14") once the streaming completes.

#### C. Sticky Side Panel (Right, 42% Width)
*   Stays locked to screen view top (`top: 84px`).
*   **Price List Card**:
    *   Lists current prices on different platforms (Amazon, Flipkart, BigBasket, Blinkit).
    *   The lowest price row is highlighted with a green tag. Out of stock platforms display in grey.
    *   Includes a "View on store" button and a dashed "Set price drop alert" bell icon button.
*   **Alternatives Mini-List**:
    *   Lists card summaries of better alternative products, with the top alternative highlighted in light green.

---

### 4.3 Search & Explore Page (`src/app/search/page.js`)

#### A. Filter Sidebar (260px Sticky)
*   **Section Accordions**:
    *   Lists expandable search parameters (Score, Price inputs, Platforms, Dietary checkmarks, Ratings Stars, and Brands).
*   **Checkbox Controls**:
    *   Custom styled checkbox: A check icon overlays a solid green box when clicked.
*   **Range Inputs**:
    *   Uses custom sliders with green thumbs (`var(--accent-primary)`).

#### B. Main Search Results Column (Flex 1)
*   **AI Smart Pick recommendation**:
    *   A green box highlighted at the top of the search results with a leaf icon, providing a brief summary of the best product recommendation.
*   **Search Results Grid**:
    *   Toggle layout options (Grid view vs List view):
        *   *Grid Card*: Matches the landing page product cards.
        *   *List Card*: Horizontal layout showing product details, rating stars, platforms list, badges, and a custom text label explaining why the product matches the search query ("Highest protein content in category").

---

### 4.4 Compare Page (`src/app/compare/page.js`)

*   **Comparison Header Banner**:
    *   Crown badge banner recommending the best alternative product from the comparison set.
*   **Comparison Grid**:
    *   Grid structure with `products.length + 1` columns.
    *   First column lists row labels. Subsequent columns show comparison metrics for each product.
    *   *Highlighters*: The winning cells are highlighted in green, using icons like checks and arrows.
*   **Pros & Cons Columns**:
    *   A grid at the bottom split by product, listing key advantages (green checks) and disadvantages (red X icons).

---

### 4.5 Wishlist Page (`src/app/wishlist/page.js`)

*   **Metric Stats Grid**:
    *   A 4-column summary grid detailing: Total Items (Red), Active Alerts (Yellow), Price Drops (Green), and Categories (Sage).
*   **Wishlist Item Row**:
    *   Horizontal rows with checkboxes for comparison selection.
    *   Shows product thumbnail, titles, current price vs original price, and a price trend indicator (green down arrow or sienna up arrow).
    *   Right controls: Alert bell icon, External link out, and Trash icon.

---

### 4.6 Settings Page (`src/app/settings/page.js`)

*   **Sidebar Nav Options**:
    *   A card list containing: Profile, Health Profile, Notifications, Privacy, Appearance, Billing.
*   **Profile Tab Form**:
    *   Grid inputs (Full Name, Email, Phone, Location) with left icons inside light inputs.
*   **Health Profile Details**:
    *   Checks listing goals, dietary choices, skin types, and budget limits as green badges.
*   **Notifications Toggle Switches**:
    *   Pill sliders that toggle between gray (disabled) and green (enabled), sliding the white button circle to the right.
*   **Billing details**:
    *   Subscription highlights card, plan cost status, payment invoices table.

---

### 4.7 Onboarding Wizard (`src/app/onboarding/page.js`)

*   **Progress Stepper**:
    *   Lists step numbers (`1`, `2`, `3`) with a horizontal connector line. Completed steps display with a green checkmark icon inside a solid green circle.
*   **Interactive Option Cards**:
    *   *Step 1 (Goals)*: 4 grid selection buttons. Selecting an option changes the border to green and shows a checkmark badge in the top-right corner.
    *   *Step 2 & 3 (Profile details)*: Grouped pill selections. Active selections use a light green background with a dark green border and check icon.

---

### 4.8 Login & Signup (`src/app/login/page.js`, `src/app/signup/page.js`)

*   **Layout**:
    *   Centered white container card on a gradient background with soft blurred ambient circles behind it.
*   **Social Sign-In**:
    *   Google OAuth button showing the Google logo and styled with a thin outline border.
*   **Input Forms**:
    *   Forms with left input icons (Mail, Lock) and a right password visibility toggle icon (Eye / EyeOff).

---

## 5. Mobile & Responsive Layout Rules

The design uses custom css grid column resets at key break points:

```css
@media (max-width: 1024px) {
  .grid-4 { grid-template-columns: repeat(2, 1fr) !important; }
  .grid-hero { grid-template-columns: 1fr !important; }
  .grid-detail { grid-template-columns: 1fr !important; }
  .grid-footer { grid-template-columns: repeat(2, 1fr) !important; }
  .hide-tablet { display: none !important; }
}

@media (max-width: 768px) {
  .grid-4 { grid-template-columns: 1fr 1fr !important; }
  .grid-3 { grid-template-columns: 1fr !important; }
  .grid-steps { grid-template-columns: 1fr !important; }
  .grid-footer { grid-template-columns: 1fr !important; }
  .hero-title { font-size: 36px !important; }
  .section { padding: 0 20px; }
}

@media (max-width: 480px) {
  .grid-4 { grid-template-columns: 1fr !important; }
  .hero-title { font-size: 28px !important; }
  .hide-mobile { display: none !important; }
  .nav-actions { gap: 4px !important; }
}
```

---

## 6. Implementation Notes for the AI Developer Assistant

When converting this design template into a production React codebase:
1. **Component Refactoring**: Extract all key visual widgets (e.g. `ScoreRing`, `ProductCard`, `PriceHistoryChart`, `AIVerdictBox`, `ComparisonTable`, `CategoryPills`, `FilterSidebar`) into dedicated components inside `src/components/`.
2. **State Management**: Use **Zustand** stores for site state (wishlist, active comparison items, search filters, auth profile) to ensure consistent values across components.
3. **Data Fetching**: Replace hardcoded datasets with REST API endpoints (e.g. `src/lib/api/products.js`, `src/lib/api/client.js`) using standard react hooks or react-query caching.
4. **SVG & Lucide**: Retain all design SVGs and Lucide icons exactly as shown in the layout codes.
5. **Serif vs Sans Serif**: Use serif fonts (`var(--font-display)`) ONLY on large editorial headers and titles (e.g. `hero-title`). Use clean body sans fonts (`var(--font-body)`) for description lists, and `var(--font-ui)` for stats, ratings, and price grids.
