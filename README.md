# Madime

A responsive, static wedding invitation for Shathin and Madhuri, based on the Home canvas of the [Regular Guest Framer project](https://framer.com/projects/Regular-Guest--yMN4LpreDU68acYoRoIC-91ljt). Artwork and fonts are served locally.

Open `index.html` directly, or run `python3 -m http.server 8000 --bind 127.0.0.1` from the repository root and visit <http://127.0.0.1:8000>.

Edit event details and Google Calendar links in `index.html`. Update the individual and combined calendar downloads in `assets/` when event dates, times, or venues change. The Pooje is an all-day placeholder until its time is confirmed. The countdown reads the timestamp on the closing section’s time element.

## Invitation TODO

- [ ] Fix the “Celebrate with us” scroll animation. Keep the title visible when its box reaches the centre of the screen and correct where it stops scrolling.
- [ ] Regenerate the background artwork as scalable SVG where practical. Blend adjoining sections so the background has no visible cuts, including the transition shown in screenshot 1.
  - [ ] Use a simple white background throughout the invitation with a single [backdrop](assets/backdrop.webp) running the full length of the page. Check that the decorative borders align continuously from top to bottom. Once that is in place, revisit where individual sections might benefit from their own background artwork.
  - [ ] Recreate the shared artwork in [backdrop.webp](assets/backdrop.webp) and [temple.webp](assets/temple.webp) as reusable SVG assets for the top arch, side pillars, flowers, foliage, bells, garlands, and horizontal divider. Assemble the full-length backdrop from those assets so each element can also be placed independently.
  - [ ] Use the same SVG components for the story and reception frames wherever the motifs match. [frame.webp](assets/frame.webp) has its own bell and garland layout over a red patterned field. Keep any elements specific to that layout separate where they are needed.
  - [ ] Decide whether to rebuild the lower story and reception frame in [archway.webp](assets/archway.webp) from the reusable SVG pieces. After the continuous backdrop is in place, compare both frame layers with the published design at phone width and decide which sections still need their own background artwork.
  - [ ] Check whether the existing [closing arch](assets/arch.svg), [ornamental divider](assets/divider.svg), and [lamp](assets/lamp.svg) fit the updated artwork. Review the unused [surround](assets/surround.svg), [stage](assets/stage.svg), [mantap](assets/mantap.svg), [door](assets/door.webp), and [story background](assets/story.webp) for possible reuse.
- [ ] Regenerate the human caricatures using reference photos of Shathin and Madhuri to improve the likenesses.
  - [ ] Select reference photos and agree on the illustration style and poses. Review the additional wedding illustration from the published phone design and both garlanding poses as part of the set.
- [ ] Refine text alignment and sizing throughout the invitation for phone screens.
- [ ] Add programme details, including the venue and location for each event, once confirmed.
- [x] Rename “Vivah” to “Wedding” in the wedding calendar download (`assets/wedding.ics`).
- [ ] Recheck the “Get them married” illustrations after regeneration. Prevent the overlapping figures shown in screenshot 2, including during the state change.
- [ ] Blend the leading edge of the Post Madime reception section into the surrounding artwork. Check against the hard cut in screenshot 3.
- [ ] Show the invitation on phones only. On other devices, display a simple message such as “Designed for mobile. Please open this invitation on your phone.”
- [ ] Replace “Tap the windows to meet us” with a subtle jiggle that cues guests to tap the windows. Respect reduced-motion preferences.
- [ ] Bring the two windows closer together on phone screens.
- [ ] Redesign the closed window and both portrait reveals using Mangalorean Guthu Mane woodwork as a reference. Explore a rectangular dark-wood frame, paired shutters, and restrained carved trim. Use one shared SVG window frame for both reveals and keep the portraits as separate artwork.
  - References for proportions, shutters, and carving. [Kodialguthu house photo tour](https://thekeybunch.com/kodialguthu-mangalore/), [Pilikula Guthu Mane courtyard](https://commons.wikimedia.org/wiki/File:Pilikula_Heritage_Village_05.jpg), [Coastal Heritage Collective woodwork gallery](https://www.coastalheritagecollective.com/walks/guthu-mane-tour).
- [ ] Make “Yayyyyy” reversible. A second tap should restore the original “Get them married” state.
- [ ] Choose a background music track for the invitation.
- [ ] Add a preview image when the invitation link is shared. Choose the composition and wording, featuring caricatures of the bride and groom and a short line with the wedding and reception dates.

### Published phone design · 7 December 2026

- [ ] Update the opening sequence to include “Helloooo!” and the “on” lead-in to the date. Check their placement against the pinned doorway as it scrolls.
- [ ] Add the “from two souls…” beat to the carved-window scene. Compare the updated frame layers and their timing on a phone, alongside the existing window-spacing and tap-cue tasks.
- [ ] Revise the family-to-wedding transition. Introduce the family with “Come, make our day beautiful”, carry “and join us at our big day of” into the ceremony, and show Shathin and Madhuri’s names there. Check the additional wedding illustration and revised reception frame layers against the phone preview.
- [x] Publish the wedding, Sathyanarayana Pooje, and reception details with maps, Google Calendar links, and a combined calendar download.
- [ ] Confirm the Sathyanarayana Pooje start time and update its calendar entries.

Compare each change with the [published invitation](https://regular-guest-008419.framer.app/) at phone width before moving on to the next scene.
