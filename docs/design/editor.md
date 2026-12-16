# Editor brief

Shaped with `impeccable shape` on 2026-12-10 and confirmed by the user. This is planning, not a direction contract. The build writes the contract.

Shared visual direction for all surfaces: [direction.md](direction.md).

## Job and audience

This is a working screen: the user is there to get a task done. Casual friends on a laptop in a short evening session, often with someone watching. They arrive with a joke or gift idea and want to leave with a PNG they're proud to share.

## Outcome

- **Success:** a first-timer picks a Card Kind, overwrites the sample, optionally rearranges it, and exports a PNG without instructions.
- **Sample content:** each Card Kind opens with original, finished-looking sample content. Never copy real cards (`docs/adr/0004`).

## Sample StupCards

Approved 2026-12-10. The Kind picker uses the first three, one per Card Kind. The Landing page hero uses all five. The Artwork is original, drawn during the build with impeccable's asset producer in one consistent cut-paper/sticker style that suits the mat.

1. **Sir Snoozles**: Monster Card, Basic, Fire, 60 HP.
   - Attacks: Sunbeam Nap 20; Midnight Zoomies 50.
   - Flavor: "Sleeps 18 hours a day and is somehow still tired."
2. **Grandma's Leftovers**: Trainer Card, Supporter.
   - Effect: "Heal 30 damage from each of your Monsters. You cannot refuse seconds."
3. **Espresso Energy**: Energy Card, Special Energy.
   - Effect: "Provides 2 energy of any Type. The Monster it's attached to can't Retreat. It's too jittery to sit still."
4. **Captain Puddle**: Monster Card, Basic, Water, 70 HP.
   - Attacks: Shake Off 10 ("Your opponent's Active Monster is now soaked. It doesn't care, but you feel better."); Cannonball 40.
   - Flavor: "Has never once walked around a puddle."
5. **Fernando**: Monster Card, Stage 1 (evolves from Sproutling), Grass, 90 HP.
   - Ability: Leaf Me Alone ("Fernando takes 20 less damage if nobody has watered it this turn.").
   - Attack: Overwater 30.
   - Flavor: "Thrives on neglect. Wilts the moment you care."

Weakness, Resistance and Retreat Cost (decided 2026-12-10):

- Sir Snoozles: weak to Water, no Resistance, Retreat 2.
- Captain Puddle: weak to Lightning, no Resistance, Retreat 1.
- Fernando: weak to Fire, resists Water (−30), Retreat 2.
- Every Weakness prints the Modifier ×2 (decided 2026-12-13).

The full content, with the Polish versions, Energy Costs and Rarities, is in `src/families/monster/samples.ts`. Fernando uses a second Monster Preset, `monster-ability`, since the default one has no Ability.

## Flow

From the Landing page ([landing.md](landing.md)), "Make a StupCard" leads to the **Kind picker**, then the Editor.

- **Kind picker:** three whole sample Cards (Monster, Trainer, Energy) lie on the mat edge to edge with no tile shells. Picking one creates a Card from that Kind's default Preset and sample content, then opens the Editor.

## Scope

- **In scope:** the Kind picker, the Editor in Content mode and Layout mode, adding and removing Elements, Undo/Redo, Reset to Preset, and Export PNG.
- **Anti-goals:**
  - No Photoshop or Figma feel: no layers panel, no tool palettes, no numeric inspector up front.
  - No long admin form with a small preview beside it.
  - Nothing that looks official: no official frames, Energy symbols or branding (`docs/adr/0004`).

## Layout and interaction

- **Top bar:**
  - ← Gallery.
  - The Card title, kept apart from the name Element on the face (decided 2026-12-11).
  - A Content | Layout switch.
  - Undo/Redo.
  - Add, which opens the Element catalogue in either mode. It's the same catalogue as the form's "Add Element".
  - Theme, which opens a compact popover over the mat. Ready-made Themes come first, with frame, background (each a colour or holographic) and font pickers below. The Card updates live, and the popover works in both modes. A picker the user changes is stored as an override on top of the Ready-made Theme (`docs/adr/0007`).
  - Card fonts: about 4 open-licence fonts, bundled with the app and never loaded from a CDN. There are no font uploads in v1.
  - 3D, which opens the Card in the Showcase ([showcase.md](showcase.md)). Closing it returns to the Editor unchanged.
  - Export PNG, the primary action.
  - Button look is set in [direction.md](direction.md) (icon over label).
- **Form panel:** graphite, on the left, about 400px wide.
  - A Card section is pinned at the top, above the Element sections. It holds Card-level choices such as the Trainer Subtype (Item, Supporter, Stadium, Tool) or Basic vs Special Energy, as a segmented control that can be changed at any time. The Kind picker never asks for a subtype. The Card section also holds the Card title. Left empty, the title follows the Card's first name Element, in list order (or "Untitled StupCard" if there is none), and the field shows that as its placeholder. A typed title stays as written, and clearing it goes back to following the name (decided 2026-12-11).
  - The Card section also holds the Energy Type of a Monster Card or a Basic Energy. Picking one fills in its Energy Type defaults: a Basic Energy gets its name ("Fire Energy"), the large Energy Type icon Element and a frame colour, and a Monster Card gets a frame colour. The frame colour is stored as a Theme override, a solid fill (`docs/adr/0007`). Switching to another type later replaces only the values still at the previous type's default, so a renamed "Spicy Juice" stays "Spicy Juice". The switch can be undone. Energy Types are the fixed 11 in `GLOSSARY.md`; users can't add their own.
  - One section per Element on the Card (`docs/adr/0009`). The panel keeps its own list order: it starts in the Preset's top-to-bottom order, newly added Elements go at the end, and sections can be dragged to reorder. Moving Elements on the Card never re-sorts the panel. Within a Layer, the panel order is also the drawing order (see below).
  - Each section holds only that Element's own fields. There are no disabled or irrelevant inputs. An Element with nothing to type (a divider line, say) still gets a short section for its options.
  - Each section has a Remove action, which sends the Element to the Set-aside tray with its content kept.
  - Each section has a small Layer control: Background, Pictures, Decorations or Text. Each kind of Element starts in a default Layer, such as Artwork in Pictures, a speech bubble in Decorations, or the name in Text. Within a Layer, sections lower in the panel are drawn in front, so dragging sections restacks them. This is the only way to restack. There is no stacking number and no Forward/Back on the Card (`docs/adr/0006`).
  - A collapsed "Set aside (n)" group at the end of the form lists the tray's Elements, each with Put back and Delete. It's only there when the tray isn't empty. This is how Content mode reaches the tray, since the tray on the mat shows only in Layout mode.
  - An "Add Element" control at the end of the list opens the Element catalogue below. A new Element goes where the Card's Preset places that kind of Element (the next Attack goes under the last one). It may overlap whatever is already there. Nothing else shifts to make room (decided 2026-12-10). An Element the Preset has no spot for lands centred on the Card at a default size, on top of the stack. In Layout mode it becomes the Selection, ready to drag. In Content mode the form scrolls to its new section.
  - A Card holds at most 50 Elements, counting those in the Set-aside tray. At 50, Add Element is disabled, with a short note to delete something from the tray first. Put back never changes the count, and Reset to Preset may go past 50 because it only restores the Preset's own Elements. The limit is the Editor's, not the stored schema's (`docs/adr/0011`, decided 2026-12-11).
- **The mat:** fills the rest of the screen, with the Card scaled to fit.
- **Content mode:** clicking an Element on the Card scrolls the form to its section and focuses the first field.
- **Layout mode:**
  - The mat lights up. This is the signature move: the grid, see [direction.md](direction.md).
  - The form dims.
  - Selecting an Element on the Card highlights its section in the form, but the form doesn't scroll. If the section is off-screen, a small marker at the form's top or bottom edge names it ("↑ Name", "↓ Flavor text"), and clicking the marker scrolls to it. This keeps the form still while the user works on the Card. Content mode still scrolls to the section, because the user is about to type there (decided 2026-12-10).
  - Selecting an Element makes it the Selection (one Element at a time; no multi-select). The Selection shows resize and rotate handles plus a floating bar with Remove and Reset (this Element). There are no Forward or Back buttons (dropped after the Layout prototype, 2026-12-10). Reset (this Element) puts it back to its Preset Placement, or, for an Element the Preset doesn't include, to the spot and size it landed at when added.
  - Removed Elements wait in the Set-aside tray at the bottom left, with their content. One click puts an Element back where it was. Deleting an Element for good happens only from the tray, and Undo can bring it back.
  - While dragging, the Card shows plain-language hints next to the Element instead of coordinates. Guide lines appear when it lines up. Centring gets a short label too ("Centred", "Centred on Artwork"), but lining up with another Element's edge shows only the guide line, with no label (decided in the Layout prototype, 2026-12-10). While rotating a label like "Tilted 3° left" appears. Hints vanish when the gesture ends. No numeric x, y or width readout anywhere.
  - Snapping is on by default: Elements snap to the grid and to other Elements' edges and centres. Holding Alt (Option on Mac) while dragging moves freely.
  - A drag isn't bounded: an Element can leave the Card entirely. Its section's Remove, or Reset to Preset, brings it back (decided 2026-12-11).
  - Arrow keys nudge the Selection. Esc clears it.
- **Element catalogue** (`docs/adr/0009`): every Element is optional. Each kind of Element declares the Card Families it fits, and any Element that fits the Card's Family can be added to it, whatever its Card Kind. v1 has only the Monster Family, so the catalogue looks the same on every Card, but each definition still carries the label below. A Preset is only the starting set. The v1 catalogue, all original art (`docs/adr/0004`), with Monster-only Elements marked *(M)* and the rest fitting all Families:
  - **Card parts:** name; HP *(M)*; Stage strip *(M)*; Artwork; Attack *(M)*; Ability *(M)*; Weakness/Resistance/Retreat row *(M)*; Energy Type icon *(M)*; Energy cost row *(M)*; flavor text; Effect *(M)*; Trainer Subtype label *(M)*. Each can be added more than once where that makes sense (Attacks, flavor text). The Trainer Subtype label shows the Card's Trainer Subtype and stores nothing of its own; on a Card with no Trainer Subtype it shows nothing (decided 2026-12-11).
  - **Basics:** free text, a built-in icon (from the original icon set), and a Picture (a user image separate from the Artwork).
  - **Badge:** corner sash ("LIMITED", "PROMO").
  - **Decorations:** text banner or ribbon, speech bubble, thought bubble; divider lines, corner flourishes, inner frame; scatter packs (sparkles, hearts, paw prints, confetti).
  - **Marks:** rarity mark *(M)* (one of nine Rarities, listed below); handwriting-style signature; date stamp *(M)* (a date or a year); serial number stamp ("07/99").
  - **Fun extras:** star rating with a label ("Naps ★★★★★"), which prints only its filled stars, never empty ones (decided 2026-12-16); Dex-style line *(M)* ("Length 30 cm · Weight 4 kg · Loves: boxes").
  - **Rarity marks** (decided 2026-12-16), drawn by us (`docs/adr/0004`). The colours are part of the mark, so the Theme doesn't change them: Common, black circle; Uncommon, black diamond; Rare, one black star; Double Rare, two black stars; Ultra Rare, two silver stars; Illustration Rare, one gold star; Special Illustration Rare, two gold stars; Hyper Rare, three gold stars; Promo, a star with "PROMO".
  - Parked for later: starburst, award rosette and round seal badges; washi tape; set number and credits line; stat bars; gift tag.
- **Reset to Preset** is undoable instead of confirmed with a dialog. It puts back the Preset's Elements with their Placements and moves every other Element to the Set-aside tray (`docs/adr/0009`). A Preset Element that was deleted for good comes back with its default content, from the sample Card made with that Preset (decided 2026-12-10).
- **Phones:** the Kind picker and Content mode work, with the form stacked under the Card. Layout mode is simplified: tap to select, drag to move, and the floating bar's Remove and Reset. There are no resize or rotate handles on phones.

## States and ranges

- **Content ranges:**
  - Name: 1 to 24+ characters.
  - HP: 10 to 340.
  - Attacks: 0 to 4, usually 1 or 2.
  - Abilities: 0 to 2.
  - Energy Cost per Attack: one Energy Type, repeated 0 to 5 times. The form offers a type picker and a count, and doesn't allow mixed types in v1. The Card still stores the cost as a list of Energy Types, so mixed costs can come later without a migration.
  - Trainer Effect: up to about 400 characters.
  - Flavor text: 0 to 150 characters.
- **Overflow:** text that overflows its Element shows a visible overflow mark. It is never silently clipped.
- **Artwork:** an empty drop target on the Card itself, plus loading, unsupported-file and oversized-file states.
- **Saving:** a quiet "Saved on this device" indicator, plus a storage-full error.
- **Export:** in progress, succeeded and failed.

## Constraints

- **Export:** the PNG contains only the Card node. The mat, grid, Selection, handles and Set-aside tray never appear in it.
- **Keyboard:** Layout mode must be fully usable from the keyboard: Elements are focusable, nudge keys work, and the bar's actions have shortcuts.
- **Units:** Placements use card-relative units (`docs/adr/0002`). The mat shows a grid with no ruler numbers (see [direction.md](direction.md)).
- **Glossary:** Kind picker, Content mode, Layout mode, Selection and Set-aside tray are defined in `GLOSSARY.md` (settled 2026-12-10).

## Open decisions (builder must not invent)

- The icon family: Energy Type icons, rarity marks and the built-in icon set, drawn as one original family (`docs/adr/0004`). Its style is chosen from rendered sketches via `impeccable` during the Editor build. The prototype doesn't need it.
- The built-in icon set starts as eight provisional ids: heart, paw, sparkle, moon, sun, cloud, flower, music-note (decided 2026-12-14). 4.6 draws them and may settle the final list; once Cards are saved, ids can be added but never renamed or dropped without a migration.
- The Ready-made Themes, the 4 Card font faces and the interface typeface, all also chosen from sketches during the Editor build.
