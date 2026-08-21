# Fortis Brand Colors — extracted from real assets

Source files:
- Logo (`1787273288150_image.png`): infinity mark, "Strategic & Corporate
  Well-being", www.fortisholding.com
- Hero style reference (`Screenshot_2026-04-20_alle_19_37_00.png`)

Values below were extracted by pixel-sampling both images (not estimated
by eye), then converted. If Fortis later provides a formal brand book,
replace the values in `src/app/globals.css` — this file is documentation,
the CSS is the source of truth for the running site.

| Token | Hex | RGB | HSL | CMYK | Role |
|---|---|---|---|---|---|
| `--fortis-bg` | `#0D1420` | 13,20,32 | 218°,42%,9% | 59,38,0,87 | Page background |
| `--fortis-bg-raised` | `#121A2C` | derived, +panel | — | — | Footer / CTA band panels |
| `--fortis-heading` | `#FFFFFF` | 255,255,255 | 0°,0%,100% | 0,0,0,0 | Headlines |
| `--fortis-body` | `#BFD4E7` | 191,212,231 | 208°,45%,83% | 17,8,0,9 | Body copy, subheadlines |
| `--fortis-accent` | `#D5AE75` | 213,174,117 | 36°,53%,65% | 0,18,45,16 | Solid buttons, eyebrows, active states |
| `--fortis-accent-soft` | `#EDD492` | 237,212,146 | 44°,72%,75% | 0,11,38,7 | Italic accent text |
| `--fortis-chrome-1` (highlight) | `#CDE0EF` | 205,224,239 | 206°,52%,87% | 14,6,0,6 | Logo/metallic highlight |
| `--fortis-chrome-2` (mid) | `#8C8C8A` | 140,140,138 | 60°,1%,55% | 0,0,1,45 | Logo/metallic midtone |
| `--fortis-chrome-3` (shadow) | `#252019` | 37,32,25 | 35°,19%,12% | 0,14,32,85 | Logo/metallic shadow |

## Per-unit accents (provisional)

The logo and hero reference don't specify unit-level colors, so these are
lightened, analogous hues chosen to read clearly against `--fortis-bg`.
Treat these as provisional until Fortis confirms unit branding:

| Unit | Var | Hex |
|---|---|---|
| Health+ | `--unit-health` | `#6FA39A` |
| Legacy | `--unit-legacy` | `#7C93B8` |
| WellFinance | `--unit-wellfinance` | `#7DA88C` |
| eLiGe | `--unit-elige` | `#B97575` |
| Strategic BI | `--unit-strategicbi` | `#6B84A6` |
| AURA AI | `--unit-aura` | `#9B8FC4` |

## Note on the hero reference copy

The hero reference image's copy ("Your business, structured to last." /
"Malta, EU" / "scalable businesses") reads as a **visual style
reference** — dark navy, gold accent, serif italic treatment — rather
than final Fortis copy, since it doesn't mention healthcare or the
Miami/Malta/Medellín footprint from the brief. The site currently keeps
Fortis's healthcare-specific positioning and copy while adopting this
visual direction. Say the word if you actually want the literal copy
("Your business, structured to last.") adopted instead.
