# ACK Intelligence OS V3 — design system

## Personal identity
Amruth C K is an AI and Machine Learning engineering student, learning software engineering and building practical applications. The approved ACK monogram is retained. Do not present cybersecurity as a personal specialization, fabricate screenshots, or imply proficiency ratings.

## Palette
| Token | Hex |
|---|---|
| Midnight | #07111F |
| Navy | #10253F |
| Electric blue | #00B4F0 |
| Cyan text accent | #7DDFFF |
| Silver | #C0C9D4 |
| Platinum | #F5F7FA |
| Panel border | #203953 |

## Visual system
- All full-width modules use a 760-unit SVG canvas with a consistent dark surface, rounded corners and restrained borders.
- Use readable system sans-serif text: 21px section headers, 14–15px primary content and 12–13px supporting content at a 760px canvas.
- Keep headings and factual descriptions within panels. Navigation and external links are real HTML anchor links with matching button artwork, not fake app controls.
- Preserve mobile legibility; don't assume GitHub allows a full custom web app, arbitrary JavaScript or CSS in a README.
- Maintain useful alt text and the accessible plain-text version in PROFILE_DETAILS.md.
- Motion is decorative, low intensity and does not change the logo silhouette. Prefer reduced motion, and avoid rapid flickering.

## Finishing details
- Place navigation and shortcut links in centered groups of up to three proportional buttons to improve mobile readability.
- Keep the main README artwork self-contained: repository-local SVG files, no third-party view-counter badge. External links are destinations rather than externally loaded images.
- Finish with the branded closing panel and a real link to the top anchor. Keep the profile text version available from the header.

## Branch safety
V3 is isolated on feature/ack-intelligence-v3. The previous Intelligence OS branch and main must not be updated as a side effect of V3 development.
