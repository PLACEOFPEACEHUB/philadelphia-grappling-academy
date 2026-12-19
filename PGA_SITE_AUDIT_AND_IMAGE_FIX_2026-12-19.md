# Site Audit and Image Fix: Philadelphia Grappling Academy

Owner order, 2026 12 19: "Philadelphiagrapplingacademy.com is not looking or feeling like it should. It needs to be better do an audit see what I mean also fix every image correctly and must be perfect imagery."

Executed the same day. Deployed in commit e3e4379 on top of the Clinch rollout (76f9e63), plus a records correction commit. Live verified over HTTPS on the custom domain after deployment. This lane rules nothing for the board; these are the lane's audit findings and evidence for the auditor.

## Reconciliation

The repo was clean and in sync with origin at 76f9e63 before any edit. The identity of record was read from ~/workspace/philadelphia-grappling-academy-clinch-identity/ (THE CLINCH, Ink #141B23, Chalk #F5F3EE, Schuylkill blue #275878, River mist #C7DCE4) and was not redesigned. Every fix below works inside that system.

## What the owner was seeing: the audit findings

The site was structurally sound (the elevation pass had earned real Lighthouse scores: Performance 99 mobile / 100 desktop, Accessibility 100, SEO 100, CLS 0). The look and feel failed on the brand layer and the photography layer:

- **D1. The headlines were set in the wrong typeface.** The brand system specifies Archivo Black headlines with tracked Montserrat support. The deployed stylesheet loaded Montserrat only, and every headline, the header wordmark, and the footer name rendered in Montserrat ExtraBold: rounded, generic, nothing like the identity. PERF.md and FACT_SHEET.md both claimed Archivo Black was in use; it was not loaded anywhere in the code. Verified by reading the served CSS and the rendered page.
- **D2. Screenshot interface badges were baked into live photos.** The source frames are phone screenshots of video. Measured on the site masters: the No Gi card master carried the full left and right black pillar bars (45px and 46px); the Adult BJJ, Coach, and Location photos each carried a leftover left pillar bar (43px, 32px, 45px). The underlying originals also carry carousel position pills ("6/8", "2/8", "1/8") and speaker or mute icons at the right corners; the previous crops removed some and missed others, and any taller crop re-exposed them.
- **D3. One fixed crop height for every photo.** All program cards forced every image into a 230px tall box with object-fit cover and no focal control, so each photo was cropped by accident: subjects cut at different places per breakpoint, and the same image framed differently on desktop and mobile with no deliberate composition at either.
- **D4. Dark, heavy, inconsistent photography.** All photos are video frame grabs with a strong teal cast and low mean luminance (83 to 120 of 255 across the set), sitting against a bright Chalk layout. Nothing in the set had been graded as a set.
- **D5. The hero repeated as the Kids card.** The Kids BJJ card showed the hero photo again on the same page (documented in FACT_SHEET.md: no verified photo of a kids class exists in the library; the unused siblings 01 and 05 carry badges in opposing corners, and 02 is the same scene as the hero with badges). The repetition was visible and cheapened both slots.
- **D6. Dead hover states.** The CSS variable --teal-bright was set to the identical value as --teal (#275878), so every button hover and focus tint in the system changed nothing.
- **D7. A srcset descriptor that did not match its file.** The Location photo was named and described as 1180w; the file is 1161px wide.
- **D8. Mobile hero framing was accidental.** On phones the landscape hero was center cropped by the browser, cutting the people at the frame edges (see the before captures).
- **D9. The site's own records misstated the brand.** FACT_SHEET.md's brand section described the Place of Peace logo system (cream #FCEADC, obsidian #0B0B0F, deep teal #0C6B6B, the master hand) as this site's brand. Corrected in FACT_SHEET.md and PERF.md with dated correction notes.

## Audit scores (lane assessment, Article 16 categories that apply)

| Category | Max | Before | After | Basis |
|---|---|---|---|---|
| Visual | 15 | 8 | 13 | Wrong display face, barred and badge bearing photos, ungraded dark set, duplicated hero image. After: identity typeface live, every photo rebuilt and graded, deliberate crops. Held back by the source ceilings named below. |
| UX | 15 | 12 | 14 | Dead hover and focus tint (D6). After: a real brighter Schuylkill tint (#35719B) drives hovers and focus. |
| Mobile | 10 | 6 | 9 | Accidental center crops at phone widths (D3, D8). After: dedicated mobile crops for the hero and all four cards. Held back by the 540px mobile hero source width. |
| Performance | 10 | 9 | 9 | Strong base (PERF.md). Descriptor corrected (D7); WebP and JPG pairs at every slot; total photo payload per view roughly unchanged. Hero source ceiling stands. |
| Content / SEO / E-E-A-T | 10 | 9 | 9 | Copy and facts were already verified and honest; the Kids card limitation stands, now with a distinct crop and its truthful alt text unchanged. |

## Per image inventory and disposition

Sources: the owner's originals in ~/workspace/psa-placeofpeace-update/reference_photos_2026-12-15/ (1320px wide frames) and public/brand/psa-philadelphia.jpg for the hero. Every photo was rebuilt from its original: pillar bars and badge regions cropped out by measurement, one consistent grade applied to the whole set (gray world white balance blended 55 percent toward neutral, brightness 1.05, contrast 1.07, saturation 1.07, unsharp mask on resize), then hand placed focal crops cut at the exact displayed ratios, exported as JPG (progressive, q82) and WebP (q82) pairs. Bar scan on every output: zero black bars on all four sides of all twelve masters. Corner inspection of all twelve masters (48 corners tiled and read): zero screenshot badges anywhere. Mean luminance rose across the set (for example the No Gi master 114 to 132, the Coach master 112 to 136, the room 120 to 132).

| Slot | Before (file, intrinsic, defect) | After (files, intrinsic) | Displayed at | Treatment |
|---|---|---|---|---|
| Hero, desktop | hero-mats.jpg and 1114 variant, 1114x676, ungraded, teal cast | hero-mats-1114 and hero-mats-700, JPG and WebP, 1114x676 and 700x424 | Full bleed, up to 1440px wide in audit captures | Graded. Source ceiling named below. |
| Hero, mobile | Same landscape file, browser center cropped, subjects cut | hero-mats-m-540, JPG and WebP, 540x676 (4:5) | Phone hero, about 390px wide | Deliberate portrait focal crop on the rolling pair, served by a max width 680px picture source. |
| Adult BJJ card | instruction-1100, 1100x664, 43px left pillar bar in the master, accidental crop | instruction-card-1105 (1105x453, 2.44:1) and instruction-card-m-800 (800x533, 3:2), JPG and WebP | 560px card column desktop; full width mobile | Rebuilt from original 07 with bars and both right side badges (pill at about x1170, mute at about x1160) excluded by the crop; focal band raised so the coach's head is no longer cut. |
| No Gi card | live-training.jpg, 1320x435, both pillar bars (45px and 46px) inside the master; badge remnants at the right corners | live-training-card-1105 (1105x453) and live-training-card-m-800 (800x533), JPG and WebP | Same card slots | Rebuilt from original 03; frame cut at x1150 so the "6/8" pill (x about 1160) and speaker icon (x about 1175) are outside the frame in every crop. |
| Wrestling card | wrestling-1100, 1100x612, accidental crop, mute icon fragment at the bottom right corner of the pano band | wrestling-card-1120 (1120x459) and wrestling-card-m-800 (800x533), JPG and WebP | Same card slots | Rebuilt from original 04; frame cut at x1250 and the pano band set above the mute icon (y about 548); mobile crop ends at x1141, clear of it. |
| Kids BJJ card | The hero photo repeated full frame | kids-card-1114 (1114x457) and kids-card-m-800 (800x533), JPG and WebP | Same card slots | A distinct, tighter focal crop of the training room photo, no longer the hero's framing. The underlying limitation stands and is named below; the alt text still says exactly what the photo shows. |
| Coach section | coach-teaching.jpg, 1124x554, 32px left pillar bar in the master | coach-1038 (1038x692, 3:2) and coach-720 (720x480), JPG and WebP | About 640px column desktop; full width mobile | Rebuilt from original 06 with bars and both right side badges excluded (crop at x1140); the media box now carries a fixed 3:2 aspect ratio so the crop is the designed one at every width. |
| Location photo | room-1180, actually 1161x689, 45px left pillar bar, srcset said 1180w | room-1075 (1075x689) and room-700 (700x448), JPG and WebP | Up to 1136px wide | Rebuilt from original 08; right crop at x1120 excludes the speaker icon (x about 1125); name and descriptors now state the true widths. |
| Share image | clinch-og.jpg, 1200x630 | Unchanged | Social shares | The owner's Clinch lockup on Ink. Correct as issued; brand artwork is never redrawn by this lane. |
| Symbol, favicons, touch icon | Clinch system files | Unchanged | Header, footer, browser chrome | Owner's artwork, untouched. |

Stale files removed from the repo: the barred masters and their variants (instruction-640/1100, live-training.jpg and 640/1100, wrestling-640/1100, coach-teaching.jpg, coach-640/1000, room-1180, hero-mats.jpg). Nothing on the page references them; the old URLs return 404, verified live.

## Look and feel repairs beyond the images

- Archivo Black loaded in the font stylesheet and applied to H1 and H2, the header wordmark, the pillar numerals, and the footer name; Montserrat remains the support face. Headline sizes rebalanced for the wider face (H1 clamp 1.85 to 3.35rem, H2 clamp 1.45 to 2.25rem). Verified in the rendered page by a DOM probe: document.fonts status loaded, check for Archivo Black true, computed H1 family "Archivo Black", weight 400. A font comparison capture (Archivo Black against Montserrat ExtraBold at display size) is in the evidence folder.
- --teal-bright is now #35719B, a brighter step of Schuylkill blue, so hovers and focus tints visibly respond.
- Program card media boxes carry the baked crop ratios (1105/453 desktop, 800/533 at 900px and under) with object-fit cover as a safety only; the browser no longer chooses any crop.
- No copy, facts, prices, or claims were changed. No content was fabricated. The Clinch artwork was not touched.

## Verification

- Local: the exact production files served locally and captured at 1440x900, 1440 full page, 390x844, and 390 full page; every section inspected in the captures (hero, intro, all four cards, pillars, schedule, coach, location, questions, form, footer).
- Live: commit e3e4379 pushed to main; GitHub Pages served the new HTML over HTTPS (Archivo Black reference and the new image set present in the served page). All fourteen new photo files return HTTP 200 with byte sizes identical to the processed outputs. The removed files return 404. Live captures at desktop and mobile widths were taken from the real domain and inspected: the new typeface, the portrait mobile hero, the tall mobile card crops, and the badge free photography all render as designed.
- Captures: ~/workspace/philadelphia-grappling-academy-site-audit-evidence/2026-12-19/after/ holds the live after captures (desktop and mobile, viewport and full page). The before captures were taken and inspected during the audit (same four views, live domain, pre fix build); the /tmp working copies were lost in a virtual machine service restart mid task, and the pre fix state remains fully recoverable from git commit 76f9e63. The processed master outputs are the files now in assets/img.

## Named gaps (not faked, not substituted)

1. **No verified photo of a kids class exists in the owner's library.** The Kids card therefore shows the training room, in a crop distinct from the hero, with alt text that says so. The unused originals do not solve it: 01 and 05 carry screenshot badges in opposing corners over their subjects, 05 also shows striking, and 02 is the hero's own scene with badges. A real kids class photo, supplied by the owner, is the only route to a perfect Kids card.
2. **The hero source is 1114px wide.** On wide desktop displays the browser upscales it roughly 1.3 to 1.7 times. The grade and framing are now correct, but true high resolution hero imagery needs a higher resolution original, which does not exist in the library.
3. **Every photo is a 720p class video frame grab at source.** Crops, bars, badges, and grade are fixed; the underlying sharpness ceiling of a frame grab stands. The mobile hero crop is 540px wide for the same reason and upscales on high density phone screens.
4. **The form's FormSubmit activation tap remains the owner's**, as recorded in FORM_DELIVERY.md; it is outside this order and untouched.

## Files changed

index.html (font stylesheet, hero picture with mobile source, four card pictures, coach and room pictures, true width and height attributes throughout), assets/styles.css (Archivo Black headline system, rebalanced headline sizes, card and coach aspect ratio boxes, live hover tint), assets/img (twelve rebuilt photo masters in JPG and WebP pairs, stale barred files removed), FACT_SHEET.md and PERF.md (dated brand and font corrections).
