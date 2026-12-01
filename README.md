# Unit 1 — Introduction to Environmental Science
### Editorial motion-graphics explainer · voice-paced · English / Hinglish / हिंदी

A complete, self-contained 11–12 minute explainer for **Unit 1 of the MUJ BCA Semester 1 Environmental Science** course, built from the 29-page PDF. It opens like a film, teaches the whole unit in one sitting, and closes with a recap.

---

## Files

| File | What it is |
| --- | --- |
| `unit1-explainer.html` | The explainer. Open in Chrome or Edge. No internet, no dependencies, one file. |
| `Unit-1-Narration-Script.md` | English script, line by line, with a PDF-to-video coverage map. |
| `Unit-1-Script-Hindi-Hinglish.md` | The same 147 lines in Hinglish and हिंदी, side by side. |

---

## How it plays

Pick a **language**, a **voice**, a **speed** and a **theme**, then press **Play with narration**. The first line is spoken, and when that line **finishes**, the next line and its visuals appear. Nothing is on a fixed clock — the video follows the voice.

- **Play silent** runs the same sequence on a natural reading pace, for when you want to record your own voiceover.
- Controls stay out of the way: the floating strip fades after a few idle seconds and returns when you move the mouse. The persistent **Home** button stops playback and returns to the start screen.

### Responsive on any screen

There is no fixed canvas and no `transform: scale()`. On desktop, the stage fills the window (`100vw × 100vh`) and everything is measured in one live unit:

```css
--u:  min(0.0625vw, 0.1111111vh);   /* geometry — 1 unit = 1px at 1600×900 */
--tu: max(var(--u), 0.85px);        /* type — same, but never below 85% */
```

- **Desktop geometry** follows the smaller axis. At 1600 × 900 one unit is exactly one pixel, with the same proportions at 1024 × 768, 2560 × 1080 and ultrawide sizes.
- **Phone layout** stacks the scene content and lets each scene scroll vertically, keeping diagrams, cards and controls within the narrow screen instead of cropping them. The start screen recommends a laptop/PC or the browser's Desktop site mode for the best experience.
- **Type has a floor.** On smaller screens, text stays legible while layouts reflow. At 1600 × 900 and above `--tu` equals `--u`, so the recorded frame is identical to the original design.

Press `F` for fullscreen when recording. On desktop, a 16:9 monitor gives an exact 1600 × 900 frame.

### Language

| Language | Subtitles | Voice |
| --- | --- | --- |
| **English** | English | male English voice (David / Andrew / Guy…) |
| **Hinglish** | Roman Hindi | Indian-accent male voice (Hemant) — or any English male voice |
| **हिंदी** | Devanagari | Microsoft Hemant (hi-IN). If no Hindi voice is installed, the player speaks the Hinglish line while showing Devanagari subtitles. |

More Hindi voices: **Windows Settings → Time & Language → Speech → Add voices**. The dropdown always lists what your machine actually has, and you can override the automatic pick at any time.

### Dark mode

One click (or `T`) turns the paper spread into a dark editorial spread — same layout, same diagrams, ink-and-coral inverted. The choice is remembered between sessions.

### Speed

0.85× · 1× · 1.15× · 1.3× (or `+` / `−`, range 0.6–1.6). In narration mode this changes the speaking rate; in silent mode it stretches or compresses each line's on-screen duration.

### Keys

| Key | Action |
| --- | --- |
| `Space` | play / pause |
| `←` `→` | previous / next line |
| `M` | mute narration |
| `R` | restart |
| `T` | light / dark theme |
| `F` | fullscreen |
| `L` | cycle English → Hinglish → हिंदी |
| `+` `−` | speed up / slow down |
| `H` | hide / show the floating controls |

### URL flags

- `?lang=en|hing|hin` — force a language
- `?theme=dark|light` — force a theme
- `?speed=1.15` — force a speed
- `?beat=103` — freeze on one line (useful for stills)
- `?end=1` — show the closing card

Example: `unit1-explainer.html?lang=hin&theme=dark&speed=1.15`

---

## Structure — HOOK → STORY → INTRO → TEACH → RECAP

| # | Chapter | Covers |
| --- | --- | --- |
| 01 | The loan | Hook |
| 02 | A story from Rajasthan | Three tanks, one year — the sustainability idea |
| 03 | What this unit is | Introduction, ecology (*oekologue*), ecosystem inputs/outputs, objectives |
| 04 | Multidisciplinary nature | Ten disciplines, two-way effects, protectionists vs conservationists, Fig 1 |
| 05 | Meaning of environment | Surroundings, resources, growth factors, man as a geological force |
| 06 | Environmental studies | Definition, applied science, ten contributing fields |
| 07 | Natural resources | Renewable / non-renewable, recyclable / non-recyclable, pollutants, resource locations |
| 08 | Scope | Nine scope points, 3 R's, atmosphere / hydrosphere / biosphere / lithosphere, 97-2-1 water split |
| 09 | Importance | The eight reasons |
| 10 | Sustainability | *Sustinere*, efficient use, the deforestation cascade |
| 11 | Three pillars | Social, economic, environmental + real examples + seven national laws |
| 12 | Sustainable development | Definition + wind, solar, crop rotation, green space, rainwater harvesting, CNG, biogas |
| 13 | Why it matters | Eight benefits of sustainable development |
| 14 | Case study | Coca-Cola India, 2009 — what went wrong, what changed |
| 15 | Recap | Every idea in one frame |

---

## Design language

Editorial motion graphics: warm paper (or dark ink, in night mode), serif display headlines, one coral accent, mono metadata, registration marks, chapter folios. Diagrams are drawn live — tank fills, an input → process → output loop, a resource tree, a water-distribution bar, three pillar bars, a case timeline. Blocks arrive as faint wireframes and ink in as the narration reaches them, so the frame always reads as a designed spread rather than a half-empty slide.

---

## Exporting a video file

The layout fills whatever window you give it. For a clean video, press `F` (or the ⛶ button) on a 16:9 monitor — that gives you an exact 1600 × 900 frame, edge to edge. Pick your language and voice, start the narration, and screen-record (OBS / Xbox Game Bar / QuickTime). Leave the mouse alone for three seconds and the floating controls fade out, so the recording has no browser chrome and no controls.

---

## Credit

Made for **@Unfiltered Padhaku** — [youtube.com/@UnfilteredPadhaku](https://www.youtube.com/@UnfilteredPadhaku/). The same link sits in the bottom-right corner of the start gate and opens in a new tab.
