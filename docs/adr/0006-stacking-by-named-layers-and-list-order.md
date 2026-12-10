# Stacking by named Layers and list order, not a per-Element number

Which Element is drawn in front is decided by two things: its Layer (Background, Pictures, Decorations, Text, from back to front), and, within a Layer, its position in the Card's list of Elements. Later Elements are drawn in front. Each kind of Element starts in a default Layer, and the user can change it from the Element's section in the form panel. Reordering sections in the panel restacks Elements within a Layer. There is no stacking number to edit, and no Forward/Back buttons on the Card. The Layout prototype (2026-12-10) showed that Forward/Back usually swapped Elements that didn't overlap, so most presses looked like they did nothing. Named Layers keep text readable over pictures by default, without a layers panel or numeric inspector (see the Editor brief's anti-goals).

This refines ADR 0003: Elements can still be restacked, through the form panel rather than on the card face.

## Considered Options

- **Forward/Back buttons in the Selection's floating bar:** tried in the prototype and rejected, for the reason above.
- **A per-Element stacking number (z-index):** rejected as a numeric inspector and a layers panel in disguise.
- **The form panel's list order alone as the stacking order:** rejected, because writing order and drawing order would be the same thing. Moving a banner to the front would move its section to the top of the form.

## Consequences

- A Placement stores its Layer. Stacking within a Layer comes from the Card's Element list order, which is stored as part of the content (ADR 0005). There is no separate stacking field.
- A newly added Element goes at the end of the list, so it lands in front of its Layer.
- A put-back Element returns to its own Layer and list position, not to the top of the stack.
- Reset to Preset restores each Preset Element's Layer along with the rest of its Placement.
