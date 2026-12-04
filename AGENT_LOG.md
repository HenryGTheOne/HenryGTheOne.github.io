# Initial portfolio build

Created a root-level static portfolio, eight dedicated work pages, a responsive menu, persistent theme control, original vector illustrations, and ten local gallery placeholders. Used the supplied project metrics and labeled both four-person UIUC projects. The site has no build or package installation step.

## Round 2 — Real photos and gallery polish

- Moved all ten original uploads into `images/gallery/`, renamed the professional portrait to `profile.png`, and removed the ten gallery placeholder SVGs.
- Added the portrait to About and updated the homepage gallery feature with a campus photo.
- Added photo titles, captions, and WebP previews. Portrait-oriented previews use full-image framing, and the lightbox loads the original files.
- Added a native dialog with previous and next controls, arrow-key navigation, Escape dismissal, and focus return.
- Verified both pages in Chromium at 320, 390, 540, 768, and 1440 pixels. Checked for horizontal overflow in both themes and tested preview loading, portrait framing, click and keyboard navigation, dismissal, and focus return.

## Round 3 — Project browsing and academic attribution

- Added keyboard-accessible All, Data & Analytics, AI & Web, and Personal filters with a screen-reader result count. All eight cards remain visible when JavaScript is disabled.
- Balanced Selected Work into two equal-height desktop columns and tightened the FIG. 08 title. Cards stack on narrow screens.
- Added Previous Project, Next Project, and Back to Selected Work links to all eight detail pages. Previous and Next wrap in homepage order.
- Credited the four-person Fall 2026 UIUC teams on Orlando and AWG. Linked the official MCO Traffic Statistics page and identified the weather input as daily Orlando-area observations. The project materials did not identify the weather provider.
- Added the Campustown live-app link alongside its GitHub repository. GitHub confirmed a successful Pages deployment for that URL. Direct requests to Campustown and LinkedIn were blocked by the verification environment. Both GitHub links returned HTTP 200, and the official MCO statistics page was verified separately.
- Checked all nine pages in Chromium at 16 widths from 320px through 1440px in Light and Dark modes. All 288 layout checks passed without horizontal overflow. Verified 50 local URLs and their anchors, inline image decoding, keyboard filtering, both navigation directions, and the gallery lightbox. Scanned the page copy for placeholder text.

## Round 4 — Homepage gallery cover

- Replaced the FIG. 07 cover with a 2×2 collage of the existing WebP previews for Manhattan Sunset, Statue of Liberty, Autumn on Campus, and Seattle Skyline.
- Matched the other project covers' light grid and frame, kept the existing badge placement, and mapped photo tones from the illustration blue `#3756cd` to the plate color `#e8edff`. Added a two-pixel hover lift that respects reduced-motion preferences.
- Verified cover geometry, image loading, and overflow in Chromium at 320, 390, 768, and 1440 pixels in Light and Dark modes. Reviewed mobile and desktop screenshots, checked hover and reduced motion, and confirmed gallery detail images render without the filter.
