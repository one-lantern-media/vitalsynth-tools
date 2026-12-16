# vitalsynth-tools

The free interactive tools on [vitalsynth.com](https://vitalsynth.com), a One Lantern Media site:

| File | Tool | Page |
|---|---|---|
| `bpm-counter.js` | BPM Counter (tap tempo) | https://vitalsynth.com/bpm-counter |
| `reverb-delay.js` | Reverb and Delay Calculator | https://vitalsynth.com/reverb-delay-calculator |
| `vital-manual.js` | Vital Synth Interactive Manual (unofficial) | https://vitalsynth.com/vital-synth-manual |
| `pitch-desk.js` | Music Pitch Desk | https://vitalsynth.com/music-pitch-desk |
| `preset-finder.js` | Vital preset finder (data snapshot of the directory's preset listings inside) | https://vitalsynth.com/categories/presets |
| `vs-popup.js` | Once-a-month note about our sister site Analog Gold's Vital skins (covers in `img/analog-gold/`) | site-wide, except the homepage, listings, tools and /advertise |

Each file is self-contained plain JavaScript with its own scoped CSS. It makes no network requests (the preset finder shows cover images from the site's own image host), and nothing a visitor
types leaves their browser (Music Pitch Desk saves drafts in the browser's own storage). The site loads each file through
jsDelivr, pinned to a specific commit, so a change here does not reach the site until the site is re-pinned.

Not affiliated with or endorsed by Vital Audio.

## img/gear/

Product photos for gear guides in the vitalsynth.com Journal. Each one is the maker's own press or media image, resized to
600x600 on white (MiniLab 3 cropped to the product). Sources are listed in `img/gear/SOURCES.md`. All product names and
images belong to their makers.
