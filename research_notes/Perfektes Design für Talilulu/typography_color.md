# Typography & Color for a White, Instagram/TikTok-like Gen-Z Social App (research notes, Dec 2026)

Network note: in this environment, direct fetches of m3.material.io, www.w3.org, developers.tiktok.com failed (DNS blocked), and the Apple HIG page returned no body text. Findings below rely on search-result snippets plus secondary sources. Where a value comes from widely known platform defaults that I could not re-verify by fetch, it is explicitly marked **[not re-verified]**.

## 1. Fonts of top social apps & why brands make custom typefaces

### Takeaway
Almost every big social app now has a bespoke sans-serif (Instagram Sans, TikTok Sans, Chirp, Pinterest Sans), mostly from top foundries (Colophon, Grilli Type). Reason: one consistent voice across devices/scripts instead of a patchwork of system fonts, plus brand recognition. For a startup, a free open-source font (incl. TikTok Sans itself, OFL since 2025) or system fonts get ~90% of the benefit at zero cost.

### Cited Findings
- **Instagram Sans**: announced 23 May 2022 in Instagram's "visual refresh"; letterforms "inspired by our iconic glyph"; includes multiple global scripts — [Instagram: Visual Refresh](https://about.instagram.com/blog/announcements/instagram-visual-refresh); [Instagram brand/type](https://about.instagram.com/brand/type)
- Designed by Colophon Foundry (London) with Instagram's in-house team; every letter/number Aa–Zz, 0–9 has a "Headline" alternate; condensed forms tied to 16:9 Stories aspect ratio — [Type-01](https://type-01.com/instagram-x-colophon-foundry-inside-the-new-brand-identity/); [Typeroom](https://www.typeroom.eu/instagram-sans-colophon-foundry-bespoke-typeface)
- Variants described as Regular, Headline and Condensed (single secondary source) — [Tuts+](https://design.tutsplus.com/articles/what-font-does-instagram-use--cms-108864)
- Not publicly licensed; download sites are unreliable/infringing — [Typeroom](https://www.typeroom.eu/instagram-sans-colophon-foundry-bespoke-typeface)
- **Threads**: a design-spec site says Threads UI uses Instagram Sans with a system-font fallback (and claims it is "derived from Inter" — dubious, unverified); Threads got its own refreshed logo/font in a later rebrand to separate it from Instagram — [Refero styles](https://styles.refero.design/style/3b46c64e-b733-4d70-8cd0-531ca1f92937); [Social Media Today](https://www.socialmediatoday.com/news/threads-updates-its-branding/819910/); [Fast Company](https://www.fastcompany.com/91540784/threads-new-logo-instagram?partner=rss)
- **TikTok Sans**: introduced May 2023, made with Swiss foundry Grilli Type, replacing TikTok's previous type palette — [TikTok Newsroom](https://newsroom.tiktok.com/introducing-tiktok-sans)
- Open-sourced under SIL OFL 1.1, on Google Fonts and GitHub; open version engineered by Grilli Type, Contrast Foundry and Type Network (hinting Aaron Bell); variable font — [TikTok for Developers](https://developers.tiktok.com/blog/tiktok-sans-open-source); [GitHub tiktok/TikTokSans](https://github.com/tiktok/TikTokSans); [Type Network case study](https://typenetwork.com/articles/tiktok-sans-open-source-case-study)
- Open-source release date: third-party sources say July 2025; official pages in results gave no date — [Fontsource](https://fontsource.org/fonts/tiktok-sans/about)
- TikTok Sans does not cover some scripts used in the app (Arabic, Thai, Chinese) — [GitHub README](https://github.com/tiktok/TikTokSans)
- **X / Twitter Chirp**: announced Jan 2021, rolled out 11 Aug 2021; Twitter's first proprietary typeface, replacing system fonts that varied by OS; made by Grilli Type with Twitter's in-house team; widely believed based on GT America (unconfirmed) — [Typeroom](https://www.typeroom.eu/chirp-twitter-bespoke-typeface-debate); [WhatFontIs](https://www.whatfontis.com/blog/twitter-created-its-own-font/)
- **Pinterest Sans**: by Grilli Type with agency Made Thought; geometric sans with calligraphic influences; separate "Pinterest UI" cut for consistency on all devices; proprietary — [It's Nice That](https://www.itsnicethat.com/news/grilli-type-made-thought-pinterest-sans-typography-graphic-design-120521); [Print](https://www.printmag.com/typography/pin-this-pinterest-sans-custom-typeface-by-grilli-type/); [Creative Boom](https://creativeboom.com/news/a-clear-human-touch-grilli-types-pinterest-sans-perfectly-balances-charm-and-functionality)
- **Snapchat**: sources conflict. Wikipedia lists Snap among Graphik (Commercial Type, 2009) users; other brand-kit sites say Avenir Next is the licensed corporate face and proprietary "Program OT" appears on snap.com. Snap yellow = #FFFC00 (broad agreement) — [Wikipedia: Graphik](https://en.wikipedia.org/wiki/Graphik); [Brand Atoms](https://brand-atoms.pages.dev/palettes/snapchat); [Snap brand guidelines](https://developers.snap.com/snap-kit/app-review/brand-guidelines)

### Inferences
- Pattern: big apps commission a neutral-but-friendly grotesque/geometric sans with one "signature" feature (Instagram's rounded glyph-derived curves, Pinterest's calligraphic touch). Personality is subtle; legibility first.
- Grilli Type dominates (TikTok, X, Pinterest) — "Swiss neutral with character" is the current social-app aesthetic.
- Why custom: consistent rendering across iOS/Android/web, multi-script coverage, brand recognition without logos, no per-seat licence costs at scale. None of these matter much for a small startup — custom type is a later-stage luxury.
- Default UI fonts: SF Pro (iOS system), Roboto (Android system), Inter (most popular free web/UI font). Using the system font = zero load time and perfect native feel, but no brand voice.

### Gaps
- Could not verify Instagram Sans weight count or exact Threads typeface from Meta primary sources.
- Snapchat's in-app UI font unconfirmed (likely system fonts in-app; brand uses Graphik/Avenir Next — conflicting).
- TikTok Sans axes/style count not confirmed (fetch blocked).

## 2. Type scales, sizes, line height, weights; good free fonts

### Takeaway
Body text 16–17 px/pt, line height ~1.3–1.5, never below 11–12 for captions; build hierarchy mainly with weight (400/600/700) and size steps, not many fonts. For a playful-but-clean app: one rounded/geometric display font for headlines + one highly legible sans for UI text, or one variable family for everything.

### Cited Findings
- **Apple iOS Dynamic Type defaults (Large size)** [not re-verified; HIG page did not render, values are standard UIKit defaults]: Large Title 34/41, Title1 28/34, Title2 22/28, Title3 20/25, Headline 17/22 Semibold, Body 17/22, Callout 16/21, Subheadline 15/20, Footnote 13/18, Caption1 12/16, Caption2 11/13 (size/leading in pt). Smallest style 11 pt; avoid Ultralight/Thin/Light at small sizes; support Dynamic Type scaling — [Apple HIG Typography](https://developer.apple.com/design/human-interface-guidelines/typography)
- **Material 3 type scale**: Body Large 16sp, Body Medium 14sp, Body Small 12sp (third-party implementation); each role has separate size/line-height/weight/tracking tokens — [bevy_material_ui](https://docs.rs/crate/bevy_material_ui/latest/source/src/typography.rs); [M3E typography](https://matraic.github.io/m3e/styles/typography.html)
- Full M3 baseline [not re-verified, m3.material.io blocked]: Display L/M/S 57/45/36sp; Headline L/M/S 32/28/24; Title L/M/S 22/16/14 (M/S weight 500); Body L/M/S 16/14/12 with line heights 24/20/16 (ratio 1.33–1.5); Label L/M/S 14/12/11, weight 500; default font Roboto (M3 Expressive: Roboto Flex) — [Android Compose M3](https://developer.android.com/jetpack/compose/themes/material3); [Wear OS type scale](https://developer.android.com/design/ui/wear/guides/styles/typography/type-scale-tokens)
- Wear OS uses tighter ~1.1× line height because space is limited (i.e. phone apps should use more) — [Android Wear OS type scale](https://developer.android.com/design/ui/wear/guides/styles/typography/type-scale-tokens)
- **Free fonts**: Inter = most-recommended neutral UI default; Plus Jakarta Sans = softer, more geometric, round "o/e/a", variable, 8 weights (ExtraLight–ExtraBold), recommended for lifestyle apps; Manrope = variable, better for headlines than long body; DM Sans = low-contrast, screen-optimized, "most versatile"; pairing DM Sans + Manrope gives no contrast (too similar). No rigorous legibility tests exist — blog opinions — [Mockuuups 2026](https://mockuuups.studio/blog/post/best-fonts-for-apps/); [Muzli: Best Free Google Fonts 2026](https://muz.li/blog/best-free-google-fonts-for-2026/); [UX Planet](https://uxplanet.org/top-10-free-typefaces-for-ui-design-118f934b724b); [Inspo AI](https://www.inspoai.io/blog/inter-font-alternatives)
- TikTok Sans is itself free (OFL) on Google Fonts → a "big-app" quality option at zero cost — [TikTok for Developers](https://developers.tiktok.com/blog/tiktok-sans-open-source)

### Inferences
- Practical rules (expert consensus, combined): body 16–17; secondary/meta text 13–15; captions/timestamps 11–12 minimum; headings 20–34. Line height ~1.4–1.5 for body, ~1.2–1.3 for headings. Max 3 weights (Regular 400, Semibold 600, Bold/Extrabold 700–800). Slight negative tracking on large headings, slight positive on tiny all-caps labels. Uppercase only for short labels/buttons, never paragraphs.
- Project fit: Talilulu's Style-Blueprint mandates Fredoka (headlines, rounded, playful) + Nunito (body, rounded) — this matches the "playful but clean" goal; Nunito at 16–17 px with 1.4–1.5 line height satisfies the platform norms. Nunito, Fredoka, Poppins are rounder/more childlike than Inter/Plus Jakarta; for a Gen-Z (not kids) feel, keep Fredoka to big headlines and buttons only.
- Satoshi and General Sans (Indian Type Foundry/Fontshare) are free for commercial use but not on Google Fonts — licence check needed.

### Gaps
- Could not fetch Apple HIG or m3.material.io to re-confirm exact numbers; letter-spacing token values from M3 unverified.
- No academic study found comparing these specific free fonts for mobile legibility.

## 3. Color: palette structure, 60-30-10, tinted neutrals, psychology, brand use, purple/Gen Z

### Takeaway
Image-heavy social apps keep the UI chrome white/grey/black-ish and spend brand color only on tiny "moments" (icon, story ring, like heart, primary button). Build 1 brand color + 1 accent + a large tinted neutral ramp + semantic colors (success/warning/error), each in 5–10 shades. Color psychology is real but context-dependent; generic "blue = trust" charts are weakly supported.

### Cited Findings
- Refactoring UI: greys need 8–10 shades; each other color at least 5, ideally ~10 shades — [Refactoring UI: Building your color palette](https://www.refactoringui.com/previews/building-your-color-palette)
- Tinted greys (slightly cool/blue or warm) avoid "dead" greys; one analysis found good UI greys sit around hue 220–230 — community interpretation of Refactoring UI, not direct quote — [Refero skill color.md](https://raw.githubusercontent.com/referodesign/refero_skill/f78b4eccf112d7a179b92afeafdd7e8684560ac2/references/color.md); [Clueso](https://www.clueso.io/blog/how-to-choose-the-perfect-colors-for-your-apps-ui.md)
- GitLab/OneSignal design systems also use ~10–11 grey steps and discuss tinting neutrals to brand — [OneSignal: 11 shades of gray](https://onesignal.com/blog/11-shades-of-gray-a-color-system-story/); [GitLab issue](https://gitlab.com/gitlab-org/gitlab-services/design.gitlab.com/-/issues/1452)
- **Instagram 2016**: interface went black-and-white so "color in the app comes from the community" and its photos/videos; colorful gradient kept for the icon — [TechCrunch](https://techcrunch.com/?p=1320494); [MacRumors](https://www.macrumors.com/2016/05/11/instagram-updated-new-icon-flat-design); [Digital Trends](https://digitaltrends.com/photography/instagram-unveils-brand-new-icon-and-monochrome-design)
- **Instagram 2022**: the gradient "is the foundation of our complete color system", used in marketing, logo and in-app only in Create mode, stickers, Story rings — [Instagram brand gradient](https://about.instagram.com/brand/gradient); [Visual Refresh](https://about.instagram.com/blog/announcements/instagram-visual-refresh)
- **Snapchat** brand yellow #FFFC00 — [Snap brand guidelines](https://developers.snap.com/snap-kit/app-review/brand-guidelines); [Brand Atoms](https://brand-atoms.pages.dev/palettes/snapchat)
- **Color psychology evidence**: Elliot & Maier (2014) review: color can affect affect, cognition, behavior, but field still developing — [PubMed 23808916](https://pubmed.ncbi.nlm.nih.gov/23808916/); [Elliot 2015, Frontiers](https://pmc.ncbi.nlm.nih.gov/articles/PMC4383146)
- Labrecque & Milne line of work: color links to brand personality (blue ~ competence, red ~ excitement); perceived appropriateness depends on fit between color, brand personality and product category (verified only secondhand) — [UMN thesis](https://conservancy.umn.edu/server/api/core/bitstreams/10c48f8d-c34f-442c-8045-fc31112d4e07/content)
- Limits: popular "color meaning" lists have little solid evidence; perception depends on personal experience and culture — [Psychology Today](https://www.psychologytoday.com/intl/blog/habits-not-hacks/201408/color-psychology-how-colors-influence-the-mind); [Creative Market](https://creativemarket.com/blog/color-meaning-facts/)
- **Purple/lavender & Gen Z**: WGSN + Coloro named "Digital Lavender" Colour of the Year 2023; meaning: stability, serenity, digital escapism, wellness, "digital optimism"; WGSN said Gen Z drives the shade; pastel purple share on catwalks 57.2% (S/S22) → 61.6% (S/S23) — [WGSN](https://wgsn.com/en/colour-year-2023-digital-lavender); [WGSN blog](https://wgsn.com/en/blogs/catwalks-retail-colour-of-the-year-digital-lavender); [Marie Claire](https://marieclaire.com/fashion/digital-lavender-trend-2023); [FashionUnited](https://fashionunited.com/news/fashion/colour-of-the-year-2023-digital-lavender/2021042139537)

### Inferences
- 60-30-10 for a white feed app: ~60% white/off-white background, ~30% neutral greys/tinted greys + Tusche text (#3C3C3C per project blueprint), ≤10% brand color (buttons, active tab, like/streak moments). In feeds, the "30" is effectively the user photos.
- Number of hues: 1 primary + 1 secondary/accent + semantic red/green/amber is enough; matches the project rule "few colors, each in light/medium/dark". Semantic colors must not collide with the brand color (e.g. if brand is pink/red, error red needs a clearly different hue).
- Purple/mauve reads as calm, creative, "digital" and Gen-Z-coded, but it is also crowded (Twitch, Yahoo, many wellness apps) and the 2023 peak trend may age; pairing it with a warmer accent keeps it fresh. Evidence for purple's meaning is trend-forecasting, not controlled research.
- "Blue = trust, red = urgency" are useful conventions (esp. red for errors/notifications/live) but not laws; consistency and brand fit matter more.

### Gaps
- No primary source for the "60-30-10 rule" origin (interior-design heuristic); treat as rule of thumb.
- No hard data found on TikTok's in-app color tokens (known visually: black/white UI with cyan #25F4EE / red #FE2C55 accents — unverified).
- No academic study on purple specifically for Gen Z app users.

## 4. Contrast & dark mode

### Takeaway
Meet WCAG 2.2 AA (4.5:1 normal text, 3:1 large text and UI/icons). APCA (Lc 75 body / Lc 60 other text) is a better perceptual model but still not a standard. Dark mode: dark grey surfaces (Material #121212), desaturated/lighter accents, elevation = lighter surface; light mode is generally more legible for normal vision, so for a white-first app dark mode is optional but expected.

### Cited Findings
- WCAG 1.4.3 (AA): 4.5:1 for normal text; 3:1 for large text = ≥18pt (24 CSS px) or ≥14pt (≈18.66 px) bold; thresholds are hard (4.49 fails) — [W3C Understanding 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html); [WebAIM](https://webaim.org/articles/contrast/); [EU Publications Office](https://op.europa.eu/es/web/webguide/color1)
- WCAG 1.4.6 (AAA): 7:1 normal / 4.5:1 large — [W3C Understanding 1.4.6](https://www.w3.org/WAI/WCAG21/Understanding/contrast-enhanced)
- WCAG 1.4.11 (AA) Non-text contrast: UI components (button borders, inputs, focus indicators, icons) and meaningful graphics need ≥3:1 against adjacent colors; inactive components exempt — [W3C Understanding 1.4.11](https://w3.org/WAI/WCAG22/Understanding/non-text-contrast)
- APCA: Lc 90 preferred for fluent body text, Lc 75 minimum for body columns (≥18px/400), Lc 60 minimum for other readable content text — [APCA WhyAPCA (Myndex)](https://www.github.com/Myndex/SAPC-APCA/blob/master/documentation/WhyAPCA.md)
- WCAG 3.0 still a Working Draft (latest seen: March 2026); its contrast algorithm "is yet to be determined" — APCA is a candidate, not adopted — [WCAG 3.0 WD 2026-03-03](https://www.w3.org/TR/2026/WD-wcag-3.0-20260303/); [WCAG3 text contrast](https://www.w3.org/WAI/WCAG3/informative/text-and-wording/text-appearance/text-contrast-sufficient-minimum/)
- Material dark theme: surface #121212 (not pure black), must hold white text; branded dark surface = primary at ~8% over #121212 (e.g. #1F1B24); desaturate colors; baseline dark uses tone 200 of primary to meet AA at all elevations; elevation shown by lighter overlays since shadows are hard to see — [Material 2 Dark theme](https://m2.material.io/design/color/dark-theme); [Google Design](https://design.google/library/material-design-dark-theme); [Android ElevationOverlay](https://developer.android.com/reference/kotlin/androidx/compose/material/ElevationOverlay)
- M3 replaced the white elevation overlay with a "surface tint" (primary-tinted surfaces) — [Flutter ElevationOverlay docs](https://api.flutter.dev/flutter/material/ElevationOverlay-class.html)
- NN/g: positive polarity (dark text on light) generally easier to read for normal vision; small text much harder in dark mode at night in cited studies; dark mode may help some low-vision users (e.g. cataracts); recommendation: follow the user's/system preference — [NN/g Dark Mode](https://www.nngroup.com/articles/dark-mode/); [Fast Company](https://www.fastcompany.com/90421232)

### Inferences
- Talilulu check: Tusche #3C3C3C on white ≈ 10.9:1 (passes AAA). Brand mid-tones used as text on white usually fail 4.5:1 → use the dark shade of each color for text/links, mid shade for fills, light shade for backgrounds. White text on a mid-tone button must be checked (often only ~3:1 → only OK for ≥18.66px bold labels).
- Dark mode recipe: background ~#121212–#1A1A1A (or a brand-tinted near-black), text off-white (~87% white), accents switched to lighter/desaturated tints; elevated cards a step lighter. iOS apps often use true black #000 on OLED (Apple system background in dark mode is #000000 — [not re-verified]); trade-off: true black can cause smearing on OLED while scrolling and harsher contrast; dark grey is the safer default.
- Testing tools (common practice): WebAIM Contrast Checker, Stark (Figma), APCA calculator (apcacontrast.com), Xcode Accessibility Inspector, Android Accessibility Scanner.

### Gaps
- Apple HIG Color/Dark Mode page could not be fetched; exact iOS system color values not verified.
- No study found quantifying OLED battery savings of #000 vs #121212 in this session.

## 5. Color in image-heavy feeds

### Takeaway
Industry practice since Instagram 2016: UI chrome neutral (white, grey, black text, monochrome outline icons) so user photos/videos supply the color; brand color appears only in small, meaningful spots.

### Cited Findings
- Instagram stripped color "and noise" from surfaces where content lives so color comes from community photos/videos — [TechCrunch](https://techcrunch.com/?p=1320494); [GDUSA](https://gdusa.com/instagram-intros-flatter-icon-app-and-simpler-ui/)
- Gradient reserved for brand moments: logo, Create mode, stickers, Story rings — [Instagram brand gradient](https://about.instagram.com/brand/gradient)
- Pinterest commissioned a separate "Pinterest UI" font cut — UI type designed to stay quiet and consistent beside images — [Print](https://www.printmag.com/typography/pin-this-pinterest-sans-custom-typeface-by-grilli-type/)

### Inferences
- For Talilulu feed: white background, #3C3C3C text, light-grey separators/tinted neutral cards, outline icons in Tusche; brand color only for primary CTA, active tab, unread dot, story/streak ring, like animation. Colored backgrounds behind photos compete with content and should be avoided in the feed; playful color can live in onboarding, empty states, profile header, and mascot illustrations.
- Overlay text on photos/video (TikTok-style) needs a scrim/gradient or text shadow to reach contrast, since image backgrounds are unpredictable.

### Gaps
- No quantitative study found on neutral vs colored UI chrome and engagement in feed apps.
