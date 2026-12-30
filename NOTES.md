# Notes

Private. Decisions, open questions and what is a sample. Never published.

## Decisions

| Task | Decision | Why |
| --- | --- | --- |
| 1 | Work is on the local branch `build-concept`. `main` holds only the brief | Keeps the brief separate until Faisal is happy |
| 1 | `docs/OUTREACH.md` and section 13 of `BUILD.md` are in the local git history | Fine locally. Do not push this whole repository anywhere public |
| 1 | `@types/node` raised from 20 to 24 | Vitest 5 needs it. The template's version blocked the install |
| 1 | Browser tests run on port 3210 | Another project on this computer uses port 3000 |
| 1 | The owner link in the footer is added in Task 6 | Before that it would open a page that does not exist |
| 1 | BUILD.md section 4 replaces the theme the Hallmark skill would deal | The design was already approved |
| 3 | Arrow keys can pass over "Something else" without jumping to the enquiry. A tap, click or Space still jumps | Otherwise a keyboard user is carried away while only looking through the choices |
| 3 | Choices made before the script loads are read once it does | On a slow phone the slider moved but the drawing did not |
| 3 | The concept label keeps one dark colour in both lights | It must stay easy to notice, and it sits outside the part that changes |
| 3 | Hallmark gate 80 (no drawn illustration) is waived, and its gate 48 lines are expected | The drawing is the approved idea, and the two colour sets live under `[data-light]` as section 4 asks |
| 5 | Date, name and phone keep their own values in the page, and are read on sending | Nothing typed is lost if the event changes or the script loads late |
| 6 | The owner calendar has buttons for the previous and next month | A date can be up to two years ahead |
| 6 | A clash warning is hidden once an enquiry is declined | It no longer matters then |
| 7 | The header and footer stay in the dusk colours on every page | They stay steady while the page changes light |
| 8 | `proxy.ts` checks the event name before the page is sent | Without it an unknown event answered 200 in production, not 404. The development server hid this |
| 8 | A short "This page is not here" page was added. Its text is not in `BUILD.md` | The framework's own page did not match the site |
| 9 | Run the browser tests against a production build before showing anyone: `BASE_URL=http://localhost:3211 npm run test:e2e`, with that build running | It is faster and finds faults the development server hides |
| 10 | With text at double size, event cards put the words below the drawing, and the owner calendar scrolls inside its own box | The text was cut off or ran together. At normal size nothing changes |
| 10 | On tablets the venue name takes two lines | It keeps the header on one row |

## What was built

Ten pages from section 5, a "not found" page, the planner, a sample enquiry, and a sample owner screen with a calendar. Nothing is sent anywhere. An enquiry stays in the visitor's own browser tab.

**What is a sample:** the four "Sample customer" enquiries and their dates, the gallery frames, and every drawing. None of it describes the real venue.

## Final check, 30 December 2026

| Lighthouse, mobile, production build | Performance | Accessibility | Best practices | Main content |
| --- | --- | --- | --- | --- |
| Home | 100 | 100 | 100 | 0.9 s |
| Weddings | 100 | 100 | 100 | 0.9 s |
| Spaces | 100 | 100 | 100 | 0.8 s |
| Owner screen | 100 | 100 | 100 | 0.8 s |

These are lab scores from this computer. The SEO score was left out, because the site hides itself from search on purpose.

Every page was checked at 320, 360, 390, 768 and 1440 px, at 200% zoom, and with text at double size. The whole flow was completed by keyboard only, with and without reduced motion. All page text was compared with `BUILD.md`.

**Not checked:** a real phone, Safari or Firefox, and a real screen reader.

## Screenshots

Every page is in `docs/screens/pages/`, on a phone (390) and on desktop (1440). `all-390.png` and `all-1440.png` there show all of them.

The first drawings are in `docs/screens/`. `all-390.png` and `all-1440.png` show every event in both spaces. `full-300-guests.png` shows the fullest level.

## Open questions

See section 12 of `BUILD.md`.

- "Clean washrooms" is on Home under "What guests mention", as section 5 says. Section 1 also lists washrooms among the reviewers' complaints. Faisal to decide whether to keep that line.
