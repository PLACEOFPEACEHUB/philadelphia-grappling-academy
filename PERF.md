# Performance Record: Philadelphia Grappling Academy

Elevation pass, 2026 12 19. Measured, not estimated, wherever tooling allowed.

## How it was measured

Lighthouse (the current release, run locally) driving Chrome 159 against the exact deployed files served on localhost, default Lighthouse emulation: mobile (Moto G class, simulated throttling) and desktop preset. Localhost serving removes network variance, so these scores describe the page itself: its weight, its rendering, and its code. The same files were then verified live on the custom domain.

The PageSpeed Insights API was attempted twice, before and after the changes. Both attempts returned Google's "quota exceeded" error for the keyless shared consumer project, so no PageSpeed score exists and none is claimed.

## Scores after the elevation pass

| Category | Mobile | Desktop |
|---|---|---|
| Performance | 99 | 100 |
| Accessibility | 100 | 100 |
| Best Practices | 96 | 96 |
| SEO | 100 | 100 |

Key mobile metrics: First Contentful Paint 1.5 s, Largest Contentful Paint 2.0 s, Speed Index 1.6 s, Total Blocking Time 0 ms, Cumulative Layout Shift 0, total transferred weight 254 KiB.
Key desktop metrics: First Contentful Paint 0.4 s, Largest Contentful Paint 0.5 s, Total Blocking Time 0 ms, Cumulative Layout Shift 0, total transferred weight 196 KiB.

Before the pass, the same setup scored Performance 96, Accessibility 97, Best Practices 96, SEO 100 on mobile, with Total Blocking Time at 180 ms and a color contrast failure. The contrast fix and the image work account for the gains.

## The one Best Practices deduction, explained with evidence

The only failing audit in both runs is errors in console: this sandbox's network resets the connection to fonts.googleapis.com when Chrome requests the font stylesheet (net::ERR_CONNECTION_RESET). The identical failure occurred when the page was served from localhost, and a direct request to the same Google Fonts URL from this same machine returns 200. The fonts render in every screenshot in QA_PASS.md. This is an artifact of the sandbox network path, not of the page or of GitHub Pages, and it is recorded here instead of being silently rounded up to 100.

A second local only artifact: the cache lifetime audit flagged the Python development server used for the local runs, which sends no cache headers. GitHub Pages sets its own cache headers on the live host; the repository cannot change them.

## What was optimized

- Responsive images with WebP: every photo now ships in two widths with WebP and JPG variants through picture and srcset, sized to its slot. The hero fell from a 137 KB JPG to a 49 KB WebP at desktop width and 27 KB on mobile. Total image payload available on the page dropped by roughly half while the page gained two more photos.
- All photos recompressed at quality 80, progressive JPG, metadata stripped by re-encode.
- Zero layout shift by construction: every image carries true width and height attributes, and the audit confirms CLS 0 on both form factors.
- The hero image keeps fetchpriority high; every below fold image is lazy loaded. Stylesheet and script remain single small files (about 10 KB and 3.6 KB), the script deferred, no frameworks, no render blocking JavaScript.
- Fonts: Archivo Black and Montserrat from Google Fonts with display swap and preconnect, unchanged from the launch build; they are the approved system's typefaces.
- Correction, 2026 12 19 (audit fix pass): as deployed during this pass, the font stylesheet in fact loaded Montserrat only, so headlines rendered in Montserrat. Archivo Black was actually loaded and applied by the audit fix pass (commit e3e4379); see PGA_SITE_AUDIT_AND_IMAGE_FIX_2026-12-19.md.
- Photo fix, 2026 12 19: all photographs rebuilt a second time with grid measured crops that exclude the host gym's wall branding (see FACT_SHEET.md), and the image slots were made distortion proof in CSS (fixed aspect ratio boxes, absolute filled images, object fit cover everywhere, global height auto). Rendered geometry was re-measured in a real browser at desktop and phone widths after the fix: every image box matches its slot aspect and every file aspect matches its slot, so no slot can stretch. The hero is now 1114 by 486 from an 822 pixel wide sign free crop of the original frame, so wide displays upscale it about 1.3 to 1.9 times; that is the honest ceiling of the sign free source material, recorded in the photo fix report.
- Lab re-run after the photo fix deploy, 2026 12 19 (Lighthouse, Chrome 159, the exact deployed files served on localhost, the method used throughout this record): mobile Performance 99, Accessibility 100, Best Practices 96, SEO 100; LCP 1.6 s, CLS 0, TBT 0 ms, FCP 1.5 s. Desktop Performance 100, Accessibility 100, Best Practices 96, SEO 100; LCP 0.5 s, CLS 0, TBT 0 ms, FCP 0.4 s. The single Best Practices deduction remains the sandbox console network error on the font stylesheet request, explained above. INP is a field metric and cannot be produced by a lab run; TBT 0 ms is the lab responsiveness evidence. GitHub Pages state verified through the GitHub API the same day: status built, https enforced true, certificate approved through 2027 03 19.

## Byte weights, measured on disk

| Asset | Launch build | After this pass |
|---|---|---|
| index.html | 20,155 B | 22,819 B (more photos and form wiring) |
| styles.css | 9,976 B | about 10,300 B |
| script.js | 1,873 B | 3,642 B (live form delivery) |
| Photos served per full page view | 4 JPG, 386,690 B total in repo | 6 photos, each in 2 widths, JPG and WebP; a mobile view downloads about 150 KB of photography, a desktop view about 260 KB, all below fold images only on scroll |
| Lighthouse total transferred weight | not measured at launch | 254 KiB mobile, 196 KiB desktop, fonts included |

## Manual WCAG 2.2 AA audit, 2026 12 19

The manual audit pass beyond lab evidence, executed against the live pages (full record: PGA_WCAG_MANUAL_AUDIT_2026-12-19.md in the PGA goal files). Method: headless Chromium driven over the exact deployed files served locally, with byte identity to the live origin proven before the audit and after each fix commit; full keyboard tab walks with per stop focus measurement, skip link activation tests, heading and landmark extraction, per image alt inspection against the photographs, form validation exercised to the validation layer, computed contrast sampling (lowest sampled text pair 5.37 to 1), viewports at 390, 320 and 640 CSS px, a 1.4.12 text spacing override injection, and prefers-reduced-motion emulation with instrumented scroll calls.

Result: 49 of the 50 WCAG 2.2 Level A and AA criteria checked (4.1.1 Parsing is removed in 2.2); all 49 pass after fixes. Seven defects were found and fixed: the mobile navigation was unreachable on the privacy and 404 pages (no toggle or script; fixed aff9aa9); the focus outline computed to 1.45 to 1 inside the teal location section (light outline scoped there, 5.37 to 1; aff9aa9); form errors were generic and misstated partial errors, with no per field identification (the message now names the actual failing fields, with aria-invalid, aria-describedby and focus to the first invalid field; aff9aa9); the success confirmation was not a status region (role=status; fb0d9b9); the form script scrolled smoothly even under prefers-reduced-motion (now honors the media query; aff9aa9); the privacy page broke 320 px reflow on the unbreakable email token (overflow-wrap fix; aff9aa9); and the skip link target was not focusable (tabindex minus 1 on main, all pages; aff9aa9). Every fix was re-tested in the browser and verified live byte for byte. Not settled by this audit, recorded in the audit file: screen reader output (no assistive technology in this environment) and field performance data, which remains a field metric as noted above. On this evidence the Reliability accessibility point the sprint regrade held open is earned; the line's remaining point still waits on field data and the PGA108 SLO window.

## Sprint recheck, 2026 12 19 (afternoon)

Fresh Lighthouse run against the current deployed build (commit f217a14, served locally by the method used throughout this record; raw reports filed in the PGA goal files as PGA_LIGHTHOUSE_2026-12-19_SPRINT_MOBILE.json and PGA_LIGHTHOUSE_2026-12-19_SPRINT_DESKTOP.json): mobile Performance 99, Accessibility 100, Best Practices 96, SEO 100; LCP 1.6 s, FCP 1.5 s, CLS 0, TBT 0 ms. Desktop Performance 100, Accessibility 100, Best Practices 96, SEO 100; LCP 0.5 s, FCP 0.4 s, CLS 0, TBT 10 ms. The single Best Practices deduction remains the sandbox console network error on the font stylesheet request documented above. Same day GitHub API check: Pages status built, https enforced true, custom 404 true (new this sprint), certificate approved through 2027 03 19; the live certificate matches (expires 2027 03 19). Uptime watchdog full cycle the same afternoon: the PGA homepage check passed.

## Gear section, 2026 12 19

Seven academy gear items added to the homepage in a dedicated Gear section, with a Gear link in the main navigation and the footer, under the owner per item orders of the same day: Clinch Hoodie at $85 (Independent Trading Co. IND4000), Clinch Rash Guard at $95, Clinch Dad Hat at $45 (Yupoong 6245CM), Clinch Long Sleeve Shirt at $65 (Comfort Colors 6014), Clinch Women Leggings at $75 (using the corrected proof with the white symbol removed),, Clinch Spats at $85 (using the corrected proof with the white symbol removed, which landed during the build), and Clinch Training Shorts with no price shown (no price, blank or cost of record exists for the shorts; the corrected proof with the white symbol removed is used, and price is confirmed on inquiry).

Product images are optimized derivatives of the approved proofs (resized and, for the hat, leggings and shorts, focused crops of the same proof frames), each shipped as JPG and WebP with true width and height attributes inside fixed aspect ratio boxes with object fit cover, the same distortion proof pattern as the photo fix. No image slot can stretch.

Buy path, stated plainly: this static site has no checkout, no payment processing and no verified Printful storefront connection for Philadelphia Grappling Academy, so no item on the page is purchasable in one click and nothing on the page claims otherwise. Each card routes to the visit form on the same page as an order inquiry, with the program and class fields preset to the gear inquiry choices and the product and listed price prefilled in the message field. The academy confirms availability, shipping and the exact total personally before anything is charged. The hat carries a known one time $6.50 embroidery digitizing fee at the first embroidered order per the merch package of record; it is not charged by this site and belongs in the confirmed total for the first hat order. Closing the gap to true checkout requires a verified storefront or payment route for the academy plus a fulfilment connection, which is an owner gated setup, not part of this change.

## Site photo rebuild, 2026 12 19 (evening)

All seven site photographs replaced from the owner original frames of record (the 2026 12 15 reference set, plus one owner file from the user library for the wrestling card), after a live audit found every prior photo failing on subject, cropping or both. Build script: build_v2.py in the site audit evidence photo-fix folder. Method: measured crops from the originals, the same gray world grade as the prior pass, JPG and WebP pairs with identical dimensions.

Per slot: hero is now the standing clinch frame (04) with both athletes and faces in frame, replacing the backs to camera mats scene; the Adult BJJ card is the same frame set's demonstration band (02), an instructor in white gi pants demonstrating while students watch, replacing the head cut, backside dominated crop with a third party brand readable; the No Gi card is the live roll band of 06 with the foreground pair large and the coach seated behind them; the Wrestling card is a clean cage clinch frame from the owner library (full bodies and feet, no pipes, extinguisher or floral shorts; the source frame itself has the athletes' heads above the top edge, a photographer framing limit recorded here); the Kids card uses a room frame of students in class (08) with the honest room alt text retained, because no verified kids class photo exists in the owner library, confirmed again in this pass across the reference set and the user file library; the Coach photo is the cage instruction circle frame (07) cropped on Coach Dez facing the camera teaching seated students, replacing the headless foreground tangle; the room photo is a wider, closer band of 02 with students visible across the room.

Structural fixes: the four program cards moved from the 1105 by 453 panoramic strip (the root cause of the head and feet cropping) to a unified 3 to 2 ratio at 1000 by 667 with matching mobile files; the mobile hero defect (photo effectively invisible at phone widths: the desktop side gradient sat over the whole narrow hero and the image rendered at reduced opacity) is fixed with a vertical mobile gradient, full opacity, a flex centred hero with a 560 px minimum height at phone widths, an explicit picture element box, and a desktop object position that keeps both athletes in the cover window. Local headless Chromium renders at 390 px and 1280 px were inspected before the push: hero photo visible on mobile, all cards undistorted.

Remaining photo limits, stated plainly: every original is a 1320 px wide frame grab, so no slot gains real resolution headroom from this rebuild; the Kids slot still needs a real kids class photo from the owner, and the Coach slot still needs a real close portrait when one exists.

## Gear sale ready, 2026 12 19 (evening)

The Gear section is now sale ready under the owner order of the same evening: order inquiries are removed and every priced item carries a real Buy button to a verified live Stripe Payment Link. The links were created in the Stripe Dashboard on the Vybe Social live account and each was opened and verified in live checkout before wiring, with the correct product name and price, a Size dropdown, United States shipping address and phone collection, and automatic tax on.

Payment links of record: Clinch Hoodie $85, https://buy.stripe.com/fZu00k1A87v7fvX774d3i01 · Clinch Rash Guard $95, https://buy.stripe.com/dRmeVe7Yw16J3Nfdvsd3i02 · Clinch Dad Hat $45, https://buy.stripe.com/6oU9AUa6E5mZgA1bnkd3i03 · Clinch Long Sleeve Shirt $65, https://buy.stripe.com/5kQeVefqYaHj5Vndvsd3i04 · Clinch Women Leggings $75, https://buy.stripe.com/cNifZiemU3eR5Vnbnkd3i05 · Clinch Spats $85, https://buy.stripe.com/aFa7sM0w4aHj2Jb2QOd3i06

Changes in this pass: the six inquiry buttons became Buy buttons opening the Stripe links in a new tab; the section lede and the gear FAQ now carry accurate sale copy (secure checkout through Stripe, sizes selected at checkout, gear made to order and shipped to the buyer, fulfilled by Printful relay); the gear choices were removed from the visit form and the gear form wiring was removed from the site script; Clinch Training Shorts, which has no price of record and no Stripe link, now reads Coming Soon with no buy or inquiry action. Prices, product names and gear images are unchanged, and the seven site photos and their CSS are untouched. Live verification after the push is recorded in QA_PASS.md.

## Article 13 Workstream 1 recheck, 2026 12 20

Fresh Lighthouse pair on the current deployed build (repo HEAD bd958e5; live index.html, privacy.html, styles.css, script.js and 404.html all proven byte identical to the repo before the run), served locally by the method used throughout this record, Chrome Headless Shell 159. Raw reports filed in the PGA goal files as PGA_LIGHTHOUSE_2026-12-20_A13_MOBILE.json, PGA_LIGHTHOUSE_2026-12-20_A13_MOBILE_RERUN.json and PGA_LIGHTHOUSE_2026-12-20_A13_DESKTOP.json.

Mobile: Accessibility 100, Best Practices 96, SEO 100 in both runs; LCP 1.6 s and 1.7 s, FCP 1.6 s and 1.5 s, CLS 0 in both runs, matching the filed 2026 12 19 evidence. Performance scored 63 then 72 with TBT 4,230 ms then 1,540 ms: the two runs minutes apart moved 9 points on TBT alone while every rendering metric held, because this cell was under unrelated load during the window (load average 11 to 16 on a 1.5 CPU cell, unrelated ffmpeg jobs visible in the process table). The Performance lab figure from this window is therefore recorded as environment contaminated, not as a page regression; no page property that Lighthouse measures changed in a way that explains a TBT swing of that size, and the page's own script is unchanged in weight class. Desktop: Performance 98, Accessibility 100, Best Practices 96, SEO 100; LCP 0.5 s, FCP 0.5 s, CLS 0, TBT 120 ms, the same contention signature at lower amplitude. The single Best Practices deduction in all runs remains errors in console, the sandbox font stylesheet network artifact documented above. A clean cell rerun is the named follow up to re-baseline the Performance lab number; the WCAG manual audit state (49 criteria PASS, 2026 12 19) is untouched by anything found in this pass.

## Clean cell rerun attempt, 2026 12 20 (evening)

The named follow up was attempted the same evening, twice, by the method used throughout this record (Lighthouse 13.9.1, Chrome Headless Shell 159, the deployed build served on localhost; the live files were first proven byte identical to repo HEAD, index, privacy and 404 by direct fetch, styles and script under assets). A direct Lighthouse run against the live origin was attempted first and failed with net::ERR_TUNNEL_CONNECTION_FAILED: this sandbox's Chrome cannot reach the live origin, the same limitation recorded in earlier passes, so the localhost method stands. Raw reports filed in the PGA goal files as PGA_LIGHTHOUSE_2026-12-20_RERUN_MOBILE.json and PGA_LIGHTHOUSE_2026-12-20_RERUN_DESKTOP.json (the second attempt's pair; the first attempt's mobile run was overwritten by it).

The cell never actually went quiet. Load readings across the window: 4.77, 3.18 and 3.00 on the one minute average while preparing, then 15.95 and 19.62 as unrelated jobs piled in (two ffmpeg encodes and an apktool build, all visible in the process table), and 1.58 and 1.18 on the one minute average during the second attempt's runs, with the five minute average still at 7.92 and 6.66 and one ffmpeg encode saturating a core throughout. On a 1.5 CPU cell that is not a clean cell.

First attempt (mobile only, one minute load 19.62 during the run): Performance 66, Accessibility 100, Best Practices 96, SEO 100; LCP 1.7 s, FCP 1.6 s, CLS 0, TBT 3,530 ms. Second attempt (the filed pair, one minute load 1.58 mobile and 1.18 desktop): mobile Performance 72, Accessibility 100, Best Practices 96, SEO 100; LCP 1.8 s, FCP 1.6 s, CLS 0, TBT 1,540 ms. Desktop Performance 74, Accessibility 100, Best Practices 96, SEO 100; LCP 0.5 s, FCP 0.4 s, CLS 0, TBT 560 ms.

Every rendering metric again held at the filed baseline (LCP 1.6 to 1.8 s mobile and 0.5 s desktop, CLS 0, Accessibility 100, SEO 100, Best Practices 96 with the same single sandbox font artifact), and Total Blocking Time again absorbed the contention: 1,540 ms mobile is the identical figure to the afternoon's second run under load, and this page ships a 3.6 KB deferred script, so blocking time of that size is not a page property. Verdict: the Performance lab number is still environment contaminated and is NOT re-baselined by these runs. The clean cell rerun follow up stays open, to be run when the cell is genuinely idle (five minute load near zero and no unrelated encode or build jobs in the process table).
