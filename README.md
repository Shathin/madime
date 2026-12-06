# Madime

A responsive, static wedding invitation for Shathin and Madhuri, based on the Home canvas of the [Regular Guest Framer project](https://framer.com/projects/Regular-Guest--yMN4LpreDU68acYoRoIC-91ljt). Artwork and fonts are served locally.

Open `index.html` directly, or run `python3 -m http.server 8000 --bind 127.0.0.1` from the repository root and visit <http://127.0.0.1:8000>.

Edit the invitation details in `index.html`. The countdown reads the timestamp on the closing section’s time element. The calendar downloads in `assets/` reserve each full day until event times are confirmed.

## Invitation TODO

- [ ] Fix the “Celebrate with us” scroll animation. Keep the title visible when its box reaches the centre of the screen and correct where it stops scrolling.
- [ ] Regenerate the background artwork as scalable SVG where practical. Blend adjoining sections so the background has no visible cuts, including the transition shown in screenshot 1.
- [ ] Regenerate the human caricatures using reference photos of Shathin and Madhuri to improve the likenesses.
- [ ] Refine text alignment and sizing throughout the invitation for phone screens.
- [ ] Add programme details, including the venue and location for each event, once confirmed.
- [ ] Rename “Vivah” to “Wedding” in the wedding calendar download (`assets/wedding.ics`).
- [ ] Recheck the “Get them married” illustrations after regeneration. Prevent the overlapping figures shown in screenshot 2, including during the state change.
- [ ] Blend the leading edge of the Post Madime reception section into the surrounding artwork. Check against the hard cut in screenshot 3.
- [ ] Show the invitation on phones only. On other devices, display a simple message such as “Designed for mobile. Please open this invitation on your phone.”
- [ ] Replace “Tap the windows to meet us” with a subtle jiggle that cues guests to tap the windows. Respect reduced-motion preferences.
- [ ] Bring the two windows closer together on phone screens.
- [ ] Make “Yayyyyy” reversible. A second tap should restore the original “Get them married” state.
- [ ] Background music
