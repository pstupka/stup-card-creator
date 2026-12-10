# Landing page brief

Shaped on 2026-12-10 and confirmed by the user. Visual direction: [direction.md](direction.md).

## Job

The Landing page is the app's home page at `/`. Its job is to win the visitor over, and **everyone** lands on it on every visit:
- **A first-time friend** who got a link needs to see within seconds what this makes and want to try it.
- **A returning user** needs to reach their Cards in one click.

## Content and layout

- **Hero:** the five sample StupCards ([editor.md](editor.md#sample-stupcards)) spread on the green mat, laid like freshly cut Cards on a craft table. The sample Cards themselves are the pitch.
- **Sample Card click:** opens that sample in the Showcase ([showcase.md](showcase.md)), which offers "Make one like this". Until the Showcase is built, a sample Card only tilts on hover.
- **Primary action:** "Make a StupCard", which leads to the Kind picker ([editor.md](editor.md)).
- **Secondary action:** "Your StupCards (n)", shown when Cards exist, which leads to the Gallery ([gallery.md](gallery.md)). When there are no Cards it is hidden or quiet.
- Both actions sit in the first viewport. Returning users must never scroll to reach the app.
- **Length:** keep the page short. Below the fold is optional. At most a brief "Write it, Arrange it, Export it" strip and a one-line footer saying Cards stay on this device.

## Constraints and anti-goals

- **Sample Cards:** authored fresh with original names, Artwork and text. Never copy real cards (`docs/adr/0004`).
- **No official look:** nothing that reads as official Pokémon branding or as a fan site.
- **No SaaS template:** no generic hero with a feature grid, no testimonials, and no made-up claims or numbers.
- **Composition:** locked on 2026-12-10 (see Locked layout). Don't rerun the concept round.

## Locked layout

Chosen by the user on 2026-12-10 after five rounds of sketches. Sketch: `.impeccable/mocks/decision/landing-t-glass.html`. The Direction contract for the build lives in `.impeccable/surfaces/landing.md`.

- **Headline** on the mat, top left: "Everyone you know deserves a card." in mint-white. "card." sits on a slightly tilted graphite sticker, in tangerine letters.
- **Summary** under it: "Your cat. Your nan's leftovers. The office espresso machine. Turn them into a collectible StupCard and share the PNG."
- **Card row** along the bottom of the mat: the five sample StupCards, each slightly tilted.
- **"Who's next?" slot** ends the row and is the primary action: a see-through graphite blank Card with a tangerine border and icon, reading "Who's next?" and "Make a StupCard".
- **Top bar:** the wordmark on the left. On the right, "Your StupCards (n)" as an icon-over-label button, like the Editor's top bar.
- **Footer line** under the row: "No account. Your StupCards stay on this device."

Rejected along the way: a dark headline on the mat (too low contrast), a headline on the graphite desk, a headline on a tilted label, a solid tangerine slot, and a tangerine sticker (too much orange).

## Open decisions

None. Settled 2026-12-10:

- **Sample Card click:** opens the Showcase (see Content and layout).
- **Sample Cards:** the five listed in [editor.md](editor.md#sample-stupcards).
- **Name check:** an informal check found no product or trademark called "StupCard". The nearest names are STOPCARD (an electronics mark), a dead STUBCARD application and the STOOPID card game. The intended domain, if one is used, is **stupcard.pl**. It was unregistered on 2026-12-10 (NASK WHOIS), as were stupcard.com and stupcard.io. This is not legal clearance: do a formal EUIPO and Polish Patent Office (UPRP) search before any public launch.
