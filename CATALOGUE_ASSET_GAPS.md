# POP INDEX — Catalogue / Asset Gap

Source of truth: Notion `OBJECTS / MASTER CATALOGUE`.

## Current state

- Validated objects: **34**
- Already integrated in the site with local assets: **12**
- Validated objects still missing local production assets: **22**

## Integrated with local assets

- 40 — 8BitDo Retro Mechanical Keyboard — C64 Edition
- 41 — Marshall Emberton III — Hendrix 60th Anniversary Edition
- 57 — The Legend of Zelda Encyclopedia — Deluxe Edition
- 59 — Fatal Fury/Garou Densetsu: The Ultimate History — Collector's Edition
- 85 — BIC® Lamp — Seletti × BIC / Mario Paroli — Black
- 87 — LEGO® 8-Stud Storage Brick — Black #5006912
- 88 — Banana by Andy Warhol — Yellowpop LED Neon Sign
- 109 — LEGO Icons — PAC-MAN Arcade 10323
- 111 — Qeeboo — Don’t FK With The Mouse Armchair
- 129 — The Rolling Stones × BE@RBRICK AUDIO — Wireless Speaker 400%
- 133 — My Arcade × SEGA — Sonic the Hedgehog Joystick Player
- 140 — 8BitDo — Retro Cube 2 Speaker N Edition

## ENRICHED but missing local assets

These are the first priority for publication because their catalogue copy is already complete.

- 62 — Marvel Comics Library: Spider-Man Vol. 1 1962–1964 — XXL Edition
- 63 — Basketball: The Impossible Collection
- 108 — LEGO Ideas — Tintin Moon Rocket 21367
- 110 — AKIRA — 35th Anniversary Box Set
- 113 — Back to the Future — Flux Capacitor Limited Edition Prop Replica 1:1
- 115 — The Legend of Zelda: Breath of the Wild — Deluxe 8LP Boxset
- 120 — Batman (1989) — PureArts 1:1 Cowl Replica
- 121 — Men in Black (1997) — Neuralyzer Limited Edition Prop Replica 1:1
- 123 — RoboCop (1987) — Life-Size Helmet 1:1 Prop Replica
- 130 — Smeg × Coca-Cola — FAB28 Iconic Refrigerator FAB28RDCC5
- 131 — LEGO Ideas — Peanuts: Snoopy’s Doghouse 21368
- 132 — LEGO Pokémon — Pikachu and Poké Ball 72152
- 135 — LEGO Star Wars — Executor Super Star Destroyer 75457

## KEEP requiring enrichment + assets

- 2 — LUFFY's ARTCANVAS 1/8 — 1000LOGS Anniversary
- 23 — Weekly Shonen Jump 1984 No.51 — Dragon Ball debut issue
- 25 — Neil Leifer — Muhammad Ali vs George Foreman, Kinshasa 1974
- 46 — JVC RC-M90 — Boombox
- 61 — Supreme × Phaidon Vol. 2 — Supreme Edition with Box Logo Slipcase / Poster / Stickers
- 77 — Nike MAG — 2016 Adaptive Fit edition
- 89 — Casio Vintage × Back to the Future — CA-500WEBF-1A
- 92 — Casio × PAC-MAN Calculator Watch — CA-53WPC-1B
- 102 — Polaroid SX-70 Original Chrome — refurbished original

## Publication rule

Do not publish an object page with a fake or generic hero.

Preferred order:
1. official product/lifestyle image;
2. authorized retailer/editorial image when official is insufficient;
3. generated editorial hero only for collection/universe compositions, never as the canonical product image.

## Next automation target

A recurring pipeline should:
1. read validated objects from Notion;
2. detect new KEEP / ENRICHED records;
3. flag missing catalogue fields;
4. flag missing local assets;
5. prepare a production queue for asset sourcing/generation;
6. publish only after data + hero asset are complete.
