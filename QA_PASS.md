# Visual QA Pass: Philadelphia Grappling Academy

Elevation pass, 2026 12 19. The launch build had no screenshot level QA. This pass rendered the real page in a real browser and inspected it at desktop and mobile widths.

## Method

- Headless Chrome 159 (downloaded for this pass) rendering the exact production files served locally, then re-verified against the live custom domain after deployment.
- Viewports: desktop 1280 by 800 and mobile 390 by 844, above the fold and full page captures, plus targeted section captures (programs, coach, location, form) after a full scroll through, and a scripted image load audit confirming every image on the page completes with nonzero natural size.
- The mobile navigation was opened and closed by script and screenshotted in both states.

## Defects found in the launch build, and the fix for each

1. Screenshot badge baked into a live photo. The coach teaching photo (used in the Coach section and the Wrestling card) still carried a "1/8" screenshot interface badge in its top right corner, despite the launch build's crop note. Fix: cropped the right 13 percent of the photo, verified badge free in the processed file and in the rendered page.
2. Duplicate and mismatched program card photos. The Adult BJJ card used a near duplicate of the hero photo, and the Wrestling card used the coach photo, so two photos carried four slots. Fix: two further verified photos from the same 2026 12 15 Philadelphia set were processed (instruction circle for Adult BJJ, clinch work for Wrestling), so every card now shows its own real moment. See FACT_SHEET.md.
3. Alt text that misdescribed a photo. The Kids BJJ card showed the adult training room photo with alt text claiming it depicted a kids class. No verified kids class photo exists in the library. Fix: the alt now reads "The Philadelphia training room during a class", which is what the photo shows, and the limitation is recorded in FACT_SHEET.md.
4. Color contrast failure. Lighthouse's accessibility audit failed one element: the eyebrow label over dark sections (teal bright #128080 on obsidian, about 4.1 to 1 at small size). Fix: the dark section eyebrow color is now #3AA7A7, about 6.8 to 1. Re-run: accessibility 100 on mobile and desktop.
5. Submit button font. The .btn style never set a font family, so the form's real button element rendered in the browser's default button font instead of Montserrat. Fix: font family inherit on .btn.
6. Small tap target. The mobile Menu toggle measured about 40 pixels tall. Fix: padding raised and a 44 pixel minimum height set. The open mobile menu was screenshotted: links stack cleanly with generous spacing.
7. No visible focus style. Links, buttons, summaries, and fields had no focus indicator beyond the fields' border change. Fix: a 3 pixel focus visible outline in the system teal across interactive elements.
8. Footer link tap height. Footer links were about 26 pixels tall. Fix: vertical padding added, now about 34 pixels with spacing.
9. Stale YouTube handle. The footer link and structured data still pointed at the old @phillygrapplingacademy handle after the owner's rename. Fix: both now point at @philadelphiagrapplingacademy.

## Checked and clean

- No horizontal overflow at 1280 or 390 pixels (script measured: scroll width equals client width at both).
- Every image loads (script audit after full scroll: all complete, all with real natural sizes). Two early captures showed blank coach and location images; diagnosis proved that was the full page screenshot racing lazy loading, not a page defect: with a normal scroll both images load, and section captures show them rendered.
- Schedule table, FAQ accordions, pillars, and footer all render as designed at both widths. The mobile Saturday schedule row is tight but legible.
- Console: the only errors seen in this sandbox are this environment's network resetting the Google Fonts stylesheet request. The same URL returns 200 from this machine by direct request, and the fonts render in the captures. It is a sandbox network artifact, not a page error.

## What remains outside this pass

- One visual pass on the owner's own phone against the live domain is still worth doing for final certainty, because this sandbox's network path to external services is unreliable. Nothing in the captures suggests a defect waiting there; the layout is verified at the two standard widths in a real Chrome.

## Gear section QA, 2026 12 19

- Every gear image derivative was inspected at full size after processing: the hat crop keeps the full hat and its embroidered symbol in frame, the leggings crop keeps the full garment from waistband to ankle, and the shorts crop keeps the full shorts panel. The corrected leggings, spats and shorts proofs were inspected before use: no white symbol anywhere on any of the three garments, the tonal Clinch repeat runs unbroken.
- Distortion guard: each gear image sits in a fixed aspect ratio box whose ratio equals the shipped file ratio, with object fit cover and true width and height attributes, so no slot can stretch an image.
- Copy check: the full Gear section and the new FAQ entry were machine scanned for hyphen and dash punctuation in visible copy; none present. Prices on the page match the merch package proposals the owner approved per item ($85, $95, $45, $65, $75); the shorts show no price because none exists of record.
- Form wiring: the gear inquiry buttons preset the visit form program field to the gear inquiry choice and the class field to the gear inquiry only choice, and prefill the message with the product name and listed price; the form script subject switches to a gear inquiry subject for those submissions. Script syntax verified with node check.
- Honesty check: no checkout or buy button language anywhere in the section; every card action is labelled as an order inquiry and the section text states that no payment is taken on this site.

## Gear sale ready QA, 2026 12 19 (evening)

- Buy buttons: the live Gear section carries exactly six Buy buttons, and each live href is byte identical to the verified Stripe Payment Link of record for its item (hoodie, rash guard, dad hat, long sleeve, women leggings, spats, in the order recorded in PERF.md).
- Shorts: the live Clinch Training Shorts card reads Coming Soon and contains no link or button of any kind.
- Inquiry removal: the live homepage contains zero occurrences of the word inquiry in any case, and no order inquiry button, form choice or script wiring remains in the shipped source.
- Images: gear image files, ratios and attributes are unchanged by this pass, so the distortion guard from the Gear section QA above stands; the seven rebuilt site photos are untouched.
- Copy: the new section lede and gear FAQ answer were scanned for hyphen and dash punctuation in visible copy; none present.
