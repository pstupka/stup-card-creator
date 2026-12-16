# StupCard Creator

A browser tool for designing custom collectible cards, monster cards first and other **Card Families** later: writing a card's content and arranging how it looks on the card face.

## Card content

**Card**:
One custom collectible card of a single **Card Kind**, made of its content, its **Artwork**, its **Theme**, and its **Layout**. Users see it named **StupCard**; the domain term is **Card**.
_Avoid_: Pokémon, item

**Card title**:
The name a **Card** goes by in the **Gallery** and the **Editor**: one the user gave it, or else the text of the first name **Element** on its face.
_Avoid_: card name, label, filename

**Card Family**:
A group of **Card Kinds** that share one card game's vocabulary and **Elements**, such as the Monster Family (**Monster Card**, **Trainer Card**, **Energy Card**). A **Card** belongs to one **Card Family** for good.
_Avoid_: card type, genre, game, theme

**Card Kind**:
The category a **Card** belongs to within its **Card Family**: in the Monster Family, **Monster Card**, **Trainer Card**, or **Energy Card**. It decides the **Card**'s sample content and which **Presets** it is offered, but not which **Elements** it may have.
_Avoid_: card type, category, supertype

**Family settings**:
The **Card**-level choices that a **Card Family** defines for its **Cards**, such as the **Energy Type** of a **Monster Card** or the **Trainer Subtype** of a **Trainer Card**. Each **Card** has the **Family settings** of its own **Card Family** only.
_Avoid_: card options, card properties, subtype (alone), metadata

**Monster Card**:
A **Card** representing a creature, typically with HP, a **Stage**, **Attacks**, **Abilities**, **Weakness**, **Resistance**, and **Retreat Cost**.
_Avoid_: Pokémon card, creature card, character

**Trainer Card**:
A **Card** whose content is an **Effect**, played according to its **Trainer Subtype**.
_Avoid_: spell, action card

**Trainer Subtype**:
The kind of **Trainer Card**: **Item**, **Supporter**, **Stadium**, or **Tool**.
_Avoid_: trainer type, class

**Item**:
A **Trainer Card** that can be played any number of times per turn and is then discarded.
_Avoid_: item card, consumable

**Supporter**:
A **Trainer Card** limited to one per turn and then discarded.
_Avoid_: helper, character card

**Stadium**:
A **Trainer Card** that stays in play, affecting both players, until another **Stadium** replaces it.
_Avoid_: field, arena, location

**Tool**:
A **Trainer Card** attached to a **Monster Card** whose **Effect** lasts while attached.
_Avoid_: Tool Card, equipment, attachment

**Energy Card**:
A **Card** attached to a **Monster Card** to provide energy for paying **Energy Costs**; either **Basic Energy** or **Special Energy**.
_Avoid_: mana, resource card

**Energy Subtype**:
The kind of **Energy Card**: **Basic Energy** or **Special Energy**.
_Avoid_: energy kind, energy class

**Basic Energy**:
An **Energy Card** that provides one energy of a single **Energy Type** and has no **Effect**.
_Avoid_: normal energy, plain energy

**Special Energy**:
An **Energy Card** with an **Effect**, which may change what energy it provides.
_Avoid_: rare energy, custom energy

**Effect**:
The rules text of a **Trainer Card** or a **Special Energy**.
_Avoid_: description, rules, ability

**Artwork**:
The user-supplied illustration shown on a **Card**.
_Avoid_: image, picture, photo

**Picture**:
A user-supplied image placed on a **Card** as its own **Element**, separate from its **Artwork**.
_Avoid_: sticker, image, photo, upload

**Framing**:
Which part of an **Artwork**'s image shows in its box, which it always fills: the point it centres on and how far it is zoomed in.
_Avoid_: crop, pan, focal point

**Image id**:
The reference an **Artwork** or **Picture** stores to its image file, which is kept apart from the **Card**.
_Avoid_: blob id, image url, file name

**Free text**:
An **Element** holding text the user places anywhere on a **Card**, with no set role like the name or flavor text.
_Avoid_: text box, label, custom text

**Built-in icon**:
An **Element** showing one icon from the app's own original icon set, chosen by the user.
_Avoid_: sticker, emoji, symbol, clip art

**Corner sash**:
A badge **Element**: a diagonal band across one corner, printed with a short word such as "LIMITED" or "PROMO".
_Avoid_: ribbon, banner, stamp, label

**Banner**:
A decorative band **Element** printed with a line of text, such as "Champion of Naps".
_Avoid_: ribbon, scroll, title bar

**Speech bubble**:
A comic-style bubble **Element** holding words, as if someone on the **Card** were speaking.
_Avoid_: callout, balloon, quote

**Thought bubble**:
A comic-style cloud **Element** with a trail of small circles, holding words, as if someone on the **Card** were thinking.
_Avoid_: cloud, balloon

**Divider**:
A decorative line **Element** that separates parts of a **Card**'s face.
_Avoid_: rule, separator, line (alone)

**Corner flourishes**:
A decorative **Element** with ornamental curls in all four corners of its box.
_Avoid_: corner ornament, corners (alone)

**Inner frame**:
A decorative border **Element** drawn inside a **Card**'s own frame.
_Avoid_: border, frame (alone), outline

**Scatter pack**:
A decorative **Element** of small motifs strewn across its box, from a fixed set of packs: sparkles, hearts, paw prints, confetti.
_Avoid_: sticker pack, pattern, particles

**Rarity**:
How rare a **Card** in the Monster Family claims to be, picked by the user: Common, Uncommon, Rare, Double Rare, Ultra Rare, Illustration Rare, Special Illustration Rare, Hyper Rare, or Promo.
_Avoid_: rank, tier

**Rarity mark**:
An **Element** showing the small symbol of one **Rarity**, such as a black circle for Common or three gold stars for Hyper Rare.
_Avoid_: rarity icon, rarity symbol

**Signature**:
An **Element** printing a name in a handwriting style, as if someone had signed the **Card**.
_Avoid_: autograph, handwriting

**Date stamp**:
An **Element** printing a date or a year as the user wrote it, such as "2026".
_Avoid_: timestamp, year stamp, date (alone)

**Serial number stamp**:
An **Element** printing a **Card**'s made-up place in a limited run, such as "07/99".
_Avoid_: set number, card number, serial (alone)

**Star rating**:
An **Element** with a label and a row of stars, such as "Naps ★★★★★".
_Avoid_: score, stat bar, rank

**Dex-style line**:
An **Element** with one line of made-up facts about a **Card**'s subject, such as "Length 30 cm · Weight 4 kg · Loves: boxes".
_Avoid_: info line, stats, Pokédex entry

**Attack**:
A named move on a **Monster Card** with an **Energy Cost**, optional damage, and optional effect text.
_Avoid_: move, skill

**Ability**:
A named passive or triggered effect on a **Monster Card** that has no **Energy Cost**.
_Avoid_: power, trait, passive

**Energy Type**:
One of eleven fixed elemental kinds that classify a **Monster Card** or **Basic Energy** and make up **Energy Costs**: Grass, Fire, Water, Lightning, Psychic, Fighting, Darkness, Metal, Fairy, Dragon, and **Colorless**.
_Avoid_: element, color, type (alone)

**Colorless**:
The neutral **Energy Type**, treated like any other **Energy Type**.
_Avoid_: any, wildcard, normal

**Energy Type defaults**:
The starting name, icon, and frame color that picking an **Energy Type** gives a **Basic Energy**, and the starting frame color it gives a **Monster Card**. The frame color is a solid **Fill**. They are suggestions the user can change, not rules.
_Avoid_: energy preset, type preset, Energy Type set

**Energy Cost**:
The **Energy Types** required to use an **Attack**. In v1 an **Energy Cost** repeats a single **Energy Type**.
_Avoid_: cost (alone), price

**Energy cost row**:
An **Element** that shows a row of **Energy Type** icons on its own, apart from any **Attack**.
_Avoid_: cost bar, energy row, energy strip

**Weakness**:
The one **Energy Type** that deals extra damage to a **Monster Card**, with an optional **Modifier**. A **Monster Card** has at most one.

**Resistance**:
The one **Energy Type** that deals reduced damage to a **Monster Card**, with an optional **Modifier**. A **Monster Card** has at most one.

**Modifier**:
The printed change to damage shown beside a **Weakness** or **Resistance**, such as ×2 or −30.
_Avoid_: multiplier, bonus, penalty, damage change

**Retreat Cost**:
The number of energy a **Monster Card** must discard to leave play.

**Stage**:
A **Monster Card**'s evolution level (Basic, Stage 1, Stage 2), optionally naming the card it evolves from.
_Avoid_: level, tier

**Card language**:
The language of the words the app itself prints on a **Card**'s face, such as "Weakness", chosen per **Card**. What the user writes stays as written.
_Avoid_: locale, card locale, translation

**Interface language**:
The language of the app's own screens, English or Polish, chosen once for the whole app. It sets the starting **Card language** of a new **Card** but never changes an existing one.
_Avoid_: locale, UI locale, app language

**Theme**:
A **Card**'s visual styling: the **Fill** of its frame, the **Fill** of its background, and its **Card font**, given by a **Ready-made Theme** plus any of those the user changed.
_Avoid_: skin, style

**Ready-made Theme**:
A named, never-changing set of **Theme** values offered for a **Card** to start from. A redesigned look is a new **Ready-made Theme**, never an edit of an old one.
_Avoid_: preset, template, palette

**Fill**:
What a **Card**'s frame or background is painted with: a solid color or a holographic foil. It is part of the **Card**, so an **Export** shows it, unlike the **Showcase**'s holo shine.
_Avoid_: paint, texture

**Card font**:
One of the fixed set of fonts a **Theme** can use for the words on a **Card**'s face. The app's own interface uses a separate typeface.
_Avoid_: typeface (for a **Card**), font family

## Card face

**Element**:
One independently positionable piece of a **Card**'s face together with its content, such as its name, HP, **Artwork**, an **Attack**, a banner, or a **Picture**. Each **Element kind** is designed for some **Card Families** or for all of them, and fits any **Card** in those.
_Avoid_: field, widget, component, block, custom element, extra, sticker

**Element kind**:
What sort of **Element** one is, such as **Attack**, banner, or **Picture**. Each **Element kind** fits some **Card Families** or all of them, and a **Card** may hold several **Elements** of one **Element kind**. Not to be confused with **Card Kind**.
_Avoid_: element type, Element Kind (capitalised), kind (alone), template

**Placement**:
Where an **Element** sits on the card face: position, size, rotation, **Layer**, and whether it is on the face or in the **Set-aside tray**.
_Avoid_: box, position (alone), transform

**Layer**:
One of four named bands an **Element** is drawn in, from back to front: Background, Pictures, Decorations, Text. Within a **Layer**, **Elements** later in the **Card**'s list of **Elements** are drawn in front.
_Avoid_: z-index, depth, stacking order, level

**Layout**:
The full set of **Placements** for every **Element** of a **Card**.
_Avoid_: arrangement, design

**Preset**:
A named starting set of **Elements** with their **Placements**, offered for one **Card Kind**, that a **Card** can start from or be reset to.
_Avoid_: template, theme

**Preset slot**:
One place in a **Preset**: an **Element kind** and its **Placement**. The **Element** that fills it remembers it, so Reset to Preset knows where to put it back.
_Avoid_: region, placeholder

## Workspace

**Landing page**:
The page every visit starts on, showing the sample **Cards** and leading to the **Kind picker** and the **Gallery**.
_Avoid_: home page, start page, splash screen, welcome page

**Gallery**:
The collection of all saved **Cards**.
_Avoid_: library, deck, collection

**Editor**:
The workspace where one **Card**'s content, **Theme**, and **Layout** are changed.
_Avoid_: designer, builder

**Kind picker**:
The step before the **Editor** where the user starts a new **Card** by choosing one sample **Card** per **Card Kind**.
_Avoid_: template picker, wizard, new-card dialog

**Content mode**:
The **Editor** mode for writing the content of a **Card**'s **Elements** and adding or removing them, without moving them on the card face.
_Avoid_: edit mode, form mode, text mode

**Layout mode**:
The **Editor** mode for changing a **Card**'s **Layout** by moving, resizing, rotating, and removing its **Elements**.
_Avoid_: design mode, arrange mode, move mode

**Selection**:
The single **Element** currently chosen in **Layout mode**, which **Layout mode** actions apply to. There is at most one.
_Avoid_: focus, active element, highlight

**Set-aside tray**:
The place beside the **Card** that holds **Elements** removed from the card face, content kept, until they are put back or deleted.
_Avoid_: hidden tray, trash, bin, drawer, spares

**Showcase**:
The page where one **Card** is shown as a 3D object to tilt, spin, and admire, without editing it.
_Avoid_: viewer, preview, 3D view, display stand

**Card back**:
The original design shown on the reverse of a **Card** in the **Showcase**.
_Avoid_: reverse, back side

**Backup**:
A file containing **Cards**, including their **Artwork** and **Pictures**, that can be exported from and imported into the **Gallery**.
_Avoid_: save file, dump

**Export**:
Rendering a single **Card** to an image file.
_Avoid_: download, print
