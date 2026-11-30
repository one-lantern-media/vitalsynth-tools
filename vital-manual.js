/* VitalSynth Vital Synth Interactive Manual v0.3.0 for vitalsynth.com (One Lantern Media). Built from the tested paste kit; no outside requests.
   Mounts in place of the text marker [[vs-tool:vital-manual]]. Source sha256 1a4a7f074eec067d. */
(function(){var d=document,w=window,K='vital-manual',M='[[vs-tool:'+K+']]',V=w.VST=w.VST||{};if(V[K])return;
var CSS="\n/* Vital Interactive Manual v0.2.0: every rule is scoped to #vital-manual-app */\n#vital-manual-app {\n  --vm-accent: #5b32c7;\n  --vm-accent-strong: #44209e;\n  --vm-accent-soft: #f1ecfd;\n  --vm-text: #1d1a24;\n  --vm-muted: #575265;\n  --vm-line: #ddd8e8;\n  --vm-bg: #ffffff;\n  --vm-bg-alt: #f8f7fb;\n  --vm-warn-bg: #fff7e6;\n  --vm-warn-line: #e8c37a;\n  --vm-ok-bg: #e9f6ee;\n  --vm-ok-text: #19613a;\n  --vm-radius: 10px;\n  --vm-offset: 0px; /* host sticky-header height, set by the script */\n  box-sizing: border-box;\n  max-width: 1320px;\n  margin: 0 auto;\n  padding: 16px 16px 32px;\n  color: var(--vm-text);\n  background: var(--vm-bg);\n  font-family: system-ui, -apple-system, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif;\n  font-size: 16px;\n  line-height: 1.55;\n  text-align: left;\n  overflow-wrap: anywhere;\n}\n#vital-manual-app *,\n#vital-manual-app *::before,\n#vital-manual-app *::after { box-sizing: border-box; }\n#vital-manual-app [hidden] { display: none !important; }\n#vital-manual-app .vm-sr {\n  position: absolute !important; width: 1px; height: 1px; padding: 0; margin: -1px;\n  overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0;\n}\n\n#vital-manual-app [data-vst-h1],\n#vital-manual-app h2,\n#vital-manual-app h3 {\n  font-family: inherit; color: var(--vm-text); letter-spacing: normal; text-transform: none; margin: 0;\n}\n#vital-manual-app [data-vst-h1] { font-size: 1.6rem; line-height: 1.2; font-weight: 700; }\n#vital-manual-app h2 { font-size: 1.35rem; line-height: 1.3; font-weight: 700; }\n#vital-manual-app h3 { font-size: 1rem; line-height: 1.35; font-weight: 700; margin: 0 0 6px; }\n#vital-manual-app p { margin: 0 0 12px; font-size: 1rem; color: inherit; }\n#vital-manual-app ul,\n#vital-manual-app ol { margin: 0 0 12px; padding-left: 1.4em; }\n#vital-manual-app ul { list-style: disc; }\n#vital-manual-app ol { list-style: decimal; }\n#vital-manual-app li { margin: 0 0 6px; }\n#vital-manual-app a { color: var(--vm-accent); text-decoration: underline; text-underline-offset: 2px; }\n#vital-manual-app a:hover { color: var(--vm-accent-strong); }\n#vital-manual-app a:focus-visible,\n#vital-manual-app button:focus-visible,\n#vital-manual-app input:focus-visible,\n#vital-manual-app select:focus-visible,\n#vital-manual-app summary:focus-visible,\n#vital-manual-app [tabindex=\"-1\"]:focus-visible {\n  outline: 3px solid var(--vm-accent); outline-offset: 2px; border-radius: 4px;\n}\n#vital-manual-app .vm-article-title:focus { outline: none; }\n#vital-manual-app .vm-article-title:focus-visible { outline: 3px solid var(--vm-accent); }\n\n/* header: one compact band */\n#vital-manual-app .vm-header { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 12px; margin-bottom: 14px; }\n#vital-manual-app .vm-kicker {\n  display: inline-block; margin: 0; padding: 2px 10px; border-radius: 999px;\n  background: var(--vm-accent-soft); color: var(--vm-accent-strong); font-size: .8rem; font-weight: 600;\n}\n#vital-manual-app .vm-disclaimer { flex-basis: 100%; color: var(--vm-muted); font-size: .85rem; margin: 0; }\n\n/* no-JS fallback */\n#vital-manual-app .vm-fallback {\n  border: 1px solid var(--vm-line); border-radius: var(--vm-radius); padding: 16px; background: var(--vm-bg-alt);\n}\n#vital-manual-app.vm-js .vm-fallback { display: none; }\n\n/* layout: sidebar + article */\n#vital-manual-app .vm-layout { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }\n#vital-manual-app .vm-side { display: flex; flex-direction: column; gap: 10px; min-width: 0; }\n@media (min-width: 900px) {\n  #vital-manual-app .vm-layout { grid-template-columns: minmax(260px, 320px) minmax(0, 1fr); gap: 28px; align-items: start; }\n  #vital-manual-app .vm-side {\n    position: sticky; top: calc(var(--vm-offset) + 12px);\n    max-height: calc(100vh - var(--vm-offset) - 24px);\n  }\n  #vital-manual-app .vm-results { flex: 1 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain; }\n}\n@media (max-width: 899px) {\n  /* With an article open on narrow screens, show it first; the list follows. */\n  #vital-manual-app.vm-has-article .vm-article { order: -1; }\n  #vital-manual-app .vm-results { max-height: none; }\n}\n\n/* search */\n#vital-manual-app .vm-search { margin: 0; }\n#vital-manual-app .vm-input {\n  display: block; width: 100%; height: auto; margin: 0; padding: 10px 12px;\n  font: inherit; font-size: 1rem; color: var(--vm-text); background: #fff;\n  border: 2px solid var(--vm-line); border-radius: var(--vm-radius); box-shadow: none; appearance: none;\n}\n#vital-manual-app .vm-input:focus { border-color: var(--vm-accent); }\n#vital-manual-app .vm-hint { color: var(--vm-muted); font-size: .86rem; margin: 6px 0 0; }\n\n/* filters + sort */\n#vital-manual-app .vm-tools { display: flex; align-items: flex-start; gap: 8px; flex-wrap: wrap; }\n#vital-manual-app .vm-filterbox { flex: 1 1 140px; min-width: 0; border: 1px solid var(--vm-line); border-radius: 8px; background: #fff; }\n#vital-manual-app .vm-filter-summary {\n  cursor: pointer; padding: 6px 10px; font-size: .9rem; font-weight: 600; list-style: none;\n  white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-height: 36px; display: flex; align-items: center;\n}\n#vital-manual-app .vm-filter-summary::-webkit-details-marker { display: none; }\n#vital-manual-app .vm-filter-summary::before { content: \"\\25B8\"; margin-right: 6px; color: var(--vm-muted); }\n#vital-manual-app .vm-filterbox[open] .vm-filter-summary::before { content: \"\\25BE\"; }\n#vital-manual-app .vm-filter-active { font-weight: 500; color: var(--vm-accent-strong); overflow: hidden; text-overflow: ellipsis; }\n#vital-manual-app .vm-filterbox.vm-has-active { border-color: var(--vm-accent); }\n#vital-manual-app .vm-filter-body { padding: 4px 10px 10px; }\n#vital-manual-app .vm-group { border: 0; margin: 0 0 8px; padding: 0; min-width: 0; }\n#vital-manual-app .vm-group legend {\n  padding: 0; margin: 0 0 4px; font-size: .75rem; font-weight: 700; color: var(--vm-muted);\n  text-transform: uppercase; letter-spacing: .04em;\n}\n#vital-manual-app .vm-chips { display: flex; flex-wrap: wrap; gap: 5px; }\n#vital-manual-app button {\n  font: inherit; line-height: 1.3; margin: 0; cursor: pointer; text-transform: none; letter-spacing: normal; box-shadow: none;\n}\n#vital-manual-app .vm-chip {\n  min-height: 32px; padding: 4px 10px; border-radius: 999px; font-size: .84rem; font-weight: 500;\n  color: var(--vm-text); background: #fff; border: 1px solid var(--vm-line);\n}\n#vital-manual-app .vm-chip:hover { border-color: var(--vm-accent); }\n#vital-manual-app .vm-chip[aria-pressed=\"true\"] { background: var(--vm-accent); border-color: var(--vm-accent); color: #fff; }\n#vital-manual-app .vm-chip[aria-pressed=\"true\"]::before { content: \"\\2713\\00a0\"; }\n#vital-manual-app .vm-sortbox { display: flex; align-items: center; gap: 6px; font-size: .9rem; }\n#vital-manual-app .vm-sortbox label { font-weight: 600; color: var(--vm-muted); }\n#vital-manual-app .vm-sort {\n  font: inherit; font-size: .9rem; height: 36px; padding: 0 8px; margin: 0; color: var(--vm-text);\n  background: #fff; border: 1px solid var(--vm-line); border-radius: 8px; box-shadow: none; width: auto;\n}\n\n/* status */\n#vital-manual-app .vm-statusbar {\n  display: flex; align-items: center; justify-content: space-between; gap: 8px;\n  padding: 0 0 8px; border-bottom: 1px solid var(--vm-line);\n}\n#vital-manual-app .vm-count { margin: 0; font-size: .88rem; font-weight: 600; color: var(--vm-muted); }\n#vital-manual-app .vm-clear {\n  min-height: 30px; padding: 3px 10px; border-radius: 8px; font-size: .84rem; color: var(--vm-accent-strong);\n  background: transparent; border: 1px solid var(--vm-accent);\n}\n#vital-manual-app .vm-clear:hover { background: var(--vm-accent-soft); }\n\n/* results list */\n#vital-manual-app .vm-results { scrollbar-width: thin; scrollbar-color: var(--vm-line) transparent; padding-right: 2px; }\n#vital-manual-app .vm-results::-webkit-scrollbar { width: 8px; }\n#vital-manual-app .vm-results::-webkit-scrollbar-track { background: transparent; }\n#vital-manual-app .vm-results::-webkit-scrollbar-thumb { background: var(--vm-line); border-radius: 8px; }\n#vital-manual-app .vm-list { list-style: none; margin: 0; padding: 0; }\n#vital-manual-app .vm-listgroup { margin: 0 0 10px; }\n#vital-manual-app .vm-group-heading {\n  font-size: .74rem; font-weight: 700; color: var(--vm-muted); text-transform: uppercase; letter-spacing: .05em;\n  margin: 6px 0 2px; padding: 0 8px;\n}\n#vital-manual-app .vm-item { margin: 0 0 1px; }\n#vital-manual-app .vm-item-link {\n  display: block; padding: 5px 8px; border-radius: 6px; text-decoration: none; color: var(--vm-text);\n  border-left: 3px solid transparent;\n}\n#vital-manual-app .vm-item-link:hover { background: var(--vm-bg-alt); color: var(--vm-text); }\n#vital-manual-app .vm-item-link[aria-current=\"page\"] { background: var(--vm-accent-soft); border-left-color: var(--vm-accent); }\n#vital-manual-app .vm-item-title { display: block; font-size: .92rem; font-weight: 600; line-height: 1.3; }\n#vital-manual-app .vm-item-meta { display: block; font-size: .76rem; color: var(--vm-muted); }\n#vital-manual-app .vm-grouped .vm-meta-topic { display: none; }\n#vital-manual-app .vm-empty { padding: 12px; border: 1px dashed var(--vm-line); border-radius: var(--vm-radius); font-size: .92rem; }\n\n/* article */\n#vital-manual-app .vm-article {\n  min-width: 0; padding: 18px 22px; border: 1px solid var(--vm-line); border-radius: var(--vm-radius); background: #fff;\n  scroll-margin-top: calc(var(--vm-offset) + 12px);\n}\n#vital-manual-app .vm-article-title { margin: 0 0 8px; }\n#vital-manual-app .vm-article h3 { margin-top: 0; }\n#vital-manual-app .vm-summary { font-size: 1.05rem; color: var(--vm-muted); }\n#vital-manual-app .vm-meta { display: flex; flex-wrap: wrap; gap: 6px; margin: 0 0 10px; }\n#vital-manual-app .vm-badge {\n  display: inline-block; padding: 2px 10px; border-radius: 999px; font-size: .78rem; font-weight: 600;\n  background: var(--vm-bg-alt); border: 1px solid var(--vm-line); color: var(--vm-text);\n}\n#vital-manual-app .vm-st-official,\n#vital-manual-app .vm-st-tested { background: var(--vm-ok-bg); border-color: #9fd3b2; color: var(--vm-ok-text); }\n#vital-manual-app .vm-st-cross-checked { background: var(--vm-accent-soft); border-color: #cbbdf2; color: var(--vm-accent-strong); }\n#vital-manual-app .vm-legend { list-style: none; padding: 0; display: flex; flex-wrap: wrap; gap: 6px; }\n#vital-manual-app .vm-sec { margin: 16px 0 0; }\n#vital-manual-app .vm-table-wrap { overflow-x: auto; margin: 8px 0 4px; }\n#vital-manual-app .vm-table { border-collapse: collapse; font-size: .92rem; min-width: 60%; }\n#vital-manual-app .vm-table th,\n#vital-manual-app .vm-table td { border: 1px solid var(--vm-line); padding: 5px 10px; text-align: left; vertical-align: top; font-family: inherit; text-transform: none; letter-spacing: normal; }\n#vital-manual-app .vm-table thead th { background: var(--vm-bg-alt); font-weight: 700; }\n#vital-manual-app .vm-table tbody th { font-weight: 600; }\n#vital-manual-app .vm-table th { white-space: nowrap; }\n#vital-manual-app .vm-steps ol { padding-left: 1.6em; }\n#vital-manual-app .vm-steps li { padding-left: 4px; margin-bottom: 7px; }\n#vital-manual-app .vm-caveats,\n#vital-manual-app .vm-note {\n  background: var(--vm-warn-bg); border-left: 4px solid var(--vm-warn-line); border-radius: 6px; padding: 10px 14px;\n}\n#vital-manual-app .vm-caveats ul { margin-bottom: 0; }\n#vital-manual-app .vm-sources { padding-left: 1.6em; list-style: decimal; }\n#vital-manual-app .vm-sources li { margin-bottom: 8px; }\n#vital-manual-app .vm-cite { font-size: .72em; line-height: 0; vertical-align: super; margin-left: 1px; color: var(--vm-accent-strong); font-weight: 700; }\n#vital-manual-app .vm-src-meta { color: var(--vm-muted); font-size: .88rem; }\n#vital-manual-app .vm-src-supports { display: block; color: var(--vm-muted); font-size: .86rem; }\n#vital-manual-app .vm-facts { display: grid; grid-template-columns: max-content minmax(0, 1fr); gap: 4px 14px; margin: 0; font-size: .9rem; }\n#vital-manual-app .vm-facts dt { font-weight: 700; margin: 0; }\n#vital-manual-app .vm-facts dd { margin: 0; color: var(--vm-muted); }\n@media (max-width: 480px) {\n  #vital-manual-app .vm-facts { grid-template-columns: minmax(0, 1fr); }\n  #vital-manual-app .vm-facts dd { margin-bottom: 8px; }\n  #vital-manual-app .vm-article { padding: 14px; }\n  #vital-manual-app [data-vst-h1] { font-size: 1.35rem; }\n  #vital-manual-app h2 { font-size: 1.2rem; }\n}\n#vital-manual-app .vm-actions {\n  display: flex; flex-wrap: wrap; align-items: center; gap: 10px 16px; margin: 20px 0 0; padding-top: 14px;\n  border-top: 1px solid var(--vm-line);\n}\n#vital-manual-app .vm-copy {\n  min-height: 36px; padding: 6px 14px; border-radius: 8px; background: var(--vm-accent); color: #fff; border: 1px solid var(--vm-accent); font-weight: 600;\n}\n#vital-manual-app .vm-copy:hover { background: var(--vm-accent-strong); }\n#vital-manual-app .vm-actions .vm-suggest { font-weight: 600; }\n#vital-manual-app .vm-copy-msg { flex-basis: 100%; font-size: .88rem; color: var(--vm-muted); }\n#vital-manual-app .vm-copy-msg:empty { display: none; }\n#vital-manual-app .vm-copy-field {\n  width: 100%; max-width: 520px; padding: 8px; font: inherit; font-size: .9rem; border: 1px solid var(--vm-line); border-radius: 6px;\n}\n#vital-manual-app .vm-suggest-hint { margin-top: 10px; }\n\n@media (prefers-reduced-motion: reduce) {\n  #vital-manual-app * { scroll-behavior: auto !important; transition: none !important; }\n}\n",HTML="<section id=\"vital-manual-app\" class=\"vm\" aria-labelledby=\"vm-page-title\" data-vm-build=\"202611182127\" data-vm-sticky-header=\".js-nav\">\n  <header class=\"vm-header\">\n    <h2 data-vst-h1 id=\"vm-page-title\">Vital Synth Interactive Manual</h2>\n    <p class=\"vm-kicker\">Unofficial guide</p>\n    <p class=\"vm-disclaimer\">Unofficial and independent. Not affiliated with or endorsed by Vital Audio. Written from published community guides and the author&#39;s own checks in Vital 1.5.5.</p>\n  </header>\n  <div class=\"vm-fallback\">\n    <p><strong>The interactive manual needs JavaScript.</strong> If it doesn't load, these independent guides and official channels cover the same ground:</p>\n    <ul>\n      <li><a href=\"https://davidmvogel.com/docs/Vital/Overview\">Documentation Overview</a> (David Vogel)</li>\n      <li><a href=\"https://hooklineismyhomie.weebly.com/vital-user-manual.html\">Vital User Manual (PDF, May 2024)</a> (Zachary Hill (Hookline), community-made)</li>\n      <li><a href=\"https://forum.vital.audio/t/vital-community-documentation-not-an-offical-manual/5206\">Vital Community Documentation (not an official manual)</a> (Vital forum community)</li>\n      <li><a href=\"https://forum.vital.audio/c/questions-and-support/7\">Vital forum: Questions and Support</a> (Vital forum)</li>\n      <li><a href=\"https://vital.audio/\">Vital website</a> (Vital Audio)</li>\n    </ul>\n  </div>\n  <div class=\"vm-mount\"></div>\n  <script type=\"application/json\" class=\"vm-data\">{\"manual\":{\"title\":\"Vital Synth Interactive Manual\",\"disclaimer\":\"Unofficial and independent. Not affiliated with or endorsed by Vital Audio. Written from published community guides and the author's own checks in Vital 1.5.5.\",\"versionNotice\":\"Written for Vital 1.5.5. Articles marked \\\"Tested in Vital\\\" were checked in 1.5.5. Articles marked \\\"Unverified in Vital\\\" come from two community guides that don't say which Vital version they describe, and haven't been tested step by step yet. If something doesn't match your copy, check its version.\",\"intro\":\"Search for what you want to do, or browse by topic. Every article lists its sources, how it was checked and when.\",\"suggestEdit\":{\"url\":\"/contact\",\"label\":\"Suggest an edit\"},\"notYetCovered\":[\"the wavetable editor\",\"detailed settings for each effect\",\"the compressor's band editing\",\"random modulators and note-based sources (velocity, aftertouch, MPE)\",\"MPE setup\",\"skins (themes)\",\"audio and MIDI settings in the standalone app\"]},\"statusLabels\":{\"official\":\"Checked against official Vital material\",\"tested\":\"Tested in Vital\",\"cross-checked\":\"Unverified in Vital \u00b7 two community guides agree\",\"single-source\":\"Single source: needs testing\",\"conflict\":\"Sources disagree: needs testing\",\"starting-point\":\"Starting point \u00b7 adjust by ear\"},\"topics\":[{\"id\":\"interface\",\"label\":\"Interface & controls\"},{\"id\":\"presets\",\"label\":\"Presets & banks\"},{\"id\":\"oscillators\",\"label\":\"Oscillators & sampler\"},{\"id\":\"filters\",\"label\":\"Filters\"},{\"id\":\"modulation\",\"label\":\"Modulation\"},{\"id\":\"effects\",\"label\":\"Effects\"},{\"id\":\"voicing\",\"label\":\"Voices, glide & tuning\"},{\"id\":\"support\",\"label\":\"Performance & help\"},{\"id\":\"recipes\",\"label\":\"Sound design recipes\"}],\"contentTypes\":[{\"id\":\"task\",\"label\":\"Step-by-step\"},{\"id\":\"reference\",\"label\":\"Reference\"},{\"id\":\"troubleshooting\",\"label\":\"Troubleshooting\"},{\"id\":\"recipe\",\"label\":\"Recipe\"}],\"synonyms\":[[\"patch\",\"preset\"],[\"skin\",\"theme\"],[\"envelope\",\"adsr\",\"dahdsr\",\"env\"],[\"glide\",\"portamento\",\"porta\"],[\"voices\",\"polyphony\",\"poly\"],[\"unison\",\"supersaw\",\"detune\",\"stack\"],[\"lfo\",\"low frequency oscillator\",\"wobble\"],[\"macro\",\"macros\",\"performance knob\"],[\"oversampling\",\"quality\",\"aliasing\"],[\"cpu\",\"performance\",\"lag\",\"crackle\"],[\"bank\",\"vitalbank\",\"pack\",\"expansion\"],[\"microtuning\",\"tuning\",\"scale\",\"scl\",\"temperament\"],[\"fx\",\"effects\",\"effect\"],[\"matrix\",\"mod matrix\",\"routing list\"],[\"sampler\",\"sample\",\"audio file\"],[\"zoom\",\"window size\",\"resize\",\"scale ui\"],[\"bipolar\",\"polarity\",\"unipolar\"],[\"remove\",\"delete\",\"disconnect\",\"unassign\"],[\"wavetable\",\"waveform\",\"wave\"],[\"help\",\"support\",\"bug\",\"forum\",\"discord\"],[\"432\",\"432 hz\",\"a432\",\"verdi tuning\"],[\"folder\",\"location\",\"where are\",\"finder\"],[\"recipe\",\"how to make\",\"sound design\",\"patch idea\"],[\"reese\",\"dnb bass\",\"drum and bass\"],[\"sub\",\"sub bass\",\"808\"],[\"bell\",\"singing bowl\",\"chime\"],[\"pad\",\"ambient\",\"atmosphere\"],[\"drone\",\"texture\",\"soundscape\"]],\"sources\":{\"vogel-overview\":{\"title\":\"Documentation Overview\",\"author\":\"David Vogel\",\"url\":\"https://davidmvogel.com/docs/Vital/Overview\",\"kind\":\"Community guide\"},\"vogel-global\":{\"title\":\"Vital User Guide: Global Controls & Header Bar\",\"author\":\"David Vogel\",\"url\":\"https://davidmvogel.com/docs/Vital/UserGuide/Global-Controls-and-Header-Bar\",\"kind\":\"Community guide\"},\"vogel-mod\":{\"title\":\"Vital User Guide: Modulation\",\"author\":\"David Vogel\",\"url\":\"https://davidmvogel.com/docs/Vital/UserGuide/Modulation\",\"kind\":\"Community guide\"},\"vogel-osc\":{\"title\":\"Vital User Guide: Oscillators & Sampler\",\"author\":\"David Vogel\",\"url\":\"https://davidmvogel.com/docs/Vital/UserGuide/Oscillators-and-Sampler\",\"kind\":\"Community guide\"},\"vogel-filters\":{\"title\":\"Vital User Guide: Filters\",\"author\":\"David Vogel\",\"url\":\"https://davidmvogel.com/docs/Vital/UserGuide/Filters\",\"kind\":\"Community guide\"},\"vogel-envlfo\":{\"title\":\"Vital User Guide: Envelopes & LFOs\",\"author\":\"David Vogel\",\"url\":\"https://davidmvogel.com/docs/Vital/UserGuide/Envelopes-and-LFOs\",\"kind\":\"Community guide\"},\"vogel-fx\":{\"title\":\"Vital User Guide: Effects\",\"author\":\"David Vogel\",\"url\":\"https://davidmvogel.com/docs/Vital/UserGuide/Effects\",\"kind\":\"Community guide\"},\"vogel-adv\":{\"title\":\"Vital User Guide: Advanced\",\"author\":\"David Vogel\",\"url\":\"https://davidmvogel.com/docs/Vital/UserGuide/Advanced\",\"kind\":\"Community guide\"},\"hookline\":{\"title\":\"Vital User Manual (PDF, May 2024)\",\"author\":\"Zachary Hill (Hookline), community-made\",\"url\":\"https://hooklineismyhomie.weebly.com/vital-user-manual.html\",\"kind\":\"Community manual\"},\"community-doc\":{\"title\":\"Vital Community Documentation (not an official manual)\",\"author\":\"Vital forum community\",\"url\":\"https://forum.vital.audio/t/vital-community-documentation-not-an-offical-manual/5206\",\"kind\":\"Community project\"},\"vital-home\":{\"title\":\"Vital website\",\"author\":\"Vital Audio\",\"url\":\"https://vital.audio/\",\"kind\":\"Official\"},\"vital-github\":{\"title\":\"mtytel/vital source repository README\",\"author\":\"Matt Tytel\",\"url\":\"https://github.com/mtytel/vital\",\"kind\":\"Official\"},\"vital-forum-support\":{\"title\":\"Vital forum: Questions and Support\",\"author\":\"Vital forum\",\"url\":\"https://forum.vital.audio/c/questions-and-support/7\",\"kind\":\"Official forum\"},\"tested-155\":{\"title\":\"Checks in Vital 1.5.5 on macOS: saved preset files, a save-and-reload test and on-screen checks (Nov 2026)\",\"author\":\"This manual's author\",\"kind\":\"Tested in Vital\"}},\"articles\":[{\"vitalVersionCoverage\":\"Target: Vital 1.5.5 (not yet tested in 1.5.5). Based on David Vogel's User Guide (\u00a9 2025, no version stated) and Hookline's Vital User Manual (PDF dated May 2024, no version stated).\",\"platforms\":\"Not platform-specific unless noted\",\"researchedAt\":\"2026-11-18\",\"verifiedAt\":\"2026-11-18\",\"verificationMethod\":\"Compared two independent community guides (David Vogel, Hookline). Not tested in Vital.\",\"verificationStatus\":\"cross-checked\",\"id\":\"a01\",\"slug\":\"main-tabs\",\"title\":\"Find your way around Vital's four main tabs\",\"summary\":\"What lives on the Voice, Effects, Matrix and Advanced tabs, so you know where to look first.\",\"topic\":\"interface\",\"contentType\":\"reference\",\"tags\":[\"navigation\",\"tabs\",\"layout\",\"getting started\",\"voice\",\"effects\",\"matrix\",\"advanced\"],\"synonyms\":[\"pages\",\"sections\",\"where is\"],\"uiLocation\":\"Tab names along the top header bar\",\"prerequisites\":[],\"sections\":[{\"heading\":\"Voice\",\"body\":\"The sound sources and tone shaping: three wavetable oscillators, the sampler and two filters. Modulators such as envelopes, LFOs and macros are shown alongside them.\"},{\"heading\":\"Effects\",\"body\":\"The effects rack. Vital offers nine effects: chorus, compressor, delay, distortion, EQ, filter, flanger, phaser and reverb.\"},{\"heading\":\"Matrix\",\"body\":\"A list of every modulation connection in the current preset, where you can review and fine-tune each one.\"},{\"heading\":\"Advanced\",\"body\":\"Global settings such as oversampling and voice handling, plus extra per-oscillator options like unison stacking.\"},{\"heading\":\"Elsewhere on screen\",\"body\":\"The preset name and preset menu sit in the header. Global note settings (Voices, Bend, glide and related controls) sit on the right-hand side of the interface.\"}],\"steps\":[],\"expectedResult\":\"\",\"caveats\":[],\"relatedIds\":[\"a02\",\"a04\",\"a18\",\"a32\"],\"sources\":[{\"id\":\"vogel-global\",\"supports\":\"Four main tabs and what each holds; note settings location\"},{\"id\":\"hookline\",\"supports\":\"\u00a71.2 General Navigation (four tabs); \u00a75.0 nine effects; \u00a76.0 global settings\"}]},{\"vitalVersionCoverage\":\"Target: Vital 1.5.5 (not yet tested in 1.5.5). Based on David Vogel's User Guide (\u00a9 2025, no version stated) and Hookline's Vital User Manual (PDF dated May 2024, no version stated).\",\"platforms\":\"Not platform-specific unless noted\",\"researchedAt\":\"2026-11-18\",\"verifiedAt\":\"2026-11-18\",\"verificationMethod\":\"Compared two independent community guides (David Vogel, Hookline). Not tested in Vital.\",\"verificationStatus\":\"cross-checked\",\"id\":\"a02\",\"slug\":\"resize-window\",\"title\":\"Change the size of Vital's window\",\"summary\":\"Pick a different display size from the menu at the upper left of the header.\",\"topic\":\"interface\",\"contentType\":\"task\",\"tags\":[\"window\",\"size\",\"display\",\"zoom\",\"header\",\"check for updates\"],\"synonyms\":[\"too small\",\"too big\",\"ui scale\"],\"uiLocation\":\"Vital logo / system menu at the upper left of the header\",\"prerequisites\":[],\"steps\":[\"Click the Vital logo at the upper-left corner of the header to open its menu.\",\"Choose one of the listed display sizes.\"],\"expectedResult\":\"Vital redraws at the size you chose.\",\"caveats\":[\"The same menu has an option to check for updates automatically.\",\"In the standalone app you can also resize by dragging the window corners, and this menu gives access to audio and MIDI settings.[^vogel-global]\"],\"relatedIds\":[\"a01\"],\"sources\":[{\"id\":\"vogel-global\",\"supports\":\"System menu: zoom levels, Check for updates, audio/MIDI settings, corner dragging in standalone\"},{\"id\":\"hookline\",\"supports\":\"\u00a71.1 Sizing: click the Vital symbol at upper left; update option\"}]},{\"vitalVersionCoverage\":\"Target: Vital 1.5.5 (not yet tested in 1.5.5). Based on David Vogel's User Guide (\u00a9 2025, no version stated) and Hookline's Vital User Manual (PDF dated May 2024, no version stated).\",\"platforms\":\"Modifier keys may differ by operating system (see caveats)\",\"researchedAt\":\"2026-11-18\",\"verifiedAt\":\"2026-11-18\",\"verificationMethod\":\"Compared two independent community guides (David Vogel, Hookline). Not tested in Vital.\",\"verificationStatus\":\"cross-checked\",\"id\":\"a03\",\"slug\":\"adjust-controls\",\"title\":\"Adjust a knob, type an exact value or reset it\",\"summary\":\"Drag to change a control, type a precise number, or return it to its default.\",\"topic\":\"interface\",\"contentType\":\"task\",\"tags\":[\"knob\",\"slider\",\"value\",\"default\",\"reset\",\"fine tune\",\"enter value\",\"double click\"],\"synonyms\":[\"precise\",\"exact number\",\"fine adjustment\"],\"uiLocation\":\"Any knob or slider\",\"prerequisites\":[],\"steps\":[\"To change a value, click the control and drag.\",\"To type an exact value, right-click the control, choose \\\"Enter Value\\\", type the number and confirm.\",\"To return a control to its default, double-click it. The right-click menu also has a reset-to-default item.\"],\"expectedResult\":\"The control shows the new value; a double-click puts it back to where a fresh preset would have it.\",\"caveats\":[\"For finer adjustment, hold a modifier key while dragging. Sources differ on the key: Cmd[^vogel-global] (macOS) or Ctrl.[^hookline] It may depend on your operating system.\",\"Alt/Option-click is a shortcut for typing a value.\"],\"relatedIds\":[\"a15\"],\"sources\":[{\"id\":\"vogel-global\",\"supports\":\"Drag, Opt+click / Enter Value, double-click / default value (macOS conventions)\"},{\"id\":\"hookline\",\"supports\":\"\u00a71.4 Parameter Adjustments: drag, Ctrl fine-tune, Alt to type, Enter Value, double-click reset\"}]},{\"vitalVersionCoverage\":\"Target: Vital 1.5.5 (not yet tested in 1.5.5). Based on David Vogel's User Guide (\u00a9 2025, no version stated) and Hookline's Vital User Manual (PDF dated May 2024, no version stated).\",\"platforms\":\"Not platform-specific unless noted\",\"researchedAt\":\"2026-11-18\",\"verifiedAt\":\"2026-11-18\",\"verificationMethod\":\"Compared two independent community guides (David Vogel, Hookline). Not tested in Vital.\",\"verificationStatus\":\"cross-checked\",\"id\":\"a04\",\"slug\":\"browse-presets\",\"title\":\"Find and load a preset\",\"summary\":\"Open the preset browser from the header, then narrow the list by search, folder or style.\",\"topic\":\"presets\",\"contentType\":\"task\",\"tags\":[\"preset browser\",\"load\",\"browse\",\"search\",\"favorites\",\"sort\",\"style\"],\"synonyms\":[\"open preset\",\"find sound\",\"favourite\"],\"uiLocation\":\"Preset name in the header bar\",\"prerequisites\":[],\"steps\":[\"Click the preset name in the header. The preset browser opens. (The preset menu's \\\"Browse Presets\\\" item does the same.)\",\"Narrow the list: type in the search box, or pick a folder or style on the left-hand side.\",\"Click a column heading to sort the list, for example by name or author.\",\"Click a preset in the list to load it.\"],\"expectedResult\":\"The chosen preset loads and its name appears in the header.\",\"caveats\":[\"Click the star next to a preset to add it to your favourites,[^hookline] then filter the browser by favourites.\"],\"relatedIds\":[\"a05\",\"a06\",\"a08\"],\"sources\":[{\"id\":\"vogel-global\",\"supports\":\"Clicking preset name opens browser; search by text, category, folder, favourites; sort by column; Browse Presets item\"},{\"id\":\"hookline\",\"supports\":\"\u00a71.3 Presets: preset selector opens browser, folders and style tags, sorting, star for favourites\"}]},{\"vitalVersionCoverage\":\"Target: Vital 1.5.5 (not yet tested in 1.5.5). Based on David Vogel's User Guide (\u00a9 2025, no version stated) and Hookline's Vital User Manual (PDF dated May 2024, no version stated).\",\"platforms\":\"Not platform-specific unless noted\",\"researchedAt\":\"2026-11-18\",\"verifiedAt\":\"2026-11-18\",\"verificationMethod\":\"Compared two independent community guides (David Vogel, Hookline). Not tested in Vital.\",\"verificationStatus\":\"cross-checked\",\"id\":\"a05\",\"slug\":\"save-preset\",\"title\":\"Save your sound as a preset\",\"summary\":\"Store the current settings with a name, author, style and notes.\",\"topic\":\"presets\",\"contentType\":\"task\",\"tags\":[\"save\",\"store\",\"user preset\",\"author\",\"comments\",\"style\"],\"synonyms\":[\"keep my sound\",\"save patch\"],\"uiLocation\":\"Preset menu in the header (\\\"Save Preset\\\")\",\"prerequisites\":[],\"steps\":[\"In the header, open the preset menu and choose \\\"Save Preset\\\".\",\"In the save dialog, enter a name and, if you like, an author, a style and comments.\",\"Confirm to save.\"],\"expectedResult\":\"The preset is stored in your user presets and can be found in the preset browser.\",\"caveats\":[\"There is also a save button next to the preset name.[^hookline]\",\"Style choices are Bass, Lead, Keys, Pad, Percussion, Sequence, Experiment, SFX and Template.[^tested-155]\"],\"relatedIds\":[\"a04\",\"a07\",\"a33\"],\"sources\":[{\"id\":\"vogel-global\",\"supports\":\"Save Preset opens a dialog for name, author, style and comments\"},{\"id\":\"hookline\",\"supports\":\"\u00a71.3 Save Preset: saves to user presets folder with name, author, style tags, comments\"},{\"id\":\"tested-155\",\"supports\":\"Style list read from saved presets\"}]},{\"vitalVersionCoverage\":\"Target: Vital 1.5.5 (not yet tested in 1.5.5). Based on David Vogel's User Guide (\u00a9 2025, no version stated) and Hookline's Vital User Manual (PDF dated May 2024, no version stated).\",\"platforms\":\"Not platform-specific unless noted\",\"researchedAt\":\"2026-11-18\",\"verifiedAt\":\"2026-11-18\",\"verificationMethod\":\"Compared two independent community guides (David Vogel, Hookline). Not tested in Vital.\",\"verificationStatus\":\"cross-checked\",\"id\":\"a06\",\"slug\":\"import-bank\",\"title\":\"Import or export a preset bank\",\"summary\":\"Bring in a whole pack of presets at once, or bundle your own to share.\",\"topic\":\"presets\",\"contentType\":\"task\",\"tags\":[\"import bank\",\"export bank\",\"vitalbank\",\"pack\",\"install presets\"],\"synonyms\":[\"install pack\",\"add presets\",\"download presets\"],\"uiLocation\":\"Preset menu in the header (\\\"Import Bank\\\", \\\"Export Bank\\\")\",\"prerequisites\":[\"A bank file to import (.vitalbank).[^tested-155]\"],\"steps\":[\"Open the preset menu in the header and choose \\\"Import Bank\\\".\",\"Select the bank file in the file browser and confirm.\",\"Open the preset browser to find the new presets.\",\"To share your own work instead, choose \\\"Export Bank\\\" from the same menu and pick what to include.\"],\"expectedResult\":\"The imported bank's presets are available in the preset browser.\",\"caveats\":[\"A .vitalbank file is a ZIP archive. If importing fails, rename it to .zip, extract it, and copy the contents into the matching subfolders of your Vital folder.[^vogel-global]\",\"Export Bank lists the contents of your User folder; use the \\\"+\\\" buttons to add presets, wavetables, LFOs and samples.[^vogel-global]\"],\"relatedIds\":[\"a04\",\"a07\",\"a33\",\"a34\"],\"sources\":[{\"id\":\"vogel-global\",\"supports\":\"Import Bank (.vitalbank), ZIP workaround, Export Bank contents\"},{\"id\":\"hookline\",\"supports\":\"\u00a71.3 Preset Options: Import Bank and Export Bank\"},{\"id\":\"tested-155\",\"supports\":\".vitalbank file type checked in Vital 1.5.5\"}]},{\"vitalVersionCoverage\":\"Target: Vital 1.5.5 (not yet tested in 1.5.5). Based on David Vogel's User Guide (\u00a9 2025, no version stated) and Hookline's Vital User Manual (PDF dated May 2024, no version stated).\",\"platforms\":\"Not platform-specific unless noted\",\"researchedAt\":\"2026-11-18\",\"verifiedAt\":\"2026-11-18\",\"verificationMethod\":\"Compared two independent community guides (David Vogel, Hookline). Not tested in Vital.\",\"verificationStatus\":\"cross-checked\",\"id\":\"a07\",\"slug\":\"open-export-preset-file\",\"title\":\"Open or share a single preset file\",\"summary\":\"Load a .vital file from anywhere on your computer, or export one to send to someone.\",\"topic\":\"presets\",\"contentType\":\"task\",\"tags\":[\"open external preset\",\"export preset\",\".vital\",\"share\",\"file\"],\"synonyms\":[\"send preset\",\"load file\"],\"uiLocation\":\"Preset menu in the header\",\"prerequisites\":[],\"steps\":[\"To load a preset file, open the preset menu and choose \\\"Open External Preset\\\", then pick the file.\",\"To share the current sound, choose \\\"Export Preset\\\" and choose where to save the file.\"],\"expectedResult\":\"The external preset loads, or a preset file is written where you chose.\",\"caveats\":[\"Preset files use the .vital extension.[^tested-155]\"],\"relatedIds\":[\"a05\",\"a06\",\"a33\"],\"sources\":[{\"id\":\"vogel-global\",\"supports\":\"Open External Preset and Export Preset use .vital files\"},{\"id\":\"hookline\",\"supports\":\"\u00a71.3 Preset Options: Open External Preset, Export Preset\"},{\"id\":\"tested-155\",\"supports\":\".vital file type checked in Vital 1.5.5\"}]},{\"vitalVersionCoverage\":\"Target: Vital 1.5.5 (not yet tested in 1.5.5). Based on David Vogel's User Guide (\u00a9 2025, no version stated) and Hookline's Vital User Manual (PDF dated May 2024, no version stated).\",\"platforms\":\"Not platform-specific unless noted\",\"researchedAt\":\"2026-11-18\",\"verifiedAt\":\"2026-11-18\",\"verificationMethod\":\"Compared two independent community guides (David Vogel, Hookline). Not tested in Vital.\",\"verificationStatus\":\"cross-checked\",\"id\":\"a08\",\"slug\":\"initialize-preset\",\"title\":\"Start from a blank patch\",\"summary\":\"Reset everything to Vital's starting sound before designing from scratch.\",\"topic\":\"presets\",\"contentType\":\"task\",\"tags\":[\"initialize\",\"init\",\"default\",\"blank\",\"new sound\",\"from scratch\"],\"synonyms\":[\"reset synth\",\"new patch\",\"init patch\"],\"uiLocation\":\"Preset menu in the header (\\\"Initialize Preset\\\")\",\"prerequisites\":[\"Save your current sound first if you want to keep it.\"],\"steps\":[\"Open the preset menu in the header.\",\"Choose \\\"Initialize Preset\\\".\"],\"expectedResult\":\"Vital loads its default settings: oscillator 1 playing a saw wave[^tested-155] with a simple envelope and LFO.[^vogel-global]\",\"caveats\":[],\"relatedIds\":[\"a05\"],\"sources\":[{\"id\":\"vogel-global\",\"supports\":\"Initialize Preset and what the default patch contains\"},{\"id\":\"hookline\",\"supports\":\"\u00a71.3 Preset Options: Initialize Preset loads default settings\"},{\"id\":\"tested-155\",\"supports\":\"Default wavetable is a saw (seen on screen)\"}]},{\"vitalVersionCoverage\":\"Target: Vital 1.5.5 (not yet tested in 1.5.5). Based on David Vogel's User Guide (\u00a9 2025, no version stated) and Hookline's Vital User Manual (PDF dated May 2024, no version stated).\",\"platforms\":\"Not platform-specific unless noted\",\"researchedAt\":\"2026-11-18\",\"verifiedAt\":\"2026-11-18\",\"verificationMethod\":\"Compared two independent community guides (David Vogel, Hookline). Not tested in Vital.\",\"verificationStatus\":\"cross-checked\",\"id\":\"a09\",\"slug\":\"choose-wavetable\",\"title\":\"Choose a wavetable for an oscillator\",\"summary\":\"Swap an oscillator's wavetable, change the view and move through its frames.\",\"topic\":\"oscillators\",\"contentType\":\"task\",\"tags\":[\"wavetable\",\"oscillator\",\"frame\",\"2D\",\"3D\",\"spectrum\",\"wavetable editor\",\"pencil\"],\"synonyms\":[\"change wave\",\"load wavetable\"],\"uiLocation\":\"Voice tab, centre of each oscillator panel\",\"prerequisites\":[\"The oscillator is switched on with its power button.\"],\"steps\":[\"On the Voice tab, click the wavetable name in the oscillator's display.\",\"Pick a folder, then a wavetable, from the list that opens.\",\"Use the frame slider to move through the wavetable's frames.\",\"Use the 2D / 3D / SP control to switch between the single-frame view, the 3D view of all frames, and the spectral view.\"],\"expectedResult\":\"The oscillator plays the new wavetable; the display shows the current frame highlighted.\",\"caveats\":[\"To change the wavetable itself, open the wavetable editor with the pencil icon in the display.[^vogel-osc] The editor isn't covered in this manual yet.\",\"Click the star next to a wavetable to add it to your favourites.[^hookline]\"],\"relatedIds\":[\"a10\",\"a11\",\"a12\",\"a35\"],\"sources\":[{\"id\":\"vogel-osc\",\"supports\":\"Click wavetable name, 2D/3D/SP views, frame slider, pencil opens editor\"},{\"id\":\"hookline\",\"supports\":\"\u00a72.1.c Wavetable View: selector, folders, views, slider, editor, favourites star\"}]},{\"vitalVersionCoverage\":\"Target: Vital 1.5.5 (not yet tested in 1.5.5). Based on David Vogel's User Guide (\u00a9 2025, no version stated) and Hookline's Vital User Manual (PDF dated May 2024, no version stated).\",\"platforms\":\"Not platform-specific unless noted\",\"researchedAt\":\"2026-11-18\",\"verifiedAt\":\"2026-11-18\",\"verificationMethod\":\"Compared two independent community guides (David Vogel, Hookline). Not tested in Vital.\",\"verificationStatus\":\"cross-checked\",\"id\":\"a10\",\"slug\":\"route-oscillator\",\"title\":\"Send an oscillator or the sampler to a filter, the effects, or straight out\",\"summary\":\"Choose where each sound source goes next in the signal path.\",\"topic\":\"oscillators\",\"contentType\":\"task\",\"tags\":[\"routing\",\"destination\",\"filter 1\",\"filter 2\",\"direct out\",\"effects\",\"signal flow\"],\"synonyms\":[\"bypass filter\",\"output\"],\"uiLocation\":\"Voice tab, routing option on each oscillator and on the sampler\",\"prerequisites\":[],\"steps\":[\"On the Voice tab, find the routing option on the oscillator (or sampler) you want to change.\",\"Choose Filter 1, Filter 2, both filters, Effects, or Direct Out.\"],\"expectedResult\":\"The source is processed by the chosen path. Direct Out skips both the filters and the effects.\",\"caveats\":[\"Each filter also has input buttons for the oscillators, the sampler and the other filter. Changing them updates the source's routing too.[^hookline]\",\"A source removed from a filter is sent to the effects instead.[^hookline]\"],\"relatedIds\":[\"a14\",\"a09\"],\"sources\":[{\"id\":\"vogel-osc\",\"supports\":\"Routing options Filter 1, Filter 2, Filter 1+2, Effects, Direct Out\"},{\"id\":\"vogel-filters\",\"supports\":\"Filter routing toggles for oscillators, sampler and the other filter\"},{\"id\":\"hookline\",\"supports\":\"\u00a72.1.b and \u00a72.2.b routing options; \u00a72.3 filter input routing\"}]},{\"vitalVersionCoverage\":\"Target: Vital 1.5.5 (not yet tested in 1.5.5). Based on David Vogel's User Guide (\u00a9 2025, no version stated) and Hookline's Vital User Manual (PDF dated May 2024, no version stated).\",\"platforms\":\"Not platform-specific unless noted\",\"researchedAt\":\"2026-11-18\",\"verifiedAt\":\"2026-11-18\",\"verificationMethod\":\"Compared two independent community guides (David Vogel, Hookline). Not tested in Vital.\",\"verificationStatus\":\"cross-checked\",\"id\":\"a11\",\"slug\":\"unison\",\"title\":\"Thicken a sound with unison voices and detune\",\"summary\":\"Stack detuned copies of an oscillator, then shape the stack on the Advanced tab.\",\"topic\":\"oscillators\",\"contentType\":\"task\",\"tags\":[\"unison\",\"detune\",\"stack\",\"chord\",\"stereo\",\"blend\",\"supersaw\",\"spread\"],\"synonyms\":[\"fatter\",\"wider\",\"thicker\"],\"uiLocation\":\"Voice tab (unison controls on each oscillator); Advanced tab (unison options)\",\"prerequisites\":[\"The oscillator is switched on.\"],\"steps\":[\"On the Voice tab, raise the oscillator's unison voice count (1 to 16).\",\"Raise the detune amount to spread the copies apart in pitch.\",\"For more control, open the Advanced tab. Its unison section lights up when the oscillator has more than one voice.\",\"Choose a stack type (for example Octave, Power Chord or Harmonics), and set Detune Range, Unison Blend and Stereo Unison.\"],\"expectedResult\":\"The oscillator sounds wider and thicker. Stack types other than plain unison add intervals such as octaves or chords.\",\"caveats\":[\"More unison voices use more CPU.\",\"The default detune range is 2 semitones.[^hookline]\",\"The Advanced tab also has Table Spread, Spect Spread and Dist Spread, which spread the voices across the wavetable position and the two morph knobs.\",\"Detune is shown as a percentage. The default is 20%, and the knob is curved, so small amounts sit in the first half of its travel.[^tested-155]\"],\"relatedIds\":[\"a12\",\"a25\",\"a30\"],\"sources\":[{\"id\":\"vogel-osc\",\"supports\":\"Unison voices 1\u201316, detune amount\"},{\"id\":\"vogel-adv\",\"supports\":\"Stack options, Detune Range, Unison Blend, Stereo Unison, Table/Spect/Dist Spread\"},{\"id\":\"hookline\",\"supports\":\"\u00a72.1.d unison and CPU note; \u00a77.1 advanced unison settings and default detune range\"},{\"id\":\"tested-155\",\"supports\":\"Detune display, default and curve checked on screen\"}]},{\"vitalVersionCoverage\":\"Target: Vital 1.5.5 (not yet tested in 1.5.5). Based on David Vogel's User Guide (\u00a9 2025, no version stated) and Hookline's Vital User Manual (PDF dated May 2024, no version stated).\",\"platforms\":\"Not platform-specific unless noted\",\"researchedAt\":\"2026-11-18\",\"verifiedAt\":\"2026-11-18\",\"verificationMethod\":\"Compared two independent community guides (David Vogel, Hookline). Not tested in Vital.\",\"verificationStatus\":\"cross-checked\",\"id\":\"a12\",\"slug\":\"oscillator-morph-knobs\",\"title\":\"What the two oscillator morph knobs do\",\"summary\":\"Each oscillator has a spectral morph and a wave morph knob, each with a menu of modes.\",\"topic\":\"oscillators\",\"contentType\":\"reference\",\"tags\":[\"spectral morph\",\"wave morph\",\"distortion\",\"warp\",\"sync\",\"formant\",\"pulse\",\"fm\",\"rm\",\"vocode\",\"smear\"],\"synonyms\":[\"pwm\",\"pulse width\",\"frequency modulation\",\"ring modulation\",\"warp modes\"],\"uiLocation\":\"Voice tab, the two knobs on each oscillator\",\"prerequisites\":[],\"steps\":[],\"sections\":[{\"heading\":\"Spectral morph (left knob)\",\"body\":\"Reshapes the oscillator's harmonics. Modes include Vocode, Formant Scale, Harmonic Stretch, Inharmonic Stretch, Smear, Random Amplitudes, low-pass and high-pass, Phase Disperse, Shepard Tone and Spectral Time Skew.\"},{\"heading\":\"Wave morph (right knob)\",\"body\":\"Bends or reshapes the waveform itself. Modes include Sync, Formant, Quantize, Bend, Squeeze and Pulse, plus frequency modulation (FM) and ring modulation (RM) from another oscillator or the sampler.\"},{\"heading\":\"Plain-English terms\",\"body\":\"FM uses one oscillator to rapidly wobble another's pitch, creating bright or metallic tones. RM multiplies two signals, giving bell-like, inharmonic results. Pulse changes the width of the waveform, a classic way to animate a sound.\"}],\"expectedResult\":\"\",\"caveats\":[\"Mode names only: published descriptions of how each mode works are partly educated guesses.[^hookline]\",\"The Advanced tab's Spect Spread and Dist Spread controls spread unison voices across these two knobs.\"],\"relatedIds\":[\"a11\",\"a09\"],\"sources\":[{\"id\":\"vogel-osc\",\"supports\":\"Spectral Morph and Wave Morph mode names\"},{\"id\":\"hookline\",\"supports\":\"\u00a72.1.e Oscillator Modulation Knobs: left/right knob mode lists; disclaimer that some descriptions are theorised\"}]},{\"vitalVersionCoverage\":\"Target: Vital 1.5.5 (not yet tested in 1.5.5). Based on David Vogel's User Guide (\u00a9 2025, no version stated) and Hookline's Vital User Manual (PDF dated May 2024, no version stated).\",\"platforms\":\"Not platform-specific unless noted\",\"researchedAt\":\"2026-11-18\",\"verifiedAt\":\"2026-11-18\",\"verificationMethod\":\"Compared two independent community guides (David Vogel, Hookline). Not tested in Vital.\",\"verificationStatus\":\"cross-checked\",\"id\":\"a13\",\"slug\":\"sampler-basics\",\"title\":\"Load and play a sample in the sampler\",\"summary\":\"Choose or drop in a sample, then decide whether it follows the keyboard and how it loops.\",\"topic\":\"oscillators\",\"contentType\":\"task\",\"tags\":[\"sampler\",\"sample\",\"keytrack\",\"keyboard tracking\",\"loop\",\"random start\"],\"synonyms\":[\"audio file\",\"one shot\",\"noise\"],\"uiLocation\":\"Voice tab, sampler panel\",\"prerequisites\":[\"Switch the sampler on with its power button.\"],\"steps\":[\"Click the sample name to choose a sample from the built-in list, or drag an audio file from your computer onto the sampler's display.\",\"Turn on keyboard tracking if the sample should change pitch with the notes you play. With it off, the sample plays at its original pitch.\",\"Turn on looping if the sample should repeat while a note is held.\"],\"expectedResult\":\"Playing a note triggers the sample, at the played pitch if keyboard tracking is on.\",\"caveats\":[\"Keyboard tracking is off by default, and changing pitch also changes playback speed (there's no time-stretching).[^hookline]\",\"There are also options to start from a random point and to loop back and forth.\"],\"relatedIds\":[\"a10\"],\"sources\":[{\"id\":\"vogel-osc\",\"supports\":\"Drag-and-drop loading, Keyboard tracking, Randomize start, Loop, forwards and backwards looping\"},{\"id\":\"hookline\",\"supports\":\"\u00a72.2.c sample chooser; \u00a72.2.d keytracking (off by default), shuffle, loop, bounce back\"}]},{\"vitalVersionCoverage\":\"Target: Vital 1.5.5 (not yet tested in 1.5.5). Based on David Vogel's User Guide (\u00a9 2025, no version stated) and Hookline's Vital User Manual (PDF dated May 2024, no version stated).\",\"platforms\":\"Not platform-specific unless noted\",\"researchedAt\":\"2026-11-18\",\"verifiedAt\":\"2026-11-18\",\"verificationMethod\":\"Compared two independent community guides (David Vogel, Hookline). Not tested in Vital.\",\"verificationStatus\":\"cross-checked\",\"id\":\"a14\",\"slug\":\"filter-basics\",\"title\":\"Shape the tone with a filter\",\"summary\":\"Turn a filter on, pick a type, then set cutoff, resonance, drive and key tracking.\",\"topic\":\"filters\",\"contentType\":\"task\",\"tags\":[\"filter\",\"cutoff\",\"resonance\",\"drive\",\"key tracking\",\"low pass\",\"high pass\",\"analog\",\"ladder\",\"comb\",\"formant\",\"phaser\"],\"synonyms\":[\"lowpass\",\"lpf\",\"hpf\",\"brightness\"],\"uiLocation\":\"Voice tab, Filter 1 and Filter 2 panels\",\"prerequisites\":[\"At least one oscillator or the sampler is routed to the filter.\"],\"steps\":[\"Switch the filter on with its power button. It is dimmed while off.\",\"Choose a filter type from the filter's type menu.\",\"Drag inside the filter's response display to change cutoff and resonance together, or use their individual controls.\",\"Use Blend to morph between the filter's responses (for example from low-pass to band-pass to high-pass).\",\"Optionally add Drive for saturation and Key Tracking so the cutoff follows the notes you play.\"],\"expectedResult\":\"The tone darkens or brightens as you move the cutoff; resonance emphasises frequencies around the cutoff.\",\"caveats\":[\"The available controls change with the type. The formant, comb and phaser types have their own settings.\",\"Filter types include analog, ladder, dirty, digital, diode, formant, comb and phaser.\",\"Cutoff moves in semitones, from about 13 Hz to 21 kHz. The default is middle C (262 Hz).[^tested-155]\"],\"relatedIds\":[\"a10\",\"a30\"],\"sources\":[{\"id\":\"vogel-filters\",\"supports\":\"Power, Blend, Resonance, Drive, Key Tracking, Cutoff, drag display, filter families\"},{\"id\":\"hookline\",\"supports\":\"\u00a72.3 Filters: activator, type chooser, drag in response curve, blend, drive, key tracking, routing\"},{\"id\":\"tested-155\",\"supports\":\"Cutoff range, default and semitone scaling read from saved presets\"}]},{\"vitalVersionCoverage\":\"Target: Vital 1.5.5 (not yet tested in 1.5.5). Based on David Vogel's User Guide (\u00a9 2025, no version stated) and Hookline's Vital User Manual (PDF dated May 2024, no version stated).\",\"platforms\":\"Not platform-specific unless noted\",\"researchedAt\":\"2026-11-18\",\"verifiedAt\":\"2026-11-18\",\"verificationMethod\":\"Compared two independent community guides (David Vogel, Hookline). Not tested in Vital.\",\"verificationStatus\":\"cross-checked\",\"id\":\"a15\",\"slug\":\"assign-modulation\",\"title\":\"Connect a modulation source to a control\",\"summary\":\"Drag from an envelope, LFO, macro or other source onto the knob you want to move.\",\"topic\":\"modulation\",\"contentType\":\"task\",\"tags\":[\"modulation\",\"assign\",\"drag and drop\",\"lfo\",\"envelope\",\"macro\",\"source\",\"destination\"],\"synonyms\":[\"modulate\",\"map\",\"connect\",\"automate inside vital\"],\"uiLocation\":\"The small drag area on each modulation source (envelopes, LFOs, random, macros and others)\",\"prerequisites\":[],\"steps\":[\"Find the source's drag area: the small square on the envelope, LFO, macro or other modulator.\",\"Drag from it onto the control you want to modulate. Controls that can be modulated are highlighted while you drag.\",\"Release the mouse over the control to make the connection. Hovering without releasing only previews the effect while a note plays.\"],\"expectedResult\":\"The control is now modulated. Hovering over it shows the connected source, and the connection appears on the Matrix tab.\",\"caveats\":[],\"relatedIds\":[\"a16\",\"a17\",\"a18\",\"a21\"],\"sources\":[{\"id\":\"vogel-mod\",\"supports\":\"Drag source onto target, highlighted targets, audition on hover, mapping on release\"},{\"id\":\"hookline\",\"supports\":\"\u00a73.0 Modulation: modulation squares, drag onto parameter, audition until release\"}]},{\"vitalVersionCoverage\":\"Target: Vital 1.5.5 (not yet tested in 1.5.5). Based on David Vogel's User Guide (\u00a9 2025, no version stated) and Hookline's Vital User Manual (PDF dated May 2024, no version stated).\",\"platforms\":\"Not platform-specific unless noted\",\"researchedAt\":\"2026-11-18\",\"verifiedAt\":\"2026-11-18\",\"verificationMethod\":\"Compared two independent community guides (David Vogel, Hookline). Not tested in Vital.\",\"verificationStatus\":\"cross-checked\",\"id\":\"a16\",\"slug\":\"modulation-amount\",\"title\":\"Change how much a modulation moves a control\",\"summary\":\"Set the depth of a connection, either on the control itself or in the Matrix.\",\"topic\":\"modulation\",\"contentType\":\"task\",\"tags\":[\"amount\",\"depth\",\"modulation amount\",\"modulation circle\",\"matrix\"],\"synonyms\":[\"intensity\",\"how much\",\"range\"],\"uiLocation\":\"The modulation indicator shown when hovering a modulated control; Matrix tab\",\"prerequisites\":[\"A modulation connection already exists.\"],\"steps\":[\"Hover over the modulated control to reveal its modulation indicator (one per connected source).\",\"Drag that indicator to increase or decrease the amount, as you would a knob.\",\"Alternatively, open the Matrix tab and change the Amount for that connection.\"],\"expectedResult\":\"The modulation's depth changes. While a note plays, a cyan line on the control shows the range.[^hookline]\",\"caveats\":[\"The amount is a share of the control's whole range, not a fixed unit. Cutoff covers about 10.5 octaves, so an amount of 0.1 moves it by more than an octave.[^tested-155]\",\"A modulation's amount can itself be modulated, for example so a macro deepens an LFO's effect.[^tested-155]\",\"Negative amounts move the control in the opposite direction.\",\"The same precision tricks as knobs apply (typed values, finer dragging); see the knob article for the modifier-key disagreement.\"],\"relatedIds\":[\"a15\",\"a17\",\"a18\",\"a03\",\"a30\"],\"sources\":[{\"id\":\"vogel-mod\",\"supports\":\"Amount adjusted like a knob; hover shows source and value; Matrix amount\"},{\"id\":\"hookline\",\"supports\":\"\u00a73.0 modulation circle, dragging changes amount, cyan line; \u00a74.1 negative amounts\"},{\"id\":\"tested-155\",\"supports\":\"Amount scaling and modulating an amount, read from saved presets\"}]},{\"vitalVersionCoverage\":\"Target: Vital 1.5.5 (not yet tested in 1.5.5). Based on David Vogel's User Guide (\u00a9 2025, no version stated) and Hookline's Vital User Manual (PDF dated May 2024, no version stated).\",\"platforms\":\"Not platform-specific unless noted\",\"researchedAt\":\"2026-11-18\",\"verifiedAt\":\"2026-11-18\",\"verificationMethod\":\"Compared two independent community guides (David Vogel, Hookline). Not tested in Vital.\",\"verificationStatus\":\"cross-checked\",\"id\":\"a17\",\"slug\":\"remove-bypass-modulation\",\"title\":\"Remove, bypass or change the polarity of a modulation\",\"summary\":\"Right-click menus let you delete a connection, mute it temporarily, or make it bipolar or stereo.\",\"topic\":\"modulation\",\"contentType\":\"task\",\"tags\":[\"remove\",\"bypass\",\"bipolar\",\"unipolar\",\"stereo\",\"disconnect\",\"polarity\"],\"synonyms\":[\"delete modulation\",\"undo modulation\",\"turn off modulation\"],\"uiLocation\":\"Right-click menu on a modulation indicator, on a modulated control, or on a source\",\"prerequisites\":[\"A modulation connection already exists.\"],\"steps\":[\"Hover over the modulated control and right-click the modulation indicator.\",\"Choose \\\"Remove\\\" to delete the connection, or \\\"Bypass\\\" to mute it without deleting it.\",\"Choose \\\"Make Bipolar\\\" so the modulation moves the control both above and below its set value, or \\\"Make Stereo\\\" to modulate the left and right channels separately.\",\"To clear several at once, right-click the modulated control or the source itself and use the disconnect options.\"],\"expectedResult\":\"The connection is removed, muted, or changes how it moves the control.\",\"caveats\":[\"There's also \\\"Make Unipolar\\\" for switching back,[^hookline] and \\\"Disconnect from\\\" and \\\"Disconnect All\\\" items for clearing connections.[^vogel-mod]\",\"Bypass, bipolar and stereo can also be set per row on the Matrix tab.\"],\"relatedIds\":[\"a18\",\"a16\"],\"sources\":[{\"id\":\"vogel-mod\",\"supports\":\"Remove, Bypass, Make Bipolar, Make Stereo; Disconnect from / Disconnect All\"},{\"id\":\"hookline\",\"supports\":\"\u00a73.0 right-click options on modulated parameter, source and modulation circle\"}]},{\"vitalVersionCoverage\":\"Target: Vital 1.5.5 (not yet tested in 1.5.5). Based on David Vogel's User Guide (\u00a9 2025, no version stated) and Hookline's Vital User Manual (PDF dated May 2024, no version stated).\",\"platforms\":\"Not platform-specific unless noted\",\"researchedAt\":\"2026-11-18\",\"verifiedAt\":\"2026-11-18\",\"verificationMethod\":\"Compared two independent community guides (David Vogel, Hookline). Not tested in Vital.\",\"verificationStatus\":\"cross-checked\",\"id\":\"a18\",\"slug\":\"modulation-matrix\",\"title\":\"Review every modulation on the Matrix tab\",\"summary\":\"See all connections in one list and fine-tune each one's source, destination, amount and curve.\",\"topic\":\"modulation\",\"contentType\":\"reference\",\"tags\":[\"matrix\",\"modulation list\",\"bypass\",\"bipolar\",\"stereo\",\"curve\",\"mod remap\",\"remap\"],\"synonyms\":[\"routing list\",\"all modulations\"],\"uiLocation\":\"Matrix tab\",\"prerequisites\":[],\"steps\":[],\"sections\":[{\"heading\":\"What the list shows\",\"body\":\"Each row is one connection: its source, its destination and its amount. You can change the source and destination from menus in the row.\"},{\"heading\":\"Per-row switches\",\"body\":\"Each row can be switched off (bypassed), switched between bipolar and unipolar, and switched between stereo and mono.[^hookline]\"},{\"heading\":\"Response curve\",\"body\":\"Each row has a curve setting that changes how the source's value maps onto the destination, for example more gradual at first and steeper later.\"},{\"heading\":\"Mod Remap\",\"body\":\"Selecting a row shows a remap curve editor below the list. It works like the LFO shape editor and lets you draw a custom response for that connection.\"}],\"expectedResult\":\"\",\"caveats\":[\"To bypass a row, click its row number; it turns into an X.[^hookline]\"],\"relatedIds\":[\"a15\",\"a17\",\"a21\"],\"sources\":[{\"id\":\"vogel-mod\",\"supports\":\"Matrix: change source/destination, toggle, polarity, amount, response curve, Mod Remap\"},{\"id\":\"hookline\",\"supports\":\"\u00a74.1 Modulation List columns; \u00a74.2 Modulation Remap Curve\"}]},{\"vitalVersionCoverage\":\"Target: Vital 1.5.5 (not yet tested in 1.5.5). Based on David Vogel's User Guide (\u00a9 2025, no version stated) and Hookline's Vital User Manual (PDF dated May 2024, no version stated).\",\"platforms\":\"Not platform-specific unless noted\",\"researchedAt\":\"2026-11-18\",\"verifiedAt\":\"2026-11-18\",\"verificationMethod\":\"Compared two independent community guides (David Vogel, Hookline). Not tested in Vital.\",\"verificationStatus\":\"cross-checked\",\"id\":\"a19\",\"slug\":\"envelope-stages\",\"title\":\"Envelope stages explained (DAHDSR)\",\"summary\":\"Vital's envelopes have six stages: delay, attack, hold, decay, sustain and release.\",\"topic\":\"modulation\",\"contentType\":\"reference\",\"tags\":[\"envelope\",\"adsr\",\"attack\",\"decay\",\"sustain\",\"release\",\"hold\",\"delay\",\"amp envelope\"],\"synonyms\":[\"volume shape\",\"fade in\",\"pluck\"],\"uiLocation\":\"Envelope panels next to the oscillators on the Voice tab\",\"prerequisites\":[],\"steps\":[],\"sections\":[{\"heading\":\"The six stages\",\"body\":\"Delay: wait before anything happens. Attack: rise from zero to full. Hold: stay at full. Decay: fall to the sustain level. Sustain: the level held while the key stays down (a level, not a time). Release: fade to zero after the key is let go.\"},{\"heading\":\"Editing\",\"body\":\"Change stages with their knobs or by dragging points in the envelope display. Curve handles between points change the shape of each segment. A magnifying-glass control zooms the display.\"},{\"heading\":\"Envelope 1 and volume\",\"body\":\"Envelope 1 shapes the oscillators' and sampler's volume in a new patch, which is why it acts as the main amplitude envelope.\"},{\"heading\":\"More envelopes\",\"body\":\"Envelopes can be connected to any modulatable control, like any other modulation source.\"}],\"expectedResult\":\"\",\"caveats\":[\"Three envelopes are shown at first; more appear as you assign them, up to six.[^vogel-envlfo]\",\"Envelope 1's volume connection can only be replaced by connecting another source to the volume.[^hookline]\",\"Stage times follow a steep curve: halfway round is 2 seconds, and the maximum is 32 seconds.[^tested-155] See the knob values article for a full table.\"],\"relatedIds\":[\"a15\",\"a20\",\"a30\",\"a32\"],\"sources\":[{\"id\":\"vogel-envlfo\",\"supports\":\"Six stages and ranges, curve controls, zoom, up to six envelopes\"},{\"id\":\"hookline\",\"supports\":\"\u00a73.1 Envelopes: six stages, knobs and draggable points, zoom, Envelope 1 mapped to volume by default\"},{\"id\":\"tested-155\",\"supports\":\"Envelope time curve and default curve shapes read from saved presets\"}]},{\"vitalVersionCoverage\":\"Target: Vital 1.5.5 (not yet tested in 1.5.5). Based on David Vogel's User Guide (\u00a9 2025, no version stated) and Hookline's Vital User Manual (PDF dated May 2024, no version stated).\",\"platforms\":\"Not platform-specific unless noted\",\"researchedAt\":\"2026-11-18\",\"verifiedAt\":\"2026-11-18\",\"verificationMethod\":\"Compared two independent community guides (David Vogel, Hookline). Not tested in Vital.\",\"verificationStatus\":\"cross-checked\",\"id\":\"a20\",\"slug\":\"lfo-modes-and-rate\",\"title\":\"LFO modes, rate and timing options\",\"summary\":\"How each LFO mode behaves, how to sync to tempo, and what Smooth, Delay and Stereo do.\",\"topic\":\"modulation\",\"contentType\":\"reference\",\"tags\":[\"lfo\",\"trigger\",\"sync\",\"envelope mode\",\"sustain envelope\",\"loop point\",\"loop hold\",\"tempo\",\"keytrack\",\"smooth\",\"fade in\",\"delay\",\"stereo\"],\"synonyms\":[\"tempo sync\",\"bpm\",\"one shot lfo\",\"retrigger\"],\"uiLocation\":\"LFO panels on the Voice tab: mode menu and rate settings below the shape display\",\"prerequisites\":[],\"steps\":[],\"sections\":[{\"heading\":\"Modes\",\"body\":\"Trigger: restarts from the phase slider position on every note and loops. Sync: follows the host's timeline instead of restarting per note. Envelope: plays once from the phase slider to the end, then stops. Sustain Envelope: plays from the start to the phase slider and holds there. Loop Point: plays from the start, then loops from the phase slider to the end. Loop Hold: plays from the start and loops back when it reaches the phase slider.\"},{\"heading\":\"Rate styles\",\"body\":\"Seconds sets a free rate. Tempo, Tempo Dotted and Tempo Triplets lock the rate to note lengths at your project's tempo. Keytrack sets the rate from the note you play, with transpose and tune offsets.\"},{\"heading\":\"Smooth and Fade In\",\"body\":\"Smooth rounds off the LFO's movement. Right-click the Smooth label to swap it for Fade In, which ramps the LFO from no effect to full effect over a time you set.\"},{\"heading\":\"Delay and Stereo\",\"body\":\"Delay waits a set time after the note starts before the LFO takes effect. Stereo offsets the LFO between the left and right channels.\"}],\"expectedResult\":\"\",\"caveats\":[\"The tempo settings include Freeze, which stops the LFO.[^vogel-envlfo]\",\"In Seconds mode, Vital shows the length of one cycle, not a rate in Hz. An LFO that runs 0.6 times a second shows \\\"1.666 secs\\\".[^tested-155]\"],\"relatedIds\":[\"a21\",\"a15\",\"a19\",\"a30\"],\"sources\":[{\"id\":\"vogel-envlfo\",\"supports\":\"Six LFO modes, rate styles, Keytrack, Smooth/Fade In, Delay, Stereo, Freeze\"},{\"id\":\"hookline\",\"supports\":\"\u00a73.2 LFOs: mode chooser, frequency rate styles, smooth/fade-in, delay and stereo knobs\"},{\"id\":\"tested-155\",\"supports\":\"Seconds display checked on screen\"}]},{\"vitalVersionCoverage\":\"Target: Vital 1.5.5 (not yet tested in 1.5.5). Based on David Vogel's User Guide (\u00a9 2025, no version stated) and Hookline's Vital User Manual (PDF dated May 2024, no version stated).\",\"platforms\":\"Not platform-specific unless noted\",\"researchedAt\":\"2026-11-18\",\"verifiedAt\":\"2026-11-18\",\"verificationMethod\":\"Compared two independent community guides (David Vogel, Hookline). Not tested in Vital.\",\"verificationStatus\":\"cross-checked\",\"id\":\"a21\",\"slug\":\"draw-lfo-shape\",\"title\":\"Draw or edit an LFO shape\",\"summary\":\"Load a preset shape, move and add points, bend curves, or paint steps with the brush.\",\"topic\":\"modulation\",\"contentType\":\"task\",\"tags\":[\"lfo shape\",\"draw\",\"points\",\"curve\",\"brush\",\"paint\",\"grid\",\"step sequence\"],\"synonyms\":[\"custom lfo\",\"edit lfo\",\"lfo editor\"],\"uiLocation\":\"LFO shape display on the Voice tab\",\"prerequisites\":[],\"steps\":[\"To start from a ready-made shape, open the LFO's shape menu at the top of the editor and choose one.\",\"Drag the corner points to move them. Drag the handle between two points to bend that segment into a curve.\",\"Double-click an empty spot on the line to add a point; double-click an existing point to remove it.\",\"Hold Shift while dragging a curve handle to bend all curves together.\",\"Set the grid sizes at the top of the editor, then turn on the paintbrush and click or drag across the display to paint a repeating shape. The pattern next to the brush selects what it paints.\"],\"expectedResult\":\"The LFO follows your new shape. The display shows the current position while a note plays.\",\"caveats\":[\"The right-click menu can copy a shape, flip it, save it as an LFO preset, and import or export .vitallfo files.[^vogel-envlfo]\",\"A forum \\\"LFO sequencer\\\" exists as a community workaround using an external script. It is not a built-in sequencer.\"],\"relatedIds\":[\"a20\",\"a18\"],\"sources\":[{\"id\":\"vogel-envlfo\",\"supports\":\"Preset shapes, point editing, double-click add/remove, Shift, paintbrush and pattern menu, X/Y grid, right-click menu\"},{\"id\":\"hookline\",\"supports\":\"\u00a73.2 LFO shape chooser, dot editing, Shift, double-click add/delete, grid options, brush tool\"}]},{\"vitalVersionCoverage\":\"Target: Vital 1.5.5 (not yet tested in 1.5.5). Based on David Vogel's User Guide (\u00a9 2025, no version stated) and Hookline's Vital User Manual (PDF dated May 2024, no version stated).\",\"platforms\":\"Not platform-specific unless noted\",\"researchedAt\":\"2026-11-18\",\"verifiedAt\":\"2026-11-18\",\"verificationMethod\":\"Compared two independent community guides (David Vogel, Hookline). Not tested in Vital.\",\"verificationStatus\":\"cross-checked\",\"id\":\"a22\",\"slug\":\"macros\",\"title\":\"Control several settings with one macro knob\",\"summary\":\"Connect a macro to many controls, then sweep them all with one knob, automation or MIDI.\",\"topic\":\"modulation\",\"contentType\":\"task\",\"tags\":[\"macro\",\"performance\",\"midi learn\",\"automation\",\"one knob\"],\"synonyms\":[\"macro knob\",\"performance control\",\"midi controller\"],\"uiLocation\":\"Macro knobs on the left side of the Voice tab\",\"prerequisites\":[],\"steps\":[\"Drag from the area below a macro knob onto each control you want it to move, as with any modulation source.\",\"Set the amount for each connection.\",\"Turn the macro knob. Every connected control moves together.\",\"To control it from hardware, right-click the macro knob and use \\\"Learn MIDI Assignment\\\", then move a control on your MIDI device.\"],\"expectedResult\":\"One knob moves all connected controls, and can be automated from your DAW or a MIDI controller.\",\"caveats\":[\"Unlike an LFO, a macro does nothing until you turn its knob, automate it or modulate it.\",\"Vital has four macros.[^tested-155]\",\"Each macro can be renamed.[^tested-155] Four clearly named macros that each do something useful (for example Tone, Motion, Texture and Space) make a preset easier to play.\"],\"relatedIds\":[\"a15\",\"a16\",\"a32\"],\"sources\":[{\"id\":\"vogel-mod\",\"supports\":\"Macro knob and assignable area, Learn MIDI Assignment\"},{\"id\":\"hookline\",\"supports\":\"\u00a73.5 Macros: four macros on the left, modulation square, turned manually, by another source, DAW automation or MIDI\"},{\"id\":\"tested-155\",\"supports\":\"Four macros and macro names read from saved presets\"}]},{\"vitalVersionCoverage\":\"Target: Vital 1.5.5 (not yet tested in 1.5.5). Based on David Vogel's User Guide (\u00a9 2025, no version stated) and Hookline's Vital User Manual (PDF dated May 2024, no version stated).\",\"platforms\":\"Not platform-specific unless noted\",\"researchedAt\":\"2026-11-18\",\"verifiedAt\":\"2026-11-18\",\"verificationMethod\":\"Compared two independent community guides (David Vogel, Hookline). Not tested in Vital.\",\"verificationStatus\":\"cross-checked\",\"id\":\"a23\",\"slug\":\"effects-overview\",\"title\":\"The nine effects in Vital's Effects tab\",\"summary\":\"A plain-English guide to chorus, compressor, delay, distortion, EQ, filter, flanger, phaser and reverb.\",\"topic\":\"effects\",\"contentType\":\"reference\",\"tags\":[\"effects\",\"chorus\",\"compressor\",\"delay\",\"distortion\",\"eq\",\"flanger\",\"phaser\",\"reverb\",\"effects rack\"],\"synonyms\":[\"fx chain\",\"echo\",\"space\"],\"uiLocation\":\"Effects tab\",\"prerequisites\":[],\"steps\":[],\"sections\":[{\"heading\":\"Chorus, flanger, phaser\",\"body\":\"Modulated-delay and sweep effects that add width and movement. Chorus makes one part sound like several; flanger and phaser produce sweeping, jet-like tones.\"},{\"heading\":\"Delay and reverb\",\"body\":\"Delay adds echoes (with modes such as Ping Pong). Reverb places the sound in a simulated space, with size, decay time and tone controls.\"},{\"heading\":\"Distortion and compressor\",\"body\":\"Distortion adds grit using types such as soft clip, hard clip, folding, bit crush and down-sampling. The compressor evens out levels, with multiband and single-band modes.\"},{\"heading\":\"EQ and filter\",\"body\":\"EQ boosts or cuts low, mid and high bands. The filter effect works like the Voice-tab filters, but without the routing options.\"}],\"expectedResult\":\"\",\"caveats\":[\"Each effect has its own on/off button, and all are off by default. The rack runs top to bottom, starts in alphabetical order, and can be reordered by dragging an effect up or down.[^hookline]\",\"Reverb decay runs from a few milliseconds to about 64 seconds. Ambient pads typically use 3\u201310 seconds.[^tested-155]\"],\"relatedIds\":[\"a14\",\"a01\",\"a30\"],\"sources\":[{\"id\":\"vogel-fx\",\"supports\":\"List of nine effects and their main controls and modes\"},{\"id\":\"hookline\",\"supports\":\"\u00a75.0 Effects: nine effects, activator buttons, signal order, reordering\"},{\"id\":\"tested-155\",\"supports\":\"Reverb decay range read from saved presets\"}]},{\"vitalVersionCoverage\":\"Target: Vital 1.5.5 (not yet tested in 1.5.5). Based on David Vogel's User Guide (\u00a9 2025, no version stated) and Hookline's Vital User Manual (PDF dated May 2024, no version stated).\",\"platforms\":\"Not platform-specific unless noted\",\"researchedAt\":\"2026-11-18\",\"verifiedAt\":\"2026-11-18\",\"verificationMethod\":\"Compared two independent community guides (David Vogel, Hookline). Not tested in Vital.\",\"verificationStatus\":\"cross-checked\",\"id\":\"a24\",\"slug\":\"glide-legato\",\"title\":\"Set up glide (portamento) and legato\",\"summary\":\"Make notes slide into each other and choose when the slide happens.\",\"topic\":\"voicing\",\"contentType\":\"task\",\"tags\":[\"glide\",\"portamento\",\"legato\",\"slope\",\"always glide\",\"octave scale\",\"mono\",\"lead\",\"bass\"],\"synonyms\":[\"slide\",\"pitch slide\",\"monophonic\"],\"uiLocation\":\"Global note settings on the right side of the interface\",\"prerequisites\":[],\"steps\":[\"Raise Glide to set how long the pitch takes to slide from one note to the next (0 means no slide).\",\"Adjust Slope to change the shape of the slide.\",\"Turn on \\\"Always Glide\\\" if every new note should slide from the previous one. With it off, notes only slide when they overlap.\",\"Turn on \\\"Octave Scale\\\" if larger jumps should take proportionally longer.\",\"For a classic mono lead: set Voices to 1 and turn on \\\"Legato\\\" so overlapping notes don't restart the envelopes.\"],\"expectedResult\":\"Notes glide in pitch as configured; in legato mode, held notes flow without re-triggering.\",\"caveats\":[\"Sources differ on what legato affects: the amplitude envelope,[^vogel-global] or modulators such as envelopes and LFOs.[^hookline]\"],\"relatedIds\":[\"a25\"],\"sources\":[{\"id\":\"vogel-global\",\"supports\":\"Glide, Slope, Always Glide, Octave Scale, Legato with Voices = 1\"},{\"id\":\"hookline\",\"supports\":\"\u00a76.0 Global Settings: glide, slope, always glide, octave scale, legato\"}]},{\"vitalVersionCoverage\":\"Target: Vital 1.5.5 (not yet tested in 1.5.5). Based on David Vogel's User Guide (\u00a9 2025, no version stated) and Hookline's Vital User Manual (PDF dated May 2024, no version stated).\",\"platforms\":\"Not platform-specific unless noted\",\"researchedAt\":\"2026-11-18\",\"verifiedAt\":\"2026-11-18\",\"verificationMethod\":\"Compared two independent community guides (David Vogel, Hookline). Not tested in Vital.\",\"verificationStatus\":\"cross-checked\",\"id\":\"a25\",\"slug\":\"voices-polyphony\",\"title\":\"Set polyphony, pitch-bend range and note priority\",\"summary\":\"Control how many notes play at once, which notes survive when you run out, and how far the pitch wheel bends.\",\"topic\":\"voicing\",\"contentType\":\"task\",\"tags\":[\"voices\",\"polyphony\",\"bend\",\"pitch bend\",\"note priority\",\"velocity\",\"vel trk\"],\"synonyms\":[\"notes cutting off\",\"pitch wheel range\",\"mono\"],\"uiLocation\":\"Global note settings on the right side; Note Priority on the Advanced tab\",\"prerequisites\":[],\"steps\":[\"Set Voices to the number of notes that may sound at once. This is separate from oscillator unison voices.\",\"Set Bend to the pitch-wheel range in semitones (for example 2 means up to two semitones up or down).\",\"On the Advanced tab, choose a Note Priority (Newest, Oldest, Highest, Lowest or Round Robin) to decide which notes keep playing when you play more notes than Voices allows.\"],\"expectedResult\":\"Chords play with up to the chosen number of notes, and the pitch wheel bends by the chosen range.\",\"caveats\":[\"More voices can mean more CPU use.\",\"Vel Trk (velocity tracking) in the same area sets how strongly playing harder changes the sound.\",\"A Voice Override setting offers Kill and Steal options.[^vogel-adv]\"],\"relatedIds\":[\"a24\",\"a11\",\"a28\"],\"sources\":[{\"id\":\"vogel-global\",\"supports\":\"Voices 1\u201332, Bend 0\u201348 semitones, Vel Trk\"},{\"id\":\"vogel-adv\",\"supports\":\"Note Priority options, Voice Override\"},{\"id\":\"hookline\",\"supports\":\"\u00a76.0 Voices, Bend, Vel Trk; \u00a77.2 Note Priority options\"}]},{\"vitalVersionCoverage\":\"Target: Vital 1.5.5 (not yet tested in 1.5.5). Based on David Vogel's User Guide (\u00a9 2025, no version stated) and Hookline's Vital User Manual (PDF dated May 2024, no version stated).\",\"platforms\":\"Not platform-specific unless noted\",\"researchedAt\":\"2026-11-18\",\"verifiedAt\":\"2026-11-18\",\"verificationMethod\":\"Compared two independent community guides (David Vogel, Hookline). Not tested in Vital.\",\"verificationStatus\":\"cross-checked\",\"id\":\"a26\",\"slug\":\"tuning-file\",\"title\":\"Load a microtuning (alternative scale) file\",\"summary\":\"Replace standard equal temperament with a tuning loaded from a file.\",\"topic\":\"voicing\",\"contentType\":\"task\",\"tags\":[\"tuning\",\"microtonal\",\"scale\",\"load tuning file\",\"temperament\",\"just intonation\"],\"synonyms\":[\"scl\",\"tun\",\"kbd\",\"alternative tuning\"],\"uiLocation\":\"Preset menu in the header (\\\"Load Tuning File\\\"); Tuning in the Advanced tab's voice settings\",\"prerequisites\":[\"A tuning file (.scl, .tun or .kbd).[^vogel-global]\"],\"steps\":[\"Open the preset menu in the header and choose \\\"Load Tuning File\\\".\",\"Select your tuning file.\"],\"expectedResult\":\"Notes play using the loaded tuning instead of standard equal temperament.\",\"caveats\":[\"The same menu can remove the tuning again; the exact menu item isn't documented.[^vogel-global]\",\"The Advanced tab also has global Tune (cents) and Transpose (semitones) controls.\"],\"relatedIds\":[\"a25\",\"a31\"],\"sources\":[{\"id\":\"vogel-global\",\"supports\":\"Load Tuning File, supported formats, removal from same menu\"},{\"id\":\"vogel-adv\",\"supports\":\"Tuning, Tune and Transpose in voice settings\"},{\"id\":\"hookline\",\"supports\":\"\u00a71.3 Load Tuning File; \u00a77.2 Tuning, Tune, Transpose\"}]},{\"vitalVersionCoverage\":\"Target: Vital 1.5.5 (not yet tested in 1.5.5). Based on David Vogel's User Guide (\u00a9 2025, no version stated) and Hookline's Vital User Manual (PDF dated May 2024, no version stated).\",\"platforms\":\"Not platform-specific unless noted\",\"researchedAt\":\"2026-11-18\",\"verifiedAt\":\"2026-11-18\",\"verificationMethod\":\"Compared two independent community guides (David Vogel, Hookline). Not tested in Vital.\",\"verificationStatus\":\"cross-checked\",\"id\":\"a27\",\"slug\":\"oversampling-quality\",\"title\":\"Balance sound quality and CPU with oversampling\",\"summary\":\"Choose how much Vital oversamples to reduce harsh aliasing, at a CPU cost.\",\"topic\":\"support\",\"contentType\":\"task\",\"tags\":[\"oversampling\",\"quality\",\"aliasing\",\"cpu\",\"render\",\"advanced\"],\"synonyms\":[\"hq\",\"high quality\",\"draft mode\"],\"uiLocation\":\"Advanced tab, oversampling setting\",\"prerequisites\":[],\"steps\":[\"Open the Advanced tab.\",\"In the oversampling setting, choose a lower value to save CPU or a higher value for cleaner high frequencies.\"],\"expectedResult\":\"CPU load and high-frequency clarity change with the setting.\",\"caveats\":[\"Options are 1x (Draft), 2x (Recommended), 4x (High CPU) and 8x (Ultra CPU).[^vogel-adv] 2x is enough for most sounds; 1x may alias on bright sounds.[^hookline]\",\"Aliasing means unwanted, harsh tones that appear when very high frequencies are produced digitally.\"],\"relatedIds\":[\"a28\",\"a11\"],\"sources\":[{\"id\":\"vogel-adv\",\"supports\":\"Oversampling options and CPU labels\"},{\"id\":\"hookline\",\"supports\":\"\u00a77.2 Global Oversampling: 2x usually sufficient, 1x can alias\"}]},{\"vitalVersionCoverage\":\"Target: Vital 1.5.5 (not yet tested in 1.5.5). Based on David Vogel's User Guide (\u00a9 2025, no version stated) and Hookline's Vital User Manual (PDF dated May 2024, no version stated).\",\"platforms\":\"Not platform-specific unless noted\",\"researchedAt\":\"2026-11-18\",\"verifiedAt\":\"2026-11-18\",\"verificationMethod\":\"Compared two independent community guides (David Vogel, Hookline). Not tested in Vital.\",\"verificationStatus\":\"cross-checked\",\"id\":\"a28\",\"slug\":\"high-cpu\",\"title\":\"Vital is using too much CPU\",\"summary\":\"A checklist of documented settings that raise CPU load, and what to lower first.\",\"topic\":\"support\",\"contentType\":\"troubleshooting\",\"tags\":[\"cpu\",\"performance\",\"crackles\",\"dropouts\",\"slow\",\"optimize\"],\"synonyms\":[\"lagging\",\"glitching\",\"audio dropouts\",\"too heavy\"],\"uiLocation\":\"Voice tab (unison), global note settings (Voices), Advanced tab (oversampling)\",\"prerequisites\":[],\"steps\":[\"Lower oversampling on the Advanced tab (for example from 4x or 8x to 2x).\",\"Reduce unison voices on oscillators that use many.\",\"Lower Voices (polyphony) if the part doesn't need many simultaneous notes.\"],\"expectedResult\":\"CPU load drops. Check whether the sound changes noticeably after each step.\",\"caveats\":[\"Other causes, such as DAW buffer size or heavy effects use, aren't covered here.\",\"If problems persist, ask on the official forum (see the help article).\"],\"relatedIds\":[\"a27\",\"a11\",\"a25\",\"a29\"],\"sources\":[{\"id\":\"vogel-adv\",\"supports\":\"Oversampling CPU labels; Hi-Res Wavetable may use more CPU\"},{\"id\":\"vogel-global\",\"supports\":\"Higher Voices use more CPU\"},{\"id\":\"hookline\",\"supports\":\"\u00a72.1.d many unison voices increase CPU; \u00a77.2 oversampling CPU trade-off\"}]},{\"vitalVersionCoverage\":\"Not version-specific (support channels outside the app).\",\"platforms\":\"Not platform-specific unless noted\",\"researchedAt\":\"2026-11-18\",\"verifiedAt\":\"2026-11-18\",\"verificationMethod\":\"Checked the official vital.audio site and the official GitHub README on 2026-11-18.\",\"verificationStatus\":\"official\",\"id\":\"a29\",\"slug\":\"get-help\",\"title\":\"Where to get help, report bugs and find more guides\",\"summary\":\"Official support channels plus the independent guides this manual is based on.\",\"topic\":\"support\",\"contentType\":\"troubleshooting\",\"tags\":[\"help\",\"support\",\"bug report\",\"forum\",\"discord\",\"manual\",\"documentation\",\"account\"],\"synonyms\":[\"contact\",\"official manual\",\"report a bug\"],\"uiLocation\":\"Outside Vital: vital.audio and forum.vital.audio\",\"prerequisites\":[],\"steps\":[\"For questions, search or post in the official forum's Questions and Support category (forum.vital.audio).\",\"To report a bug, use the official forum.[^vital-github]\",\"For real-time help, the vital.audio website links an official Discord server.\",\"For downloads and your licence, use your account at account.vital.audio.\"],\"expectedResult\":\"You reach the right place for your question.\",\"caveats\":[\"vital.audio links the forum, Discord and account pages, but no user manual (checked 18 Nov 2026).[^vital-home]\",\"Paid subscribers' support requests get priority.[^vital-home]\",\"More independent documentation: David Vogel's Vital User Guide, Hookline's Vital User Manual PDF, and the forum's collaborative Community Documentation.\"],\"relatedIds\":[\"a01\"],\"sources\":[{\"id\":\"vital-home\",\"supports\":\"Forum, Discord, account and store links; subscriber support priority; no manual link seen\"},{\"id\":\"vital-github\",\"supports\":\"Bug reports go to the forum; download via vital.audio account\"},{\"id\":\"vital-forum-support\",\"supports\":\"Questions and Support category\"},{\"id\":\"vogel-overview\",\"supports\":\"Independent user guide\"},{\"id\":\"hookline\",\"supports\":\"Independent user manual\"},{\"id\":\"community-doc\",\"supports\":\"Collaborative community documentation\"}]},{\"vitalVersionCoverage\":\"Vital 1.5.5 (tested)\",\"platforms\":\"Not platform-specific unless noted\",\"researchedAt\":\"2026-11-18\",\"verifiedAt\":\"2026-11-18\",\"verificationMethod\":\"Checked in Vital 1.5.5 on macOS: values read from saved preset files, a preset saved and reloaded with identical values, and on-screen checks.\",\"verificationStatus\":\"tested\",\"id\":\"a30\",\"slug\":\"knob-values\",\"topic\":\"interface\",\"contentType\":\"reference\",\"title\":\"What the numbers on Vital's knobs mean\",\"summary\":\"Many knobs follow a curve, so halfway round isn't halfway through the range. Real values for envelope times, levels, cutoff, unison detune, LFO rates and reverb decay.\",\"tags\":[\"knob curve\",\"values\",\"range\",\"envelope time\",\"seconds\",\"level\",\"db\",\"cutoff\",\"hz\",\"detune\",\"reverb decay\",\"lfo rate\"],\"synonyms\":[\"non-linear\",\"scaling\",\"what does the number mean\"],\"uiLocation\":\"Any knob. Go by the value Vital displays rather than the knob's position.\",\"prerequisites\":[],\"steps\":[],\"caveats\":[\"Knob positions are approximate and given as a share of the knob's full travel.\",\"Modulation amounts follow the same idea: they're a share of the whole range. See the article on modulation amount.\"],\"sections\":[{\"heading\":\"Why the middle isn't the middle\",\"body\":\"Many Vital controls follow a curve. Most give you fine control at the low end and bigger jumps near the top, which is where the extra range is rarely needed.\"},{\"heading\":\"Envelope times\",\"body\":\"Attack, hold, decay and release climb steeply. Slow pad swells of 5\u201320 seconds all sit in the top third of the knob. The default decay and release segments are bent so they fall quickly at first, like a natural sound.\",\"table\":{\"columns\":[\"Knob position\",\"Time\"],\"rows\":[[\"21%\",\"0.06 s\"],[\"42%\",\"1 s\"],[\"50%\",\"2 s\"],[\"63%\",\"5 s\"],[\"75%\",\"10 s\"],[\"84%\",\"16 s\"],[\"100%\",\"32 s (maximum)\"]]}},{\"heading\":\"Oscillator and sampler level\",\"body\":\"Level is curved too. The default is half amplitude, not full.\",\"table\":{\"columns\":[\"Knob position\",\"Level\"],\"rows\":[[\"50%\",\"about \u221212 dB\"],[\"71% (default)\",\"about \u22126 dB\"],[\"100%\",\"0 dB\"]]}},{\"heading\":\"Filter cutoff\",\"body\":\"Cutoff moves in semitones, so a sweep sounds even across the whole range. It spans about 10.5 octaves.\",\"table\":{\"columns\":[\"Cutoff\",\"Musical note\"],\"rows\":[[\"13 Hz\",\"Minimum\"],[\"65 Hz\",\"About C2\"],[\"262 Hz\",\"Middle C (the default)\"],[\"440 Hz\",\"A4\"],[\"2.1 kHz\",\"About C7\"],[\"8.4 kHz\",\"About C9\"],[\"21 kHz\",\"Maximum\"]]}},{\"heading\":\"Unison detune\",\"body\":\"Shown as a percentage. The default is 20%, and the knob is curved, so small amounts sit in the first half of its travel. Around 9% gives a gentle shimmer.\"},{\"heading\":\"LFO and random rates\",\"body\":\"In Seconds mode Vital shows the length of one cycle, not a rate in Hz. An LFO that runs 0.6 times a second shows \\\"1.666 secs\\\", and a random source at 0.15 Hz shows \\\"6.666 secs\\\". For slow drift on pads and drones, try cycles of 5\u201350 seconds.\"},{\"heading\":\"Reverb decay\",\"body\":\"Decay doubles in even steps across the knob, from a few milliseconds up to about 64 seconds. Ambient and meditation pads typically use 3\u201310 seconds.\"}],\"expectedResult\":\"\",\"relatedIds\":[\"a03\",\"a16\",\"a19\",\"a14\",\"a20\",\"a11\"],\"sources\":[{\"id\":\"tested-155\",\"supports\":\"All values: read from saved presets and checked on screen in Vital 1.5.5\"}]},{\"vitalVersionCoverage\":\"Target: Vital 1.5.5 (not yet tested in 1.5.5). Based on David Vogel's User Guide (\u00a9 2025, no version stated) and Hookline's Vital User Manual (PDF dated May 2024, no version stated).\",\"platforms\":\"Not platform-specific unless noted\",\"researchedAt\":\"2026-11-18\",\"verifiedAt\":\"2026-11-18\",\"verificationMethod\":\"Compared two independent community guides (David Vogel, Hookline). Not tested in Vital.\",\"verificationStatus\":\"cross-checked\",\"id\":\"a31\",\"slug\":\"tune-432-hz\",\"topic\":\"voicing\",\"contentType\":\"task\",\"title\":\"Tune Vital to A = 432 Hz\",\"summary\":\"Lower the global Tune control by about 32 cents so the whole patch plays with A at 432 Hz.\",\"tags\":[\"432\",\"432 hz\",\"tune\",\"tuning\",\"cents\",\"a4\",\"reference pitch\",\"master tune\"],\"synonyms\":[\"concert pitch\",\"retune\",\"healing frequency\"],\"uiLocation\":\"Advanced tab, Tune in the voice settings\",\"prerequisites\":[],\"steps\":[\"Open the Advanced tab.\",\"Find Tune in the voice settings.\",\"Set Tune to \u221232 cents. To be exact, right-click it, choose \\\"Enter Value\\\" and type \u221231.8.\"],\"expectedResult\":\"A plays at 432 Hz instead of 440 Hz. Every note moves down by the same amount, so you can still play in any key.[^tested-155]\",\"caveats\":[\"Tune is saved with the preset.[^tested-155] Other presets keep their own tuning, so set it again in each preset that should play at 432 Hz.\",\"\u221231.8 cents is 1200 \u00d7 log2(432 \u00f7 440), the distance from 440 Hz down to 432 Hz.\",\"To load a different scale rather than shift the pitch, use a tuning file instead (see the tuning file article).\"],\"relatedIds\":[\"a26\",\"a25\",\"a03\"],\"sources\":[{\"id\":\"vogel-adv\",\"supports\":\"Tune (cents) in the Advanced tab's voice settings\"},{\"id\":\"hookline\",\"supports\":\"\u00a77.2 Tune and Transpose\"},{\"id\":\"tested-155\",\"supports\":\"A preset tuned to 432 Hz stores \u22120.32 semitones (\u221231.8 cents); the setting is saved per preset\"}]},{\"vitalVersionCoverage\":\"Vital 1.5.5 (tested)\",\"platforms\":\"Not platform-specific unless noted\",\"researchedAt\":\"2026-11-18\",\"verifiedAt\":\"2026-11-18\",\"verificationMethod\":\"Checked in Vital 1.5.5 on macOS: values read from saved preset files, a preset saved and reloaded with identical values, and on-screen checks.\",\"verificationStatus\":\"tested\",\"id\":\"a32\",\"slug\":\"patch-contents\",\"topic\":\"interface\",\"contentType\":\"reference\",\"title\":\"What's inside a Vital patch\",\"summary\":\"How many oscillators, filters, envelopes, LFOs, random sources, macros, modulation slots and effects every preset has.\",\"tags\":[\"how many\",\"limits\",\"oscillators\",\"envelopes\",\"lfos\",\"macros\",\"modulation slots\",\"random\",\"effects\",\"older presets\"],\"synonyms\":[\"specs\",\"maximum\",\"capacity\"],\"uiLocation\":\"Voice, Effects and Matrix tabs\",\"prerequisites\":[],\"steps\":[],\"sections\":[{\"heading\":\"Sound sources and filters\",\"body\":\"Three wavetable oscillators, one sampler and two filters.\"},{\"heading\":\"Modulators\",\"body\":\"Six envelopes, eight LFOs, four random sources and four macros. Note-based sources such as velocity, aftertouch, the mod wheel and the pitch wheel can be connected too.\"},{\"heading\":\"Modulation slots\",\"body\":\"Up to 64 modulation connections per preset. Each one appears as a row on the Matrix tab.\"},{\"heading\":\"Effects\",\"body\":\"Nine effects in a chain whose order can be changed: chorus, compressor, delay, distortion, EQ, filter, flanger, phaser and reverb.\"},{\"heading\":\"Envelope 1 and the rest\",\"body\":\"Envelope 1 shapes the volume, so use envelopes 2\u20136 for movement such as opening a filter or scanning a wavetable.\"},{\"heading\":\"Older presets\",\"body\":\"Presets made in earlier versions load fine, including ones from Vital 0.6.1, 0.8.5, 0.8.6 and 1.0.0. Settings that didn't exist yet start at their defaults.\"}],\"expectedResult\":\"\",\"caveats\":[],\"relatedIds\":[\"a01\",\"a19\",\"a22\",\"a18\",\"a23\"],\"sources\":[{\"id\":\"tested-155\",\"supports\":\"Counts read from saved presets; presets from 0.6.1 to 1.5.5 loaded in 1.5.5\"}]},{\"vitalVersionCoverage\":\"Vital 1.5.5 (tested)\",\"platforms\":\"macOS only. Windows and Linux locations aren't covered yet.\",\"researchedAt\":\"2026-11-18\",\"verifiedAt\":\"2026-11-18\",\"verificationMethod\":\"Checked in Vital 1.5.5 on macOS: values read from saved preset files, a preset saved and reloaded with identical values, and on-screen checks.\",\"verificationStatus\":\"tested\",\"id\":\"a33\",\"slug\":\"file-locations-mac\",\"topic\":\"presets\",\"contentType\":\"reference\",\"title\":\"Where Vital keeps your files on a Mac\",\"summary\":\"The Vital folder in your Music folder holds your presets, wavetables, factory content and installed packs.\",\"tags\":[\"folder\",\"files\",\"location\",\"mac\",\"user folder\",\"factory\",\"packs\",\"vital\",\"vitaltable\",\"vitallfo\",\"vitalbank\",\"backup\"],\"synonyms\":[\"where are my presets\",\"file path\",\"back up\"],\"uiLocation\":\"Outside Vital: Finder, ~/Music/Vital/\",\"prerequisites\":[],\"steps\":[],\"sections\":[{\"heading\":\"The Vital folder\",\"body\":\"Everything lives in a folder named Vital inside your Music folder (~/Music/Vital/).\"},{\"heading\":\"Your own work\",\"body\":\"Presets you save go in User/Presets, and wavetables you save go in User/Wavetables.\"},{\"heading\":\"Factory content\",\"body\":\"The Factory folder holds Vital's own presets, wavetables (Basic, Complex, Physical), LFO shapes (Basic, Pattern) and samples (Field Recordings, Noise).\"},{\"heading\":\"Installed packs\",\"body\":\"Each installed pack gets its own folder, for example <pack name>/Presets. Subfolders inside a pack's Presets folder show up as categories in the preset browser.\"},{\"heading\":\"File types\",\"table\":{\"columns\":[\"Extension\",\"What it is\"],\"rows\":[[\".vital\",\"A preset\"],[\".vitaltable\",\"A wavetable\"],[\".vitallfo\",\"An LFO shape\"],[\".vitalbank\",\"A bundle of presets and other files, for sharing and installing\"]]}},{\"heading\":\"Files to leave alone\",\"body\":\"key.json, packs.json and available_packs.json are Vital's own records of your account and installed packs. Don't edit them by hand.\"}],\"expectedResult\":\"\",\"caveats\":[\"Custom wavetables are saved inside the preset that uses them, so a preset still works on another computer without the separate wavetable file.\"],\"relatedIds\":[\"a34\",\"a06\",\"a07\",\"a05\"],\"sources\":[{\"id\":\"tested-155\",\"supports\":\"Folder layout and file types checked on a Mac running Vital 1.5.5\"}]},{\"vitalVersionCoverage\":\"Vital 1.5.5 (tested)\",\"platforms\":\"macOS (folder paths). The restart step applies everywhere.\",\"researchedAt\":\"2026-11-18\",\"verifiedAt\":\"2026-11-18\",\"verificationMethod\":\"Checked in Vital 1.5.5 on macOS: values read from saved preset files, a preset saved and reloaded with identical values, and on-screen checks.\",\"verificationStatus\":\"tested\",\"id\":\"a34\",\"slug\":\"presets-not-showing\",\"topic\":\"presets\",\"contentType\":\"troubleshooting\",\"title\":\"Presets I added in Finder don't show up\",\"summary\":\"Make sure the files are in the right folder with the right extension, then restart Vital.\",\"tags\":[\"missing presets\",\"not showing\",\"copied presets\",\"finder\",\"refresh\",\"preset browser\"],\"synonyms\":[\"cant find preset\",\"presets missing\",\"not appearing\"],\"uiLocation\":\"Finder, then the preset browser in Vital\",\"prerequisites\":[],\"steps\":[\"Check the files end in .vital.\",\"Check they're in User/Presets inside ~/Music/Vital/, or in a pack's Presets folder (for example <pack name>/Presets).\",\"Restart Vital, then open the preset browser again.\"],\"expectedResult\":\"The new presets appear in the preset browser. Presets in a subfolder of a pack's Presets folder appear under that category.\",\"caveats\":[\"A .vitalbank file needs importing (Import Bank) rather than copying. See the bank article.\"],\"relatedIds\":[\"a33\",\"a06\",\"a04\"],\"sources\":[{\"id\":\"tested-155\",\"supports\":\"Folder locations and restart behaviour checked in Vital 1.5.5 on macOS\"}]},{\"vitalVersionCoverage\":\"Vital 1.5.5 (tested)\",\"platforms\":\"Not platform-specific unless noted\",\"researchedAt\":\"2026-11-18\",\"verifiedAt\":\"2026-11-18\",\"verificationMethod\":\"Checked in Vital 1.5.5 on macOS: values read from saved preset files, a preset saved and reloaded with identical values, and on-screen checks.\",\"verificationStatus\":\"tested\",\"id\":\"a35\",\"slug\":\"wavetables-explained\",\"topic\":\"oscillators\",\"contentType\":\"reference\",\"title\":\"How wavetables work\",\"summary\":\"A wavetable is a series of single-cycle waves that Vital morphs between. Moving through it is what makes a wavetable sound evolve.\",\"tags\":[\"wavetable\",\"frame\",\"keyframe\",\"position\",\"morph\",\"single cycle\",\"scan\",\"evolving\"],\"synonyms\":[\"what is a wavetable\",\"wave position\",\"table position\"],\"uiLocation\":\"Voice tab, oscillator display and frame slider\",\"prerequisites\":[],\"steps\":[],\"sections\":[{\"heading\":\"Frames and keyframes\",\"body\":\"A wavetable has up to 257 positions (0\u2013256). You place keyframes, each a single-cycle wave, at chosen positions, and Vital morphs smoothly between them. Each wave is 2,048 samples long.\"},{\"heading\":\"Making it move\",\"body\":\"The frame slider scans through the table. Connecting an envelope, LFO or random source to it is the main way to make a wavetable sound evolve.\"},{\"heading\":\"What a table can be built from\",\"body\":\"Drawn waves, harmonics (additive synthesis), lines (Line Source) and audio files, reshaped with modifiers such as Wave Window, Phase Shift, Wave Folder and Wave Warp. All of this happens in the wavetable editor.\"},{\"heading\":\"Saved with the preset\",\"body\":\"A custom wavetable is stored inside the preset, so the preset works on any computer without separate files. A new patch starts with a basic saw.\"}],\"expectedResult\":\"\",\"caveats\":[\"The wavetable editor itself isn't covered in this manual yet.\"],\"relatedIds\":[\"a09\",\"a12\",\"a15\",\"a30\"],\"sources\":[{\"id\":\"tested-155\",\"supports\":\"Table size, keyframes and building blocks read from saved presets; default saw checked on screen\"}]},{\"vitalVersionCoverage\":\"Vital 1.5.5\",\"platforms\":\"Not platform-specific unless noted\",\"researchedAt\":\"2026-11-18\",\"verifiedAt\":\"2026-11-18\",\"verificationMethod\":\"Setting ranges taken from the author's preset library, which loads in Vital 1.5.5. Starting points, not tested step by step.\",\"verificationStatus\":\"starting-point\",\"topic\":\"recipes\",\"contentType\":\"recipe\",\"prerequisites\":[\"Start from a blank patch (see \\\"Start from a blank patch\\\").\"],\"steps\":[],\"expectedResult\":\"\",\"uiLocation\":\"Voice tab, Effects tab and the global note settings\",\"id\":\"a36\",\"slug\":\"recipe-evolving-pad\",\"title\":\"Recipe: evolving pad\",\"summary\":\"A wide, slowly shifting pad built from detuned wavetables, slow modulation and long effects.\",\"tags\":[\"pad\",\"evolving\",\"ambient\",\"atmosphere\",\"lush\",\"slow\"],\"synonyms\":[\"moving pad\",\"warm pad\"],\"sections\":[{\"heading\":\"Oscillators\",\"body\":\"Use two or three oscillators with 3\u20136 unison voices and 6\u201312% detune.\"},{\"heading\":\"Wavetable motion\",\"body\":\"Choose a wavetable that changes across its frames. Scan it slowly with envelope 2 and a Perlin random source set to 10\u201330 second cycles.\"},{\"heading\":\"Filter\",\"body\":\"Analog, 12 dB, with key tracking around 30%.\"},{\"heading\":\"Envelope 1\",\"body\":\"Attack 0.5\u20133 s, release 2\u20136 s.\"},{\"heading\":\"Effects\",\"body\":\"Chorus at 20\u201335% mix, and reverb at 25\u201340% mix with a 4\u20138 s decay.\"}],\"caveats\":[\"These are starting points, not exact settings. Adjust by ear.\",\"More unison voices across several oscillators raise CPU use.\"],\"relatedIds\":[\"a35\",\"a11\",\"a30\",\"a37\"],\"sources\":[{\"id\":\"tested-155\",\"supports\":\"Setting ranges drawn from presets in the author's library\"}]},{\"vitalVersionCoverage\":\"Vital 1.5.5\",\"platforms\":\"Not platform-specific unless noted\",\"researchedAt\":\"2026-11-18\",\"verifiedAt\":\"2026-11-18\",\"verificationMethod\":\"Setting ranges taken from the author's preset library, which loads in Vital 1.5.5. Starting points, not tested step by step.\",\"verificationStatus\":\"starting-point\",\"topic\":\"recipes\",\"contentType\":\"recipe\",\"prerequisites\":[\"Start from a blank patch (see \\\"Start from a blank patch\\\").\"],\"steps\":[],\"expectedResult\":\"\",\"uiLocation\":\"Voice tab, Effects tab and the global note settings\",\"id\":\"a37\",\"slug\":\"recipe-drone\",\"title\":\"Recipe: drone\",\"summary\":\"A deep, sustained texture that changes very slowly.\",\"tags\":[\"drone\",\"texture\",\"soundscape\",\"ambient\",\"sustained\",\"meditation\"],\"synonyms\":[\"soundbed\"],\"sections\":[{\"heading\":\"Oscillators\",\"body\":\"Set one oscillator an octave or two down, and add a pure sine as a sub.\"},{\"heading\":\"Movement\",\"body\":\"Connect a very slow LFO or random source (10\u201350 second cycles) to the wavetable frame and the filter cutoff.\"},{\"heading\":\"Envelope 1\",\"body\":\"Attack 2\u20135 s.\"},{\"heading\":\"Voices\",\"body\":\"Set Voices to 4\u20138.\"}],\"caveats\":[\"These are starting points, not exact settings. Adjust by ear.\",\"In Seconds mode, LFO and random rates show cycle length, so look for values between 10 and 50 secs.\"],\"relatedIds\":[\"a36\",\"a30\",\"a20\"],\"sources\":[{\"id\":\"tested-155\",\"supports\":\"Setting ranges drawn from presets in the author's library\"}]},{\"vitalVersionCoverage\":\"Vital 1.5.5\",\"platforms\":\"Not platform-specific unless noted\",\"researchedAt\":\"2026-11-18\",\"verifiedAt\":\"2026-11-18\",\"verificationMethod\":\"Setting ranges taken from the author's preset library, which loads in Vital 1.5.5. Starting points, not tested step by step.\",\"verificationStatus\":\"starting-point\",\"topic\":\"recipes\",\"contentType\":\"recipe\",\"prerequisites\":[\"Start from a blank patch (see \\\"Start from a blank patch\\\").\"],\"steps\":[],\"expectedResult\":\"\",\"uiLocation\":\"Voice tab, Effects tab and the global note settings\",\"id\":\"a38\",\"slug\":\"recipe-singing-bowl\",\"title\":\"Recipe: singing bowl or bell\",\"summary\":\"A struck, ringing tone with a long tail and the slow beating of a real bowl.\",\"tags\":[\"bell\",\"singing bowl\",\"chime\",\"metallic\",\"ringing\",\"inharmonic\"],\"synonyms\":[\"gong\",\"tibetan bowl\"],\"sections\":[{\"heading\":\"Wavetable\",\"body\":\"Mostly the fundamental with a few upper partials. Slightly inharmonic overtones sound more bell-like.\"},{\"heading\":\"Envelope 1\",\"body\":\"Sustain at 0, a long decay curved downward, and release 4\u201310 s.\"},{\"heading\":\"Beating\",\"body\":\"Add a touch of unison with very low detune for the slow beating of a real bowl.\"},{\"heading\":\"Effects\",\"body\":\"A long reverb with a 6\u201310 s decay.\"}],\"caveats\":[\"These are starting points, not exact settings. Adjust by ear.\"],\"relatedIds\":[\"a19\",\"a12\",\"a11\",\"a36\"],\"sources\":[{\"id\":\"tested-155\",\"supports\":\"Setting ranges drawn from presets in the author's library\"}]},{\"vitalVersionCoverage\":\"Vital 1.5.5\",\"platforms\":\"Not platform-specific unless noted\",\"researchedAt\":\"2026-11-18\",\"verifiedAt\":\"2026-11-18\",\"verificationMethod\":\"Setting ranges taken from the author's preset library, which loads in Vital 1.5.5. Starting points, not tested step by step.\",\"verificationStatus\":\"starting-point\",\"topic\":\"recipes\",\"contentType\":\"recipe\",\"prerequisites\":[\"Start from a blank patch (see \\\"Start from a blank patch\\\").\"],\"steps\":[],\"expectedResult\":\"\",\"uiLocation\":\"Voice tab, Effects tab and the global note settings\",\"id\":\"a39\",\"slug\":\"recipe-pluck-lofi-keys\",\"title\":\"Recipe: pluck or lo-fi keys\",\"summary\":\"A short, soft pluck with a filter that opens on each note and a gentle tape wobble.\",\"tags\":[\"pluck\",\"lofi\",\"lo-fi\",\"keys\",\"tape\",\"wobble\",\"vintage\"],\"synonyms\":[\"lofi piano\",\"chill keys\"],\"sections\":[{\"heading\":\"Envelope 1\",\"body\":\"Fast attack, decay 0.3\u20131.2 s and a low sustain.\"},{\"heading\":\"Filter movement\",\"body\":\"Connect envelope 2 to the filter cutoff so it opens on each note.\"},{\"heading\":\"Velocity\",\"body\":\"Set Vel Trk to 30\u201350% so playing harder makes more of a difference.\"},{\"heading\":\"Tape wobble\",\"body\":\"Connect a slow sine LFO (0.4\u20130.8 cycles per second, shown as about 1.25\u20132.5 secs) to Tune with a tiny amount.\"},{\"heading\":\"Effects\",\"body\":\"Chorus, plus gentle soft-clip distortion.\"}],\"caveats\":[\"These are starting points, not exact settings. Adjust by ear.\",\"A macro can deepen the wobble by modulating the LFO's amount on Tune.\"],\"relatedIds\":[\"a19\",\"a15\",\"a31\",\"a22\"],\"sources\":[{\"id\":\"tested-155\",\"supports\":\"Setting ranges drawn from presets in the author's library\"}]},{\"vitalVersionCoverage\":\"Vital 1.5.5\",\"platforms\":\"Not platform-specific unless noted\",\"researchedAt\":\"2026-11-18\",\"verifiedAt\":\"2026-11-18\",\"verificationMethod\":\"Setting ranges taken from the author's preset library, which loads in Vital 1.5.5. Starting points, not tested step by step.\",\"verificationStatus\":\"starting-point\",\"topic\":\"recipes\",\"contentType\":\"recipe\",\"prerequisites\":[\"Start from a blank patch (see \\\"Start from a blank patch\\\").\"],\"steps\":[],\"expectedResult\":\"\",\"uiLocation\":\"Voice tab, Effects tab and the global note settings\",\"id\":\"a40\",\"slug\":\"recipe-reese-bass\",\"title\":\"Recipe: Reese bass (drum & bass)\",\"summary\":\"A thick, moving bass from detuned saws, a driven filter and slow modulation.\",\"tags\":[\"reese\",\"bass\",\"drum and bass\",\"dnb\",\"detuned\",\"saw\"],\"synonyms\":[\"neuro bass\",\"jungle bass\"],\"sections\":[{\"heading\":\"Oscillators\",\"body\":\"Two detuned saws with 4\u20138 unison voices at 15\u201325% detune.\"},{\"heading\":\"Filter\",\"body\":\"Dirty or Ladder low-pass with some drive, moved slowly by an LFO.\"},{\"heading\":\"Voicing\",\"body\":\"Set Voices to 1 and turn on Legato.\"},{\"heading\":\"Effects\",\"body\":\"Soft-clip distortion. No reverb.\"}],\"caveats\":[\"These are starting points, not exact settings. Adjust by ear.\"],\"relatedIds\":[\"a11\",\"a14\",\"a24\",\"a41\"],\"sources\":[{\"id\":\"tested-155\",\"supports\":\"Setting ranges drawn from presets in the author's library\"}]},{\"vitalVersionCoverage\":\"Vital 1.5.5\",\"platforms\":\"Not platform-specific unless noted\",\"researchedAt\":\"2026-11-18\",\"verifiedAt\":\"2026-11-18\",\"verificationMethod\":\"Setting ranges taken from the author's preset library, which loads in Vital 1.5.5. Starting points, not tested step by step.\",\"verificationStatus\":\"starting-point\",\"topic\":\"recipes\",\"contentType\":\"recipe\",\"prerequisites\":[\"Start from a blank patch (see \\\"Start from a blank patch\\\").\"],\"steps\":[],\"expectedResult\":\"\",\"uiLocation\":\"Voice tab, Effects tab and the global note settings\",\"id\":\"a41\",\"slug\":\"recipe-sub-bass\",\"title\":\"Recipe: sub bass\",\"summary\":\"A clean, centred low end that sits under everything else.\",\"tags\":[\"sub\",\"sub bass\",\"sine\",\"low end\",\"bass\",\"808\"],\"synonyms\":[\"subby\",\"low end\"],\"sections\":[{\"heading\":\"Oscillator\",\"body\":\"A pure sine. Add a little 2nd harmonic if it needs to be heard on small speakers.\"},{\"heading\":\"Voicing\",\"body\":\"Set Voices to 1, turn on Legato, and use a short Glide.\"},{\"heading\":\"Width\",\"body\":\"Keep it mono: no stereo width or reverb on the sub.\"}],\"caveats\":[\"These are starting points, not exact settings. Adjust by ear.\"],\"relatedIds\":[\"a24\",\"a40\"],\"sources\":[{\"id\":\"tested-155\",\"supports\":\"Setting ranges drawn from presets in the author's library\"}]}]}</script>\n</section>",ran=0;
function run(){

/*! Vital Interactive Manual v0.3.0 | unofficial, not affiliated with Vital Audio */
(function () {
  'use strict';
  if (window.VitalManual && window.VitalManual.__loaded) return;

  var VERSION = '0.3.0';
  var ROOT_ID = 'vital-manual-app';
  var HASH_PREFIX = '#vm/';
  var SLUG_OK = /^[a-z0-9-]{1,80}$/;
  var NON_WORD = /[^a-z0-9]+/g;
  var DEBOUNCE_MS = 160;
  var SORTS = [['feature', 'By feature'], ['az', 'A–Z'], ['relevance', 'Best match']];
  var uid = 0;

  /* ---------- small helpers ---------- */
  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    if (attrs) {
      for (var k in attrs) {
        if (!Object.prototype.hasOwnProperty.call(attrs, k) || attrs[k] == null || attrs[k] === false) continue;
        if (k === 'text') n.textContent = attrs[k];
        else if (k === 'className') n.className = attrs[k];
        else n.setAttribute(k, attrs[k] === true ? '' : String(attrs[k]));
      }
    }
    if (kids) append(n, kids);
    return n;
  }
  function append(n, kids) {
    for (var i = 0; i < kids.length; i++) {
      var c = kids[i];
      if (c == null || c === false) continue;
      n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    }
    return n;
  }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function str(v) { return typeof v === 'string' ? v : ''; }
  function norm(s) { return ' ' + String(s || '').toLowerCase().replace(NON_WORD, ' ').trim() + ' '; }
  function safeUrl(u) { return /^https:\/\/[^\s"'<>]+$/.test(str(u)) ? u : null; }
  // Same-site link (e.g. "/contact") or https URL.
  function safeLink(u) { return /^\/(?!\/)[^\s"'<>]*$/.test(str(u)) ? u : safeUrl(u); }
  function reducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }
  function formatDate(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str(iso));
    if (!m) return str(iso) || 'Unknown';
    var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return Number(m[3]) + ' ' + (months[Number(m[2]) - 1] || '') + ' ' + m[1];
  }
  function byTitle(x, y) {
    var a = x.a.title.toLowerCase(), b = y.a.title.toLowerCase();
    return a < b ? -1 : a > b ? 1 : 0;
  }

  /* Citations: content text may contain markers like "[^hookline]" naming one of the article's sources. */
  var CITE = /\[\^([a-z0-9-]{1,40})\]/g;
  function stripCites(s) { return str(s).replace(CITE, ''); }
  // Returns nodes: text with each run of markers turned into one superscript, e.g. "¹,²".
  function citeNodes(s, numbers) {
    var out = [], text = str(s), last = 0, m, run = null;
    CITE.lastIndex = 0;
    while ((m = CITE.exec(text))) {
      var before = text.slice(last, m.index);
      if (before || !run) {
        if (before) out.push(before);
        run = el('sup', { className: 'vm-cite' });
        out.push(run);
      }
      var num = numbers[m[1]];
      if (num) {
        if (run.childNodes.length) run.appendChild(document.createTextNode(','));
        append(run, [el('span', { className: 'vm-sr', text: ' source ' }), String(num)]);
      }
      last = CITE.lastIndex;
    }
    if (last < text.length) out.push(text.slice(last));
    return out.filter(function (n) { return typeof n === 'string' || n.childNodes.length; });
  }

  /* ---------- search index ---------- */
  function buildIndex(data) {
    var syn = {};
    arr(data.synonyms).forEach(function (group) {
      var terms = arr(group).map(function (t) { return norm(t).trim(); }).filter(Boolean);
      terms.forEach(function (t) { syn[t] = (syn[t] || []).concat(terms); });
    });
    var items = arr(data.articles).map(function (a) {
      var body = [a.uiLocation].concat(arr(a.prerequisites), arr(a.steps), [a.expectedResult], arr(a.caveats));
      arr(a.sections).forEach(function (s) {
        if (!s) return;
        body.push(s.heading, s.body);
        if (s.table) body.push(arr(s.table.columns).join(' '), arr(s.table.rows).map(function (r) { return arr(r).join(' '); }).join(' '));
      });
      return {
        a: a,
        title: norm(a.title),
        tags: norm(arr(a.tags).concat(arr(a.synonyms)).join(' | ')),
        summary: norm(stripCites(a.summary)),
        body: norm(stripCites(body.join(' ')))
      };
    });
    return { items: items, syn: syn };
  }

  function fieldScore(text, alt, weight) {
    if (text.indexOf(' ' + alt) !== -1) {
      return text.indexOf(' ' + alt + ' ') !== -1 ? weight + 2 : weight;
    }
    if (alt.length >= 3 && text.indexOf(alt) !== -1) return Math.max(1, Math.floor(weight / 2));
    return 0;
  }

  function scoreItem(item, tokens, phrase) {
    var total = 0;
    for (var i = 0; i < tokens.length; i++) {
      var best = 0, alts = tokens[i];
      for (var j = 0; j < alts.length; j++) {
        var alt = alts[j];
        best = Math.max(best,
          fieldScore(item.title, alt, 12),
          fieldScore(item.tags, alt, 7),
          fieldScore(item.summary, alt, 4),
          fieldScore(item.body, alt, 1));
      }
      if (!best) return 0;
      total += best;
    }
    if (phrase && item.title.indexOf(' ' + phrase) !== -1) total += 15;
    if (phrase && item.title === ' ' + phrase + ' ') total += 40;
    return total;
  }

  function parseQuery(q, syn) {
    var phrase = norm(q).trim();
    if (!phrase) return null;
    var words = phrase.split(' ').slice(0, 12);
    var tokens = words.map(function (w) {
      var alts = [w];
      (syn[w] || []).forEach(function (t) { if (alts.indexOf(t) === -1) alts.push(t); });
      return alts;
    });
    // Multi-word synonym terms used as a whole phrase (e.g. "low frequency oscillator").
    Object.keys(syn).forEach(function (term) {
      if (term.indexOf(' ') !== -1 && (' ' + phrase + ' ').indexOf(' ' + term + ' ') !== -1) {
        tokens.push(syn[term].slice());
      }
    });
    return { phrase: phrase, tokens: tokens };
  }

  /* ---------- one manual instance ---------- */
  function Manual(root) {
    this.root = root;
    this.n = ++uid;
    this.state = { q: '', topics: [], types: [], sort: 'feature' };
    this.sortManual = false;
    this.current = undefined;
    this.timer = null;
    this.lastCount = '';
    this.listeners = [];
  }

  Manual.prototype.on = function (target, type, fn, opts) {
    target.addEventListener(type, fn, opts || false);
    this.listeners.push([target, type, fn, opts || false]);
  };

  Manual.prototype.init = function () {
    var dataNode = this.root.querySelector('script.vm-data');
    var data;
    try { data = JSON.parse(dataNode ? dataNode.textContent : ''); } catch (e) { data = null; }
    if (!data || !Array.isArray(data.articles)) {
      if (window.console) console.warn('[VitalManual] Content data missing or invalid; showing fallback.');
      return false;
    }
    this.data = data;
    this.bySlug = {};
    this.byId = {};
    var self = this;
    data.articles.forEach(function (a) {
      if (a && SLUG_OK.test(str(a.slug))) { self.bySlug[a.slug] = a; self.byId[a.id] = a; }
    });
    this.topicLabel = {};
    arr(data.topics).forEach(function (t) { self.topicLabel[t.id] = t.label; });
    this.typeLabel = {};
    arr(data.contentTypes).forEach(function (t) { self.typeLabel[t.id] = t.label; });
    this.topicOrder = arr(data.topics).map(function (t) { return t.id; });
    this.index = buildIndex(data);
    this.render();
    this.root.classList.add('vm-js');
    this.measureOffset();
    this.applyFilters(false);
    this.route(true);
    return true;
  };

  /* Height of the host site's sticky header, so the sidebar and scrolled-to articles sit below it. */
  Manual.prototype.measureOffset = function () {
    var sel = this.root.getAttribute('data-vm-sticky-header');
    var px = 0;
    if (sel) {
      var nodes = [];
      try { nodes = document.querySelectorAll(sel); } catch (e) { nodes = []; }
      for (var i = 0; i < nodes.length; i++) {
        var pos = window.getComputedStyle(nodes[i]).position;
        if (pos === 'sticky' || pos === 'fixed') px = Math.max(px, nodes[i].offsetHeight || 0);
      }
    }
    this.offset = Math.min(px, 240);
    this.root.style.setProperty('--vm-offset', this.offset + 'px');
  };

  Manual.prototype.suggestLink = function (text) {
    var s = (this.data.manual || {}).suggestEdit || {};
    var url = safeLink(s.url);
    return url ? el('a', { href: url, className: 'vm-suggest', text: text || s.label || 'Suggest an edit' }) : null;
  };

  Manual.prototype.render = function () {
    var self = this, n = this.n, d = this.data;
    var qid = 'vm-q-' + n, sid = 'vm-sort-' + n;

    this.input = el('input', {
      id: qid, type: 'search', className: 'vm-input', autocomplete: 'off', spellcheck: 'false',
      placeholder: 'Search, e.g. glide, save preset', 'aria-describedby': 'vm-qhint-' + n
    });
    var form = el('form', { className: 'vm-search', role: 'search', 'aria-label': 'Manual search' }, [
      el('label', { 'for': qid, className: 'vm-sr', text: 'Search the manual' }),
      this.input,
      el('p', { id: 'vm-qhint-' + n, className: 'vm-sr', text: 'Searches titles, steps, tags and common alternative words. Press Enter to open the top result.' })
    ]);

    function group(label, items, key) {
      var fs = el('fieldset', { className: 'vm-group' }, [el('legend', { text: label })]);
      var wrap = el('div', { className: 'vm-chips' });
      items.forEach(function (it) {
        wrap.appendChild(el('button', { type: 'button', className: 'vm-chip', 'aria-pressed': 'false', 'data-key': key, 'data-val': it.id, text: it.label }));
      });
      fs.appendChild(wrap);
      return fs;
    }
    this.filterActive = el('span', { className: 'vm-filter-active' });
    this.filterBox = el('details', { className: 'vm-filterbox' }, [
      el('summary', { className: 'vm-filter-summary' }, [el('span', { text: 'Filters' }), this.filterActive]),
      el('div', { className: 'vm-filter-body' }, [
        group('Topic', arr(d.topics), 'topics'),
        group('Type', arr(d.contentTypes), 'types')
      ])
    ]);

    this.sortSel = el('select', { id: sid, className: 'vm-sort' });
    SORTS.forEach(function (s) { self.sortSel.appendChild(el('option', { value: s[0], text: s[1] })); });
    var tools = el('div', { className: 'vm-tools' }, [
      this.filterBox,
      el('div', { className: 'vm-sortbox' }, [el('label', { 'for': sid, text: 'Sort' }), this.sortSel])
    ]);

    this.countEl = el('p', { className: 'vm-count', role: 'status', 'aria-live': 'polite' });
    this.clearBtn = el('button', { type: 'button', className: 'vm-clear', text: 'Clear' });
    var status = el('div', { className: 'vm-statusbar' }, [this.countEl, this.clearBtn]);

    // Article nodes are created once; filtering and sorting only move them between lists.
    this.itemNodes = {};
    d.articles.forEach(function (a) {
      if (!self.bySlug[a.slug]) return;
      self.itemNodes[a.slug] = el('li', { className: 'vm-item' }, [
        el('a', { href: HASH_PREFIX + a.slug, className: 'vm-item-link', 'data-slug': a.slug }, [
          el('span', { className: 'vm-item-title', text: a.title }),
          el('span', { className: 'vm-item-meta' }, [
            el('span', { text: self.typeLabel[a.contentType] || '' }),
            el('span', { className: 'vm-meta-topic', text: ' · ' + (self.topicLabel[a.topic] || '') })
          ])
        ])
      ]);
    });
    this.flatList = el('ul', { className: 'vm-list' });
    this.groups = {};
    var groupWrap = el('div', { className: 'vm-groups' });
    this.topicOrder.forEach(function (t) {
      var ul = el('ul', { className: 'vm-list' });
      var sec = el('div', { className: 'vm-listgroup', role: 'group', 'aria-labelledby': 'vm-g-' + n + '-' + t }, [
        el('h3', { id: 'vm-g-' + n + '-' + t, className: 'vm-group-heading', text: self.topicLabel[t] }), ul
      ]);
      self.groups[t] = { sec: sec, ul: ul };
      groupWrap.appendChild(sec);
    });
    this.groupWrap = groupWrap;
    this.empty = el('div', { className: 'vm-empty', hidden: true }, [
      el('p', { text: 'No articles match. Try a shorter or different word (for example "envelope" instead of "amp shape"), or clear the filters.' }),
      el('button', { type: 'button', className: 'vm-clear vm-clear-inline', text: 'Clear search and filters' })
    ]);
    this.results = el('nav', { className: 'vm-results', 'aria-labelledby': 'vm-rh-' + n }, [
      el('h2', { id: 'vm-rh-' + n, className: 'vm-sr', text: 'Articles' }),
      groupWrap, this.flatList, this.empty
    ]);

    var side = el('div', { className: 'vm-side' }, [form, tools, status, this.results]);
    this.articleEl = el('div', { className: 'vm-article', role: 'region', 'aria-labelledby': 'vm-ah-' + n });
    this.app = el('div', { className: 'vm-app' }, [el('div', { className: 'vm-layout' }, [side, this.articleEl])]);
    var mountPoint = this.root.querySelector('.vm-mount') || this.root;
    mountPoint.appendChild(this.app);

    /* events: scoped to the manual, except hash routing and resize */
    this.on(this.input, 'input', function () {
      clearTimeout(self.timer);
      self.timer = setTimeout(function () { self.setQuery(self.input.value); }, DEBOUNCE_MS);
    });
    this.on(form, 'submit', function (e) {
      e.preventDefault();
      clearTimeout(self.timer);
      var first = self.setQuery(self.input.value);
      if (first) self.go(first);
    });
    this.on(this.sortSel, 'change', function () {
      self.state.sort = self.sortSel.value;
      self.sortManual = true;
      self.applyFilters(true);
    });
    this.on(this.app, 'click', function (e) { self.onClick(e); });
    this.on(window, 'hashchange', function () { self.route(false); });
    this.on(window, 'popstate', function () { self.route(false); });
    this.on(window, 'resize', function () {
      clearTimeout(self.resizeTimer);
      self.resizeTimer = setTimeout(function () { self.measureOffset(); }, 150);
    });
  };

  // Typing a query switches "By feature" to "Best match" unless the reader picked a sort themselves.
  Manual.prototype.setQuery = function (q) {
    var st = this.state;
    st.q = q;
    if (!this.sortManual) {
      st.sort = q.trim() ? 'relevance' : 'feature';
      this.sortSel.value = st.sort;
    }
    return this.applyFilters(true);
  };

  Manual.prototype.onClick = function (e) {
    var t = e.target;
    if (!t.closest) return;
    var chip = t.closest('.vm-chip');
    if (chip && this.app.contains(chip)) {
      var key = chip.getAttribute('data-key'), val = chip.getAttribute('data-val');
      var list = this.state[key], i = list.indexOf(val);
      if (i === -1) list.push(val); else list.splice(i, 1);
      chip.setAttribute('aria-pressed', i === -1 ? 'true' : 'false');
      this.applyFilters(true);
      return;
    }
    if (t.closest('.vm-clear')) { this.clearAll(); return; }
    var copy = t.closest('.vm-copy');
    if (copy) { this.copyLink(copy.getAttribute('data-slug')); return; }
    var link = t.closest('a[href^="#vm/"]');
    if (link && this.app.contains(link)) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      // Handle our own hash links so host-page smooth-scroll handlers never see "#vm/..." as a selector.
      e.preventDefault();
      e.stopPropagation();
      var href = link.getAttribute('href');
      if (location.hash === href) this.reveal(true); else location.hash = href;
    }
  };

  Manual.prototype.go = function (slug) {
    var href = HASH_PREFIX + slug;
    if (location.hash === href) this.reveal(true); else location.hash = href;
  };

  Manual.prototype.clearAll = function () {
    clearTimeout(this.timer);
    this.state.q = ''; this.state.topics = []; this.state.types = []; this.state.sort = 'feature';
    this.sortManual = false;
    this.sortSel.value = 'feature';
    this.input.value = '';
    var chips = this.app.querySelectorAll('.vm-chip');
    for (var i = 0; i < chips.length; i++) chips[i].setAttribute('aria-pressed', 'false');
    this.applyFilters(true);
    this.input.focus();
  };

  Manual.prototype.applyFilters = function (announce) {
    var self = this, st = this.state;
    var q = parseQuery(st.q, this.index.syn);
    var results = [];
    this.index.items.forEach(function (it) {
      var a = it.a;
      if (!self.itemNodes[a.slug]) return;
      if (st.topics.length && st.topics.indexOf(a.topic) === -1) return;
      if (st.types.length && st.types.indexOf(a.contentType) === -1) return;
      var s = q ? scoreItem(it, q.tokens, q.phrase) : 1;
      if (s > 0) results.push({ a: a, s: s });
    });
    var mode = st.sort === 'relevance' && !q ? 'az' : st.sort;
    results.sort(function (x, y) {
      if (mode === 'feature') {
        var tx = self.topicOrder.indexOf(x.a.topic), ty = self.topicOrder.indexOf(y.a.topic);
        if (tx !== ty) return tx - ty;
      }
      if (q && mode !== 'az' && y.s !== x.s) return y.s - x.s;
      return byTitle(x, y);
    });

    var grouped = mode === 'feature';
    this.results.classList.toggle('vm-grouped', grouped);
    this.groupWrap.hidden = !grouped;
    this.flatList.hidden = grouped;
    // Take every item out first, so articles that no longer match don't linger in either list.
    Object.keys(this.itemNodes).forEach(function (k) {
      var n = self.itemNodes[k];
      if (n.parentNode) n.parentNode.removeChild(n);
    });
    var counts = {};
    if (grouped) {
      this.topicOrder.forEach(function (t) { counts[t] = 0; });
      results.forEach(function (r) { self.groups[r.a.topic].ul.appendChild(self.itemNodes[r.a.slug]); counts[r.a.topic]++; });
      this.topicOrder.forEach(function (t) { self.groups[t].sec.hidden = !counts[t]; });
    } else {
      var frag = document.createDocumentFragment();
      results.forEach(function (r) { frag.appendChild(self.itemNodes[r.a.slug]); });
      this.flatList.appendChild(frag);
    }
    this.empty.hidden = results.length > 0;
    this.markCurrent();

    var total = Object.keys(this.itemNodes).length;
    var text = results.length === total && !q
      ? total + ' articles'
      : results.length + ' of ' + total + ' articles' + (q ? ' for "' + st.q.trim() + '"' : '');
    if (text !== this.lastCount || !announce) { this.countEl.textContent = text; this.lastCount = text; }

    var active = st.topics.map(function (t) { return self.topicLabel[t]; })
      .concat(st.types.map(function (t) { return self.typeLabel[t]; }));
    this.filterActive.textContent = active.length ? ': ' + active.join(', ') : '';
    this.filterBox.classList.toggle('vm-has-active', active.length > 0);
    this.clearBtn.hidden = !(q || active.length || this.sortManual);
    return results.length ? results[0].a.slug : null;
  };

  Manual.prototype.markCurrent = function () {
    var links = this.results.querySelectorAll('.vm-item-link');
    for (var i = 0; i < links.length; i++) {
      if (links[i].getAttribute('data-slug') === this.current) links[i].setAttribute('aria-current', 'page');
      else links[i].removeAttribute('aria-current');
    }
  };

  /* ---------- routing ---------- */
  Manual.prototype.route = function (initial) {
    var h = location.hash || '';
    var slug = '';
    if (h.indexOf(HASH_PREFIX) === 0) {
      try { slug = decodeURIComponent(h.slice(HASH_PREFIX.length)); } catch (e) { slug = '\u0000'; }
    } else if (h && h !== '#') {
      // A hash that belongs to the host page (e.g. a section anchor): leave the manual as it is.
      if (this.current !== undefined) return;
      slug = '';
    }
    if (slug === this.current) return;
    this.current = slug;
    if (!slug) this.showHome();
    else if (SLUG_OK.test(slug) && this.bySlug[slug]) this.showArticle(this.bySlug[slug]);
    else this.showNotFound();
    this.root.classList.toggle('vm-has-article', !!slug);
    this.markCurrent();
    if (!initial) this.reveal(true);
    else if (slug) this.revealAfterLoad();
  };

  // Deep link on first load: scroll (never focus) once the browser has finished its own load-time scrolling.
  Manual.prototype.revealAfterLoad = function () {
    var self = this;
    function go() { self.loadTimer = setTimeout(function () { self.reveal(false, true); }, 60); }
    if (document.readyState === 'complete') go();
    else this.on(window, 'load', go, { once: true });
  };

  Manual.prototype.reveal = function (focus, instant) {
    var h = this.articleEl.querySelector('.vm-article-title');
    if (!h) return;
    var behavior = instant || reducedMotion() ? 'auto' : 'smooth';
    if (focus) {
      try { h.focus({ preventScroll: true }); } catch (e) { h.focus(); }
    }
    var r = this.articleEl.getBoundingClientRect();
    var top = this.offset || 0;
    if (r.top < top || r.top > top + (window.innerHeight - top) * 0.5) {
      try { this.articleEl.scrollIntoView({ behavior: behavior, block: 'start' }); } catch (e2) { this.articleEl.scrollIntoView(); }
    }
    // Keep the open article visible in the sidebar list.
    var cur = this.results.querySelector('[aria-current="page"]');
    if (cur && this.results.scrollHeight > this.results.clientHeight) {
      var lr = this.results.getBoundingClientRect(), cr = cur.getBoundingClientRect();
      if (cr.top < lr.top || cr.bottom > lr.bottom) this.results.scrollTop += cr.top - lr.top - 40;
    }
  };

  Manual.prototype.clearArticle = function () {
    while (this.articleEl.firstChild) this.articleEl.removeChild(this.articleEl.firstChild);
  };

  Manual.prototype.title = function (text) {
    return el('h2', { id: 'vm-ah-' + this.n, className: 'vm-article-title', tabindex: '-1', text: text });
  };

  Manual.prototype.showHome = function () {
    var d = this.data, m = d.manual || {};
    this.clearArticle();
    var labels = d.statusLabels || {};
    var legend = el('ul', { className: 'vm-legend' });
    ['official', 'cross-checked', 'tested'].forEach(function (k) {
      if (labels[k]) legend.appendChild(el('li', null, [el('span', { className: 'vm-badge vm-st-' + k, text: labels[k] })]));
    });
    var suggest = this.suggestLink('Suggest an edit or a new article');
    append(this.articleEl, [
      this.title('Start here'),
      el('p', { text: str(m.intro) }),
      el('p', { className: 'vm-note', text: str(m.versionNotice) }),
      el('h3', { text: 'What this first edition covers' }),
      el('p', { text: Object.keys(this.itemNodes).length + ' articles. It is not a complete manual.' + (arr(m.notYetCovered).length ? ' Not yet covered: ' + arr(m.notYetCovered).join(', ') + '.' : '') }),
      el('h3', { text: 'How each article was checked' }),
      legend,
      el('p', { className: 'vm-hint', text: 'Details that only one guide mentions, or where guides disagree, are marked inside the article.' }),
      suggest ? el('h3', { text: 'Help improve the manual' }) : null,
      suggest ? el('p', null, ['Found something that doesn’t match your copy of Vital, or want a topic covered? ', suggest, '.']) : null
    ]);
  };

  Manual.prototype.showNotFound = function () {
    this.clearArticle();
    var suggest = this.suggestLink('let us know');
    append(this.articleEl, [
      this.title('Article not found'),
      el('p', { text: 'This link does not match any article in the manual. It may have been mistyped or the article may have moved.' }),
      el('p', null, [el('a', { href: HASH_PREFIX, text: 'Go to the start of the manual' })]),
      suggest ? el('p', null, ['If you followed a link from this site, please ', suggest, '.']) : null
    ]);
  };

  Manual.prototype.showArticle = function (a) {
    var self = this, d = this.data, labels = d.statusLabels || {};
    this.clearArticle();
    var status = str(a.verificationStatus);
    var meta = el('p', { className: 'vm-meta' }, [
      el('span', { className: 'vm-badge', text: this.typeLabel[a.contentType] || a.contentType }),
      el('span', { className: 'vm-badge', text: this.topicLabel[a.topic] || a.topic }),
      el('span', { className: 'vm-badge vm-st-' + status, text: labels[status] || status })
    ]);
    // Number the sources in list order so inline citations match the Sources list.
    var refs = arr(a.sources).filter(function (r) { return r && (d.sources || {})[r.id]; });
    var numbers = {};
    refs.forEach(function (r, i) { numbers[r.id] = i + 1; });
    function para(tag, s, cls) { return el(tag, cls ? { className: cls } : null, citeNodes(s, numbers)); }

    var nodes = [this.title(a.title), meta, para('p', a.summary, 'vm-summary')];

    function section(heading, kids, cls) {
      nodes.push(el('section', { className: 'vm-sec' + (cls ? ' ' + cls : '') }, [el('h3', { text: heading })].concat(kids)));
    }
    function list(tag, items) {
      return el(tag, null, items.map(function (s) { return para('li', s); }));
    }
    if (a.uiLocation) section('Where in Vital', [para('p', a.uiLocation)]);
    if (arr(a.prerequisites).length) section('Before you start', [list('ul', a.prerequisites)]);
    if (arr(a.steps).length) section('Steps', [list('ol', a.steps)], 'vm-steps');
    // Optional simple table: { columns: [..], rows: [[..], ..] }. Cells are text (with citation markers), never HTML.
    function table(t) {
      var cols = arr(t.columns), rows = arr(t.rows);
      if (!cols.length || !rows.length) return null;
      return el('div', { className: 'vm-table-wrap' }, [el('table', { className: 'vm-table' }, [
        el('thead', null, [el('tr', null, cols.map(function (c) { return el('th', { scope: 'col', text: str(c) }); }))]),
        el('tbody', null, rows.map(function (r) {
          return el('tr', null, arr(r).map(function (c, i) {
            return el(i === 0 ? 'th' : 'td', i === 0 ? { scope: 'row' } : null, citeNodes(c, numbers));
          }));
        }))
      ])]);
    }
    arr(a.sections).forEach(function (s) {
      if (s && s.heading) section(s.heading, [s.body ? para('p', s.body) : null, s.table ? table(s.table) : null]);
    });
    if (a.expectedResult) section('What you should see', [para('p', a.expectedResult)]);
    if (arr(a.caveats).length) section('Check before relying on this', [list('ul', a.caveats)], 'vm-caveats');

    var related = arr(a.relatedIds).map(function (id) { return self.byId[id]; }).filter(Boolean);
    if (related.length) {
      section('Related', [el('ul', null, related.map(function (r) {
        return el('li', null, [el('a', { href: HASH_PREFIX + r.slug, text: r.title })]);
      }))]);
    }

    var srcList = el('ol', { className: 'vm-sources' });
    refs.forEach(function (ref) {
      var s = d.sources[ref.id];
      var url = safeUrl(s.url);
      srcList.appendChild(el('li', null, [
        url ? el('a', { href: url, rel: 'noopener', text: s.title }) : el('span', { text: s.title }),
        el('span', { className: 'vm-src-meta', text: ' (' + s.author + '; ' + s.kind + ')' }),
        ref.supports ? el('span', { className: 'vm-src-supports', text: 'Supports: ' + ref.supports }) : null
      ]));
    });
    var cited = refs.some(function (r) { return JSON.stringify(a).indexOf('[^' + r.id + ']') !== -1; });
    section('Sources', [srcList, cited ? el('p', { className: 'vm-hint', text: 'A small number in the text marks a detail from that source only. Everything else is described by the sources together.' }) : null]);

    var dl = el('dl', { className: 'vm-facts' });
    [['Checked by', labels[status] || status], ['Vital version', a.vitalVersionCoverage], ['Platforms', a.platforms],
     ['Last checked', formatDate(a.verifiedAt)], ['Method', a.verificationMethod]].forEach(function (p) {
      if (p[1]) append(dl, [el('dt', { text: p[0] }), el('dd', { text: str(p[1]) })]);
    });
    section('About this article', [dl]);

    this.copyMsg = el('span', { className: 'vm-copy-msg', role: 'status', 'aria-live': 'polite' });
    this.copyFallback = el('input', { type: 'text', className: 'vm-copy-field', readonly: true, hidden: true, 'aria-label': 'Link to this article' });
    var suggest = this.suggestLink();
    nodes.push(el('div', { className: 'vm-actions' }, [
      el('button', { type: 'button', className: 'vm-copy', 'data-slug': a.slug, text: 'Copy link' }),
      suggest,
      el('a', { href: HASH_PREFIX, className: 'vm-back', text: 'Back to start' }),
      this.copyMsg, this.copyFallback
    ]));
    if (suggest) {
      nodes.push(el('p', { className: 'vm-hint vm-suggest-hint', text: 'Spotted a mistake, or something that differs in your copy of Vital? Use the contact page and mention “' + a.title + '”.' }));
    }
    append(this.articleEl, nodes);
  };

  Manual.prototype.copyLink = function (slug) {
    var self = this;
    var url = location.href.split('#')[0] + HASH_PREFIX + slug;
    function fallback() {
      self.copyFallback.value = url;
      self.copyFallback.hidden = false;
      self.copyFallback.focus();
      self.copyFallback.select();
      self.copyMsg.textContent = 'Copy the selected link with Ctrl+C (Cmd+C on Mac).';
    }
    try {
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(url).then(function () {
          self.copyFallback.hidden = true;
          self.copyMsg.textContent = 'Link copied.';
        }, fallback);
        return;
      }
    } catch (e) { /* fall through */ }
    fallback();
  };

  Manual.prototype.destroy = function () {
    clearTimeout(this.timer);
    clearTimeout(this.loadTimer);
    clearTimeout(this.resizeTimer);
    this.listeners.forEach(function (l) { l[0].removeEventListener(l[1], l[2], l[3]); });
    this.listeners = [];
    if (this.app && this.app.parentNode) this.app.parentNode.removeChild(this.app);
    this.root.classList.remove('vm-js', 'vm-has-article');
    this.root.style.removeProperty('--vm-offset');
  };

  /* ---------- public API and boot ---------- */
  var instances = [];

  function mount(root) {
    root = root || document.getElementById(ROOT_ID);
    if (!root || root.nodeType !== 1) return null;
    for (var i = 0; i < instances.length; i++) if (instances[i].root === root) return instances[i];
    var m = new Manual(root);
    if (!m.init()) return null;
    root.setAttribute('data-vm-ready', 'true');
    instances.push(m);
    return m;
  }
  function unmount(root) {
    root = root || document.getElementById(ROOT_ID);
    for (var i = instances.length - 1; i >= 0; i--) {
      if (!root || instances[i].root === root) {
        instances[i].destroy();
        instances[i].root.removeAttribute('data-vm-ready');
        instances.splice(i, 1);
      }
    }
  }
  function boot() { if (document.getElementById(ROOT_ID)) mount(); }

  window.VitalManual = { __loaded: true, version: VERSION, mount: mount, unmount: unmount };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();
})();

}
function find(){var r=d.getElementById('app')||d.body,t=d.createTreeWalker(r,4),n;while(n=t.nextNode())if(n.nodeValue.indexOf(M)>=0)return n.parentElement;return null}
function mount(k){var a=d.getElementById('app');if(a&&!a.__vue_app__&&(k||0)<60)return setTimeout(function(){mount((k||0)+1)},100);
var el=find();if(!el){if((k||0)<60)setTimeout(function(){mount((k||0)+1)},150);return}
if(!d.getElementById('vst-css-'+K)){var s=d.createElement('style');s.id='vst-css-'+K;s.textContent=CSS+'\n.vst-fallback{display:none!important}\n.vst-mount [data-vst-h1]{display:none!important}';d.head.appendChild(s)}
var b=d.createElement('div');b.className='vst-mount vst-'+K;b.innerHTML=HTML;el.parentNode.replaceChild(b,el);var nr=function(){b.querySelectorAll('a[href^="http"]').forEach(function(a){if(a.hostname!=location.hostname&&!/noopener/.test(a.rel))a.rel=(a.rel+' noopener').trim()})};nr();w.MutationObserver&&new MutationObserver(nr).observe(b,{childList:true,subtree:true});
if(!ran){ran=1;try{run()}catch(e){w.console&&console.warn('[VST '+K+']',e)}}else{try{window.VitalManual&&VitalManual.mount()}catch(e){w.console&&console.warn('[VST '+K+']',e)}}}
V[K]=function(){mount(0)};mount(0)})();
