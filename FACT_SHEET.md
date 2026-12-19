# Verified Fact Sheet: Philadelphia Grappling Academy Website

Built 2026 12 19 under the owner correction that Philadelphia Grappling Academy is a standalone brand with its own independent website, separate from placeofpeacebjj.com. Every claim on the page traces to a source below. Anything not verified is listed as an open fact and does not appear on the page.

## Identity and positioning

| Claim used on the page | Source |
|---|---|
| The academy name is Philadelphia Grappling Academy | Owner order 2026 12 19; name packet at ~/workspace/philadelphia-grappling-academy-name/ |
| The domain is philadelphiagrapplingacademy.com, registered 2026 12 19 for a 3 year term, expiring 2029 12 19 | Porkbun purchase confirmed in the parent conversation, Order ID 13104039 |
| Philadelphia Grappling Academy is a new, standalone academy in Philadelphia | Owner correction 2026 12 19 (governing instruction for this build) |
| Programs are Brazilian jiu jitsu, no gi grappling, and wrestling, for kids and adults, beginners welcome | The academy's own prepared profile copy, ~/workspace/philadelphia-grappling-academy-name/PROFILE_COPY.md |
| Brand lines used: Technique first. Community always. Nobody gets better alone. | PROFILE_COPY.md, first post and bio copy prepared for this name |

## Founder facts (about the man, used as this academy's founder story)

| Claim used on the page | Source |
|---|---|
| Founder and head instructor is Desmond McDonald, known as Coach Dez | ~/MEMORY.md; live site source identifies Desmond McDonald as head coach and BJJ instructor for the Philadelphia classes |
| He is a Brazilian jiu jitsu black belt | ~/MEMORY.md (black belt, teaching since 2015) |
| He has taught since 2015 | ~/MEMORY.md; ~/memory/topics/academy-commerce-and-sites.md |
| He founded his first academy in 2018 | ~/MEMORY.md (founded Place of Peace BJJ in 2018). The page states the year only and does not present that academy as this site's parent, location, or brand |
| Every Philadelphia class is taught by Coach Dez | Live site source (schedule page copy: head coach Desmond McDonald teaches Brazilian jiu jitsu at Philadelphia Striking Academy) and weekly schedule data naming his PSA classes |

## Schedule (presented as Philadelphia Grappling Academy's own Philadelphia class schedule)

Source: the verified weekly schedule data and schedule page copy in the working source of his current Philadelphia class listing (~/workspace/psa-placeofpeace-update/code/data_weekly-schedule.ts and pages_schedule.tsx), cross checked against ~/memory/topics/academy-commerce-and-sites.md, which records the same grid.

| Day | Kids | Adults |
|---|---|---|
| Monday | 6:00 PM Kids BJJ | 7:00 PM Adult BJJ |
| Wednesday | 6:00 PM Kids BJJ | 7:00 PM Adult BJJ |
| Friday | 6:00 PM Kids BJJ | 7:00 PM Adult BJJ |
| Saturday | None listed | 12:00 PM Adult BJJ |

No Tuesday, Thursday, or Sunday classes are listed, matching both sources. Class end times are not published in the sources, so the page lists start times only.

## Location

| Claim used on the page | Source |
|---|---|
| Philadelphia classes train at Philadelphia Striking Academy in Manayunk, Philadelphia | Schedule data and schedule page copy (sources above); PROFILE_COPY.md names PSA as the teaching location |
| Address: 3901B Main St, Suite B102, Philadelphia, PA 19127 (also listed at 3901A Main St) | Schedule data PSA_LOCATION record; topic file academy-commerce-and-sites.md |
| Location phone: (215) 980 8400 | The same PSA location record in his site source and the topic file. The page labels it as the phone for the training location |
| Philadelphia Striking Academy is an independent gym that hosts these classes; the page does not claim ownership of, merger with, or endorsement by PSA | PROFILE_COPY.md branding rule for this name; schedule page copy describing PSA as its own martial arts gym |

## Photography

All photography is his own real academy material. No stock, no generated people.

| File on the site | Origin |
|---|---|
| assets/img/hero-mats.jpg (plus 700 and 1114 wide JPG and WebP variants) | The approved Philadelphia class photo already published for his Philadelphia classes (public/brand/psa-philadelphia.jpg in his site source). Used in the hero and, as a room shot, on the Kids BJJ card |
| assets/img/instruction-*.jpg and .webp | His reference photo 07_cage_instruction_circle.jpg, 2026 12 15, cropped on the right to remove the 2/8 and mute screenshot badges. Adult BJJ card: Coach Dez addressing seated students |
| assets/img/live-training.jpg (plus variants) | His reference photo 03_mats_live_rolls.jpg, 2026 12 15, cropped to remove screenshot interface elements. No Gi card |
| assets/img/wrestling-*.jpg and .webp | His reference photo 04_clinch_instruction.jpg, 2026 12 15, cropped on the right and bottom to remove the mute screenshot badge. Wrestling card: two partners working from the clinch |
| assets/img/coach-teaching.jpg (plus coach-* variants) | His reference photo 06_desmond_coaching_mats.jpg, 2026 12 15. The launch build left a 1/8 screenshot badge in the top right corner; the elevation pass cropped the right 13 percent to remove it, verified visually |
| assets/img/room-*.jpg and .webp | His reference photo 08_wide_mats.jpg, 2026 12 15, cropped on the right to remove the speaker screenshot badge. Location section: the mat room between rounds |

Elevation pass photo decisions, 2026 12 19: the remaining siblings in reference_photos_2026-12-15 were reviewed and not used. 01_cage_grappling.jpg and 05_mixed_striking_grappling.jpg carry screenshot badges in opposing corners that cannot be cropped without cutting the subjects, and 05 also shows striking training, which this grappling academy's page does not present. No verified photo of a kids class exists in the library, so the Kids BJJ card shows the training room and its alt text says exactly that; it does not claim to depict a kids class. The former class-instruction.jpg (a near duplicate of the hero photo) was removed from the site.

Photo fix, 2026 12 19 (owner order: fix the stretched training photo, remove third party wall branding, raise source quality): every photograph was rebuilt again from the same originals, this time with grid measured crops that exclude the host gym's wall sign entirely, because the owner ruled that Philadelphia Striking Academy branding does not appear in this academy's photography. Frame 07 is retired from the site: its subjects' heads all sit inside the band where the host gym's banner shows through the cage fence, so no clean crop of it exists. New assignments: hero and Kids card from frame 02 (the band below the wall sign, grid measured to end at y 318, crops start at y 325 and y 330); Adult BJJ card from frame 06 (band left of and below the sign); No Gi card from frame 03 (left band, sign logo measured to start at x 695, crop ends at x 668); Wrestling card from frame 04 (right crop, sign text measured to end at x 495, crop starts at x 520); Coach section from frame 01 (Coach Dez seated overseeing a live roll inside the cage; the 8/8 pill and speaker icon measured at x 1155 and beyond, crop ends at x 1030); Location photo from frame 08 (center crop, wall sign measured to start at x 1055, crop ends at x 1015). Two alt texts were corrected to describe the new photos exactly (Adult BJJ card and Coach section). The stretch itself was a rendering defect, not a file defect: the location image slot carried no aspect ratio and no object fit, so browsers that honor the height attribute squeezed the landscape file into a tall box (measured live at about 0.59 to 1, a 2.7 times vertical stretch). The slot now has a fixed aspect ratio wrapper with object fit cover, the program card and coach images are absolute filled with object fit cover, and a global height auto rule covers every other image. Full evidence: PGA_SITE_PHOTO_FIX_2026-12-19.md in the PGA goal files and the photo fix folder in the audit evidence directory.

## Brand system

THE CLINCH, the owner's own supplied artwork: two figures locked in a clinch forming the crossed mark, with the full name Philadelphia Grappling Academy accompanying the symbol. Palette: Ink #141B23, Chalk #F5F3EE, Schuylkill blue #275878, River mist #C7DCE4. Type: Archivo Black headlines, tracked Montserrat support. No Place of Peace lockup, seal, or branding is used as this site's brand.

Correction, 2026 12 19 (audit fix pass): this section previously described the Place of Peace logo system (cream #FCEADC, obsidian #0B0B0F, deep teal #0C6B6B, master hand symbol), which is not this academy's identity, and the deployed site at that time rendered its headlines in Montserrat alone because the stylesheet never loaded Archivo Black. The Clinch rollout had set the palette and symbol; the audit fix pass (commit e3e4379) loaded Archivo Black and set the headlines, header wordmark, pillar numerals, and footer name in it, verified in the rendered page (document.fonts check: Archivo Black loaded, computed family on the H1).

## Open facts (deliberately NOT on the page)

1. Membership prices for Philadelphia Grappling Academy: none exist on file for this name. The page gives no prices and routes cost questions to the free class visit and an in person conversation. Prices recorded for other operations were not imported.
2. A street address owned by Philadelphia Grappling Academy itself: none exists. Classes train at the PSA address above, which is published as the training location only.
3. A phone number belonging to Philadelphia Grappling Academy itself: none exists. The page shows the training location phone with attribution. The one academy email address, train@philadelphiagrapplingacademy.com, exists only as the form delivery destination over Porkbun forwarding (see FORM_DELIVERY.md) and is not published on the page.
4. Form delivery: connected in the elevation pass, 2026 12 19. The form posts to train@philadelphiagrapplingacademy.com through the FormSubmit address endpoint, and the domain's free Porkbun email forwarding carries that address to his Gmail. Full route, testing evidence, and the single remaining activation step are documented in FORM_DELIVERY.md. The page copy no longer says submissions do not transmit.
5. Testimonials, reviews, student counts, competition results, and belt lineage for this name: none exist, none are shown.
6. The Pennsylvania fictitious name filing for this name is in progress, not complete. The page makes no claim about filing status.
7. Class end times and holiday closures: not in any source, not shown.
8. YouTube: the channel handle was renamed by the owner to @philadelphiagrapplingacademy after the launch build. The footer link and the structured data sameAs were updated to the full handle in the elevation pass.
