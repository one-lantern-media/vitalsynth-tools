/* VitalSynth Reverb and Delay Calculator v1.1.0 for vitalsynth.com (One Lantern Media). Built from the tested paste kit; no outside requests.
   Mounts in place of the text marker [[vs-tool:reverb-delay]]. Source sha256 29df1e2b35434279. */
(function(){var d=document,w=window,K='reverb-delay',M='[[vs-tool:'+K+']]',V=w.VST=w.VST||{};if(V[K])return;
var CSS="\n#vs-tempo-tool {\n  --vtt-bg: #ffffff; --vtt-surface: #f7f5ff; --vtt-line: #dcd5f3; --vtt-text: #1d1730; --vtt-muted: #554d6b;\n  --vtt-accent: #5b2fc9; --vtt-accent-ink: #ffffff; --vtt-accent-soft: #ece6ff; --vtt-err: #a3122e; --vtt-err-bg: #fdecef;\n  --vtt-focus: #1f6feb; --vtt-radius: 12px;\n  box-sizing: border-box; max-width: 1120px; margin: 0 auto; padding: 24px 16px 40px; color: var(--vtt-text); background: var(--vtt-bg);\n  font-family: system-ui, -apple-system, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif; font-size: 16px; line-height: 1.5; text-align: left;\n}\n#vs-tempo-tool *, #vs-tempo-tool *::before, #vs-tempo-tool *::after { box-sizing: border-box; }\n#vs-tempo-tool [hidden] { display: none !important; }\n#vs-tempo-tool [data-vst-h1], #vs-tempo-tool h2, #vs-tempo-tool h3 { color: var(--vtt-text); font-family: inherit; letter-spacing: normal; text-transform: none; margin: 0 0 8px; line-height: 1.25; }\n#vs-tempo-tool [data-vst-h1] { font-size: clamp(1.75rem, 4vw, 2.4rem); font-weight: 750; }\n#vs-tempo-tool p, #vs-tempo-tool dl, #vs-tempo-tool ul, #vs-tempo-tool ol { margin: 0 0 12px; }\n#vs-tempo-tool a { color: var(--vtt-accent); text-decoration: underline; text-underline-offset: 2px; }\n#vs-tempo-tool code { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: .92em; background: var(--vtt-surface); padding: 1px 4px; border-radius: 4px; }\n#vs-tempo-tool .vtt-sub { font-size: 1.125rem; color: var(--vtt-muted); margin-bottom: 4px; }\n#vs-tempo-tool .vtt-indep { font-size: .875rem; color: var(--vtt-muted); margin-bottom: 20px; }\n#vs-tempo-tool .vtt-sr, #vs-tempo-tool .vtt-offscreen { position: absolute !important; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }\n#vs-tempo-tool .vtt-offscreen { left: -9999px; }\n\n/* no-JS fallback: visible until the script adds .vtt-js */\n#vs-tempo-tool .vtt-nojs { border: 1px solid var(--vtt-line); background: var(--vtt-surface); border-radius: var(--vtt-radius); padding: 16px; margin-bottom: 24px; }\n#vs-tempo-tool.vtt-js .vtt-nojs { display: none; }\n\n/* cards and layout */\n#vs-tempo-tool .vtt-app { display: grid; gap: 16px; margin-bottom: 32px; }\n#vs-tempo-tool .vtt-card { background: var(--vtt-bg); border: 1px solid var(--vtt-line); border-radius: var(--vtt-radius); padding: 16px; min-width: 0; }\n#vs-tempo-tool .vtt-tempo { background: var(--vtt-surface); display: grid; gap: 12px; }\n#vs-tempo-tool .vtt-label { display: block; font-weight: 650; margin-bottom: 6px; }\n#vs-tempo-tool .vtt-label-sub { font-weight: 400; color: var(--vtt-muted); }\n#vs-tempo-tool .vtt-help { font-size: .875rem; color: var(--vtt-muted); margin: 6px 0 0; }\n#vs-tempo-tool .vtt-err { color: var(--vtt-err); font-size: .9rem; font-weight: 600; margin: 6px 0 0; }\n#vs-tempo-tool .vtt-err:empty { display: none; }\n#vs-tempo-tool .vtt-note { font-size: .875rem; background: var(--vtt-accent-soft); border-radius: 8px; padding: 8px 10px; margin: 10px 0 0; }\n#vs-tempo-tool .vtt-note:empty { display: none; }\n#vs-tempo-tool .vtt-tapinfo { font-size: .9rem; min-height: 1.5em; margin: 0; }\n\n/* controls */\n#vs-tempo-tool button, #vs-tempo-tool input, #vs-tempo-tool select { font: inherit; letter-spacing: normal; text-transform: none; margin: 0; }\n#vs-tempo-tool .vtt-btn { appearance: none; display: inline-flex; align-items: center; justify-content: center; min-height: 44px; padding: 8px 16px; border: 1px solid var(--vtt-line); border-radius: 10px; background: var(--vtt-bg); color: var(--vtt-text); font-weight: 600; line-height: 1.2; cursor: pointer; box-shadow: none; width: auto; }\n#vs-tempo-tool .vtt-btn:hover:not(:disabled) { border-color: var(--vtt-accent); }\n#vs-tempo-tool .vtt-btn-primary { background: var(--vtt-accent); border-color: var(--vtt-accent); color: var(--vtt-accent-ink); }\n#vs-tempo-tool .vtt-btn-primary:hover:not(:disabled) { background: #4a22a8; }\n#vs-tempo-tool .vtt-btn-quiet { background: transparent; }\n#vs-tempo-tool .vtt-btn-xs { min-height: 32px; padding: 2px 10px; font-size: .8125rem; }\n#vs-tempo-tool button:disabled { opacity: .45; cursor: not-allowed; }\n#vs-tempo-tool .vtt-bpm-ctl { display: flex; align-items: stretch; gap: 8px; max-width: 320px; }\n#vs-tempo-tool .vtt-step { min-width: 48px; font-size: 1.25rem; padding: 0 12px; }\n#vs-tempo-tool .vtt-bpm { flex: 1 1 auto; min-width: 0; width: 100%; height: 56px; padding: 0 12px; font-size: 1.75rem; font-weight: 700; text-align: center; font-variant-numeric: tabular-nums; color: var(--vtt-text); background: var(--vtt-bg); border: 2px solid var(--vtt-line); border-radius: 10px; }\n#vs-tempo-tool .vtt-bpm[aria-invalid=\"true\"], #vs-tempo-tool .vtt-input[aria-invalid=\"true\"] { border-color: var(--vtt-err); background: var(--vtt-err-bg); }\n#vs-tempo-tool .vtt-actions { display: flex; flex-wrap: wrap; gap: 8px; }\n#vs-tempo-tool .vtt-tap { min-width: 140px; }\n#vs-tempo-tool .vtt-meter { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }\n#vs-tempo-tool .vtt-meter .vtt-label { margin: 0 4px 0 0; }\n#vs-tempo-tool .vtt-custom-meter { display: inline-flex; align-items: center; gap: 6px; }\n#vs-tempo-tool .vtt-select, #vs-tempo-tool .vtt-input { min-height: 44px; padding: 6px 10px; border: 1px solid var(--vtt-line); border-radius: 8px; background: var(--vtt-bg); color: var(--vtt-text); max-width: 100%; height: auto; width: auto; }\n#vs-tempo-tool .vtt-select-sm, #vs-tempo-tool .vtt-input-sm { width: 6.5em; }\n#vs-tempo-tool .vtt-input { font-variant-numeric: tabular-nums; }\n#vs-tempo-tool :focus { outline: none; }\n#vs-tempo-tool :focus-visible, #vs-tempo-tool .vtt-bpm:focus, #vs-tempo-tool .vtt-input:focus, #vs-tempo-tool .vtt-select:focus { outline: 3px solid var(--vtt-focus); outline-offset: 2px; }\n\n/* summary + segmented buttons */\n#vs-tempo-tool .vtt-summary { display: flex; flex-wrap: wrap; gap: 8px 24px; padding: 4px 2px; font-variant-numeric: tabular-nums; }\n#vs-tempo-tool .vtt-summary p { margin: 0; display: flex; flex-wrap: wrap; gap: 0 8px; align-items: baseline; }\n#vs-tempo-tool .vtt-summary p > span:first-child { color: var(--vtt-muted); }\n#vs-tempo-tool .vtt-summary span:last-child { color: var(--vtt-muted); }\n#vs-tempo-tool .vtt-segs { display: inline-flex; flex-wrap: wrap; gap: 4px; padding: 4px; background: var(--vtt-surface); border: 1px solid var(--vtt-line); border-radius: 12px; }\n#vs-tempo-tool .vtt-seg { appearance: none; min-height: 40px; padding: 6px 14px; border: 0; border-radius: 8px; background: transparent; color: var(--vtt-text); font-weight: 600; cursor: pointer; box-shadow: none; }\n#vs-tempo-tool .vtt-seg[aria-pressed=\"true\"] { background: var(--vtt-accent); color: var(--vtt-accent-ink); }\n#vs-tempo-tool .vtt-views { justify-self: start; }\n\n/* panels and tables */\n#vs-tempo-tool .vtt-panel { display: grid; gap: 16px; }\n#vs-tempo-tool .vtt-panel-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 8px; }\n#vs-tempo-tool .vtt-h2 { font-size: 1.25rem; font-weight: 700; margin: 0; }\n#vs-tempo-tool .vtt-h3 { font-size: 1.125rem; font-weight: 700; }\n#vs-tempo-tool .vtt-eyebrow { font-size: .75rem; font-weight: 700; text-transform: uppercase; letter-spacing: .06em; color: var(--vtt-muted); margin: 0 0 2px; }\n#vs-tempo-tool .vtt-table-wrap { overflow-x: auto; max-width: 100%; }\n#vs-tempo-tool .vtt-table { width: 100%; border-collapse: collapse; font-variant-numeric: tabular-nums; margin: 0; border: 0; background: transparent; }\n#vs-tempo-tool .vtt-table caption { caption-side: top; text-align: left; font-size: .875rem; color: var(--vtt-muted); padding: 4px 0 8px; }\n#vs-tempo-tool .vtt-table th, #vs-tempo-tool .vtt-table td { border: 0; border-bottom: 1px solid var(--vtt-line); padding: 4px; text-align: left; vertical-align: middle; background: transparent; color: var(--vtt-text); font-size: 1rem; }\n#vs-tempo-tool .vtt-table thead th { font-size: .8125rem; font-weight: 700; color: var(--vtt-muted); }\n#vs-tempo-tool .vtt-table thead th:not(:first-child) { text-align: right; padding-right: 10px; }\n#vs-tempo-tool .vtt-table tbody th { font-weight: 700; white-space: nowrap; }\n#vs-tempo-tool .vtt-th-sub { display: block; font-size: .75rem; font-weight: 400; color: var(--vtt-muted); }\n#vs-tempo-tool .vtt-val { appearance: none; width: 100%; min-height: 44px; padding: 6px 8px; border: 1px solid transparent; border-radius: 8px; background: transparent; color: var(--vtt-text); font-variant-numeric: tabular-nums; font-weight: 600; text-align: right; cursor: pointer; box-shadow: none; }\n#vs-tempo-tool .vtt-val:hover:not(:disabled) { background: var(--vtt-surface); border-color: var(--vtt-line); }\n#vs-tempo-tool .vtt-val[aria-pressed=\"true\"] { background: var(--vtt-accent-soft); border-color: var(--vtt-accent); }\n#vs-tempo-tool .vtt-sp-table td { text-align: right; padding: 8px 6px; }\n#vs-tempo-tool .vtt-link-btn { appearance: none; border: 1px solid var(--vtt-line); background: var(--vtt-bg); color: var(--vtt-text); border-radius: 8px; padding: 6px 10px; min-height: 40px; font-weight: 600; cursor: pointer; white-space: nowrap; box-shadow: none; }\n#vs-tempo-tool .vtt-link-btn[aria-pressed=\"true\"] { background: var(--vtt-accent); border-color: var(--vtt-accent); color: var(--vtt-accent-ink); }\n#vs-tempo-tool .vtt-dl { display: grid; grid-template-columns: auto 1fr; gap: 6px 12px; align-items: center; font-variant-numeric: tabular-nums; margin: 8px 0 0; }\n#vs-tempo-tool .vtt-dl dt { color: var(--vtt-muted); font-weight: 400; margin: 0; }\n#vs-tempo-tool .vtt-dl dd { margin: 0; font-weight: 650; display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }\n#vs-tempo-tool .vtt-out dd { font-size: 1.125rem; }\n#vs-tempo-tool .vtt-field { margin: 0 0 14px; display: flex; flex-wrap: wrap; align-items: center; gap: 8px 10px; }\n#vs-tempo-tool .vtt-field > .vtt-label { flex-basis: 100%; margin: 0; }\n#vs-tempo-tool .vtt-fieldset { border: 0; padding: 0; min-width: 0; }\n#vs-tempo-tool .vtt-fieldset legend { padding: 0; margin-bottom: 6px; }\n#vs-tempo-tool .vtt-radio { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; }\n#vs-tempo-tool .vtt-radio input { width: 20px; height: 20px; accent-color: var(--vtt-accent); }\n#vs-tempo-tool .vtt-inline { display: inline-flex; align-items: center; gap: 6px; }\n#vs-tempo-tool.vtt-invalid .vtt-val, #vs-tempo-tool.vtt-invalid .vtt-summary strong { color: var(--vtt-muted); }\n#vs-tempo-tool .vtt-vital { margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--vtt-line); }\n#vs-tempo-tool .vtt-h4 { font-size: 1rem; font-weight: 700; margin: 0 0 8px; }\n#vs-tempo-tool .vtt-label-sm { font-size: .875rem; font-weight: 600; margin-bottom: 4px; }\n#vs-tempo-tool .vtt-select-full { width: 100%; }\n#vs-tempo-tool .vtt-vital .vtt-dl dd { font-weight: 600; }\n#vs-tempo-tool .vtt-how { color: var(--vtt-text); }\n#vs-tempo-tool .vtt-how:empty { display: none; }\n#vs-tempo-tool .vtt-status { min-height: 1.5em; font-weight: 600; margin: 0; }\n#vs-tempo-tool .vtt-fallback { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: 0; }\n\n/* explainer + FAQ */\n#vs-tempo-tool .vtt-doc { max-width: 760px; }\n#vs-tempo-tool .vtt-doc h2 { font-size: 1.375rem; margin-top: 28px; }\n#vs-tempo-tool .vtt-doc h3 { font-size: 1.0625rem; margin-top: 18px; }\n#vs-tempo-tool .vtt-doc ul { padding-left: 1.25em; }\n#vs-tempo-tool .vtt-doc li { margin-bottom: 6px; }\n#vs-tempo-tool .vtt-faq details { border-bottom: 1px solid var(--vtt-line); padding: 10px 0; }\n#vs-tempo-tool .vtt-faq summary { cursor: pointer; font-weight: 650; min-height: 32px; }\n#vs-tempo-tool .vtt-faq details p { margin: 8px 0 0; }\n#vs-tempo-tool .vtt-sources { font-size: .875rem; color: var(--vtt-muted); }\n\n@media (min-width: 760px) {\n  #vs-tempo-tool { padding: 32px 24px 48px; }\n  #vs-tempo-tool .vtt-tempo { grid-template-columns: minmax(260px, 340px) 1fr; align-items: start; column-gap: 32px; }\n  #vs-tempo-tool .vtt-tempo > .vtt-bpm-field { grid-row: span 4; }\n  #vs-tempo-tool .vtt-delay { grid-template-columns: minmax(0, 1fr) 300px; align-items: start; }\n  #vs-tempo-tool .vtt-reverb { grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); align-items: start; }}\n@media (max-width: 480px) {\n  #vs-tempo-tool .vtt-card { padding: 12px 10px; }\n  #vs-tempo-tool .vtt-table th, #vs-tempo-tool .vtt-table td { padding: 3px 2px; font-size: .9375rem; }\n  #vs-tempo-tool .vtt-val { padding: 6px 4px; }\n  #vs-tempo-tool .vtt-actions .vtt-btn { flex: 1 1 calc(50% - 8px); }\n  #vs-tempo-tool .vtt-sp-table td { padding: 8px 3px; font-size: .875rem; }\n}\n@media (prefers-reduced-motion: reduce) { #vs-tempo-tool * { transition: none !important; scroll-behavior: auto !important; } }\n@media (forced-colors: active) { #vs-tempo-tool .vtt-seg[aria-pressed=\"true\"], #vs-tempo-tool .vtt-val[aria-pressed=\"true\"], #vs-tempo-tool .vtt-link-btn[aria-pressed=\"true\"] { outline: 2px solid CanvasText; } }\n",HTML="<div id=\"vs-tempo-tool\">\n  <h2 data-vst-h1>Reverb &amp; Delay Calculator</h2>\n  <p class=\"vtt-sub\">Find tempo-synced delay times, reverb starting points, and modulation rates.</p>\n  <p class=\"vtt-indep\">A free VitalSynth tool for any DAW or plugin. Independent; not affiliated with or endorsed by Vital Audio.</p>\n\n  <div class=\"vtt-nojs\">\n    <p><strong>This calculator needs JavaScript.</strong> Turn it on in your browser to calculate values for your tempo.</p>\n    <p>Or work it out by hand: one quarter note lasts <code>60000 \u00f7 BPM</code> milliseconds. Multiply by 4 for a whole note, halve it for an eighth, \u00d71.5 for dotted, \u00d72/3 for triplet. Rate in Hz is <code>1000 \u00f7 milliseconds</code>.</p>\n  </div>\n\n  <div data-vtt-mount></div>\n\n  <div class=\"vtt-doc\">\n    <h2>How the numbers are worked out</h2>\n    <ul>\n      <li><strong>Quarter note:</strong> <code>60000 \u00f7 BPM</code> ms. At 120 BPM that is 500 ms.</li>\n      <li><strong>Other notes:</strong> <code>quarter \u00d7 4 \u00f7 note</code>, so a 1/8 is half a quarter and a whole note is four quarters.</li>\n      <li><strong>Dotted:</strong> \u00d71.5 (a dotted quarter at 120 BPM is 750 ms). <strong>Triplet:</strong> \u00d72/3 (three triplet quarters fill the space of two quarters, about 333.33 ms each).</li>\n      <li><strong>Rate (Hz):</strong> <code>1000 \u00f7 ms</code>. It tells you how many times per second something repeats, which is what an LFO or tremolo rate means. It is not a pitch, a filter cutoff or an EQ frequency.</li>\n      <li><strong>Bar:</strong> <code>quarter \u00d7 beats per bar \u00d7 4 \u00f7 beat unit</code>. A 6/8 bar holds three quarter notes, so at 120 BPM it lasts 1500 ms, the same as a 3/4 bar.</li>\n      <li><strong>Reverb budget:</strong> <code>window \u2212 pre-delay</code>. The default pre-delay is a 1/64 note (31.25 ms at 120 BPM), a short gap that keeps the start of the sound clear of the reverb. Change it or turn it off.</li>\n    </ul>\n    <p>Values are shown to two decimals in ms, three or four in Hz and seconds, and copied with up to four decimals (six for seconds). Calculations always use the full value, never the rounded display.</p>\n\n    <h2 id=\"vtt-vital\">Using these values in Vital</h2>\n    <p>Select any value in the delay table, then pick a Vital control under <strong>Use in Vital</strong>. The calculator shows the tempo-sync setting to choose, if the control has one, and the exact number to type. The Reverb budget view does the same for Vital\u2019s reverb.</p>\n    <h3>Tempo sync first</h3>\n    <p>Vital\u2019s delay, LFOs, chorus, flanger and phaser can follow your project tempo. Their rate controls have sync modes for straight (<em>Tempo</em>), <em>Tempo Dotted</em> and <em>Tempo Triplets</em>. Synced values stay in time if you change the song\u2019s tempo, so use them where they exist. Vital applies the same dotted (\u00d71.5) and triplet (\u00d72/3) rules as this calculator.</p>\n    <h3>Typing an exact value</h3>\n    <p>Any Vital knob accepts a typed value: right-click it and choose <em>Enter Value</em>, or Option-click (Alt-click on Windows). For time and rate controls Vital reads the number in seconds, the same unit it displays. A rate in free mode is entered as the length of one cycle, which is why the calculator gives seconds rather than Hz for Vital.</p>\n    <h3>Control ranges used by the calculator</h3>\n    <ul>\n      <li><strong>Delay time:</strong> synced 4/1 to 1/64; free up to 4 s, which is also the delay\u2019s maximum buffer.</li>\n      <li><strong>LFO rate:</strong> synced 32/1 to 1/64; free about 0.002 to 128 s per cycle.</li>\n      <li><strong>Chorus, flanger, phaser rate:</strong> synced down to 1/16; free 0.125\u201364 s (chorus) or 0.25\u201332 s (flanger, phaser) per cycle.</li>\n      <li><strong>Envelope:</strong> Attack, Decay and Release up to 32 s; Delay and Hold up to 4 s. No tempo sync, so type the value.</li>\n      <li><strong>Glide (portamento):</strong> about 0.001 to 16 s.</li>\n      <li><strong>Reverb:</strong> no tempo sync. Pre-delay (labelled <em>Delay</em>) 0 to 0.3 s; <em>Time</em> about 0.016 to 64 s. Treat Time as a starting point: Vital doesn\u2019t define it as RT60, so the tail won\u2019t stop exactly at the budget.</li>\n    </ul>\n    <p>Ranges and the Enter Value option come from Vital\u2019s published source code, checked 18 November 2026, with parameter names confirmed in a preset saved by Vital 1.5.5. On-screen knob labels may be shorter than the names used here.</p>\n\n    <h2>FAQ</h2>\n    <div class=\"vtt-faq\">\n      <details><summary>How do I convert BPM to milliseconds?</summary>\n        <p>Divide 60,000 by the BPM to get one quarter note in milliseconds: at 120 BPM that is 500 ms. Multiply by 4 for a whole note, halve it for an eighth, multiply by 1.5 for dotted or by 2/3 for triplet.</p></details>\n      <details><summary>Should I use straight, dotted or triplet delays?</summary>\n        <p>Straight repeats land on the grid and sound tight. Dotted repeats (\u00d71.5) fall between beats and create the familiar rolling, syncopated echo. Triplet repeats (\u00d72/3) give a swung, three-against-two feel. Try a dotted 1/8 on a lead and a straight 1/4 on a vocal as starting points.</p></details>\n      <details><summary>Why is BPM always quarter-note BPM, even in 6/8?</summary>\n        <p>Most DAWs and plugins, including Vital\u2019s tempo sync, count tempo in quarter notes. Keeping that one rule means a 1/8 is always the same length whatever the time signature. The meter only changes how long a bar is. If your track is felt in dotted quarters, multiply that tempo by 1.5 to get the quarter-note BPM before entering it.</p></details>\n      <details><summary>How do I use the reverb budget?</summary>\n        <p>Choose how long the reverb should take to settle, for example one bar, and set the pre-delay. The decay budget is what is left. Set your reverb\u2019s decay near that value, then adjust by ear until the tail clears before the next phrase. It is a tempo-alignment guide, not a measurement of a real room, and a plugin\u2019s decay control may not mean the same thing as the budget.</p></details>\n      <details><summary>What does the Hz value mean?</summary>\n        <p>It is how many times per second the note value repeats, useful for LFO, tremolo, auto-pan and gate rates. A 1/4 note at 120 BPM repeats twice a second, so 2 Hz. It is not a musical pitch.</p></details>\n      <details><summary>How do I set an exact delay or LFO time in Vital?</summary>\n        <p>Use tempo sync first: Vital\u2019s delay, LFOs, chorus, flanger and phaser have Tempo, Tempo Dotted and Tempo Triplets modes that follow your project. For a fixed time, right-click the knob, choose Enter Value and type the number in seconds (Option-click or Alt-click also opens the box). Select a value above and pick a control under Use in Vital to get both settings.</p></details>\n      <details><summary>Can Vital\u2019s reverb sync to tempo?</summary>\n        <p>No. Vital\u2019s reverb has no tempo sync, so type the values instead: its pre-delay (labelled Delay) accepts 0 to 0.3 seconds and its Time about 0.016 to 64 seconds. Use the Reverb budget view to get both, then fine-tune Time by ear.</p></details>\n      <details><summary>What is the longest delay Vital can make?</summary>\n        <p>Vital\u2019s published source code sets a 4-second delay buffer. Long synced settings at slow tempos, such as a dotted whole note at 60 BPM (6 seconds), go past that, so pick a shorter division or use another delay plugin.</p></details>\n      <details><summary>How accurate is Tap Tempo?</summary>\n        <p>It averages the time between your last eight taps and ignores taps that are far off the typical gap, so a single stumble does not throw off the result. A pause of more than three seconds starts a new count. It measures your tapping, not the audio: for an exact tempo, use your DAW\u2019s project tempo or its tempo detection. If the result is half or double what you expect, use the Half or Double buttons. The tool never changes it on its own.</p></details>\n      <details><summary>Does this tool store anything?</summary>\n        <p>Your last tempo, time signature and unit are saved in your browser only, if your browser allows it. Nothing is sent anywhere, and there are no cookies.</p></details>\n    </div>\n\n    <h2>Related tools</h2>\n    <ul>\n      <li><a href=\"/bpm-counter/\">BPM Counter</a>: tap along to a track to find its tempo, then bring it here.</li>\n      <li><a href=\"/vital-synth-manual/\">Vital Synth Interactive Manual</a>: step-by-step help with Vital\u2019s effects, LFOs and envelopes.</li>\n    </ul>\n\n    <h2>Sources</h2>\n    <ul class=\"vtt-sources\">\n      <li>Vital source code, parameter ranges, tempo-sync definitions and knob value entry: <a href=\"https://github.com/mtytel/vital\" rel=\"noopener\">github.com/mtytel/vital</a> (checked 18 Nov 2026; the repository notes it is updated after binary releases).</li>\n      <li>David Vogel, Vital user guide, Effects chapter: <a href=\"https://davidmvogel.com/docs/Vital/UserGuide/Effects\" rel=\"noopener\">davidmvogel.com/docs/Vital/UserGuide/Effects</a> (checked 18 Nov 2026).</li>\n      <li>Vital is a product of Vital Audio: <a href=\"https://vital.audio/\" rel=\"noopener\">vital.audio</a>.</li>\n    </ul>\n  </div>\n</div>",ran=0;
function run(){

/*! Reverb & Delay Calculator for Vital v1.1.0 | independent tool, not affiliated with Vital Audio */
(function () {
  'use strict';
  if (window.VitalTempoTool && window.VitalTempoTool.__loaded) return;

  var VERSION = '1.1.0';
  var ROOT_ID = 'vs-tempo-tool';
  var STORE_KEY = 'vsTempoTool.v1';
  var MIN_BPM = 20, MAX_BPM = 400, DEFAULT_BPM = 120;
  var TAP_WINDOW = 8, TAP_TIMEOUT_MS = 3000, TAP_OUTLIER = 0.2, TAP_STEADY = 0.05;
  var NOTE_DS = [1, 2, 4, 8, 16, 32, 64];
  var PRE_DS = [16, 32, 64, 128];
  var METER_NUMS = []; for (var mn = 1; mn <= 32; mn++) METER_NUMS.push(mn);
  var METER_DENS = [2, 4, 8, 16];
  var METER_PRESETS = ['2/4', '3/4', '4/4', '5/4', '6/8', '7/8', '9/8', '12/8'];
  var TYPES = [['straight', 'Straight', '×1'], ['dotted', 'Dotted', '×1.5'], ['triplet', 'Triplet', '×2/3']];
  var NAMES = { 1: 'whole', 2: 'half', 4: 'quarter', 8: 'eighth', 16: 'sixteenth', 32: 'thirty-second', 64: 'sixty-fourth', 128: '128th' };
  var UNITS = { ms: ['ms', 'milliseconds', 2], hz: ['Hz', 'hertz (repeats per second)', 3], s: ['s', 'seconds', 4] };
  var TARGETS = [['n:4', '1/4 note'], ['n:2', '1/2 note'], ['b:1', '1 bar'], ['b:2', '2 bars'], ['b:4', '4 bars'], ['custom', 'Custom number of bars']];
  var VITAL_DELAY_MAX_MS = 4000;
  /* Vital control ranges, from Vital's published source (synth_parameters.cpp, synth_strings.h; checked 2026-11-18,
     parameter names confirmed in a preset saved by Vital 1.5.5). Times are in seconds, the unit Vital displays and
     accepts in "Enter Value". syncMaxD = shortest tempo-synced note (1/x); null = no tempo sync on that control. */
  var VITAL = [
    { key: 'delay', label: 'Delay effect: delay time', knob: 'delay time', syncMaxD: 64, min: 1 / 512, max: 4 },
    { key: 'lfo', label: 'LFO: one cycle', knob: 'LFO rate', syncMaxD: 64, min: 1 / 512, max: 128 },
    { key: 'chorus', label: 'Chorus: one cycle', knob: 'chorus rate', syncMaxD: 16, min: 1 / 8, max: 64 },
    { key: 'flanger', label: 'Flanger: one cycle', knob: 'flanger rate', syncMaxD: 16, min: 1 / 4, max: 32 },
    { key: 'phaser', label: 'Phaser: one cycle', knob: 'phaser rate', syncMaxD: 16, min: 1 / 4, max: 32 },
    { key: 'env', label: 'Envelope: attack, decay or release', knob: 'Attack, Decay or Release', syncMaxD: null, min: 0, max: 32 },
    { key: 'envdh', label: 'Envelope: delay or hold', knob: 'envelope Delay or Hold', syncMaxD: null, min: 0, max: 4 },
    { key: 'glide', label: 'Glide (portamento) time', knob: 'glide (portamento) time', syncMaxD: null, min: 1 / 1024, max: 16 }
  ];
  var VITAL_REVERB = { pre: { min: 0, max: 0.3 }, time: { min: 1 / 64, max: 64 } };
  var SYNC_MODES = { straight: 'Tempo', dotted: 'Tempo Dotted', triplet: 'Tempo Triplets' };
  var uid = 0;

  /* ---------- pure math (no DOM) ---------- */
  function isNum(v) { return typeof v === 'number' && isFinite(v); }
  function validBpm(v) { return isNum(v) && v >= MIN_BPM && v <= MAX_BPM; }
  function round(v, p) { var f = Math.pow(10, p); return Math.round(v * f) / f; }
  var math = {
    MIN_BPM: MIN_BPM, MAX_BPM: MAX_BPM,
    beatMs: function (bpm) { return validBpm(bpm) ? 60000 / bpm : NaN; },
    noteMs: function (bpm, d, type) {
      if (!validBpm(bpm) || !(d > 0)) return NaN;
      var s = 60000 / bpm * 4 / d;
      return type === 'dotted' ? s * 1.5 : type === 'triplet' ? s * 2 / 3 : s;
    },
    hz: function (ms) { return isNum(ms) && ms > 0 ? 1000 / ms : NaN; },
    barMs: function (bpm, num, den) {
      if (!validBpm(bpm) || !(num > 0) || !(den > 0)) return NaN;
      return 60000 / bpm * num * (4 / den);
    },
    budget: function (targetMs, preMs) {
      if (!isNum(targetMs) || targetMs <= 0) return { ok: false, error: 'target' };
      if (!isNum(preMs) || preMs < 0) return { ok: false, error: 'pre' };
      if (preMs >= targetMs) return { ok: false, error: 'preTooLong' };
      var decay = targetMs - preMs;
      return { ok: true, preMs: preMs, decayMs: decay, totalMs: preMs + decay };
    },
    // Parses a typed decimal. Only "." is a decimal separator; commas are rejected, never guessed.
    parseDecimal: function (raw, min, max, places, what) {
      var s = String(raw == null ? '' : raw).trim();
      if (s === '') return { ok: false, error: 'Enter ' + what + '.' };
      if (s.indexOf(',') !== -1) return { ok: false, error: 'Use a dot for decimals, e.g. 92.5.' };
      if (/^[-−]/.test(s)) return { ok: false, error: 'Must be between ' + min + ' and ' + max + '.' };
      var m = /^(\d*)(?:\.(\d*))?$/.exec(s);
      if (!m || (m[1] === '' && !m[2])) return { ok: false, error: 'Numbers only, e.g. 128 or 92.5.' };
      if (m[2] && m[2].length > places) return { ok: false, error: 'Use at most ' + places + ' decimal places.' };
      var v = Number(s.charAt(s.length - 1) === '.' ? s.slice(0, -1) : s);
      if (!isNum(v)) return { ok: false, error: 'Numbers only, e.g. 128 or 92.5.' };
      if (v < min || v > max) return { ok: false, error: 'Must be between ' + min + ' and ' + max + '.' };
      return { ok: true, value: v };
    },
    parseBpm: function (raw) {
      var r = math.parseDecimal(raw, MIN_BPM, MAX_BPM, 2, 'a tempo between 20 and 400 BPM');
      if (!r.ok && /^Must be/.test(r.error)) r.error = 'Tempo must be between 20 and 400 BPM.';
      return r;
    },
    // Tempo operations return null when the result would leave the supported range.
    // The range is checked on the exact result, before rounding to 2 decimals.
    step: function (bpm, delta) { return validBpm(bpm) && validBpm(bpm + delta) ? round(bpm + delta, 2) : null; },
    half: function (bpm) { return validBpm(bpm) && validBpm(bpm / 2) ? round(bpm / 2, 2) : null; },
    dbl: function (bpm) { return validBpm(bpm) && validBpm(bpm * 2) ? round(bpm * 2, 2) : null; },
    // Display/copy formatting: always "." decimals, no grouping, trailing zeros trimmed, never "0" for a nonzero value.
    fmt: function (v, places) {
      if (!isNum(v)) return '—';
      var r = round(v, places);
      if (r === 0 && v !== 0) return String(Number(v.toPrecision(3)));
      var s = r.toFixed(places);
      return s.indexOf('.') === -1 ? s : s.replace(/\.?0+$/, '');
    },
    VITAL: VITAL, VITAL_REVERB: VITAL_REVERB,
    /* How a note value maps onto one Vital control. Returns null for unknown controls or invalid times.
       sync: e.g. "Tempo Dotted · 1/4" or null; seconds: value to type in Enter Value, or null when out of range. */
    vital: function (key, ms, d, type) {
      var t = null;
      for (var i = 0; i < VITAL.length; i++) if (VITAL[i].key === key) t = VITAL[i];
      if (!t || !isNum(ms) || ms <= 0 || !SYNC_MODES[type]) return null;
      var s = ms / 1000, out = { key: t.key, label: t.label, knob: t.knob, sync: null, syncNote: '', seconds: null, freeNote: '' };
      if (t.syncMaxD === null) out.syncNote = 'This control has no tempo sync.';
      else if (!(d > 0) || d > t.syncMaxD) out.syncNote = 'Not available: the shortest synced value here is 1/' + t.syncMaxD + '.';
      else out.sync = SYNC_MODES[type] + ' · 1/' + d;
      if (s < t.min) out.freeNote = 'Too short for this control (minimum ' + math.fmt(t.min, 4) + ' s).';
      else if (s > t.max) out.freeNote = 'Too long for this control (maximum ' + math.fmt(t.max, 4) + ' s).';
      else out.seconds = s;
      return out;
    },
    // Vital reverb: pre-delay ("Delay") and decay ("Time") in seconds, or null with a reason when out of range.
    vitalReverb: function (preMs, decayMs) {
      var R = VITAL_REVERB, out = { pre: null, preNote: '', time: null, timeNote: '' };
      if (!isNum(preMs) || !isNum(decayMs)) return out;
      var p = preMs / 1000, t = decayMs / 1000;
      if (p < R.pre.min || p > R.pre.max) out.preNote = 'Vital’s pre-delay only goes up to 0.3 s.'; else out.pre = p;
      if (t < R.time.min) out.timeNote = 'Shorter than Vital’s minimum Time (' + math.fmt(R.time.min, 4) + ' s).';
      else if (t > R.time.max) out.timeNote = 'Longer than Vital’s maximum Time (64 s).';
      else out.time = t;
      return out;
    }
  };

  /* Tap tempo: rolling window of the last 8 intervals. Estimate = mean of the intervals that lie within
     ±20% of the window's median (median-based outlier filter). A gap over 3 s starts a new series. */
  function TapTempo(windowSize, timeoutMs) { this.size = windowSize || TAP_WINDOW; this.timeout = timeoutMs || TAP_TIMEOUT_MS; this.reset(); }
  TapTempo.prototype.reset = function () { this.last = null; this.intervals = []; this.taps = 0; };
  TapTempo.prototype.tap = function (t) {
    var restarted = false;
    if (!isNum(t)) return this.state(false);
    if (this.last !== null) {
      var gap = t - this.last;
      if (gap <= 0) return this.state(false);
      if (gap > this.timeout) { this.intervals = []; this.taps = 0; restarted = true; }
      else { this.intervals.push(gap); if (this.intervals.length > this.size) this.intervals.shift(); }
    }
    this.last = t; this.taps++;
    return this.state(restarted);
  };
  TapTempo.prototype.state = function (restarted) {
    var iv = this.intervals, n = iv.length, out = { taps: this.taps, bpm: null, steady: false, used: 0, ignored: 0, restarted: !!restarted };
    if (!n) return out;
    var s = iv.slice().sort(function (a, b) { return a - b; });
    var med = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
    var kept = iv.filter(function (x) { return Math.abs(x - med) <= med * TAP_OUTLIER; });
    if (!kept.length) kept = [med];
    var sum = 0; for (var i = 0; i < kept.length; i++) sum += kept[i];
    out.bpm = 60000 / (sum / kept.length);
    out.used = kept.length; out.ignored = n - kept.length;
    if (n >= 3) {
      var last = iv.slice(-3), mean = (last[0] + last[1] + last[2]) / 3;
      out.steady = last.every(function (x) { return Math.abs(x - mean) <= mean * TAP_STEADY; });
    }
    return out;
  };

  /* ---------- DOM helpers (text only, never innerHTML) ---------- */
  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      if (!Object.prototype.hasOwnProperty.call(attrs, k) || attrs[k] == null || attrs[k] === false) continue;
      if (k === 'text') n.textContent = attrs[k];
      else if (k === 'className') n.className = attrs[k];
      else n.setAttribute(k, attrs[k] === true ? '' : String(attrs[k]));
    }
    if (kids) for (var i = 0; i < kids.length; i++) {
      var c = kids[i];
      if (c == null || c === false) continue;
      n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    }
    return n;
  }
  function id(p) { uid++; return 'vtt-' + p + '-' + uid; }
  function opt(value, label, sel) { return el('option', { value: value, selected: sel ? true : null, text: label }); }
  function setText(n, t) { if (n.textContent !== t) n.textContent = t; }
  function divLabel(d, type) { return '1/' + d + (type === 'straight' ? '' : ' ' + type); }
  function divLong(d, type) { return (type === 'straight' ? '' : type + ' ') + NAMES[d] + ' note'; }
  function plural(v, w) { return math.fmt(v, 3) + ' ' + w + (round(v, 3) === 1 ? '' : 's'); }
  function storage() { try { return window.localStorage; } catch (e) { return null; } }

  /* ---------- app ---------- */
  function App(root) {
    this.root = root; this.listeners = []; this.tapper = new TapTempo(); this.n = {};
    this.s = { bpm: DEFAULT_BPM, bpmText: String(DEFAULT_BPM), bpmError: null, num: 4, den: 4, meter: '4/4', unit: 'ms', view: 'delay',
      sel: { d: 4, type: 'straight' }, vt: 'delay',
      rv: { target: 'b:1', barsText: '1', preMode: 'div', preDiv: '64:straight', preMsText: '30' } };
  }
  App.prototype.on = function (node, type, fn) { var self = this, h = function (e) { fn.call(self, e); }; node.addEventListener(type, h); this.listeners.push([node, type, h]); };

  App.prototype.load = function () {
    var st = storage(), raw = null, d;
    if (!st) return;
    try { raw = st.getItem(STORE_KEY); } catch (e) { return; }
    if (!raw) return;
    try { d = JSON.parse(raw); } catch (e) { return; }
    if (!d || typeof d !== 'object') return;
    if (validBpm(d.bpm) && round(d.bpm, 2) === d.bpm) { this.s.bpm = d.bpm; this.s.bpmText = String(d.bpm); }
    if (METER_NUMS.indexOf(d.num) !== -1 && METER_DENS.indexOf(d.den) !== -1) {
      this.s.num = d.num; this.s.den = d.den;
      this.s.meter = METER_PRESETS.indexOf(d.num + '/' + d.den) !== -1 ? d.num + '/' + d.den : 'custom';
    }
    if (UNITS[d.unit] && Object.prototype.hasOwnProperty.call(UNITS, d.unit)) this.s.unit = d.unit;
    for (var i = 0; i < VITAL.length; i++) if (VITAL[i].key === d.vt) this.s.vt = d.vt;
  };
  App.prototype.save = function () {
    var st = storage(); if (!st || !validBpm(this.s.bpm)) return;
    try { st.setItem(STORE_KEY, JSON.stringify({ bpm: this.s.bpm, num: this.s.num, den: this.s.den, unit: this.s.unit, vt: this.s.vt })); } catch (e) { /* storage blocked or full */ }
  };

  App.prototype.build = function () {
    var n = this.n, self = this, i;
    var bpmId = id('bpm'), helpId = id('help'), errId = id('err'), meterId = id('meter'), numId = id('num'), denId = id('den');

    // Tempo card
    n.minus = el('button', { type: 'button', className: 'vtt-btn vtt-step', 'aria-label': 'Decrease tempo by 1 BPM', text: '−' });
    n.plus = el('button', { type: 'button', className: 'vtt-btn vtt-step', 'aria-label': 'Increase tempo by 1 BPM', text: '+' });
    n.bpm = el('input', { id: bpmId, className: 'vtt-bpm', type: 'text', inputmode: 'decimal', autocomplete: 'off', spellcheck: 'false', 'aria-describedby': helpId + ' ' + errId });
    n.err = el('p', { id: errId, className: 'vtt-err', 'aria-live': 'polite' });
    n.tap = el('button', { type: 'button', className: 'vtt-btn vtt-btn-primary vtt-tap', text: 'Tap tempo' });
    n.half = el('button', { type: 'button', className: 'vtt-btn', text: 'Half' });
    n.dbl = el('button', { type: 'button', className: 'vtt-btn', text: 'Double' });
    n.reset = el('button', { type: 'button', className: 'vtt-btn vtt-btn-quiet', text: 'Reset to ' + DEFAULT_BPM });
    n.tapInfo = el('p', { className: 'vtt-tapinfo', 'aria-live': 'polite', text: 'Tap the button (or press T while the calculator has focus) in time with the beat.' });
    n.meter = el('select', { id: meterId, className: 'vtt-select' });
    METER_PRESETS.forEach(function (m) { n.meter.appendChild(opt(m, m)); });
    n.meter.appendChild(opt('custom', 'Custom…'));
    n.num = el('select', { id: numId, className: 'vtt-select vtt-select-sm' });
    METER_NUMS.forEach(function (v) { n.num.appendChild(opt(String(v), String(v))); });
    n.den = el('select', { id: denId, className: 'vtt-select vtt-select-sm' });
    METER_DENS.forEach(function (v) { n.den.appendChild(opt(String(v), String(v))); });
    n.custom = el('span', { className: 'vtt-custom-meter' }, [
      el('label', { 'for': numId, className: 'vtt-sr', text: 'Beats per bar' }), n.num,
      el('span', { 'aria-hidden': 'true', text: '/' }),
      el('label', { 'for': denId, className: 'vtt-sr', text: 'Beat unit' }), n.den]);
    n.meterNote = el('p', { className: 'vtt-help' });

    var tempoCard = el('section', { className: 'vtt-card vtt-tempo', 'aria-label': 'Tempo and time signature' }, [
      el('div', { className: 'vtt-bpm-field' }, [
        el('label', { 'for': bpmId, className: 'vtt-label' }, ['Tempo ', el('span', { className: 'vtt-label-sub', text: '(quarter-note BPM)' })]),
        el('div', { className: 'vtt-bpm-ctl' }, [n.minus, n.bpm, n.plus]),
        el('p', { id: helpId, className: 'vtt-help', text: '20–400 BPM, up to two decimals (use a dot, e.g. 92.5).' }),
        n.err]),
      el('div', { className: 'vtt-actions', role: 'group', 'aria-label': 'Tempo actions' }, [n.tap, n.half, n.dbl, n.reset]),
      n.tapInfo,
      el('div', { className: 'vtt-meter' }, [el('label', { 'for': meterId, className: 'vtt-label', text: 'Time signature' }), n.meter, n.custom]),
      n.meterNote]);

    // Summary
    n.beatMs = el('strong'); n.beatHz = el('span'); n.barLabel = el('span'); n.barMs = el('strong'); n.barS = el('span');
    var summary = el('div', { className: 'vtt-summary' }, [
      el('p', null, [el('span', { className: 'vtt-k', text: 'Beat (quarter note)' }), n.beatMs, n.beatHz]),
      el('p', null, [n.barLabel, n.barMs, n.barS])]);

    // View switch
    n.vDelay = el('button', { type: 'button', className: 'vtt-seg', 'aria-pressed': 'true', text: 'Delay & rates' });
    n.vReverb = el('button', { type: 'button', className: 'vtt-seg', 'aria-pressed': 'false', text: 'Reverb budget' });
    var views = el('div', { className: 'vtt-segs vtt-views', role: 'group', 'aria-label': 'Calculator view' }, [n.vDelay, n.vReverb]);

    // Delay panel
    n.unitBtns = {};
    var units = el('div', { className: 'vtt-segs vtt-units', role: 'group', 'aria-label': 'Show values in' });
    ['ms', 'hz', 's'].forEach(function (u) { n.unitBtns[u] = el('button', { type: 'button', className: 'vtt-seg', 'data-unit': u, 'aria-pressed': 'false', text: UNITS[u][0] }); units.appendChild(n.unitBtns[u]); });
    n.caption = el('caption');
    var headRow = el('tr', null, [el('th', { scope: 'col', text: 'Note' })]);
    TYPES.forEach(function (t) { headRow.appendChild(el('th', { scope: 'col' }, [t[1], el('span', { className: 'vtt-th-sub', text: t[2] })])); });
    n.unitHeads = [];
    var tbody = el('tbody'); n.cells = [];
    NOTE_DS.forEach(function (d) {
      var tr = el('tr', null, [el('th', { scope: 'row' }, ['1/' + d, el('span', { className: 'vtt-th-sub', text: NAMES[d] })])]);
      TYPES.forEach(function (t) {
        var b = el('button', { type: 'button', className: 'vtt-val', 'data-d': d, 'data-type': t[0], 'aria-pressed': 'false' });
        n.cells.push(b); tr.appendChild(el('td', null, [b]));
      });
      tbody.appendChild(tr);
    });
    var table = el('div', { className: 'vtt-table-wrap' }, [el('table', { className: 'vtt-table vtt-delay-table' }, [n.caption, el('thead', null, [headRow]), tbody])]);
    n.dTitle = el('h3', { className: 'vtt-h3' });
    n.dMs = el('span'); n.dHz = el('span'); n.dS = el('span'); n.dBeats = el('dd'); n.dBars = el('dd'); n.dBarsLabel = el('dt');
    n.dCopy = {};
    function valRow(u, span, label) {
      n.dCopy[u] = el('button', { type: 'button', className: 'vtt-btn vtt-btn-xs', 'data-copy-unit': u, text: 'Copy' });
      return [el('dt', { text: label }), el('dd', null, [span, ' ', n.dCopy[u]])];
    }
    n.dVital = el('p', { className: 'vtt-note' });
    // "Use in Vital" block
    var vtId = id('vt');
    n.vt = el('select', { id: vtId, className: 'vtt-select vtt-select-full' });
    VITAL.forEach(function (t) { n.vt.appendChild(opt(t.key, t.label)); });
    n.vSync = el('dd'); n.vSec = el('span');
    n.vCopy = el('button', { type: 'button', className: 'vtt-btn vtt-btn-xs', text: 'Copy' });
    n.vHow = el('p', { className: 'vtt-help vtt-how' });
    var useVital = el('div', { className: 'vtt-vital', role: 'group', 'aria-labelledby': vtId + '-h' }, [
      el('h3', { id: vtId + '-h', className: 'vtt-h4', text: 'Use in Vital' }),
      el('label', { 'for': vtId, className: 'vtt-label vtt-label-sm', text: 'Vital control' }), n.vt,
      el('dl', { className: 'vtt-dl' }, [
        el('dt', { text: 'Tempo sync' }), n.vSync,
        el('dt', { text: 'Typed value' }), el('dd', null, [n.vSec, ' ', n.vCopy])]),
      n.vHow]);
    var detail = el('section', { className: 'vtt-card vtt-detail', 'aria-label': 'Selected value' }, [
      el('p', { className: 'vtt-eyebrow', text: 'Selected' }), n.dTitle,
      el('dl', { className: 'vtt-dl' }, [].concat(valRow('ms', n.dMs, 'Time'), valRow('hz', n.dHz, 'Rate'), valRow('s', n.dS, 'Seconds'),
        [el('dt', { text: 'Beats' }), n.dBeats, n.dBarsLabel, n.dBars])),
      el('p', { className: 'vtt-help', text: 'Rate (Hz) is how many times per second the interval repeats — useful for LFOs and tremolo, not a pitch or EQ frequency.' }),
      useVital, n.dVital]);
    n.delayPanel = el('div', { className: 'vtt-panel vtt-delay' }, [
      el('section', { className: 'vtt-card vtt-delay-main', 'aria-label': 'Delay times' }, [
        el('div', { className: 'vtt-panel-head' }, [el('h2', { className: 'vtt-h2', text: 'Delay times' }), units]),
        table,
        el('p', { className: 'vtt-help', text: 'Select a value to copy the number (without units). Dotted = 1.5 × the note; triplet = 2/3 of the note.' })]),
      detail]);

    // Reverb panel
    n.spCaption = el('caption');
    var spBody = el('tbody'); n.sp = [];
    TARGETS.slice(0, 4).forEach(function (t) {
      var b = el('button', { type: 'button', className: 'vtt-link-btn', 'data-target': t[0], 'aria-pressed': 'false', text: t[1] });
      var r = { key: t[0], btn: b, win: el('td'), pre: el('td'), dec: el('td') };
      n.sp.push(r);
      spBody.appendChild(el('tr', null, [el('th', { scope: 'row' }, [b]), r.win, r.pre, r.dec]));
    });
    var spTable = el('div', { className: 'vtt-table-wrap' }, [el('table', { className: 'vtt-table vtt-sp-table' }, [n.spCaption,
      el('thead', null, [el('tr', null, [el('th', { scope: 'col', text: 'Target' }), el('th', { scope: 'col', text: 'Window (ms)' }), el('th', { scope: 'col', text: 'Pre-delay (ms)' }), el('th', { scope: 'col', text: 'Decay budget (ms)' })])]),
      spBody])]);

    var tgtId = id('tgt'), barsId = id('bars'), preDivId = id('prediv'), preMsId = id('prems'), rvErrId = id('rverr'), radioName = id('pre');
    n.target = el('select', { id: tgtId, className: 'vtt-select' });
    TARGETS.forEach(function (t) { n.target.appendChild(opt(t[0], t[1])); });
    n.bars = el('input', { id: barsId, className: 'vtt-input vtt-input-sm', type: 'text', inputmode: 'decimal', autocomplete: 'off', 'aria-describedby': rvErrId });
    n.barsWrap = el('span', { className: 'vtt-inline' }, [el('label', { 'for': barsId, text: 'Bars' }), n.bars]);
    n.preRadios = {};
    function radio(v, label) {
      var rid = id('r');
      n.preRadios[v] = el('input', { type: 'radio', id: rid, name: radioName, value: v });
      return el('span', { className: 'vtt-radio' }, [n.preRadios[v], el('label', { 'for': rid, text: label })]);
    }
    n.preDiv = el('select', { id: preDivId, className: 'vtt-select' });
    PRE_DS.forEach(function (d) { TYPES.forEach(function (t) { n.preDiv.appendChild(opt(d + ':' + t[0], divLabel(d, t[0]) + ' note')); }); });
    n.preMs = el('input', { id: preMsId, className: 'vtt-input vtt-input-sm', type: 'text', inputmode: 'decimal', autocomplete: 'off', 'aria-describedby': rvErrId });
    n.preDivWrap = el('span', { className: 'vtt-inline' }, [el('label', { 'for': preDivId, className: 'vtt-sr', text: 'Pre-delay note value' }), n.preDiv]);
    n.preMsWrap = el('span', { className: 'vtt-inline' }, [el('label', { 'for': preMsId, className: 'vtt-sr', text: 'Pre-delay in milliseconds' }), n.preMs, el('span', { 'aria-hidden': 'true', text: 'ms' })]);
    n.rvErr = el('p', { id: rvErrId, className: 'vtt-err', 'aria-live': 'polite' });
    n.oPre = el('dd'); n.oDec = el('dd'); n.oTot = el('dd'); n.oPreSrc = el('p', { className: 'vtt-help' });
    n.rvPre = el('span'); n.rvTime = el('span');
    n.rvPreCopy = el('button', { type: 'button', className: 'vtt-btn vtt-btn-xs', 'aria-label': 'Copy Vital reverb Delay value', text: 'Copy' });
    n.rvTimeCopy = el('button', { type: 'button', className: 'vtt-btn vtt-btn-xs', 'aria-label': 'Copy Vital reverb Time value', text: 'Copy' });
    n.rvVital = el('div', { className: 'vtt-vital', role: 'group', 'aria-label': 'Use in Vital' }, [
      el('h3', { className: 'vtt-h4', text: 'Use in Vital’s Reverb' }),
      el('dl', { className: 'vtt-dl' }, [
        el('dt', { text: 'Delay (pre-delay)' }), el('dd', null, [n.rvPre, ' ', n.rvPreCopy]),
        el('dt', { text: 'Time' }), el('dd', null, [n.rvTime, ' ', n.rvTimeCopy])]),
      el('p', { className: 'vtt-help vtt-how', text: 'Right-click the knob (or Option/Alt-click it), choose Enter Value and type the number; Vital reads it as seconds. Vital’s reverb has no tempo sync, and its Time is a starting point to tune by ear, not a guaranteed tail length.' })]);
    n.reverbPanel = el('div', { className: 'vtt-panel vtt-reverb', hidden: true }, [
      el('section', { className: 'vtt-card', 'aria-label': 'Reverb starting points' }, [
        el('h2', { className: 'vtt-h2', text: 'Reverb time budget' }),
        el('p', { className: 'vtt-help', text: 'Pick a musical window for the reverb. Pre-delay is subtracted from it; what is left is a decay budget that ends on the grid. These are starting points to tune by ear, not room sizes or guaranteed plugin settings.' }),
        spTable]),
      el('section', { className: 'vtt-card vtt-rv-form', 'aria-label': 'Custom reverb budget' }, [
        el('h3', { className: 'vtt-h3', text: 'Adjust the budget' }),
        el('div', { className: 'vtt-field' }, [el('label', { 'for': tgtId, className: 'vtt-label', text: 'Target window' }), n.target, n.barsWrap]),
        el('fieldset', { className: 'vtt-field vtt-fieldset' }, [el('legend', { className: 'vtt-label', text: 'Pre-delay source' }),
          radio('off', 'Off (0 ms)'), radio('div', 'Note value'), n.preDivWrap, radio('ms', 'Custom ms'), n.preMsWrap]),
        n.rvErr,
        el('dl', { className: 'vtt-dl vtt-out' }, [el('dt', { text: 'Pre-delay' }), n.oPre, el('dt', { text: 'Decay budget' }), n.oDec, el('dt', { text: 'Total window' }), n.oTot]),
        n.oPreSrc,
        el('p', { className: 'vtt-note', text: 'Decay budget = window − pre-delay. It is a tempo-alignment heuristic: a plugin’s decay control may mean RT60 or something implementation-specific, and the audible tail will not stop exactly at that time.' }),
        n.rvVital])]);

    n.status = el('p', { className: 'vtt-status', role: 'status' });
    n.fbInput = el('input', { type: 'text', readonly: true, className: 'vtt-input', id: id('fb') });
    n.fb = el('p', { className: 'vtt-fallback', hidden: true }, [el('label', { 'for': n.fbInput.id, text: 'Clipboard unavailable — select and copy: ' }), n.fbInput]);

    n.app = el('div', { className: 'vtt-app' }, [tempoCard, summary, views, n.delayPanel, n.reverbPanel, n.status, n.fb]);
    var mount = this.root.querySelector('[data-vtt-mount]');
    if (mount) mount.appendChild(n.app); else this.root.appendChild(n.app);

    // initial control values
    n.bpm.value = this.s.bpmText;
    n.meter.value = this.s.meter; n.num.value = String(this.s.num); n.den.value = String(this.s.den);
    n.target.value = this.s.rv.target; n.bars.value = this.s.rv.barsText; n.preDiv.value = this.s.rv.preDiv; n.preMs.value = this.s.rv.preMsText;
    n.preRadios[this.s.rv.preMode].checked = true;

    // events
    this.on(n.bpm, 'input', function () { this.clearTaps(); this.setBpmText(n.bpm.value); });
    this.on(n.bpm, 'blur', function () { if (validBpm(this.s.bpm)) { n.bpm.value = String(this.s.bpm); this.s.bpmText = n.bpm.value; } });
    this.on(n.minus, 'click', function () { this.applyOp(math.step(this.s.bpm, -1)); });
    this.on(n.plus, 'click', function () { this.applyOp(math.step(this.s.bpm, 1)); });
    this.on(n.half, 'click', function () { this.applyOp(math.half(this.s.bpm)); });
    this.on(n.dbl, 'click', function () { this.applyOp(math.dbl(this.s.bpm)); });
    this.on(n.reset, 'click', function () { this.applyOp(DEFAULT_BPM); this.say('Tempo reset to ' + DEFAULT_BPM + ' BPM.'); });
    this.on(n.tap, 'click', function () { this.doTap(); });
    this.on(n.tap, 'keydown', function (e) { if (e.repeat && (e.key === 'Enter' || e.key === ' ')) e.preventDefault(); });
    this.on(this.root, 'keydown', function (e) {
      if ((e.key !== 't' && e.key !== 'T') || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      var t = e.target, tag = t && t.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (t && t.isContentEditable)) return;
      e.preventDefault(); this.doTap();
    });
    this.on(n.meter, 'change', function () {
      this.s.meter = n.meter.value;
      if (n.meter.value !== 'custom') { var p = n.meter.value.split('/'); this.s.num = +p[0]; this.s.den = +p[1]; n.num.value = p[0]; n.den.value = p[1]; }
      this.save(); this.render();
    });
    this.on(n.num, 'change', function () { this.s.num = +n.num.value; this.save(); this.render(); });
    this.on(n.den, 'change', function () { this.s.den = +n.den.value; this.save(); this.render(); });
    this.on(n.vDelay, 'click', function () { this.s.view = 'delay'; this.render(); });
    this.on(n.vReverb, 'click', function () { this.s.view = 'reverb'; this.render(); });
    for (var u in n.unitBtns) if (Object.prototype.hasOwnProperty.call(n.unitBtns, u)) this.on(n.unitBtns[u], 'click', function (e) { this.s.unit = e.currentTarget.getAttribute('data-unit'); this.save(); this.render(); });
    n.cells.forEach(function (b) {
      self.on(b, 'click', function () {
        var d = +b.getAttribute('data-d'), type = b.getAttribute('data-type');
        this.s.sel = { d: d, type: type }; this.render();
        this.copyValue(math.noteMs(this.s.bpm, d, type), this.s.unit, divLabel(d, type), b);
      });
    });
    for (i in n.dCopy) if (Object.prototype.hasOwnProperty.call(n.dCopy, i)) this.on(n.dCopy[i], 'click', function (e) {
      var u = e.currentTarget.getAttribute('data-copy-unit');
      this.copyValue(math.noteMs(this.s.bpm, this.s.sel.d, this.s.sel.type), u, divLabel(this.s.sel.d, this.s.sel.type), e.currentTarget);
    });
    n.sp.forEach(function (r) { self.on(r.btn, 'click', function () { this.s.rv.target = r.key; n.target.value = r.key; this.render(); }); });
    this.on(n.target, 'change', function () { this.s.rv.target = n.target.value; this.render(); });
    this.on(n.vt, 'change', function () { this.s.vt = n.vt.value; this.save(); this.render(); });
    this.on(n.vCopy, 'click', function () {
      var sd = this.s.sel, v = math.vital(this.s.vt, math.noteMs(this.s.bpm, sd.d, sd.type), sd.d, sd.type);
      if (v && v.seconds !== null) this.copyValue(v.seconds * 1000, 's', divLabel(sd.d, sd.type) + ' for Vital ' + v.knob, n.vCopy);
    });
    this.on(n.rvPreCopy, 'click', function () { if (this.vr && this.vr.pre !== null) this.copyValue(this.vr.pre * 1000, 's', 'Vital reverb Delay', n.rvPreCopy); });
    this.on(n.rvTimeCopy, 'click', function () { if (this.vr && this.vr.time !== null) this.copyValue(this.vr.time * 1000, 's', 'Vital reverb Time', n.rvTimeCopy); });
    this.on(n.bars, 'input', function () { this.s.rv.barsText = n.bars.value; this.render(); });
    ['off', 'div', 'ms'].forEach(function (v) { self.on(n.preRadios[v], 'change', function () { if (n.preRadios[v].checked) { this.s.rv.preMode = v; this.render(); } }); });
    this.on(n.preDiv, 'change', function () { this.s.rv.preDiv = n.preDiv.value; this.s.rv.preMode = 'div'; n.preRadios.div.checked = true; this.render(); });
    this.on(n.preMs, 'input', function () { this.s.rv.preMsText = n.preMs.value; this.s.rv.preMode = 'ms'; n.preRadios.ms.checked = true; this.render(); });
  };

  App.prototype.setBpmText = function (text) {
    var r = math.parseBpm(text);
    this.s.bpmText = text;
    this.s.bpm = r.ok ? r.value : null;
    this.s.bpmError = r.ok ? null : r.error;
    if (r.ok) this.save();
    this.render();
  };
  App.prototype.applyOp = function (v) {
    if (!validBpm(v)) return;
    this.clearTaps();
    this.n.bpm.value = String(v);
    this.setBpmText(this.n.bpm.value);
  };
  App.prototype.doTap = function () {
    var now = (window.performance && performance.now) ? performance.now() : Date.now();
    var st = this.tapper.tap(now), msg;
    if (st.bpm === null) {
      this.tapInfo(st.restarted ? 'Pause detected, new count started. Keep tapping…' : 'Tap 1 — keep tapping…');
      return;
    }
    var est = round(st.bpm, 2);
    if (!validBpm(est)) {
      this.tapInfo('Tap ' + st.taps + ': about ' + math.fmt(st.bpm, 1) + ' BPM is outside 20–400 BPM. Tempo unchanged.');
      return;
    }
    this.n.bpm.value = String(est);
    this.setBpmText(this.n.bpm.value); // does not touch the tap buffer
    msg ='Tap ' + st.taps + ': ' + math.fmt(est, 2) + ' BPM';
    msg += st.taps < 4 ? ' — keep tapping to refine.' : st.steady ? ' — last 4 taps were evenly spaced.' : ' — taps uneven, keep tapping.';
    if (st.ignored) msg += ' (' + st.ignored + ' irregular tap' + (st.ignored === 1 ? '' : 's') + ' ignored)';
    this.tapInfo(msg);
  };
  // Manual edits, ±, half, double and reset rebase tap tempo so stale taps can never overwrite them.
  App.prototype.clearTaps = function () {
    if (this.tapper.taps) this.tapInfo('Tap count cleared because the tempo was changed. Tap again to measure.');
    this.tapper.reset();
  };
  App.prototype.tapInfo = function (t) { setText(this.n.tapInfo, t); };
  App.prototype.say = function (t) { var s = this.n.status; s.textContent = ''; setTimeout(function () { s.textContent = t; }, 30); };

  App.prototype.copyValue = function (ms, unit, label, trigger) {
    var v = unit === 'hz' ? math.hz(ms) : unit === 's' ? ms / 1000 : ms;
    if (!isNum(v)) { this.say('Nothing to copy — enter a valid tempo first.'); return; }
    var text = math.fmt(v, unit === 's' ? 6 : 4), self = this, desc = label + ', ' + UNITS[unit][0];
    function ok() { self.n.fb.hidden = true; self.say('Copied ' + text + ' (' + desc + ').'); }
    function fail() {
      self.n.fbInput.value = text; self.n.fb.hidden = false;
      self.say('Could not copy automatically. ' + desc + ' = ' + text + ' is selected in the field below.');
      try { self.n.fbInput.focus(); self.n.fbInput.select(); } catch (e) { /* ignore */ }
    }
    function legacy() {
      var ta = el('textarea', { readonly: true, 'aria-hidden': 'true', className: 'vtt-offscreen' }), done = false;
      ta.value = text; self.root.appendChild(ta);
      try { ta.select(); done = document.execCommand('copy'); } catch (e) { done = false; }
      self.root.removeChild(ta);
      if (trigger && trigger.focus) trigger.focus();
      return done;
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext !== false) {
        navigator.clipboard.writeText(text).then(ok, function () { if (legacy()) ok(); else fail(); });
        return;
      }
    } catch (e) { /* fall through */ }
    if (legacy()) ok(); else fail();
  };

  App.prototype.reverbState = function () {
    var s = this.s, rv = s.rv, bpm = s.bpm, out = { target: NaN, pre: NaN, preLabel: '', error: null };
    if (!validBpm(bpm)) return out;
    var t = rv.target.split(':');
    if (t[0] === 'n') out.target = math.noteMs(bpm, +t[1], 'straight');
    else if (t[0] === 'b') out.target = math.barMs(bpm, s.num, s.den) * +t[1];
    else {
      var b = math.parseDecimal(rv.barsText, 0.25, 64, 2, 'a number of bars between 0.25 and 64');
      if (!b.ok) { out.error = 'Bars: ' + b.error; return out; }
      out.target = math.barMs(bpm, s.num, s.den) * b.value;
    }
    if (rv.preMode === 'off') { out.pre = 0; out.preLabel = 'Pre-delay off (0 ms).'; }
    else if (rv.preMode === 'div') { var p = rv.preDiv.split(':'); out.pre = math.noteMs(bpm, +p[0], p[1]); out.preLabel = 'Pre-delay source: ' + divLong(+p[0], p[1]) + ' (' + divLabel(+p[0], p[1]) + ') at this tempo.'; }
    else {
      var m = math.parseDecimal(rv.preMsText, 0, 10000, 2, 'a pre-delay in ms');
      if (!m.ok) { out.error = 'Pre-delay: ' + m.error; return out; }
      out.pre = m.value; out.preLabel = 'Pre-delay source: typed value.';
    }
    return out;
  };

  App.prototype.render = function () {
    var n = this.n, s = this.s, bpm = s.bpm, ok = validBpm(bpm), u = s.unit, P = UNITS[u][2], i;
    // tempo
    n.bpm.setAttribute('aria-invalid', ok ? 'false' : 'true');
    setText(n.err, ok ? '' : (s.bpmError || 'Enter a tempo between 20 and 400 BPM.') + ' Results are hidden until the tempo is valid.');
    n.minus.disabled = math.step(bpm, -1) === null; n.plus.disabled = math.step(bpm, 1) === null;
    n.half.disabled = math.half(bpm) === null; n.dbl.disabled = math.dbl(bpm) === null;
    n.half.setAttribute('aria-label', ok && !n.half.disabled ? 'Half tempo: ' + math.fmt(math.half(bpm), 2) + ' BPM' : 'Half tempo (unavailable)');
    n.dbl.setAttribute('aria-label', ok && !n.dbl.disabled ? 'Double tempo: ' + math.fmt(math.dbl(bpm), 2) + ' BPM' : 'Double tempo (unavailable)');
    this.root.classList.toggle('vtt-invalid', !ok);
    // meter
    n.custom.hidden = s.meter !== 'custom';
    var meter = s.num + '/' + s.den, beat = math.beatMs(bpm), bar = math.barMs(bpm, s.num, s.den);
    setText(n.meterNote, 'BPM always counts quarter notes. One ' + meter + ' bar = ' + math.fmt(s.num * 4 / s.den, 3) + ' quarter notes' + (s.den === 8 && s.num % 3 === 0 ? ' (the tool does not switch to dotted-quarter BPM).' : '.'));
    setText(n.beatMs, math.fmt(beat, 2) + ' ms'); setText(n.beatHz, math.fmt(math.hz(beat), 3) + ' Hz');
    setText(n.barLabel, 'Bar (' + meter + ')'); setText(n.barMs, math.fmt(bar, 2) + ' ms'); setText(n.barS, math.fmt(bar / 1000, 4) + ' s');
    // views
    n.vDelay.setAttribute('aria-pressed', String(s.view === 'delay')); n.vReverb.setAttribute('aria-pressed', String(s.view === 'reverb'));
    n.delayPanel.hidden = s.view !== 'delay'; n.reverbPanel.hidden = s.view !== 'reverb';
    for (i in n.unitBtns) if (Object.prototype.hasOwnProperty.call(n.unitBtns, i)) n.unitBtns[i].setAttribute('aria-pressed', String(i === u));
    // delay table
    setText(n.caption, ok ? 'Delay times at ' + math.fmt(bpm, 2) + ' BPM, in ' + UNITS[u][1] + '. Select a value to copy it.' : 'Delay times: enter a valid tempo to see values.');
    n.cells.forEach(function (b) {
      var d = +b.getAttribute('data-d'), type = b.getAttribute('data-type'), ms = math.noteMs(bpm, d, type);
      var v = u === 'hz' ? math.hz(ms) : u === 's' ? ms / 1000 : ms, txt = math.fmt(v, P);
      setText(b, txt); b.disabled = !ok;
      b.setAttribute('aria-label', divLabel(d, type) + ': ' + (ok ? txt + ' ' + UNITS[u][0] + '. Copy' : 'no value'));
      b.setAttribute('aria-pressed', String(s.sel.d === d && s.sel.type === type));
    });
    // detail
    var sd = s.sel, sms = math.noteMs(bpm, sd.d, sd.type);
    setText(n.dTitle, divLabel(sd.d, sd.type) + ' · ' + divLong(sd.d, sd.type));
    setText(n.dMs, math.fmt(sms, 2) + ' ms'); setText(n.dHz, math.fmt(math.hz(sms), 4) + ' Hz'); setText(n.dS, math.fmt(sms / 1000, 4) + ' s');
    for (i in n.dCopy) if (Object.prototype.hasOwnProperty.call(n.dCopy, i)) { n.dCopy[i].disabled = !ok; n.dCopy[i].setAttribute('aria-label', 'Copy ' + divLabel(sd.d, sd.type) + ' in ' + UNITS[i][0]); }
    setText(n.dBeats, ok ? plural(sms / beat, 'quarter note') : '—');
    setText(n.dBarsLabel, 'Bars (' + meter + ')'); setText(n.dBars, ok ? math.fmt(sms / bar, 4) : '—');
    // Use in Vital
    var vv = ok ? math.vital(s.vt, sms, sd.d, sd.type) : null;
    n.vt.value = s.vt;
    setText(n.vSync, !vv ? '—' : vv.sync || vv.syncNote);
    setText(n.vSec, !vv ? '—' : vv.seconds !== null ? math.fmt(vv.seconds, 6) + ' s' : vv.freeNote);
    n.vCopy.hidden = !vv || vv.seconds === null;
    n.vCopy.setAttribute('aria-label', 'Copy typed value for Vital ' + (vv ? vv.knob : ''));
    var how = '';
    if (vv) {
      if (vv.sync) how += 'Best option: set the ' + vv.knob + ' to sync mode ' + vv.sync.replace(' · ', ' and choose ') + '. It then follows your project tempo. ';
      if (vv.seconds !== null) how += (vv.sync ? 'Or, with the control in Seconds mode, right-click' : 'Right-click') + ' the ' + vv.knob + ' knob (or Option/Alt-click it), choose Enter Value and type ' + math.fmt(vv.seconds, 6) + '. Vital reads it as seconds' + (vv.sync ? '; this fixed time will not follow tempo changes.' : '.');
      if (!vv.sync && vv.seconds === null) how = 'This value is outside what this Vital control can do. Try a different note value or a different control.';
    }
    setText(n.vHow, how);
    setText(n.dVital, ok && s.vt === 'delay' && sms > VITAL_DELAY_MAX_MS
      ? 'Longer than 4 s. Vital’s published source code limits its delay buffer to 4 seconds, so Vital’s delay may not reproduce this time even when synced.' : '');
    // reverb
    var r = this.reverbState(), presetPre = r.pre;
    n.barsWrap.hidden = s.rv.target !== 'custom';
    n.preDivWrap.hidden = s.rv.preMode !== 'div'; n.preMsWrap.hidden = s.rv.preMode !== 'ms';
    var preOk = isNum(presetPre);
    setText(n.spCaption, ok && preOk ? 'Starting points at ' + math.fmt(bpm, 2) + ' BPM in ' + meter + ', pre-delay ' + math.fmt(presetPre, 2) + ' ms for every row.' : 'Starting points: enter a valid tempo and pre-delay to see values.');
    n.sp.forEach(function (row) {
      var t = row.key.split(':'), win = !ok ? NaN : t[0] === 'n' ? math.noteMs(bpm, +t[1], 'straight') : bar * +t[1];
      var b = math.budget(win, presetPre);
      row.btn.setAttribute('aria-pressed', String(s.rv.target === row.key));
      setText(row.win, math.fmt(win, 2)); setText(row.pre, b.ok ? math.fmt(presetPre, 2) : '—');
      setText(row.dec, b.ok ? math.fmt(b.decayMs, 2) : (ok && preOk ? 'Pre-delay too long' : '—'));
    });
    var bud = math.budget(r.target, r.pre), err = '';
    if (!ok) err = 'Enter a valid tempo first.';
    else if (r.error) err = r.error;
    else if (!bud.ok && bud.error === 'preTooLong') err = 'Pre-delay (' + math.fmt(r.pre, 2) + ' ms) must be shorter than the target window (' + math.fmt(r.target, 2) + ' ms). Choose a shorter pre-delay or a longer window.';
    setText(n.rvErr, err);
    n.preMs.setAttribute('aria-invalid', String(!!(r.error && s.rv.preMode === 'ms')));
    n.bars.setAttribute('aria-invalid', String(!!(r.error && s.rv.target === 'custom' && /^Bars/.test(r.error))));
    setText(n.oPre, bud.ok ? math.fmt(bud.preMs, 2) + ' ms' : '—');
    setText(n.oDec, bud.ok ? math.fmt(bud.decayMs, 2) + ' ms (' + math.fmt(bud.decayMs / 1000, 3) + ' s)' : '—');
    setText(n.oTot, bud.ok ? math.fmt(bud.totalMs, 2) + ' ms' : '—');
    setText(n.oPreSrc, bud.ok ? r.preLabel : '');
    var vr = bud.ok ? math.vitalReverb(bud.preMs, bud.decayMs) : null;
    this.vr = vr;
    setText(n.rvPre, !vr ? '—' : vr.pre !== null ? math.fmt(vr.pre, 6) + ' s' : vr.preNote);
    setText(n.rvTime, !vr ? '—' : vr.time !== null ? math.fmt(vr.time, 6) + ' s' : vr.timeNote);
    n.rvPreCopy.hidden = !vr || vr.pre === null; n.rvTimeCopy.hidden = !vr || vr.time === null;
  };

  App.prototype.init = function () { this.load(); this.build(); this.root.classList.add('vtt-js'); this.render(); return true; };
  App.prototype.destroy = function () {
    this.listeners.forEach(function (l) { l[0].removeEventListener(l[1], l[2]); });
    this.listeners = [];
    if (this.n.app && this.n.app.parentNode) this.n.app.parentNode.removeChild(this.n.app);
    this.root.classList.remove('vtt-js', 'vtt-invalid');
  };

  /* ---------- public API and boot ---------- */
  var instances = [];
  function mount(root) {
    root = root || document.getElementById(ROOT_ID);
    if (!root || root.nodeType !== 1) return null;
    for (var i = 0; i < instances.length; i++) if (instances[i].root === root) return instances[i];
    if (root.getAttribute('data-vtt-ready') === 'true') return null;
    var app = new App(root);
    try { app.init(); } catch (e) { try { app.destroy(); } catch (e2) { /* ignore */ } if (window.console) console.warn('[VitalTempoTool] init failed', e); return null; }
    root.setAttribute('data-vtt-ready', 'true');
    instances.push(app);
    return app;
  }
  function unmount(root) {
    root = root || document.getElementById(ROOT_ID);
    for (var i = instances.length - 1; i >= 0; i--) {
      if (!root || instances[i].root === root) { instances[i].destroy(); instances[i].root.removeAttribute('data-vtt-ready'); instances.splice(i, 1); }
    }
  }
  function boot() { if (document.getElementById(ROOT_ID)) mount(); }

  window.VitalTempoTool = { __loaded: true, version: VERSION, mount: mount, unmount: unmount, math: math, TapTempo: TapTempo };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();
})();

}
function find(){var r=d.getElementById('app')||d.body,t=d.createTreeWalker(r,4),n;while(n=t.nextNode())if(n.nodeValue.indexOf(M)>=0)return n.parentElement;return null}
function mount(k){var a=d.getElementById('app');if(a&&!a.__vue_app__&&(k||0)<60)return setTimeout(function(){mount((k||0)+1)},100);
var el=find();if(!el){if((k||0)<60)setTimeout(function(){mount((k||0)+1)},150);return}
if(!d.getElementById('vst-css-'+K)){var s=d.createElement('style');s.id='vst-css-'+K;s.textContent=CSS+'\n.vst-fallback{display:none!important}\n.vst-mount [data-vst-h1]{display:none!important}';d.head.appendChild(s)}
var b=d.createElement('div');b.className='vst-mount vst-'+K;b.innerHTML=HTML;el.parentNode.replaceChild(b,el);var nr=function(){b.querySelectorAll('a[href^="http"]').forEach(function(a){if(a.hostname!=location.hostname&&!/noopener/.test(a.rel))a.rel=(a.rel+' noopener').trim()})};nr();w.MutationObserver&&new MutationObserver(nr).observe(b,{childList:true,subtree:true});
if(!ran){ran=1;try{run()}catch(e){w.console&&console.warn('[VST '+K+']',e)}}else{try{window.VitalTempoTool&&VitalTempoTool.mount()}catch(e){w.console&&console.warn('[VST '+K+']',e)}}}
V[K]=function(){mount(0)};mount(0)})();
