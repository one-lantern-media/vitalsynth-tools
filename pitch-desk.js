/* VitalSynth Music Pitch Desk v1.0.0 for vitalsynth.com (One Lantern Media). Built from the tested paste kit; no outside requests.
   Mounts in place of the text marker [[vs-tool:pitch-desk]]. Source sha256 83eb914750e2ab3f. */
(function(){var d=document,w=window,K='pitch-desk',M='[[vs-tool:'+K+']]',V=w.VST=w.VST||{};if(V[K])return;
var CSS="\n/* Music Pitch Desk: every rule is scoped under #music-pitch-desk. No global resets. */\n#music-pitch-desk {\n  --mpd-ink: #16161d;\n  --mpd-ink-2: #4a4a58;\n  --mpd-muted: #6b6b7b;\n  --mpd-bg: #fbfbfd;\n  --mpd-panel: #ffffff;\n  --mpd-line: #e3e2ec;\n  --mpd-line-2: #cfcde0;\n  --mpd-accent: #5b54d6;\n  --mpd-accent-ink: #ffffff;\n  --mpd-accent-soft: #eeedfc;\n  --mpd-ok: #1f7a4d;\n  --mpd-ok-soft: #e8f5ee;\n  --mpd-warn: #8a5a00;\n  --mpd-warn-soft: #fff6e0;\n  --mpd-err: #b42318;\n  --mpd-err-soft: #fdecea;\n  --mpd-radius: 10px;\n  --mpd-font: -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif;\n  display: block;\n  max-width: 1440px;\n  margin: 0 auto;\n  color: var(--mpd-ink);\n  font-family: var(--mpd-font);\n  font-size: 16px;\n  line-height: 1.5;\n  text-align: left;\n}\n#music-pitch-desk *, #music-pitch-desk *::before, #music-pitch-desk *::after { box-sizing: border-box; }\n#music-pitch-desk .mpd { background: var(--mpd-bg); border: 1px solid var(--mpd-line); border-radius: 14px; padding: 16px; }\n#music-pitch-desk .mpd-loading, #music-pitch-desk noscript p { padding: 16px; color: var(--mpd-ink-2); }\n#music-pitch-desk h2, #music-pitch-desk h3, #music-pitch-desk h4, #music-pitch-desk h5 { font-family: var(--mpd-font); color: var(--mpd-ink); line-height: 1.25; margin: 0 0 8px; letter-spacing: normal; text-transform: none; }\n#music-pitch-desk p { margin: 0 0 8px; }\n#music-pitch-desk a { color: var(--mpd-accent); }\n#music-pitch-desk .mpd-sr-only { position: absolute !important; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }\n\n/* Top bar */\n#music-pitch-desk .mpd-top { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 12px 24px; padding-bottom: 14px; border-bottom: 1px solid var(--mpd-line); margin-bottom: 16px; }\n#music-pitch-desk .mpd-brand { flex: 1 1 260px; min-width: 0; }\n#music-pitch-desk .mpd-title { font-size: 1.35rem; font-weight: 700; margin: 0; }\n#music-pitch-desk .mpd-tagline { color: var(--mpd-muted); font-size: .9rem; margin: 2px 0 0; }\n#music-pitch-desk .mpd-project { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; min-width: 0; }\n#music-pitch-desk .mpd-project select { max-width: 260px; }\n#music-pitch-desk .mpd-save { flex-basis: 100%; margin: 0; font-size: .85rem; color: var(--mpd-muted); }\n#music-pitch-desk .mpd-save[data-level=\"warn\"] { color: var(--mpd-warn); font-weight: 600; }\n#music-pitch-desk .mpd-banner { display: flex; gap: 12px; align-items: center; justify-content: space-between; flex-wrap: wrap; background: var(--mpd-warn-soft); border: 1px solid #f1d58a; border-radius: var(--mpd-radius); padding: 10px 14px; margin-bottom: 16px; }\n#music-pitch-desk .mpd-banner[hidden] { display: none; }\n#music-pitch-desk .mpd-banner p { margin: 0; }\n\n/* Layout */\n#music-pitch-desk .mpd-layout { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }\n@media (min-width: 900px) {\n  #music-pitch-desk .mpd-layout { grid-template-columns: 250px minmax(0, 1fr); gap: 24px; }\n  #music-pitch-desk .mpd-side { position: sticky; top: 16px; align-self: start; }\n}\n#music-pitch-desk .mpd-side { min-width: 0; }\n#music-pitch-desk .mpd-summary { background: var(--mpd-panel); border: 1px solid var(--mpd-line); border-radius: var(--mpd-radius); padding: 10px 12px; margin-bottom: 12px; }\n#music-pitch-desk .mpd-summary > summary { cursor: pointer; font-weight: 600; min-height: 32px; display: flex; align-items: center; }\n#music-pitch-desk .mpd-facts { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 4px 10px; margin: 8px 0; font-size: .88rem; }\n#music-pitch-desk .mpd-facts dt { color: var(--mpd-muted); }\n#music-pitch-desk .mpd-facts dd { margin: 0; overflow-wrap: anywhere; }\n#music-pitch-desk .mpd-facts dd.mpd-missing { color: var(--mpd-warn); font-style: italic; }\n#music-pitch-desk .mpd-note { font-size: .8rem; color: var(--mpd-muted); margin: 6px 0 0; }\n#music-pitch-desk .mpd-steps { list-style: none; margin: 0; padding: 0; display: grid; gap: 4px; }\n#music-pitch-desk .mpd-step { width: 100%; display: grid; grid-template-columns: 28px minmax(0, 1fr); align-items: center; gap: 0 8px; text-align: left; background: transparent; border: 1px solid transparent; border-radius: 8px; padding: 8px 10px; min-height: 44px; font: inherit; color: var(--mpd-ink); cursor: pointer; }\n#music-pitch-desk .mpd-step:hover { background: var(--mpd-accent-soft); }\n#music-pitch-desk .mpd-step[aria-current=\"step\"] { background: var(--mpd-panel); border-color: var(--mpd-accent); box-shadow: inset 3px 0 0 var(--mpd-accent); font-weight: 600; }\n#music-pitch-desk .mpd-step-num { grid-row: span 2; width: 26px; height: 26px; border-radius: 50%; border: 1px solid var(--mpd-line-2); display: inline-flex; align-items: center; justify-content: center; font-size: .8rem; }\n#music-pitch-desk .mpd-step[aria-current=\"step\"] .mpd-step-num { background: var(--mpd-accent); color: var(--mpd-accent-ink); border-color: var(--mpd-accent); }\n#music-pitch-desk .mpd-step-state { font-size: .78rem; color: var(--mpd-muted); font-weight: 400; }\n@media (max-width: 899px) {\n  #music-pitch-desk .mpd-steps { grid-auto-flow: column; grid-auto-columns: minmax(120px, 1fr); overflow-x: auto; padding-bottom: 4px; }\n  #music-pitch-desk .mpd-step { grid-template-columns: 24px minmax(0, 1fr); padding: 6px 8px; }\n}\n\n/* Main */\n#music-pitch-desk .mpd-main { min-width: 0; outline: none; }\n#music-pitch-desk .mpd-stage-title { font-size: 1.2rem; }\n#music-pitch-desk .mpd-intro { color: var(--mpd-ink-2); max-width: 70ch; }\n#music-pitch-desk .mpd-group, #music-pitch-desk .mpd-chipgroup { border: 1px solid var(--mpd-line); border-radius: var(--mpd-radius); background: var(--mpd-panel); padding: 12px 14px 14px; margin: 0 0 14px; min-width: 0; }\n#music-pitch-desk legend { font-weight: 600; padding: 0 4px; }\n#music-pitch-desk .mpd-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr)); gap: 4px 16px; }\n#music-pitch-desk .mpd-field { display: flex; flex-direction: column; gap: 4px; margin-bottom: 10px; min-width: 0; }\n#music-pitch-desk .mpd-field > label, #music-pitch-desk .mpd-label { font-weight: 600; font-size: .9rem; }\n#music-pitch-desk .mpd-req { font-weight: 400; color: var(--mpd-muted); font-size: .82rem; }\n#music-pitch-desk .mpd-help { font-size: .84rem; color: var(--mpd-muted); margin: 0 0 6px; }\n#music-pitch-desk .mpd-field-error { color: var(--mpd-err); font-size: .84rem; margin: 0; }\n#music-pitch-desk .mpd-field-error[hidden] { display: none; }\n#music-pitch-desk input[type=\"text\"], #music-pitch-desk input[type=\"url\"], #music-pitch-desk input[type=\"search\"], #music-pitch-desk input[type=\"number\"], #music-pitch-desk input[type=\"date\"], #music-pitch-desk select, #music-pitch-desk textarea {\n  font: inherit; font-size: 16px; color: var(--mpd-ink); background: #fff; border: 1px solid var(--mpd-line-2); border-radius: 8px; padding: 8px 10px; min-height: 40px; width: 100%; max-width: 100%; margin: 0; box-shadow: none;\n}\n#music-pitch-desk textarea { resize: vertical; line-height: 1.45; }\n#music-pitch-desk textarea[readonly] { background: #f4f4f8; }\n#music-pitch-desk input:focus-visible, #music-pitch-desk select:focus-visible, #music-pitch-desk textarea:focus-visible, #music-pitch-desk button:focus-visible, #music-pitch-desk summary:focus-visible, #music-pitch-desk a:focus-visible, #music-pitch-desk .mpd-main:focus-visible {\n  outline: 3px solid var(--mpd-accent); outline-offset: 2px;\n}\n#music-pitch-desk [aria-invalid=\"true\"] { border-color: var(--mpd-err); }\n#music-pitch-desk .mpd-check { display: inline-flex; align-items: flex-start; gap: 6px; font-size: .9rem; min-height: 32px; }\n#music-pitch-desk .mpd-check input { margin-top: 4px; width: 18px; height: 18px; flex: 0 0 auto; }\n#music-pitch-desk .mpd-checks { display: flex; flex-wrap: wrap; gap: 4px 14px; margin: 8px 0; }\n#music-pitch-desk .mpd-radios { display: flex; flex-wrap: wrap; gap: 4px 16px; margin-bottom: 8px; }\n#music-pitch-desk .mpd-file { font: inherit; max-width: 100%; }\n\n/* Buttons */\n#music-pitch-desk .mpd-btn { font: inherit; font-size: .92rem; line-height: 1.2; min-height: 40px; padding: 8px 14px; border-radius: 8px; border: 1px solid var(--mpd-line-2); background: #fff; color: var(--mpd-ink); cursor: pointer; text-transform: none; letter-spacing: normal; box-shadow: none; }\n#music-pitch-desk .mpd-btn:hover { border-color: var(--mpd-accent); }\n#music-pitch-desk .mpd-btn:disabled { opacity: .55; cursor: not-allowed; }\n#music-pitch-desk .mpd-btn-primary { background: var(--mpd-accent); color: var(--mpd-accent-ink); border-color: var(--mpd-accent); font-weight: 600; }\n#music-pitch-desk .mpd-btn-primary:hover { filter: brightness(1.06); }\n#music-pitch-desk .mpd-btn-quiet { background: transparent; }\n#music-pitch-desk .mpd-btn-danger { color: var(--mpd-err); border-color: #f0b4ae; background: #fff; }\n#music-pitch-desk .mpd-btn-small { min-height: 34px; padding: 5px 10px; font-size: .85rem; }\n#music-pitch-desk .mpd-link { font: inherit; background: none; border: 0; padding: 0; color: var(--mpd-accent); text-decoration: underline; cursor: pointer; min-height: 24px; }\n#music-pitch-desk .mpd-actions, #music-pitch-desk .mpd-toolbar { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin: 8px 0; }\n#music-pitch-desk .mpd-actions-inline { display: inline-flex; flex-wrap: wrap; gap: 6px; margin-left: 8px; vertical-align: middle; }\n#music-pitch-desk .mpd-toolbar { position: sticky; top: 0; z-index: 2; background: var(--mpd-bg); padding: 8px 0; border-bottom: 1px solid var(--mpd-line); }\n#music-pitch-desk .mpd-search { flex: 1 1 180px; min-width: 0; }\n#music-pitch-desk .mpd-stage-nav { display: flex; justify-content: space-between; gap: 8px; margin-top: 18px; padding-top: 14px; border-top: 1px solid var(--mpd-line); }\n\n/* Chips */\n#music-pitch-desk .mpd-chips { display: flex; flex-wrap: wrap; gap: 6px; margin: 6px 0 10px; }\n#music-pitch-desk .mpd-chip { font: inherit; font-size: .88rem; min-height: 36px; padding: 6px 12px; border-radius: 999px; border: 1px solid var(--mpd-line-2); background: #fff; color: var(--mpd-ink); cursor: pointer; max-width: 100%; overflow-wrap: anywhere; text-align: left; }\n#music-pitch-desk .mpd-chip:hover { border-color: var(--mpd-accent); }\n#music-pitch-desk .mpd-chip.is-on { background: var(--mpd-accent-soft); border-color: var(--mpd-accent); color: #2c2696; font-weight: 600; }\n#music-pitch-desk .mpd-chip.is-custom { border-style: dashed; }\n#music-pitch-desk .mpd-chip-note { font-weight: 400; font-size: .78rem; }\n#music-pitch-desk .mpd-chip-tools { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }\n#music-pitch-desk .mpd-chip-tools input[type=\"text\"] { flex: 1 1 160px; width: auto; }\n#music-pitch-desk .mpd-chip-tools select { width: auto; flex: 0 1 200px; }\n#music-pitch-desk .mpd-chip-search { margin-bottom: 4px; max-width: 320px; }\n\n/* Disclosure, callouts */\n#music-pitch-desk .mpd-disclose { border: 1px solid var(--mpd-line); border-radius: var(--mpd-radius); background: var(--mpd-panel); padding: 0 14px; margin: 0 0 14px; }\n#music-pitch-desk .mpd-disclose > summary { cursor: pointer; font-weight: 600; min-height: 44px; display: flex; align-items: center; }\n#music-pitch-desk .mpd-disclose[open] { padding-bottom: 12px; }\n#music-pitch-desk .mpd-callout { background: var(--mpd-accent-soft); border: 1px solid #d6d3f7; border-radius: var(--mpd-radius); padding: 12px 14px; margin: 0 0 14px; }\n#music-pitch-desk .mpd-suggest, #music-pitch-desk .mpd-claims, #music-pitch-desk .mpd-missing-list, #music-pitch-desk .mpd-warnings { margin: 6px 0 10px; padding-left: 18px; }\n#music-pitch-desk .mpd-suggest li, #music-pitch-desk .mpd-claims li { margin-bottom: 6px; overflow-wrap: anywhere; }\n#music-pitch-desk .mpd-risk { display: inline-block; font-size: .72rem; font-weight: 700; text-transform: uppercase; letter-spacing: .03em; padding: 1px 6px; border-radius: 4px; background: var(--mpd-line); }\n#music-pitch-desk [data-risk=\"high\"] .mpd-risk { background: var(--mpd-err-soft); color: var(--mpd-err); }\n#music-pitch-desk [data-risk=\"medium\"] .mpd-risk { background: var(--mpd-warn-soft); color: var(--mpd-warn); }\n\n/* Destinations */\n#music-pitch-desk .mpd-dests { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr)); gap: 12px; margin-bottom: 12px; }\n#music-pitch-desk .mpd-dest { border: 1px solid var(--mpd-line); border-radius: var(--mpd-radius); background: var(--mpd-panel); padding: 12px 14px; min-width: 0; }\n#music-pitch-desk .mpd-dest.is-on { border-color: var(--mpd-accent); box-shadow: inset 0 0 0 1px var(--mpd-accent); }\n#music-pitch-desk .mpd-dest-head { display: flex; align-items: center; gap: 10px; }\n#music-pitch-desk .mpd-dest-head input { width: 20px; height: 20px; }\n#music-pitch-desk .mpd-dest-name { font-weight: 600; cursor: pointer; }\n#music-pitch-desk .mpd-dest-outputs { list-style: none; padding: 0; margin: 8px 0; display: grid; gap: 8px; }\n#music-pitch-desk .mpd-dest-outputs li { display: flex; flex-wrap: wrap; gap: 2px 8px; align-items: baseline; font-size: .86rem; border-top: 1px solid var(--mpd-line); padding-top: 6px; }\n#music-pitch-desk .mpd-out-name { font-weight: 600; }\n#music-pitch-desk .mpd-rule { color: var(--mpd-ink-2); }\n#music-pitch-desk .mpd-source { font-size: .8rem; }\n#music-pitch-desk .mpd-limit-edit { display: inline-flex; align-items: center; gap: 6px; margin-left: auto; }\n#music-pitch-desk .mpd-limit-edit input { width: 90px; min-height: 32px; padding: 4px 6px; }\n\n/* Draft desk */\n#music-pitch-desk .mpd-review { border: 1px solid var(--mpd-line); border-radius: var(--mpd-radius); background: var(--mpd-panel); padding: 0 14px 6px; margin: 10px 0 14px; }\n#music-pitch-desk .mpd-review > summary { cursor: pointer; font-weight: 600; min-height: 44px; display: flex; align-items: center; flex-wrap: wrap; }\n#music-pitch-desk .mpd-dest-title { margin: 18px 0 8px; font-size: 1rem; color: var(--mpd-ink-2); }\n#music-pitch-desk .mpd-cards { display: grid; gap: 12px; }\n#music-pitch-desk .mpd-card { border: 1px solid var(--mpd-line); border-radius: var(--mpd-radius); background: var(--mpd-panel); padding: 12px 14px; min-width: 0; }\n#music-pitch-desk .mpd-card-head { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 10px; margin-bottom: 4px; }\n#music-pitch-desk .mpd-card-head h5 { margin: 0; font-size: 1rem; }\n#music-pitch-desk .mpd-badges { display: flex; flex-wrap: wrap; gap: 4px; }\n#music-pitch-desk .mpd-badge { display: inline-block; font-size: .74rem; font-weight: 600; padding: 2px 8px; border-radius: 999px; border: 1px solid var(--mpd-line-2); background: #f6f6fa; color: var(--mpd-ink-2); margin-left: 4px; }\n#music-pitch-desk .mpd-badge[data-kind=\"ready\"] { background: var(--mpd-ok-soft); border-color: #a9dcbf; color: var(--mpd-ok); }\n#music-pitch-desk .mpd-badge[data-kind=\"stale\"], #music-pitch-desk .mpd-badge[data-kind=\"imported\"] { background: var(--mpd-warn-soft); border-color: #f1d58a; color: var(--mpd-warn); }\n#music-pitch-desk .mpd-badge[data-kind=\"locked\"] { background: #ececf3; }\n#music-pitch-desk .mpd-scope { font-style: italic; }\n#music-pitch-desk .mpd-card-meta { margin-top: 6px; font-size: .86rem; }\n#music-pitch-desk .mpd-count { color: var(--mpd-ink-2); margin: 0 0 4px; }\n#music-pitch-desk .mpd-count.is-over { color: var(--mpd-err); }\n#music-pitch-desk .mpd-needs { color: var(--mpd-warn); }\n#music-pitch-desk .mpd-warnings li { margin-bottom: 3px; }\n#music-pitch-desk .mpd-warnings li[data-level=\"error\"] .mpd-level { color: var(--mpd-err); font-weight: 700; }\n#music-pitch-desk .mpd-warnings li[data-level=\"warn\"] .mpd-level { color: var(--mpd-warn); font-weight: 700; }\n#music-pitch-desk .mpd-warnings li[data-level=\"info\"] .mpd-level { color: var(--mpd-muted); font-weight: 700; }\n#music-pitch-desk .mpd-warn { color: var(--mpd-warn); }\n#music-pitch-desk .mpd-danger { border-color: #f0b4ae; }\n\n/* Dialog */\n#music-pitch-desk .mpd-dialog { border: 1px solid var(--mpd-line-2); border-radius: 14px; padding: 0; width: min(560px, calc(100vw - 24px)); max-height: calc(100vh - 32px); color: var(--mpd-ink); background: var(--mpd-panel); font-family: var(--mpd-font); }\n#music-pitch-desk .mpd-dialog.is-wide { width: min(980px, calc(100vw - 24px)); }\n#music-pitch-desk .mpd-dialog::backdrop { background: rgba(20, 18, 40, .45); }\n#music-pitch-desk .mpd-dialog-inner { padding: 18px; }\n#music-pitch-desk .mpd-dialog-body { margin: 8px 0 14px; overflow-wrap: anywhere; }\n#music-pitch-desk .mpd-dialog-actions { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px; position: sticky; bottom: 0; background: var(--mpd-panel); padding-top: 8px; }\n#music-pitch-desk .mpd-preview { white-space: pre-wrap; overflow-wrap: anywhere; font-family: var(--mpd-font); font-size: .88rem; background: #f6f6fa; border: 1px solid var(--mpd-line); border-radius: 8px; padding: 8px 10px; margin: 4px 0 8px; max-height: 260px; overflow: auto; }\n#music-pitch-desk .mpd-compare { border-top: 1px solid var(--mpd-line); padding-top: 8px; margin-top: 8px; }\n#music-pitch-desk .mpd-compare-cols { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr)); gap: 10px; }\n#music-pitch-desk .mpd-manual { font-family: var(--mpd-font); }\n\n@media (max-width: 600px) {\n  #music-pitch-desk .mpd { padding: 12px; border-radius: 10px; }\n  #music-pitch-desk .mpd-project { width: 100%; }\n  #music-pitch-desk .mpd-project select { max-width: none; flex: 1 1 100%; }\n  #music-pitch-desk .mpd-limit-edit { margin-left: 0; }\n  #music-pitch-desk .mpd-toolbar { position: static; }\n}\n@media (prefers-reduced-motion: reduce) {\n  #music-pitch-desk * { transition: none !important; animation: none !important; scroll-behavior: auto !important; }\n}\n\n",HTML="<div id=\"music-pitch-desk\" class=\"mpd-root\" data-app=\"music-pitch-desk\">\n  <noscript>\n    <p><strong>Music Pitch Desk needs JavaScript.</strong> It is a drafting desk for release copy: you enter track facts once (title, artist, genre, a short sound description, mood, instruments, listening context), choose destinations such as YouTube, a store page, a Spotify pitch, Insight Timer or an email newsletter, and it drafts editable text for each. It works entirely in your browser and never submits anything. Turn JavaScript on to use it.</p>\n  </noscript>\n  <p class=\"mpd-loading\">Loading Music Pitch Desk\u2026</p>\n</div>",ran=0;
function run(){

/* Music Pitch Desk: configuration (chips, platform rules, destinations, templates).
 * Edit this file to change wording, chips or limits. No executable template code:
 * templates are plain strings using {{token}} and [[optional section]] syntax
 * (see docs/TEMPLATES.md). */
(function (root) {
  'use strict';
  var MPD = root.MPD || (root.MPD = {});

  var CHECKED = '2026-11-18';

  MPD.config = {
    appName: 'Music Pitch Desk',
    schema: 'music-pitch-desk',
    schemaVersion: 1,
    storageKey: 'musicPitchDesk.v1',
    maxImportBytes: 5 * 1024 * 1024,
    maxFieldChars: 20000,
    countingModel: 'Unicode code points (what most browsers show for plain text). Platforms may count differently, for example emoji or line breaks.',

    // ---------- Chips ----------
    chipGroups: [
      { id: 'genres', label: 'Genre / style', hint: 'The first one you pick is treated as the primary genre.',
        options: ['Ambient', 'Electronic', 'House', 'Techno', 'Drum & bass', 'Downtempo', 'Lo-fi', 'Hip-hop', 'R&B', 'Soul', 'Pop', 'Indie', 'Rock', 'Metal', 'Punk', 'Folk', 'Acoustic', 'Singer-songwriter', 'Country', 'Jazz', 'Classical', 'Neoclassical', 'Cinematic', 'Soundtrack', 'Experimental', 'Drone', 'Synthwave', 'Afrobeats', 'Latin', 'World'] },
      { id: 'moods', label: 'Mood', hint: 'How it feels. Not a health effect.',
        options: ['Calm', 'Spacious', 'Dreamy', 'Uplifting', 'Hopeful', 'Melancholic', 'Reflective', 'Nostalgic', 'Intimate', 'Warm', 'Dark', 'Tense', 'Hypnotic', 'Euphoric', 'Playful', 'Romantic', 'Gritty', 'Defiant'] },
      { id: 'instruments', label: 'Instruments & sources', hint: 'What you actually hear.',
        options: ['Synth pads', 'Drones', 'Piano', 'Acoustic guitar', 'Electric guitar', 'Bass', 'Drums', 'Drum machine', '808s', 'Percussion', 'Strings', 'Brass', 'Saxophone', 'Flute', 'Organ', 'Lead vocals', 'Backing vocals', 'Chimes', 'Bells', 'Modular synth', 'Sampler', 'Field recordings'] },
      { id: 'textures', label: 'Texture', hint: 'Surface and space of the sound.',
        options: ['Airy', 'Lush', 'Sparse', 'Layered', 'Minimal', 'Glassy', 'Granular', 'Tape-saturated', 'Distorted', 'White noise', 'Water sounds', 'Vinyl crackle', 'Reverb-heavy', 'Dry and close'] },
      { id: 'energy', label: 'Energy', hint: 'Pick one or two.',
        options: ['Very low', 'Low', 'Medium', 'High', 'Very high', 'Slow build', 'Steady'] },
      { id: 'contexts', label: 'Listening context', hint: 'Where people might play it. Not a promise of an outcome.',
        options: ['Sleep', 'Rest', 'Focus', 'Study', 'Reading', 'Meditation', 'Yoga', 'Workout', 'Running', 'Driving', 'Late night', 'Dancing', 'Party', 'Video backgrounds', 'Podcast beds'] },
      { id: 'cta', label: 'Call to action', hint: 'Used once, where the output allows it.',
        options: ['Listen now', 'Pre-save', 'Add it to your playlist', 'Follow for more', 'Subscribe', 'Watch the video', 'Share it with a friend', 'Buy or download'] },
      { id: 'formats', label: 'Formats actually available', hint: 'Only pick formats you really offer. Used in store copy.',
        options: ['WAV', 'MP3', 'FLAC', 'Stems', 'Vinyl', 'CD', 'Cassette'] }
    ],

    // Words that suggest a chip when found in imported prose (always shown as suggestions, never auto-applied).
    chipSynonyms: {
      'Synth pads': ['pads', 'pad layers', 'floating pads'],
      'Drones': ['drone', 'drones'],
      'Water sounds': ['water foley', 'water movement', 'water noise', 'soft water'],
      'Video backgrounds': ['video editing', 'edit timelines', 'creator timelines', 'visual edits'],
      'Rest': ['quiet rest'],
      'Very low': ['low pace']
    },

    // ---------- Platform rules (researched; see docs/PLATFORM-RULES.md) ----------
    // kind: 'hard' = platform maximum stated in official help; 'guideline' = official recommendation;
    // 'preference' = editable suggestion, not a platform rule; 'unknown' = no official number found.
    rules: {
      'yt-title': { max: 100, kind: 'hard', label: 'YouTube title max (official help)',
        source: 'https://support.google.com/youtube/answer/57404', checked: CHECKED,
        scope: 'Video title field. Titles cannot contain invalid characters such as < or >.' },
      'yt-desc': { max: 5000, kind: 'hard', label: 'YouTube description max (official help; whole description)',
        source: 'https://support.google.com/youtube/answer/12948449', checked: CHECKED,
        scope: 'Applies to the full description. This output is only the opener, so leave room for the rest.' },
      'spotify-pitch': { max: null, kind: 'unknown', label: 'Limit not stated in Spotify help',
        source: 'https://support.spotify.com/us/artists/article/pitching-music-to-playlist-editors/', checked: CHECKED,
        scope: 'Check the live pitch form. Pitch at least 7 days before release, one unreleased song at a time; compilations and songs where you are a featured artist cannot be pitched. A pitch is not a guarantee of playlisting or of eligibility.' },
      'insight-desc': { min: 200, max: 1000, kind: 'guideline', label: 'Insight Timer guideline: 200 to 1000 characters',
        source: 'https://insight-timer.freshdesk.com/support/solutions/articles/67000664986-best-practices-for-content', checked: CHECKED,
        scope: 'Paragraph form, no emojis or special characters, no links, contact details or promotion. Under 200 characters is a listed rejection reason (article 67000664575).' },
      'meta': { max: 155, kind: 'preference', label: 'Suggested length (editable). Google sets no fixed limit',
        source: 'https://developers.google.com/search/docs/appearance/snippet', checked: CHECKED,
        scope: 'Google truncates snippets as needed and may not use your description at all.' },
      'email-subject': { max: 60, kind: 'preference', label: 'Suggested length (editable). Email apps vary', source: '', checked: CHECKED, scope: 'No universal limit.' },
      'email-preview': { max: 90, kind: 'preference', label: 'Suggested length (editable). Email apps vary', source: '', checked: CHECKED, scope: 'No universal limit.' },
      'canonical-title': { max: null, kind: 'unknown', label: 'Distributor title rules vary',
        source: '', checked: CHECKED, scope: 'Use the exact release title. Do not add SEO phrases, moods or frequencies to distributor titles.' }
    },

    // ---------- Outputs (built-in) ----------
    // required: facts needed before an output counts as ready to copy.
    // variants: chosen deterministically from the seed among those whose `when` facts are present.
    outputs: [
      { id: 'canonical-title', label: 'Release title (metadata)', family: 'Canonical track title', purpose: 'The exact title for distributors and stores. Not an SEO headline.',
        required: ['title'], variants: [{ text: '{{title}}' }] },

      { id: 'subheading', label: 'Marketing subheading', family: 'Marketing subheading', purpose: 'A short line under the title on a page or video card.',
        required: ['genre'],
        variants: [
          { when: ['moods'], text: '{{Mood}} {{genre}}[[ with {{instruments2}}]]' },
          { when: ['energy'], text: '{{Genre}}[[, {{energy}} energy]][[ · {{instruments2}}]]' },
          { text: '{{Genre}}[[ with {{instruments2}}]]' }
        ] },

      { id: 'tags', label: 'Keyword / tag cluster', family: 'Keyword cluster (research aid)', purpose: 'A research list for tags or search. Not proof of demand. Not used in prose.',
        required: ['genre'], variants: [{ text: '{{tagList}}' }] },

      { id: 'yt-title', label: 'YouTube headline', family: 'YouTube headline', purpose: 'Video title. May differ from the release title, but must not replace it on DSPs.',
        required: ['title', 'genre'],
        variants: [
          { when: ['headline'], text: '{{headline}} | {{title}}[[ · {{Genre}}]]' },
          { unless: ['headline'], when: ['artist'], text: '{{artist}} - {{title}}[[ | {{Mood}} {{genre}}]]' },
          { unless: ['headline', 'artist'], text: '{{title}}[[ | {{Mood}} {{genre}}]][[ with {{instrument1}}]]' }
        ] },

      { id: 'yt-desc', label: 'YouTube description opener', family: 'YouTube description opener', purpose: 'The first lines of the description, shown before "more".',
        required: ['title', 'genre', 'sound'],
        variants: [
          { text: '{{title}}[[ by {{artist}}]] is {{aDescriptor}} track. {{sound}}[[ {{instrumentsExtraSentence}}]][[ {{frequencySentence}}]][[std: {{ForContext}}.]]\n\n[[{{ctaLine}}]]' },
          { text: '{{aDescriptorCap}} track[[ from {{artist}}]]: {{title}}. {{sound}}[[ {{instrumentsExtraSentence}}]][[ {{frequencySentence}}]][[std: {{ForContext}}.]]\n\n[[{{ctaLine}}]]' }
        ] },

      { id: 'meta', label: 'Web meta description', family: 'Web meta description', purpose: 'Search snippet for the track page.',
        required: ['title', 'genre'],
        variants: [
          { text: '{{title}}[[ by {{artist}}]]: {{aDescriptor}} track[[ with {{instruments3}}]].[[ {{ForContext}}.]]' },
          { text: '{{aDescriptorCap}} track[[ with {{instruments3}}]][[ by {{artist}}]]: {{title}}.[[ {{ForContext}}.]]' }
        ] },

      { id: 'thumb', label: 'Thumbnail / art-direction brief', family: 'Thumbnail brief (text only)', purpose: 'A brief for whoever makes the artwork. Visual only: it says nothing about the sound.',
        required: ['scene'],
        variants: [{ text: 'Artwork brief for {{title}}.\nScene: {{scene}}[[\nMood to match: {{moods}}.]][[\nHeadline text, if any: {{headline}}.]]\nKeep on-image text minimal and readable at small sizes. The scene is a visual choice and does not describe the sound.' }] },

      { id: 'two-sentence', label: 'Two-sentence description', family: 'Two-sentence track description', purpose: 'A compact description for cards, catalogues and social posts.',
        required: ['title', 'genre', 'sound'],
        variants: [
          { when: ['contexts'], text: '{{title}} is {{aDescriptor}} track[[ by {{artist}}]][[ built from {{instruments}}]]. {{ForContext}}.' },
          { unless: ['contexts'], text: '{{title}} is {{aDescriptor}} track[[ by {{artist}}]]. {{sound}}' }
        ] },

      { id: 'store-ext', label: 'Extended store description', family: 'Extended store description', purpose: 'Longer product or release page copy. Plain text, plus a safe HTML version.',
        required: ['title', 'artist', 'genre', 'sound'], html: true,
        variants: [{ text: '{{title}} is {{aDescriptor}} track[[ by {{artist}}]]. {{sound}}\n\n[[std: {{story}}]]\n\n[[{{instrumentsExtraSentence}}]][[ {{texturesExtraSentence}}]][[ {{frequencySentence}}]]\n\n[[{{ForContext}}.]][[ext: [[ {{details}}.]]]][[ext: [[ Credits: {{credits}}.]]]]\n\n[[Available as {{formats}}.]][[ {{rights}}]]\n\n[[{{ctaLine}}]]' }] },

      { id: 'spotify-pitch', label: 'Spotify editorial pitch draft', family: 'Spotify editorial pitch', purpose: 'Text for the pitch form in Spotify for Artists. You submit it yourself.',
        required: ['title', 'genre', 'sound'],
        variants: [{ text: '{{aDescriptorCap}} track. {{sound}}[[ {{instrumentsExtraSentence}}]][[ {{story}}]][[ {{frequencySentence}}]][[ Energy: {{energy}}.]][[ Reference points: {{references}}.]][[ {{ForContext}}.]][[ Release date: {{releaseDate}}.]]' }] },

      { id: 'insight-desc', label: 'Insight Timer description draft', family: 'Insight Timer description', purpose: 'Track description in paragraph form. No links or promotion.',
        required: ['title', 'genre', 'sound'],
        variants: [{ text: '{{title}} is {{aDescriptor}} track. {{sound}}[[ {{instrumentsExtraSentence}}]][[ {{frequencySentence}}]][[ {{story}}]][[ {{ForContext}}.]]' }] },

      { id: 'email-subject', label: 'Email subject', family: 'Email newsletter', purpose: 'Subject line for your list.',
        required: ['title'],
        variants: [
          { when: ['releaseDate'], text: '{{title}}[[ from {{artist}}]] arrives {{releaseDate}}' },
          { unless: ['releaseDate'], text: 'New music[[ from {{artist}}]]: {{title}}' }
        ] },

      { id: 'email-preview', label: 'Email preview text', family: 'Email newsletter', purpose: 'The grey line after the subject in most inboxes.',
        required: ['genre'],
        variants: [{ text: '{{aDescriptorCap}} track[[ with {{instruments2}}]].' }] },

      { id: 'email-intro', label: 'Email newsletter intro', family: 'Email newsletter', purpose: 'The opening paragraph of the email.',
        required: ['title', 'genre', 'sound'],
        variants: [{ text: '{{title}} is {{aDescriptor}} track[[ by {{artist}}]][[, out {{releaseDate}}]]. {{sound}}[[ {{story}}]]\n\n[[{{ctaLine}}]]' }] }
    ],

    destinations: [
      { id: 'metadata', name: 'Release metadata', note: 'The exact title for your distributor. Kept separate from promotional headlines.', outputs: ['canonical-title'] },
      { id: 'youtube', name: 'YouTube', note: 'Headline, description opener, thumbnail brief and a research tag list.', outputs: ['yt-title', 'yt-desc', 'thumb', 'tags'] },
      { id: 'web', name: 'Website & store', note: 'Subheading, meta description, short and long descriptions.', outputs: ['subheading', 'meta', 'two-sentence', 'store-ext'] },
      { id: 'spotify', name: 'Spotify for Artists pitch', note: 'Draft text only. Eligibility and timing rules still apply.', outputs: ['spotify-pitch'] },
      { id: 'insight', name: 'Insight Timer', note: 'Description in paragraph form, no links or promotion.', outputs: ['insight-desc'] },
      { id: 'email', name: 'Email newsletter', note: 'Subject, preview text and intro.', outputs: ['email-subject', 'email-preview', 'email-intro'] }
    ],
    defaultDestinations: ['metadata', 'youtube', 'web'],

    // Plain-language names for required facts and where to fill them.
    factLabels: {
      title: { label: 'track title', stage: 'facts', field: 'title' },
      artist: { label: 'artist / project name', stage: 'facts', field: 'profile.displayName' },
      genre: { label: 'primary genre', stage: 'sound', field: 'add-genres' },
      sound: { label: 'short sound description', stage: 'sound', field: 'soundSummary' },
      scene: { label: 'artwork scene', stage: 'sound', field: 'artworkScene' },
      moods: { label: 'mood', stage: 'sound', field: 'add-moods' },
      contexts: { label: 'listening context', stage: 'sound', field: 'add-contexts' },
      releaseDate: { label: 'release date', stage: 'facts', field: 'releaseDate' }
    },

    // Placeholders available to custom templates (shown in the placeholder picker).
    placeholders: [
      ['title', 'Track title'], ['artist', 'Artist / project name'], ['headline', 'Marketing headline'], ['release', 'Release / project name'],
      ['releaseType', 'Release type'], ['genre', 'Primary genre (lower case)'], ['Genre', 'Primary genre (as typed)'], ['genres', 'All genres'],
      ['moods', 'Moods'], ['Mood', 'First mood'], ['aDescriptor', '"a calm ambient" style descriptor'], ['aDescriptorCap', 'Same, capitalised'],
      ['instruments', 'Instruments'], ['instruments2', 'First two instruments'], ['textures', 'Textures'], ['instrumentsExtraSentence', 'Instruments not already in the sound description'], ['texturesExtraSentence', 'Textures not already in the sound description'], ['energy', 'Energy'],
      ['contexts', 'Listening contexts'], ['ForContext', 'Context phrase, e.g. "Made for sleep and focus"'], ['sound', 'Sound description'],
      ['story', 'Story / inspiration'], ['frequencySentence', 'Frequency note, as written'], ['details', 'Tempo · key · length'],
      ['credits', 'Collaborators and roles'], ['references', 'Similar-artist references (only if confirmed)'], ['releaseDate', 'Release date'],
      ['formats', 'Formats available'], ['rights', 'Licensing terms, as written'], ['ctaLine', 'Call to action with link'], ['link', 'Best link'],
      ['bio', 'Artist bio'], ['label', 'Label'], ['scene', 'Artwork scene'], ['Maker', 'I / We / artist name (voice setting)']
    ],

    // Seed CSV headers (wide format) -> output ids.
    seedHeaders: ['Track Name', 'Marketing Sub-Heading', 'Target Tags (Cluster)', 'YouTube / Streaming Title', 'YouTube Description Opener', 'Web Meta Description', 'Thumbnail Idea', 'Two-Sentence Track Description', 'Extended Store Description', 'Spotify Editorial Pitch', 'Insight Timer Description', 'Email Newsletter Intro'],
    seedMap: {
      'Marketing Sub-Heading': 'subheading', 'Target Tags (Cluster)': 'tags', 'YouTube / Streaming Title': 'yt-title',
      'YouTube Description Opener': 'yt-desc', 'Web Meta Description': 'meta', 'Thumbnail Idea': 'thumb',
      'Two-Sentence Track Description': 'two-sentence', 'Extended Store Description': 'store-ext',
      'Spotify Editorial Pitch': 'spotify-pitch', 'Insight Timer Description': 'insight-desc', 'Email Newsletter Intro': 'email-intro'
    },

    // Claim patterns. Imported or edited text matching these needs a fact or explicit confirmation.
    claimPatterns: [
      { kind: 'license', label: 'Licensing / royalty-free', risk: 'high', re: '\\broyalty[\\s-]?free\\b|\\bcopyright[\\s-]?free\\b|\\bcommercial (?:use|projects?)\\b|\\bno recurring fees?\\b|\\bcontent id\\b|\\blicen[cs]ed? for\\b' },
      { kind: 'format', label: 'File format / downloads', risk: 'high', re: '\\b(?:wav|mp3|flac|aiff)\\b|\\bstems\\b|\\bdownloads?\\b|\\b24[\\s-]?bit\\b' },
      { kind: 'access', label: 'Access or exclusivity term', risk: 'high', re: '\\blifetime access\\b|\\bunlimited (?:use|downloads?|access)\\b|\\bexclusive(?:ly)?\\b' },
      { kind: 'quality', label: 'Production credential', risk: 'high', re: '\\bprofessionally mastered\\b|\\bstudio[\\s-]quality\\b|\\bmastered (?:by|at)\\b|\\baward[\\s-]?winning\\b|\\bgrammy\\b' },
      { kind: 'health', label: 'Health or medical outcome', risk: 'high', re: '\\bheal(?:s|ing|ed)?\\b|\\bcures?\\b|\\btreats?\\b|\\btherap(?:y|eutic)\\b|\\bmedical\\b|\\bclinical(?:ly)?\\b|\\banxiety relief\\b|\\bpain relief\\b|\\binsomnia\\b|\\bdna\\b|\\bdetox' },
      { kind: 'setting', label: 'Therapy-setting wording', risk: 'info', re: '\\btreatment rooms?\\b|\\bbodywork\\b|\\bclient sessions?\\b|\\bwellness\\b' },
      { kind: 'comparison', label: 'Similar-artist reference', risk: 'medium', re: '\\b(?:fans|listeners) of\\b|\\bsounds? like\\b|\\bin the vein of\\b|\\bsimilar to\\b' },
      { kind: 'stats', label: 'Audience, placement or results claim', risk: 'medium', re: '\\bpositioned for\\b|\\btraffic\\b|\\bstreams\\b|\\bmillions?\\b|\\bchart(?:ed|ing|s)?\\b|\\bplaylist placement\\b|\\bfeatured on\\b|\\bguarantee' },
      { kind: 'frequency', label: 'Frequency statement', risk: 'medium', re: '\\b\\d{2,4}(?:\\.\\d+)?\\s?hz\\b' },
      { kind: 'tone', label: 'Pure / constant tone wording', risk: 'medium', re: '\\b(?:pure|constant|continuous|fixed|sustained)(?: pure)? (?:sine )?tones?\\b' }
    ]
  };
})(typeof window !== 'undefined' ? window : this);

/* Music Pitch Desk: core logic. Pure functions, no DOM. Runs in browsers and in JavaScriptCore for tests.
 * Drafting here is deterministic template assembly from your facts. It is not AI. */
(function (root) {
  'use strict';
  var MPD = root.MPD || (root.MPD = {});
  var C = MPD.config;
  var core = MPD.core = {};

  // ---------- small helpers ----------
  var idCounter = 0;
  function uid(prefix) {
    idCounter += 1;
    return (prefix || 'id') + '_' + Date.now().toString(36) + idCounter.toString(36) + Math.floor(Math.random() * 1e6).toString(36);
  }
  function str(v) { return v == null ? '' : String(v); }
  function clip(v) { var s = str(v); return s.length > C.maxFieldChars ? s.slice(0, C.maxFieldChars) : s; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function strArr(v) { return arr(v).map(function (x) { return clip(x).trim(); }).filter(Boolean); }
  function hash(s) { var h = 5381; s = str(s); for (var i = 0; i < s.length; i++) { h = ((h << 5) + h + s.charCodeAt(i)) | 0; } return (h >>> 0).toString(36); }
  function cpLength(s) { return Array.from(str(s)).length; }
  function dedupe(list) {
    var seen = {}; var out = [];
    list.forEach(function (x) { var k = str(x).trim().toLowerCase(); if (k && !seen[k]) { seen[k] = 1; out.push(str(x).trim()); } });
    return out;
  }
  // Lower-case a chip for use mid-sentence only if it is plain sentence case ("Synth pads" -> "synth pads", "R&B" stays).
  function lcChip(s) { s = str(s).trim(); return /^[A-Z][^A-Z]*$/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s; }
  function capFirst(s) { s = str(s); return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
  function listJoin(items) {
    items = items.filter(Boolean);
    if (items.length <= 1) return items.join('');
    if (items.length === 2) return items[0] + ' and ' + items[1];
    return items.slice(0, -1).join(', ') + ' and ' + items[items.length - 1];
  }
  function sentence(s) {
    s = str(s).trim().replace(/\s+/g, ' ');
    if (!s) return '';
    s = capFirst(s);
    return /[.!?…"')\]]$/.test(s) ? s : s + '.';
  }
  function article(word) { return /^[aeiou]/i.test(word) && !/^(uni|eu|one|use)/i.test(word) ? 'an' : 'a'; }
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function formatDate(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str(iso).trim());
    if (!m) return str(iso).trim();
    var mi = parseInt(m[2], 10) - 1; if (mi < 0 || mi > 11) return str(iso).trim();
    return MONTHS[mi] + ' ' + parseInt(m[3], 10) + ', ' + m[1];
  }
  core.util = { uid: uid, hash: hash, cpLength: cpLength, dedupe: dedupe, lcChip: lcChip, listJoin: listJoin, sentence: sentence, formatDate: formatDate, capFirst: capFirst };

  // ---------- URLs, file names ----------
  core.safeURL = function (u) {
    u = str(u).trim();
    if (!u || u.length > 2000) return '';
    if (!/^https?:\/\/[a-z0-9.-]+\.[a-z]{2,}(?::\d{1,5})?(?:[\/?#][^\s<>"'`]*)?$/i.test(u)) return '';
    return u;
  };
  core.slugify = function (s) {
    s = str(s).normalize ? str(s).normalize('NFKD') : str(s);
    s = s.replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40).replace(/-+$/, '');
    return s || 'untitled';
  };
  core.fileName = function (base, kind, ext, date) {
    var d = date || new Date();
    var ds = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
    return 'music-pitch-desk_' + core.slugify(base) + '_' + kind + '_' + ds + '.' + ext;
  };

  // ---------- CSV ----------
  core.parseCSV = function (text, opts) {
    if (typeof text !== 'string') throw new Error('CSV input must be text.');
    var max = (opts && opts.maxBytes) || C.maxImportBytes;
    if (text.length > max) throw new Error('File is too large (over ' + Math.round(max / 1024) + ' KB).');
    text = text.replace(/^﻿/, '');
    var rows = [], row = [], field = '', i = 0, q = false, n = text.length, c;
    while (i < n) {
      c = text[i];
      if (q) {
        if (c === '"') { if (text[i + 1] === '"') { field += '"'; i += 2; continue; } q = false; i++; continue; }
        field += c; i++; continue;
      }
      if (c === '"' && field === '') { q = true; i++; continue; }
      if (c === ',') { row.push(field); field = ''; i++; continue; }
      if (c === '\r' || c === '\n') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(field); rows.push(row); row = []; field = ''; i++; continue; }
      field += c; i++;
    }
    if (q) throw new Error('The CSV has an unclosed quoted field.');
    if (field !== '' || row.length) { row.push(field); rows.push(row); }
    return rows.filter(function (r) { return !(r.length === 1 && r[0] === ''); })
      .map(function (r) { return r.map(function (f) { return f.replace(/\r\n?/g, '\n'); }); });
  };
  var FORMULA = /^[=+\-@\t\r＝＋－＠]/;
  core.csvCell = function (v, protect) {
    var s = str(v);
    if (protect && FORMULA.test(s)) s = "'" + s;
    if (/[",\r\n]/.test(s) || /^\s|\s$/.test(s)) s = '"' + s.replace(/"/g, '""') + '"';
    return s;
  };
  core.toCSV = function (rows, protect) {
    return rows.map(function (r) { return r.map(function (c) { return core.csvCell(c, protect); }).join(','); }).join('\r\n') + '\r\n';
  };

  // ---------- HTML handling (imported text is never trusted or executed) ----------
  function decodeEntities(s) {
    var named = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', mdash: '—', ndash: '–', hellip: '…', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“' };
    return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, function (m, e) {
      if (e[0] === '#') {
        var cp = e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
        return cp > 0 && cp < 0x110000 ? String.fromCodePoint(cp) : '';
      }
      return Object.prototype.hasOwnProperty.call(named, e.toLowerCase()) ? named[e.toLowerCase()] : m;
    });
  }
  core.looksLikeHTML = function (s) { return /<\/?(p|br|div|span|strong|em|b|i|ul|ol|li|a|h[1-6]|script|style|img|iframe)\b[^>]*>/i.test(str(s)); };
  core.htmlToText = function (html) {
    var s = str(html);
    s = s.replace(/<(script|style|iframe|object|embed|template|noscript|svg|math)\b[\s\S]*?<\/\1\s*>/gi, '');
    s = s.replace(/<(script|style|iframe|object|embed|template|noscript|svg|math)\b[\s\S]*$/gi, '');
    s = s.replace(/<!--[\s\S]*?-->/g, '');
    s = s.replace(/<br\s*\/?>/gi, '\n');
    s = s.replace(/<li\b[^>]*>/gi, '\n• ');
    s = s.replace(/<\/(p|div|li|h[1-6]|ul|ol|blockquote|section)\s*>/gi, '\n\n');
    s = s.replace(/<\/?[a-z][^>]*>/gi, '');
    s = decodeEntities(s).replace(/\r\n?/g, '\n');
    s = s.split('\n').map(function (l) { return l.replace(/[ \t]+/g, ' ').trim(); }).join('\n');
    return s.replace(/\n{3,}/g, '\n\n').trim();
  };
  core.escapeHTML = function (s) { return str(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); };
  // HTML variant is built only from plain text, so the only tags are <p>, <br>, <ul>, <li>. Links stay plain text.
  core.textToHTML = function (text) {
    return str(text).trim().split(/\n{2,}/).filter(function (p) { return p.trim(); }).map(function (p) {
      var lines = p.split('\n');
      if (lines.every(function (l) { return /^•\s/.test(l); })) {
        return '<ul>' + lines.map(function (l) { return '<li>' + core.escapeHTML(l.replace(/^•\s*/, '')) + '</li>'; }).join('') + '</ul>';
      }
      return '<p>' + lines.map(core.escapeHTML).join('<br>') + '</p>';
    }).join('\n');
  };
  core.isAllowlistedHTML = function (html) {
    var ok = true;
    str(html).replace(/<\/?([a-z0-9]+)([^>]*)>/gi, function (m, tag, attrs) {
      if (['p', 'br', 'strong', 'em', 'ul', 'ol', 'li'].indexOf(tag.toLowerCase()) < 0 || attrs.replace(/\s*\/?\s*$/, '').trim()) ok = false;
      return m;
    });
    return ok;
  };

  // ---------- State model ----------
  core.blankFacts = function () {
    return {
      title: '', titleStatus: 'final', headline: '', releaseName: '', releaseType: 'single',
      releaseDate: '', releaseStatus: 'upcoming', timezone: '', duration: '',
      genres: [], moods: [], instruments: [], textures: [], energy: [], contexts: [], cta: [], formats: [],
      soundSummary: '', story: '', vocal: '', language: '', tempo: '', key: '', frequencyNote: '',
      artworkScene: '', references: [], referencesConfirmed: false, keywords: [],
      collaborators: '', rights: '', links: { presave: '', listen: '', store: '' }, isrc: '', upc: ''
    };
  };
  core.newProfile = function (name) {
    return { id: uid('prof'), displayName: str(name), kind: 'solo', bio: '', label: '', artistLink: '', createdAt: new Date().toISOString() };
  };
  core.newTrack = function () {
    return { id: uid('trk'), facts: core.blankFacts(), factsRev: 0, fieldRevs: {}, outputs: {}, destinations: C.defaultDestinations.slice(),
      claimsReview: [], titleReview: null, suggestions: [], source: { kind: 'blank', importedAt: null, file: '' }, updatedAt: new Date().toISOString() };
  };
  core.newProject = function (profileId) {
    var t = core.newTrack();
    return { id: uid('proj'), profileId: profileId, name: '', tracks: [t], activeTrackId: t.id, createdAt: new Date().toISOString() };
  };
  core.newState = function () {
    var p = core.newProfile('');
    var proj = core.newProject(p.id);
    return {
      schema: C.schema, version: C.schemaVersion,
      profiles: [p], projects: [proj], activeProjectId: proj.id,
      customChips: {}, presets: [], customDestinations: [], customOutputs: [],
      settings: { tone: 'warm', person: 'third', length: 'standard', seed: 1, protectFormulas: true, limitOverrides: {} },
      meta: { lastExportAt: null, createdAt: new Date().toISOString() }
    };
  };
  core.activeProject = function (state) {
    return state.projects.filter(function (p) { return p.id === state.activeProjectId; })[0] || state.projects[0] || null;
  };
  core.activeTrack = function (state) {
    var p = core.activeProject(state); if (!p) return null;
    return p.tracks.filter(function (t) { return t.id === p.activeTrackId; })[0] || p.tracks[0] || null;
  };
  core.profileFor = function (state, project) {
    return state.profiles.filter(function (x) { return x.id === (project && project.profileId); })[0] || null;
  };
  core.projectLabel = function (project) {
    var t = project.tracks[0];
    return (project.name || (t && t.facts.title) || 'Untitled track');
  };

  // Record a fact change: bumps the revision so drafts built from older facts show as stale.
  core.setFact = function (track, key, value) {
    var f = track.facts;
    if (key.indexOf('links.') === 0) f.links[key.slice(6)] = clip(value);
    else if (Array.isArray(f[key])) f[key] = strArr(value);
    else if (typeof f[key] === 'boolean') f[key] = !!value;
    else f[key] = clip(value);
    track.factsRev += 1;
    track.fieldRevs[key] = track.factsRev;
    track.updatedAt = new Date().toISOString();
  };

  // ---------- Destinations & outputs ----------
  core.outputDef = function (state, id) {
    var b = C.outputs.filter(function (o) { return o.id === id; })[0];
    if (b) return b;
    return arr(state && state.customOutputs).filter(function (o) { return o.id === id; })[0] || null;
  };
  core.allDestinations = function (state) {
    return C.destinations.map(function (d) { return Object.assign({ builtIn: true }, d); })
      .concat(arr(state.customDestinations).map(function (d) { return Object.assign({ builtIn: false }, d); }));
  };
  core.selectedOutputIds = function (state, track) {
    var ids = [];
    core.allDestinations(state).forEach(function (d) {
      if (track.destinations.indexOf(d.id) >= 0) d.outputs.forEach(function (o) { if (ids.indexOf(o) < 0 && core.outputDef(state, o)) ids.push(o); });
    });
    return ids;
  };
  core.destinationOf = function (state, outputId) {
    return core.allDestinations(state).filter(function (d) { return d.outputs.indexOf(outputId) >= 0; })[0] || null;
  };
  core.ruleFor = function (state, outputId) {
    var def = core.outputDef(state, outputId);
    var override = state.settings.limitOverrides && state.settings.limitOverrides[outputId];
    var base = C.rules[outputId] || (def && def.limit ? { max: def.limit, kind: 'user', label: 'Your limit (not an official platform rule)', source: '' } : { max: null, kind: 'unknown', label: 'No limit set. Unknown, not unlimited.', source: '' });
    if (override && override.max > 0) {
      return Object.assign({}, base, { max: override.max, kind: base.kind === 'hard' ? 'hard-user' : 'user', userMax: override.max,
        label: base.kind === 'hard' ? 'Your stricter limit (official max is ' + base.max + ')' : 'Your limit (not an official platform rule)' });
    }
    return base;
  };

  // ---------- Context (facts -> tokens) ----------
  var TONE_CONTEXT = { warm: 'Made for ', plain: 'Suited to ', concise: 'For ', descriptive: 'It sits naturally in ' };
  var CTA_LINK = { 'Pre-save': 'presave', 'Buy or download': 'store' };
  // Calls to action that make no sense without a link are left out when no valid link exists.
  var LINK_CTAS = ['Listen now', 'Pre-save', 'Add it to your playlist', 'Watch the video', 'Buy or download'];
  core.buildContext = function (track, profile, settings) {
    var f = track.facts; settings = settings || {};
    var ctx = {};
    var artist = str(profile && profile.displayName).trim();
    var genres = dedupe(f.genres);
    var lowerGenres = genres.map(function (g) { return g.toLowerCase(); });
    var moods = dedupe(f.moods).filter(function (m) { return lowerGenres.indexOf(m.toLowerCase()) < 0; });
    var lowerMoods = moods.map(function (m) { return m.toLowerCase(); });
    var instruments = dedupe(f.instruments).map(lcChip);
    var textures = dedupe(f.textures).filter(function (t) { return lowerMoods.indexOf(t.toLowerCase()) < 0; }).map(lcChip);
    var contexts = dedupe(f.contexts).map(lcChip);
    ctx.title = str(f.title).trim();
    ctx.artist = artist;
    ctx.headline = str(f.headline).trim();
    ctx.release = str(f.releaseName).trim();
    ctx.releaseType = f.releaseName ? str(f.releaseType) : '';
    ctx.Genre = genres[0] || '';
    ctx.genre = lcChip(genres[0] || '');
    ctx.genres = listJoin(genres.map(lcChip));
    ctx.moods = listJoin(moods.map(lcChip));
    ctx.Mood = moods[0] || '';
    var descParts = [];
    if (moods.length) descParts.push(moods.slice(0, 2).map(lcChip).join(', '));
    if (ctx.genre) descParts.push(ctx.genre);
    if (f.vocal === 'instrumental' && ctx.genre.toLowerCase().indexOf('instrumental') < 0) descParts.push('instrumental');
    var descriptor = ctx.genre ? descParts.join(' ') : '';
    ctx.aDescriptor = descriptor ? article(descriptor) + ' ' + descriptor : '';
    ctx.aDescriptorCap = capFirst(ctx.aDescriptor);
    ctx.instruments = listJoin(instruments);
    ctx.instruments2 = listJoin(instruments.slice(0, 2));
    ctx.instruments3 = listJoin(instruments.slice(0, 3));
    ctx.instrument1 = instruments[0] || '';
    ctx.textures = listJoin(textures);
    ctx.energy = listJoin(dedupe(f.energy).map(function (e) { return e.toLowerCase(); }));
    ctx.contexts = listJoin(contexts);
    ctx.ForContext = contexts.length ? (TONE_CONTEXT[settings.tone] || TONE_CONTEXT.warm) + listJoin(contexts) : '';
    ctx.sound = sentence(f.soundSummary);
    // Only mention instruments/textures the sound description does not already cover, to avoid repeating inputs.
    var soundLower = (str(f.soundSummary) + ' ' + str(f.story)).toLowerCase();
    function notInSound(item) {
      var words = item.toLowerCase().split(/[\s-]+/).filter(function (w) { return w.length > 2; });
      var last = (words[words.length - 1] || item.toLowerCase()).replace(/(es|s)$/, '');
      return soundLower.indexOf(last) < 0;
    }
    var instExtra = instruments.filter(notInSound);
    var texExtra = textures.filter(notInSound);
    ctx.instrumentsExtra = listJoin(instExtra);
    ctx.instrumentsExtraSentence = instExtra.length ? (soundLower.trim() ? 'Also in the mix: ' : 'Built from ') + listJoin(instExtra) + '.' : '';
    ctx.texturesExtraSentence = texExtra.length ? 'Textures: ' + listJoin(texExtra) + '.' : '';
    ctx.story = sentence(f.story);
    // Frequency notes are used exactly as written so qualifiers survive.
    ctx.frequencySentence = sentence(f.frequencyNote);
    var details = [];
    if (str(f.tempo).trim()) details.push('Tempo: ' + (/^\d+(\.\d+)?$/.test(str(f.tempo).trim()) ? str(f.tempo).trim() + ' BPM' : str(f.tempo).trim()));
    if (str(f.key).trim()) details.push('Key: ' + str(f.key).trim());
    if (str(f.duration).trim()) details.push('Length: ' + str(f.duration).trim());
    ctx.details = details.join(' · ');
    ctx.credits = str(f.collaborators).split('\n').map(function (l) { return l.trim(); }).filter(Boolean).join('; ');
    ctx.references = f.referencesConfirmed ? listJoin(dedupe(f.references)) : '';
    ctx.releaseDate = f.releaseDate ? formatDate(f.releaseDate) : '';
    ctx.formats = listJoin(dedupe(f.formats));
    ctx.rights = sentence(f.rights);
    var cta = dedupe(f.cta)[0] || '';
    var links = f.links || {};
    var preferred = CTA_LINK[cta];
    var link = (preferred && core.safeURL(links[preferred])) || core.safeURL(links.listen) || core.safeURL(links.presave) || core.safeURL(links.store) || '';
    ctx.link = link;
    ctx.cta = cta;
    ctx.ctaLine = cta ? (link ? cta + ': ' + link : (LINK_CTAS.indexOf(cta) >= 0 ? '' : sentence(cta))) : '';
    ctx.bio = str(profile && profile.bio).trim();
    ctx.label = str(profile && profile.label).trim();
    ctx.scene = sentence(f.artworkScene);
    ctx.Maker = settings.person === 'first' ? (profile && profile.kind === 'group' ? 'We' : 'I') : artist;
    var tagSource = dedupe([].concat(f.keywords, genres.map(lcChip), moods.slice(0, 2).map(function (m) { return lcChip(m) + ' ' + (ctx.genre || ''); }), instruments.slice(0, 4), contexts.slice(0, 3).map(function (c) { return /\s/.test(c) ? c : c + ' music'; })));
    ctx.tagList = tagSource.map(function (t) { return t.trim().toLowerCase(); }).filter(Boolean).join(', ');
    return ctx;
  };
  // Which context tokens count as "has this fact" for variant gating and required facts.
  core.factPresent = function (ctx, name) {
    var map = { genre: 'genre', sound: 'sound', scene: 'scene', moods: 'moods', contexts: 'contexts', releaseDate: 'releaseDate', artist: 'artist', title: 'title', headline: 'headline', energy: 'energy' };
    return !!ctx[map[name] || name];
  };

  // ---------- Template engine ----------
  // {{token}} inserts a value. [[ ... ]] is dropped if any token directly inside it is empty.
  // [[std: ...]] only for standard/extended length, [[ext: ...]] only extended, [[short: ...]] only short.
  function parseTemplate(t) {
    var i = 0;
    function nodes(stopAtClose) {
      var out = []; var buf = '';
      function flush() { if (buf) { out.push({ t: 'text', v: buf }); buf = ''; } }
      while (i < t.length) {
        if (t.substr(i, 2) === '{{') {
          var end = t.indexOf('}}', i + 2);
          if (end < 0) { buf += t.slice(i); i = t.length; break; }
          flush(); out.push({ t: 'var', name: t.slice(i + 2, end).trim() }); i = end + 2; continue;
        }
        if (t.substr(i, 2) === '[[') {
          flush(); i += 2;
          var gate = null; var gm = /^(std|ext|short):/.exec(t.slice(i, i + 7));
          if (gm) { gate = gm[1]; i += gm[0].length; }
          out.push({ t: 'sec', gate: gate, nodes: nodes(true) }); continue;
        }
        if (stopAtClose && t.substr(i, 2) === ']]') { i += 2; flush(); return out; }
        buf += t[i]; i++;
      }
      flush(); return out;
    }
    return nodes(false);
  }
  function gateOpen(gate, length) {
    if (!gate) return true;
    if (gate === 'std') return length !== 'short';
    if (gate === 'ext') return length === 'extended';
    if (gate === 'short') return length === 'short';
    return true;
  }
  core.renderTemplate = function (template, ctx, opts) {
    opts = opts || {};
    var used = {}; var missing = {}; var unknown = {};
    function evalNodes(list, inSection) {
      var s = ''; var ok = true;
      list.forEach(function (n) {
        if (n.t === 'text') s += n.v;
        else if (n.t === 'var') {
          if (!Object.prototype.hasOwnProperty.call(ctx, n.name)) { unknown[n.name] = 1; ok = false; return; }
          used[n.name] = 1;
          var v = str(ctx[n.name]);
          if (!v) { ok = false; if (!inSection) missing[n.name] = 1; }
          s += v;
        } else if (n.t === 'sec') {
          if (!gateOpen(n.gate, opts.length || 'standard')) return;
          var r = evalNodes(n.nodes, true);
          if (r.ok) s += r.s;
        }
      });
      return { s: s, ok: ok };
    }
    var res = evalNodes(parseTemplate(str(template)), false);
    return { text: core.tidy(res.s), used: Object.keys(used), missing: Object.keys(missing), unknown: Object.keys(unknown) };
  };
  core.tidy = function (s) {
    s = str(s).replace(/\r\n?/g, '\n');
    var paras = s.split(/\n{2,}/).map(function (p) {
      p = p.split('\n').map(function (l) {
        return l.replace(/[ \t]+/g, ' ').replace(/ +([,.;:!?])/g, '$1').replace(/([,;:])(?=[.!?])/g, '').replace(/(?<!\.)\.{2}(?!\.)/g, '.').replace(/\(\s*\)/g, '').trim()
          .replace(/^[,;:|·]\s*/, '').replace(/\s*[,;:|·]$/, '').trim();
      }).filter(Boolean).join('\n');
      return p ? capFirst(p) : '';
    }).filter(Boolean);
    return paras.join('\n\n');
  };

  core.pickVariant = function (def, ctx, seed) {
    var cands = arr(def.variants).filter(function (v) {
      return arr(v.when).every(function (w) { return core.factPresent(ctx, w); }) && !arr(v.unless).some(function (w) { return core.factPresent(ctx, w); });
    });
    if (!cands.length) cands = arr(def.variants).slice(0, 1);
    if (!cands.length) return null;
    var idx = parseInt(hash(def.id + ':' + seed), 36) % cands.length;
    return cands[idx];
  };

  core.missingFacts = function (state, def, ctx) {
    return arr(def.required).filter(function (r) { return !core.factPresent(ctx, r); });
  };

  // Produce a draft for one output. Returns { text, html, inputsHash, missing, unknown }.
  core.draft = function (state, track, outputId, profile) {
    var def = core.outputDef(state, outputId);
    if (!def) return null;
    var ctx = core.buildContext(track, profile, state.settings);
    var variant = def.template != null ? { text: def.template } : core.pickVariant(def, ctx, state.settings.seed);
    var r = core.renderTemplate(variant ? variant.text : '', ctx, { length: def.length || state.settings.length });
    var inputs = {}; r.used.forEach(function (k) { inputs[k] = ctx[k]; });
    var inputsHash = hash(JSON.stringify(inputs) + '|' + (variant ? variant.text : '') + '|' + state.settings.length);
    return { text: r.text, html: def.html || def.mode === 'html' ? core.textToHTML(r.text) : '', inputsHash: inputsHash, missing: core.missingFacts(state, def, ctx), unknown: r.unknown, ctx: ctx };
  };
  core.currentInputsHash = function (state, track, outputId, profile) {
    var d = core.draft(state, track, outputId, profile); return d ? d.inputsHash : '';
  };

  core.outputRecord = function (track, outputId) {
    if (!track.outputs[outputId]) track.outputs[outputId] = { text: '', generatedText: '', previousGeneratedText: '', previousUserText: '', origin: 'none', locked: false, inputsHash: '', genRev: 0, importedText: '' };
    return track.outputs[outputId];
  };
  core.isEdited = function (rec) { return !!rec && !!rec.text && rec.text !== rec.generatedText; };

  // Write a draft into a record. Caller decides whether replacing user text is allowed.
  core.applyDraft = function (track, outputId, d) {
    var rec = core.outputRecord(track, outputId);
    if (core.isEdited(rec)) rec.previousUserText = rec.text;
    rec.previousGeneratedText = rec.generatedText;
    rec.generatedText = d.text; rec.text = d.text; rec.inputsHash = d.inputsHash; rec.genRev = track.factsRev;
    if (rec.origin === 'none' || rec.origin === 'imported') rec.origin = 'generated';
    return rec;
  };

  // Draft many outputs. Never replaces locked, edited or imported text; those are reported back for preview.
  core.draftMany = function (state, track, outputIds, profile) {
    var res = { filled: [], kept: [], locked: [], unchanged: [] };
    outputIds.forEach(function (id) {
      var rec = core.outputRecord(track, id);
      var d = core.draft(state, track, id, profile); if (!d) return;
      if (rec.locked) { res.locked.push(id); return; }
      if (core.isEdited(rec)) { res.kept.push({ id: id, before: rec.text, after: d.text }); return; }
      if (rec.text === d.text && rec.inputsHash === d.inputsHash) { res.unchanged.push(id); return; }
      core.applyDraft(track, id, d); res.filled.push(id);
    });
    return res;
  };
  core.restoreGenerated = function (track, outputId) {
    var rec = core.outputRecord(track, outputId);
    if (!rec.generatedText) return false;
    if (core.isEdited(rec)) rec.previousUserText = rec.text;
    rec.text = rec.generatedText; return true;
  };
  core.restoreUserText = function (track, outputId) {
    var rec = core.outputRecord(track, outputId);
    if (!rec.previousUserText) return false;
    var cur = rec.text; rec.text = rec.previousUserText; rec.previousUserText = cur; return true;
  };

  // ---------- Claims & warnings ----------
  var claimRes = null;
  function claimPatterns() {
    if (!claimRes) claimRes = C.claimPatterns.map(function (p) { return { kind: p.kind, label: p.label, risk: p.risk, re: new RegExp(p.re, 'gi') }; });
    return claimRes;
  }
  core.detectClaims = function (text) {
    var s = str(text); var hits = [];
    claimPatterns().forEach(function (p) {
      p.re.lastIndex = 0; var m;
      while ((m = p.re.exec(s))) {
        var before = s.slice(Math.max(0, m.index - 40), m.index).toLowerCase();
        var negated = /(not|rather than|instead of|never|no|isn't|is not|without)\b[^.]{0,30}$/.test(before);
        hits.push({ kind: p.kind, label: p.label, risk: p.risk, match: m[0], index: m.index, negated: negated });
        if (m[0] === '') p.re.lastIndex++;
      }
    });
    return hits;
  };
  // Text the user typed as facts. A claim is supported when its wording appears here (except health claims, never supported).
  core.factCorpus = function (track, profile) {
    var f = track.facts;
    return [f.rights, f.formats.join(' '), f.cta.join(' '), f.collaborators, f.soundSummary, f.story, f.frequencyNote, f.referencesConfirmed ? f.references.join(' ') : '', profile ? profile.bio : ''].join('\n').toLowerCase();
  };
  core.claimSupported = function (track, profile, hit) {
    if (hit.kind === 'health') return false;
    if (hit.kind === 'tone') return hit.negated;
    if (hit.kind === 'comparison') return !!track.facts.referencesConfirmed && track.facts.references.length > 0;
    var m = hit.match.toLowerCase();
    if (arr(track.confirmedClaims).indexOf(m) >= 0) return true;
    return core.factCorpus(track, profile).indexOf(m) >= 0;
  };

  function hasEmoji(s) { return /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{1F000}-\u{1F2FF}]/u.test(s); }
  // Live checks on whatever is in the editor (generated, imported or typed).
  core.checkOutput = function (state, track, outputId, profile) {
    var def = core.outputDef(state, outputId);
    var rec = core.outputRecord(track, outputId);
    var text = rec.text;
    var warnings = [];
    var rule = core.ruleFor(state, outputId);
    var count = cpLength(text);
    var ctx = core.buildContext(track, profile, state.settings);
    function w(level, msg, fact) { warnings.push({ level: level, msg: msg, fact: fact || null }); }

    if (rule.max && count > rule.max) {
      w(rule.kind === 'hard' || rule.kind === 'hard-user' ? 'error' : 'warn', 'Over the limit by ' + (count - rule.max) + ' characters (' + rule.label + '). Your text is kept as written; shorten it yourself.');
    }
    if (rule.min && count > 0 && count < rule.min) w('warn', 'Under ' + rule.min + ' characters (' + rule.label + ').');
    if (/\{\{[^}]*\}\}|\[\[|\]\]/.test(text)) w('error', 'Contains an unfilled placeholder. It will be left out of Copy all.');

    var seen = {};
    core.detectClaims(text).forEach(function (h) {
      if (core.claimSupported(track, profile, h)) return;
      var key = h.kind + ':' + h.match.toLowerCase(); if (seen[key]) return; seen[key] = 1;
      if (h.kind === 'health') w('error', 'Health or medical wording ("' + h.match + '"). Describe mood or listening context instead; this app never confirms health outcomes.');
      else if (h.kind === 'tone') w('warn', '"' + h.match + '" may misdescribe the sound. A frequency-centred harmony is not a constant pure tone.');
      else if (h.kind === 'setting') w('info', '"' + h.match + '" is fine as a setting, but make sure nothing implies a treatment or health result.');
      else if (h.kind === 'frequency') w('warn', 'Frequency statement "' + h.match + '" is not in your frequency note. Confirm it describes the music accurately.');
      else w(h.risk === 'high' ? 'error' : 'warn', 'Unconfirmed claim: "' + h.match + '" (' + h.label + '). Add it to your facts or confirm it in Review, or remove it.');
    });

    // Title identity
    if (outputId === 'canonical-title' && text && ctx.title && text.trim() !== ctx.title) w('error', 'Differs from the track title fact ("' + ctx.title + '"). Distributor titles should match exactly.');
    if (outputId === 'canonical-title' && track.facts.titleStatus === 'working') w('warn', 'Marked as a working title. Confirm the final title before sending to a distributor.');
    if (outputId === 'yt-title' && text && ctx.title && text.toLowerCase().indexOf(ctx.title.toLowerCase()) < 0) w('warn', 'This headline does not include the release title "' + ctx.title + '". Fine as a YouTube headline, but never use it as the distributor title.');
    if (outputId === 'yt-title' && /[<>]/.test(text)) w('error', 'YouTube titles cannot contain < or >.');

    // Destination-specific
    if (outputId === 'insight-desc') {
      if (/https?:\/\/|www\.|\S+@\S+\.\S+|(^|\s)@\w+/.test(text)) w('error', 'Insight Timer descriptions should not include links, emails or handles.');
      if (hasEmoji(text)) w('warn', 'Insight Timer asks for no emojis or special characters.');
    }
    if (outputId === 'spotify-pitch') {
      if (track.facts.releaseStatus === 'released') w('error', 'Spotify only accepts pitches for unreleased songs.');
      else if (track.facts.releaseDate) {
        var rd = new Date(track.facts.releaseDate + 'T12:00:00');
        var days = Math.floor((rd - new Date()) / 86400000);
        if (!isNaN(days) && days < 7) w('warn', 'Spotify asks for pitches at least 7 days before release (' + (days < 0 ? 'date has passed' : days + ' days left') + ').');
      }
    }
    // Unsafe links typed into text
    if (/\b(javascript|data|vbscript):/i.test(text)) w('error', 'Contains a script or data link. Remove it.');
    // Artwork scene leaking into sound copy
    if (outputId !== 'thumb' && track.facts.artworkScene) {
      var soundText = (track.facts.soundSummary + ' ' + track.facts.story + ' ' + track.facts.textures.join(' ')).toLowerCase();
      var leaks = dedupe(track.facts.artworkScene.toLowerCase().match(/[a-z]{5,}/g) || []).filter(function (word) {
        return ['glowing', 'light', 'warm', 'still', 'faint', 'small', 'large', 'under', 'beneath', 'there', 'their'].indexOf(word) < 0 && soundText.indexOf(word) < 0 && new RegExp('\\b' + word + '\\b', 'i').test(text);
      });
      if (leaks.length) w('warn', 'Artwork scene words in sound copy (' + leaks.join(', ') + '). The artwork is visual; it does not prove how the track sounds.');
    }
    // SEO keyword stuffing in prose
    if (outputId !== 'tags' && track.facts.keywords.length >= 3) {
      var kwHits = track.facts.keywords.filter(function (k) { return k.length > 3 && text.toLowerCase().indexOf(k.toLowerCase()) >= 0; });
      if (kwHits.length >= 3) w('info', 'Several keyword phrases appear in this prose (' + kwHits.slice(0, 3).join(', ') + '…). Keep keywords in tags, not sentences.');
    }
    if (outputId === 'tags') w('info', 'Research aid only. A keyword list does not prove search demand.');
    if (def && def.unknownTokens && def.unknownTokens.length) w('warn', 'Template uses unknown placeholders: ' + def.unknownTokens.join(', '));
    return { warnings: warnings, count: count, rule: rule };
  };

  // Status for the review panel: never "publish-ready", only "ready to copy" when nothing blocks it.
  core.outputStatus = function (state, track, outputId, profile) {
    var def = core.outputDef(state, outputId);
    var rec = core.outputRecord(track, outputId);
    var d = core.draft(state, track, outputId, profile);
    var chk = core.checkOutput(state, track, outputId, profile);
    var stale = !!rec.inputsHash && rec.inputsHash !== d.inputsHash;
    var edited = core.isEdited(rec);
    var state_ = 'empty';
    var errors = chk.warnings.filter(function (x) { return x.level === 'error'; }).length;
    var importedUnreviewed = rec.origin === 'imported' && rec.text === rec.importedText;
    if (rec.text) state_ = (d.missing.length || errors || stale || importedUnreviewed) ? 'draft' : 'ready';
    return { id: outputId, def: def, rec: rec, missing: d.missing, stale: stale, edited: edited, locked: rec.locked, origin: rec.origin,
      importedUnreviewed: importedUnreviewed, state: state_, warnings: chk.warnings, count: chk.count, rule: chk.rule, errors: errors };
  };

  // ---------- Seed CSV import (wide format) ----------
  function matchVocab(text) {
    var found = [];
    var lower = ' ' + text.toLowerCase() + ' ';
    C.chipGroups.forEach(function (g) {
      if (g.id === 'cta' || g.id === 'formats' || g.id === 'energy') return;
      g.options.forEach(function (opt) {
        var words = [opt.toLowerCase()].concat((C.chipSynonyms[opt] || []).map(function (x) { return x.toLowerCase(); }));
        var hit = words.filter(function (wd) { return new RegExp('[^a-z]' + wd.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + 's?[^a-z]').test(lower); })[0];
        if (hit) found.push({ group: g.id, value: opt, evidence: hit });
      });
    });
    return found;
  }
  core.importSeedCSV = function (state, text, fileName) {
    var rows = core.parseCSV(text);
    var report = { tracks: 0, unmappedHeaders: [], missingHeaders: [], titleFlags: [], claims: 0, errors: [] };
    if (!rows.length) throw new Error('The CSV is empty.');
    var header = rows[0].map(function (h) { return h.trim(); });
    var dup = header.filter(function (h, i) { return h && header.indexOf(h) !== i; });
    if (dup.length) throw new Error('Duplicate column names: ' + dedupe(dup).join(', ') + '. Rename them and import again.');
    var ti = header.indexOf('Track Name');
    if (ti < 0) throw new Error('No "Track Name" column found. This importer reads the wide seed format (one row per track).');
    report.unmappedHeaders = header.filter(function (h) { return h && h !== 'Track Name' && !C.seedMap[h]; });
    report.missingHeaders = C.seedHeaders.filter(function (h) { return header.indexOf(h) < 0; });
    if (rows.length - 1 > 200) throw new Error('Too many rows (' + (rows.length - 1) + '). Import 200 tracks or fewer at a time.');
    var profile = core.newProfile('');
    profile.note = 'Created by CSV import. Add the artist name.';
    var added = [];
    rows.slice(1).forEach(function (r, ri) {
      if (r.every(function (c) { return !c.trim(); })) return;
      var proj = core.newProject(profile.id);
      var track = proj.tracks[0];
      track.source = { kind: 'seed-csv', importedAt: new Date().toISOString(), file: str(fileName), row: ri + 2 };
      track.facts.title = clip(r[ti]).trim();
      track.destinations = C.destinations.map(function (d) { return d.id; });
      var allText = [];
      header.forEach(function (h, hi) {
        var outId = C.seedMap[h]; if (!outId) return;
        var raw = clip(r[hi] || '');
        var plain = core.looksLikeHTML(raw) ? core.htmlToText(raw) : raw.replace(/\r\n?/g, '\n').trim();
        if (!plain) return;
        var rec = core.outputRecord(track, outId);
        rec.text = plain; rec.importedText = plain; rec.origin = 'imported';
        allText.push({ header: h, text: plain });
      });
      // Title identity check: marketing title that doesn't contain the track name.
      var yt = track.outputs['yt-title'];
      if (yt && track.facts.title && yt.text.toLowerCase().indexOf(track.facts.title.toLowerCase()) < 0) {
        var alt = yt.text.split('|')[0].trim();
        track.titleReview = { status: 'pending', canonical: track.facts.title, alternate: alt, fullText: yt.text, source: 'YouTube / Streaming Title' };
        report.titleFlags.push({ row: ri + 2, canonical: track.facts.title, alternate: alt });
      }
      // Claims needing confirmation
      var seen = {};
      allText.forEach(function (a) {
        core.detectClaims(a.text).forEach(function (h) {
          if (h.kind === 'tone' && h.negated) return;
          var key = h.kind + ':' + h.match.toLowerCase();
          if (seen[key]) { seen[key].sources.push(a.header); return; }
          seen[key] = { id: uid('clm'), kind: h.kind, label: h.label, risk: h.risk, match: h.match, sources: [a.header], status: 'unconfirmed' };
          track.claimsReview.push(seen[key]);
        });
      });
      report.claims += track.claimsReview.length;
      // Suggested facts (need user acceptance) from vocabulary and the tag cluster.
      var corpus = allText.filter(function (a) { return a.header !== 'Thumbnail Idea'; }).map(function (a) { return a.text; }).join('\n');
      track.suggestions = matchVocab(corpus).map(function (s) { return Object.assign({ id: uid('sug'), status: 'pending' }, s); });
      if (track.outputs.tags) {
        track.outputs.tags.text.split(',').map(function (x) { return x.trim(); }).filter(Boolean).forEach(function (k) {
          track.suggestions.push({ id: uid('sug'), group: 'keywords', value: k, evidence: 'Target Tags (Cluster)', status: 'pending' });
        });
      }
      if (track.outputs.thumb) track.suggestions.push({ id: uid('sug'), group: 'artworkScene', value: track.outputs.thumb.text, evidence: 'Thumbnail Idea (visual only)', status: 'pending' });
      proj.name = '';
      added.push(proj);
      report.tracks++;
    });
    if (!added.length) throw new Error('No track rows found under the header.');
    state.profiles.push(profile);
    added.forEach(function (p) { state.projects.push(p); });
    state.activeProjectId = added[0].id;
    report.projectIds = added.map(function (p) { return p.id; });
    return report;
  };
  core.acceptSuggestion = function (track, sug) {
    sug.status = 'accepted';
    if (sug.group === 'keywords') core.setFact(track, 'keywords', track.facts.keywords.concat([sug.value]));
    else if (sug.group === 'artworkScene') core.setFact(track, 'artworkScene', sug.value);
    else if (Array.isArray(track.facts[sug.group]) && track.facts[sug.group].indexOf(sug.value) < 0) core.setFact(track, sug.group, track.facts[sug.group].concat([sug.value]));
  };
  core.setClaimStatus = function (track, claimId, status) {
    var c = track.claimsReview.filter(function (x) { return x.id === claimId; })[0]; if (!c) return null;
    if (c.kind === 'health' && status === 'confirmed') return c; // cannot confirm health outcomes
    c.status = status;
    track.confirmedClaims = arr(track.confirmedClaims).filter(function (m) { return m !== c.match.toLowerCase(); });
    if (status === 'confirmed') track.confirmedClaims.push(c.match.toLowerCase());
    if (status === 'confirmed' && c.kind === 'format' && /^(wav|mp3|flac|aiff|stems)$/i.test(c.match)) {
      var fmt = /stems/i.test(c.match) ? 'Stems' : c.match.toUpperCase();
      if (track.facts.formats.indexOf(fmt) < 0) core.setFact(track, 'formats', track.facts.formats.concat([fmt]));
    }
    return c;
  };

  // ---------- Exports ----------
  function exportItems(state, track, outputIds, profile, opts) {
    opts = opts || {};
    return outputIds.map(function (id) {
      var st = core.outputStatus(state, track, id, profile);
      var dest = core.destinationOf(state, id);
      return { id: id, label: st.def.label, destination: dest ? dest.name : '', text: st.rec.text, status: st, html: st.def.html ? core.textToHTML(st.rec.text) : '' };
    }).filter(function (x) { return x.text && (opts.includeIncomplete || !/\{\{|\[\[|\]\]/.test(x.text)); });
  }
  core.copyBundle = function (state, track, outputIds, profile, opts) {
    opts = opts || {};
    var items = outputIds.map(function (id) { return { id: id, st: core.outputStatus(state, track, id, profile) }; });
    var skipped = [];
    var parts = [];
    var title = track.facts.title || 'Untitled track';
    items.forEach(function (it) {
      var t = it.st.rec.text;
      if (!t) { skipped.push({ id: it.id, why: 'empty' }); return; }
      if (/\{\{|\[\[|\]\]/.test(t)) { skipped.push({ id: it.id, why: 'unfilled placeholder' }); return; }
      if (it.st.missing.length && !opts.includeIncomplete) { skipped.push({ id: it.id, why: 'needs ' + it.st.missing.join(', ') }); return; }
      var dest = core.destinationOf(state, it.id);
      parts.push('===== ' + (dest ? dest.name + ' · ' : '') + it.st.def.label + ' · ' + title + ' =====\n' + t);
    });
    return { text: parts.join('\n\n') + (parts.length ? '\n' : ''), count: parts.length, skipped: skipped };
  };
  core.exportTXT = function (state, track, outputIds, profile, opts) {
    var b = core.copyBundle(state, track, outputIds, profile, opts);
    var head = C.appName + ' export: ' + (track.facts.title || 'Untitled track') + '\nDrafts for you to review and paste. Nothing has been submitted anywhere.\n\n';
    return { text: head + b.text, skipped: b.skipped };
  };
  core.exportCSV = function (state, track, outputIds, profile, opts) {
    opts = opts || {};
    var rows = [['project', 'track_title', 'artist', 'destination', 'output', 'status', 'edited', 'locked', 'chars', 'limit', 'limit_kind', 'warnings', 'text']];
    var project = core.activeProject(state);
    exportItems(state, track, outputIds, profile, opts).forEach(function (it) {
      var st = it.status;
      rows.push([project ? core.projectLabel(project) : '', track.facts.title, profile ? profile.displayName : '', it.destination, it.label,
        st.state === 'ready' ? 'ready to copy' : 'draft', st.edited ? 'yes' : 'no', st.locked ? 'yes' : 'no', st.count, st.rule.max || '', st.rule.kind,
        st.warnings.map(function (x) { return x.msg; }).join(' | '), it.text]);
      if (it.html) rows.push(rows[rows.length - 1].slice(0, 4).concat([it.label + ' (HTML)', '', '', '', core.cpLength(it.html), '', 'none', '', it.html]));
    });
    return core.toCSV(rows, opts.protectFormulas !== false);
  };
  core.exportWideCSV = function (state, track, opts) {
    opts = opts || {};
    var row = C.seedHeaders.map(function (h) {
      if (h === 'Track Name') return track.facts.title;
      var rec = track.outputs[C.seedMap[h]];
      if (h === 'Extended Store Description' && rec && rec.text && opts.htmlStore) return core.textToHTML(rec.text);
      return rec ? rec.text : '';
    });
    return core.toCSV([C.seedHeaders, row], opts.protectFormulas !== false);
  };
  core.exportJSON = function (state) {
    return JSON.stringify({ schema: C.schema, version: C.schemaVersion, exportedAt: new Date().toISOString(), app: C.appName, data: state }, null, 2);
  };

  // ---------- Import validation & merge ----------
  function normalizeTrack(t, errors, path) {
    if (!t || typeof t !== 'object') { errors.push(path + ' is not an object'); return null; }
    var base = core.newTrack();
    var out = { id: str(t.id) || uid('trk'), facts: base.facts, factsRev: +t.factsRev || 0, fieldRevs: (t.fieldRevs && typeof t.fieldRevs === 'object') ? t.fieldRevs : {}, outputs: {},
      destinations: strArr(t.destinations), claimsReview: [], titleReview: null, suggestions: [], confirmedClaims: strArr(t.confirmedClaims),
      source: t.source && typeof t.source === 'object' ? { kind: str(t.source.kind), importedAt: t.source.importedAt || null, file: str(t.source.file), row: t.source.row || null } : base.source,
      updatedAt: str(t.updatedAt) || new Date().toISOString() };
    var f = t.facts || {};
    Object.keys(base.facts).forEach(function (k) {
      if (k === 'links') { var l = f.links || {}; out.facts.links = { presave: clip(l.presave), listen: clip(l.listen), store: clip(l.store) }; }
      else if (Array.isArray(base.facts[k])) out.facts[k] = strArr(f[k]);
      else if (typeof base.facts[k] === 'boolean') out.facts[k] = !!f[k];
      else if (f[k] != null) out.facts[k] = clip(f[k]);
    });
    var outputs = t.outputs && typeof t.outputs === 'object' ? t.outputs : {};
    Object.keys(outputs).forEach(function (k) {
      var r = outputs[k] || {};
      out.outputs[clip(k).slice(0, 80)] = { text: clip(r.text), generatedText: clip(r.generatedText), previousGeneratedText: clip(r.previousGeneratedText), previousUserText: clip(r.previousUserText),
        origin: ['none', 'generated', 'imported', 'user'].indexOf(r.origin) >= 0 ? r.origin : 'user', locked: !!r.locked, inputsHash: str(r.inputsHash), genRev: +r.genRev || 0, importedText: clip(r.importedText) };
    });
    arr(t.claimsReview).forEach(function (c) { if (c && c.match) out.claimsReview.push({ id: str(c.id) || uid('clm'), kind: str(c.kind), label: str(c.label), risk: str(c.risk), match: clip(c.match), sources: strArr(c.sources), status: ['unconfirmed', 'confirmed', 'removed'].indexOf(c.status) >= 0 ? c.status : 'unconfirmed' }); });
    if (t.titleReview && typeof t.titleReview === 'object') out.titleReview = { status: str(t.titleReview.status) || 'pending', canonical: clip(t.titleReview.canonical), alternate: clip(t.titleReview.alternate), fullText: clip(t.titleReview.fullText), source: str(t.titleReview.source) };
    arr(t.suggestions).forEach(function (s) { if (s && s.value) out.suggestions.push({ id: str(s.id) || uid('sug'), group: str(s.group), value: clip(s.value), evidence: clip(s.evidence), status: str(s.status) || 'pending' }); });
    return out;
  }
  function normalizeOutputDef(o, errors, i) {
    if (!o || typeof o !== 'object' || !o.id) { errors.push('customOutputs[' + i + '] is missing an id'); return null; }
    var def = { id: str(o.id).slice(0, 80), label: clip(o.label).slice(0, 120) || 'Custom output', family: 'Custom', purpose: clip(o.purpose).slice(0, 300),
      template: clip(o.template), required: strArr(o.required).filter(function (r) { return C.factLabels[r]; }), limit: +o.limit > 0 ? Math.floor(+o.limit) : null,
      mode: o.mode === 'html' ? 'html' : 'plain', tone: str(o.tone), length: ['short', 'standard', 'extended'].indexOf(o.length) >= 0 ? o.length : '' };
    def.html = def.mode === 'html';
    return def;
  }
  core.normalizeOutputDef = function (o) { var e = []; var d = normalizeOutputDef(o, e, 0); if (d) d.unknownTokens = core.templateUnknownTokens(d.template); return d; };
  core.templateUnknownTokens = function (template) {
    var known = {}; C.placeholders.forEach(function (p) { known[p[0]] = 1; });
    ['instruments3', 'instrument1', 'instrumentsExtra', 'tagList', 'cta', 'link'].forEach(function (k) { known[k] = 1; });
    var out = []; str(template).replace(/\{\{\s*([^}]*?)\s*\}\}/g, function (m, n) { if (!known[n] && out.indexOf(n) < 0) out.push(n); return m; });
    return out;
  };

  core.validateImport = function (text) {
    var errors = [];
    if (typeof text !== 'string') return { ok: false, errors: ['File could not be read as text.'] };
    if (text.length > C.maxImportBytes) return { ok: false, errors: ['File is larger than ' + Math.round(C.maxImportBytes / 1048576) + ' MB.'] };
    var obj;
    try { obj = JSON.parse(text); } catch (e) { return { ok: false, errors: ['Not valid JSON: ' + e.message] }; }
    if (!obj || typeof obj !== 'object' || obj.schema !== C.schema) return { ok: false, errors: ['This is not a Music Pitch Desk backup (schema field missing or different).'] };
    if (typeof obj.version !== 'number' || obj.version > C.schemaVersion) return { ok: false, errors: ['Backup version ' + obj.version + ' is newer than this app supports (' + C.schemaVersion + ').'] };
    var d = obj.data;
    if (!d || !Array.isArray(d.profiles) || !Array.isArray(d.projects)) return { ok: false, errors: ['Backup has no profiles/projects lists.'] };
    if (d.projects.length > 500 || d.profiles.length > 500) return { ok: false, errors: ['Backup has too many projects or profiles (max 500).'] };
    var ids = {};
    function seenId(id, what) { if (!id) return; if (ids[id]) errors.push('Duplicate id "' + id + '" (' + what + ').'); ids[id] = 1; }
    var profiles = d.profiles.map(function (p, i) {
      if (!p || typeof p !== 'object') { errors.push('profiles[' + i + '] is not an object'); return null; }
      seenId(str(p.id), 'profile');
      return { id: str(p.id) || uid('prof'), displayName: clip(p.displayName).slice(0, 200), kind: p.kind === 'group' ? 'group' : 'solo', bio: clip(p.bio), label: clip(p.label).slice(0, 200), artistLink: clip(p.artistLink), note: clip(p.note), createdAt: str(p.createdAt) };
    }).filter(Boolean);
    var projects = d.projects.map(function (p, i) {
      if (!p || typeof p !== 'object' || !Array.isArray(p.tracks)) { errors.push('projects[' + i + '] has no tracks list'); return null; }
      seenId(str(p.id), 'project');
      var tracks = p.tracks.map(function (t, j) { var nt = normalizeTrack(t, errors, 'projects[' + i + '].tracks[' + j + ']'); if (nt) seenId(nt.id, 'track'); return nt; }).filter(Boolean);
      if (!tracks.length) { errors.push('projects[' + i + '] has no valid tracks'); return null; }
      return { id: str(p.id) || uid('proj'), profileId: str(p.profileId), name: clip(p.name).slice(0, 200), tracks: tracks, activeTrackId: str(p.activeTrackId) || tracks[0].id, createdAt: str(p.createdAt) };
    }).filter(Boolean);
    var customOutputs = arr(d.customOutputs).map(function (o, i) { var x = normalizeOutputDef(o, errors, i); if (x) seenId(x.id, 'custom output'); return x; }).filter(Boolean);
    customOutputs.forEach(function (o) { o.unknownTokens = core.templateUnknownTokens(o.template); });
    var customDestinations = arr(d.customDestinations).map(function (x, i) {
      if (!x || !x.id) { errors.push('customDestinations[' + i + '] is missing an id'); return null; }
      seenId(str(x.id), 'custom destination');
      return { id: str(x.id), name: clip(x.name).slice(0, 120) || 'Custom destination', note: clip(x.note).slice(0, 300), outputs: strArr(x.outputs) };
    }).filter(Boolean);
    var customChips = {};
    if (d.customChips && typeof d.customChips === 'object') Object.keys(d.customChips).forEach(function (g) { customChips[g.slice(0, 40)] = dedupe(strArr(d.customChips[g])).slice(0, 300); });
    var presets = arr(d.presets).map(function (p) { return p && p.name ? { id: str(p.id) || uid('pre'), name: clip(p.name).slice(0, 80), group: str(p.group), values: strArr(p.values) } : null; }).filter(Boolean);
    var s = d.settings || {};
    var settings = { tone: ['warm', 'plain', 'concise', 'descriptive'].indexOf(s.tone) >= 0 ? s.tone : 'warm', person: s.person === 'first' ? 'first' : 'third',
      length: ['short', 'standard', 'extended'].indexOf(s.length) >= 0 ? s.length : 'standard', seed: Math.abs(parseInt(s.seed, 10)) || 1, protectFormulas: s.protectFormulas !== false, limitOverrides: {} };
    if (s.limitOverrides && typeof s.limitOverrides === 'object') Object.keys(s.limitOverrides).forEach(function (k) { var v = s.limitOverrides[k]; if (v && +v.max > 0) settings.limitOverrides[k] = { max: Math.floor(+v.max) }; });
    projects.forEach(function (p) { if (!profiles.some(function (x) { return x.id === p.profileId; })) errors.push('Project "' + (p.name || p.id) + '" points to a missing profile.'); });
    if (errors.length) return { ok: false, errors: errors };
    var clean = { schema: C.schema, version: C.schemaVersion, profiles: profiles, projects: projects, activeProjectId: str(d.activeProjectId) || (projects[0] && projects[0].id),
      customChips: customChips, presets: presets, customDestinations: customDestinations, customOutputs: customOutputs, settings: settings, meta: { lastExportAt: d.meta && d.meta.lastExportAt || null, createdAt: d.meta && d.meta.createdAt || null } };
    if (!clean.projects.length) { var np = core.newState(); clean.profiles = clean.profiles.concat(np.profiles); clean.projects = np.projects; clean.activeProjectId = np.activeProjectId; }
    return { ok: true, errors: [], data: clean, summary: { profiles: profiles.length, projects: projects.length, customOutputs: customOutputs.length } };
  };

  // Merge keeps everything you have and adds the backup's items; colliding ids get new ids.
  core.mergeState = function (current, incoming, mode) {
    if (mode === 'replace') return JSON.parse(JSON.stringify(incoming));
    var out = JSON.parse(JSON.stringify(current));
    var taken = {};
    function mark(id) { taken[id] = 1; }
    out.profiles.forEach(function (p) { mark(p.id); });
    out.projects.forEach(function (p) { mark(p.id); p.tracks.forEach(function (t) { mark(t.id); }); });
    out.customOutputs.forEach(function (o) { mark(o.id); });
    out.customDestinations.forEach(function (d) { mark(d.id); });
    var profMap = {}; var outMap = {};
    incoming.profiles.forEach(function (p) { var np = JSON.parse(JSON.stringify(p)); if (taken[np.id]) { profMap[p.id] = np.id = uid('prof'); } else profMap[p.id] = np.id; mark(np.id); out.profiles.push(np); });
    incoming.customOutputs.forEach(function (o) { var no = JSON.parse(JSON.stringify(o)); if (taken[no.id]) no.id = uid('out'); outMap[o.id] = no.id; mark(no.id); out.customOutputs.push(no); });
    incoming.customDestinations.forEach(function (d) { var nd = JSON.parse(JSON.stringify(d)); if (taken[nd.id]) nd.id = uid('dest'); nd.outputs = nd.outputs.map(function (o) { return outMap[o] || o; }); mark(nd.id); out.customDestinations.push(nd); });
    incoming.projects.forEach(function (p) {
      var np = JSON.parse(JSON.stringify(p));
      if (taken[np.id]) np.id = uid('proj');
      np.profileId = profMap[p.profileId] || np.profileId;
      np.tracks.forEach(function (t) {
        var oldId = t.id; if (taken[t.id]) t.id = uid('trk'); if (np.activeTrackId === oldId) np.activeTrackId = t.id; mark(t.id);
        Object.keys(outMap).forEach(function (k) { if (outMap[k] !== k && t.outputs[k]) { t.outputs[outMap[k]] = t.outputs[k]; delete t.outputs[k]; } });
      });
      mark(np.id); out.projects.push(np);
    });
    Object.keys(incoming.customChips).forEach(function (g) { out.customChips[g] = dedupe(arr(out.customChips[g]).concat(incoming.customChips[g])); });
    incoming.presets.forEach(function (p) { out.presets.push(Object.assign({}, p, { id: uid('pre') })); });
    return out;
  };

  // ---------- Storage (local only) ----------
  core.makeStore = function (backend, key) {
    key = key || C.storageKey;
    return {
      key: key,
      available: !!backend,
      load: function () {
        if (!backend) return { status: 'blocked' };
        var raw;
        try { raw = backend.getItem(key); } catch (e) { return { status: 'blocked', error: e.message }; }
        if (raw == null) return { status: 'empty' };
        var v = core.validateImport(raw);
        if (!v.ok) return { status: 'corrupt', raw: raw, errors: v.errors };
        return { status: 'ok', data: v.data };
      },
      save: function (state) {
        if (!backend) return { ok: false, error: 'blocked' };
        try { backend.setItem(key, JSON.stringify({ schema: C.schema, version: C.schemaVersion, savedAt: new Date().toISOString(), data: state })); return { ok: true }; }
        catch (e) { return { ok: false, error: /quota/i.test(e.name + ' ' + e.message) || e.code === 22 ? 'quota' : 'blocked', message: e.message }; }
      },
      keepCorrupt: function (raw) { try { backend.setItem(key + '.unreadable', raw); return true; } catch (e) { return false; } },
      clear: function () { try { backend.removeItem(key); return true; } catch (e) { return false; } }
    };
  };
})(typeof window !== 'undefined' ? window : this);

(function(root){ if (root.MPD) root.MPD.example = {"schema":"music-pitch-desk","version":1,"exportedAt":"2026-11-18T00:00:00.000Z","app":"Music Pitch Desk","note":"Sanitized example. Structured facts only: none of the original seed prose is included. Claims from the seed are listed as unconfirmed. The artist name is intentionally blank.","data":{"profiles":[{"id":"prof_example","displayName":"","kind":"solo","bio":"","label":"","artistLink":"","note":"Example profile. Add a real artist name to see complete drafts."}],"projects":[{"id":"proj_example_infinite_current","profileId":"prof_example","name":"Example: Infinite Current","activeTrackId":"trk_example_infinite_current","tracks":[{"id":"trk_example_infinite_current","factsRev":1,"destinations":["metadata","youtube","web","spotify","insight","email"],"facts":{"title":"Infinite Current","titleStatus":"final","headline":"","releaseStatus":"undated","genres":["Ambient","Drone"],"moods":["Calm","Spacious"],"instruments":["Drones","Synth pads","Chimes"],"textures":["White noise","Water foley"],"energy":["Very low","Steady"],"contexts":["Sleep","Meditation","Video backgrounds"],"cta":["Listen now"],"formats":[],"soundSummary":"Slow drones and floating pads with light chimes, soft water foley and a low white-noise bed","story":"","vocal":"instrumental","frequencyNote":"The harmony is centred on 963 Hz as part of the wider harmonic structure, not a constant pure tone","artworkScene":"Glowing castle on still dark water, warm entrance light, deep nebula sky, faint mist","references":["Stars of the Lid","Brian Eno","Steve Roach"],"referencesConfirmed":false,"keywords":["963 hz ambient","sleep drone","floating pads","water foley","meditation background"],"rights":"","links":{"presave":"","listen":"","store":""}},"outputs":{},"titleReview":{"status":"pending","canonical":"Infinite Current","alternate":"Behind The Glowing Vault","fullText":"Behind The Glowing Vault | (rest of headline omitted in example)","source":"YouTube / Streaming Title"},"claimsReview":[{"id":"clm_ex1","kind":"license","label":"Licensing / royalty-free","risk":"high","match":"royalty-free","sources":["Web Meta Description","Target Tags (Cluster)"],"status":"unconfirmed"},{"id":"clm_ex2","kind":"format","label":"File format / downloads","risk":"high","match":"WAV","sources":["Web Meta Description","Extended Store Description"],"status":"unconfirmed"},{"id":"clm_ex3","kind":"format","label":"File format / downloads","risk":"high","match":"MP3","sources":["Web Meta Description","Extended Store Description"],"status":"unconfirmed"},{"id":"clm_ex4","kind":"access","label":"Access or exclusivity term","risk":"high","match":"lifetime access","sources":["Web Meta Description"],"status":"unconfirmed"},{"id":"clm_ex5","kind":"quality","label":"Production credential","risk":"high","match":"professionally mastered","sources":["Extended Store Description"],"status":"unconfirmed"},{"id":"clm_ex6","kind":"license","label":"Licensing / royalty-free","risk":"high","match":"commercial projects","sources":["Extended Store Description"],"status":"unconfirmed"},{"id":"clm_ex7","kind":"comparison","label":"Similar-artist reference","risk":"medium","match":"listeners of","sources":["Spotify Editorial Pitch"],"status":"unconfirmed"},{"id":"clm_ex8","kind":"stats","label":"Audience, placement or results claim","risk":"medium","match":"positioned for","sources":["Spotify Editorial Pitch"],"status":"unconfirmed"}],"suggestions":[],"source":{"kind":"example","file":"built-in example"}}]}],"activeProjectId":"proj_example_infinite_current","customChips":{"textures":["Water foley"]},"presets":[],"customDestinations":[],"customOutputs":[],"settings":{"tone":"warm","person":"third","length":"standard","seed":1,"protectFormulas":true,"limitOverrides":{}}}}; })(window);

/* Music Pitch Desk: browser UI. Plain JavaScript, no framework. Everything renders with textContent;
 * user or imported text is never inserted as HTML. Scoped to #music-pitch-desk. */
(function (root) {
  'use strict';
  if (typeof document === 'undefined') return;
  var MPD = root.MPD;
  if (!MPD || !MPD.core || MPD.ui) return; // duplicate-load guard
  var C = MPD.config, core = MPD.core;
  var ui = MPD.ui = {};

  var STAGES = [
    { id: 'facts', label: 'Track facts' },
    { id: 'sound', label: 'Sound & story' },
    { id: 'dest', label: 'Destinations' },
    { id: 'draft', label: 'Draft desk' },
    { id: 'export', label: 'Export' }
  ];

  // ---------- DOM helper ----------
  function h(tag, attrs, kids) {
    var el = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v == null || v === false) return;
      if (k === 'text') el.textContent = v;
      else if (k === 'class') el.className = v;
      else if (k === 'value') el.value = v;
      else if (k === 'checked') el.checked = !!v;
      else if (k === 'selected') el.selected = !!v;
      else if (k.slice(0, 2) === 'on' && typeof v === 'function') el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? '' : String(v));
    });
    (Array.isArray(kids) ? kids : kids == null ? [] : [kids]).forEach(function (c) {
      if (c == null || c === false) return;
      el.appendChild(typeof c === 'string' || typeof c === 'number' ? document.createTextNode(String(c)) : c);
    });
    return el;
  }
  var nextId = 0;
  function fid(prefix) { nextId += 1; return 'mpd-' + prefix + '-' + nextId; }

  function safeLocalStorage() {
    try { var s = root.localStorage; var k = '__mpd_probe__'; s.setItem(k, '1'); s.removeItem(k); return s; } catch (e) { return null; }
  }

  // ---------- App ----------
  function App(rootEl, opts) {
    opts = opts || {};
    this.root = rootEl;
    this.stage = 'facts';
    this.selected = {};
    this.chipSearch = {};
    this.outputFilter = '';
    this.includeIncomplete = false;
    this.exportScope = 'selected';
    this.saveTimer = null;
    this.saveInfo = { text: 'Not saved yet', level: 'info' };
    this.banner = null;
    var backend = opts.storage !== undefined ? opts.storage : safeLocalStorage();
    this.store = core.makeStore(backend, opts.storageKey);
    var loaded = this.store.load();
    if (loaded.status === 'ok') { this.state = loaded.data; this.saveInfo = { text: 'Restored from this browser', level: 'ok' }; }
    else {
      this.state = core.newState();
      if (loaded.status === 'blocked') this.banner = { level: 'warn', text: 'This browser is blocking local storage, so nothing will be saved between visits. Use Export → project backup to keep your work.' };
      if (loaded.status === 'corrupt') {
        this.corruptRaw = loaded.raw;
        this.store.keepCorrupt(loaded.raw);
        this.banner = { level: 'warn', text: 'Saved data in this browser could not be read, so a blank project was started. The unreadable data was kept and can be downloaded from Export.' };
      }
    }
    this.build();
    this.render();
  }
  var A = App.prototype;

  A.track = function () { return core.activeTrack(this.state); };
  A.project = function () { return core.activeProject(this.state); };
  A.profile = function () { return core.profileFor(this.state, this.project()); };

  A.build = function () {
    var self = this;
    this.root.textContent = '';
    this.root.classList.add('mpd-ready');
    this.saveEl = h('p', { class: 'mpd-save', role: 'status', 'aria-live': 'polite' });
    this.bannerEl = h('div', { class: 'mpd-banner', role: 'alert', hidden: true });
    this.projectSelect = h('select', { id: fid('project'), onchange: function () { self.switchProject(this.value); } });
    this.liveEl = h('div', { class: 'mpd-sr-only', 'aria-live': 'polite', role: 'status' });
    this.summaryEl = h('div', { class: 'mpd-summary-body' });
    this.summaryDetails = h('details', { class: 'mpd-summary' }, [h('summary', { text: 'Project summary' }), this.summaryEl]);
    try { if (root.matchMedia && root.matchMedia('(min-width: 900px)').matches) this.summaryDetails.open = true; } catch (e) { /* ignore */ }
    this.navEl = h('ol', { class: 'mpd-steps' });
    this.mainEl = h('section', { class: 'mpd-main', tabindex: '-1', 'aria-labelledby': 'mpd-stage-heading' });
    this.dialog = h('dialog', { class: 'mpd-dialog', 'aria-labelledby': 'mpd-dialog-title' });
    var top = h('header', { class: 'mpd-top' }, [
      h('div', { class: 'mpd-brand' }, [h('h2', { class: 'mpd-title', text: C.appName }), h('p', { class: 'mpd-tagline', text: 'Enter facts once. Draft, edit and copy release text. Nothing is submitted anywhere.' })]),
      h('div', { class: 'mpd-project' }, [
        h('label', { for: this.projectSelect.id, text: 'Track' }), this.projectSelect,
        h('button', { type: 'button', class: 'mpd-btn', onclick: function () { self.newTrack(); } }, 'New track'),
        h('button', { type: 'button', class: 'mpd-btn mpd-btn-quiet', onclick: function () { self.loadExample(); } }, 'Load example')
      ]),
      this.saveEl
    ]);
    var layout = h('div', { class: 'mpd-layout' }, [
      h('aside', { class: 'mpd-side', 'aria-label': 'Summary and steps' }, [this.summaryDetails, h('nav', { 'aria-label': 'Steps' }, this.navEl)]),
      this.mainEl
    ]);
    this.root.appendChild(h('div', { class: 'mpd' }, [top, this.bannerEl, layout, this.dialog, this.liveEl]));
  };

  // ---------- rendering ----------
  A.render = function (opts) {
    opts = opts || {};
    var focusKey = null, selStart = null, selEnd = null;
    var ae = document.activeElement;
    if (ae && this.root.contains(ae) && ae.getAttribute('data-key')) {
      focusKey = ae.getAttribute('data-key');
      try { selStart = ae.selectionStart; selEnd = ae.selectionEnd; } catch (e) { /* not a text field */ }
    }
    this.renderTop();
    this.renderNav();
    this.renderSummary();
    this.mainEl.textContent = '';
    var fn = { facts: this.renderFacts, sound: this.renderSound, dest: this.renderDest, draft: this.renderDraft, export: this.renderExport }[this.stage];
    fn.call(this, this.mainEl);
    if (opts.focusMain) { this.mainEl.focus(); }
    else if (opts.focusKey || focusKey) {
      var el = this.mainEl.querySelector('[data-key="' + cssEscape(opts.focusKey || focusKey) + '"]') || this.root.querySelector('[data-key="' + cssEscape(opts.focusKey || focusKey) + '"]');
      if (el) { el.focus(); if (selStart != null && !opts.focusKey) { try { el.setSelectionRange(selStart, selEnd); } catch (e) { /* ignore */ } } }
    }
  };
  function cssEscape(s) { return String(s).replace(/["\\]/g, '\\$&'); }

  A.renderTop = function () {
    var self = this;
    this.projectSelect.textContent = '';
    this.state.projects.forEach(function (p) {
      var prof = core.profileFor(self.state, p);
      var label = core.projectLabel(p) + (prof && prof.displayName ? ' · ' + prof.displayName : '');
      self.projectSelect.appendChild(h('option', { value: p.id, selected: p.id === self.state.activeProjectId, text: label }));
    });
    this.saveEl.textContent = this.saveInfo.text;
    this.saveEl.setAttribute('data-level', this.saveInfo.level);
    if (this.banner) {
      this.bannerEl.hidden = false; this.bannerEl.textContent = '';
      this.bannerEl.appendChild(h('p', { text: this.banner.text }));
      var self2 = this;
      this.bannerEl.appendChild(h('button', { type: 'button', class: 'mpd-btn mpd-btn-quiet', onclick: function () { self2.banner = null; self2.bannerEl.hidden = true; } }, 'Dismiss'));
    } else this.bannerEl.hidden = true;
  };

  A.stageState = function (id) {
    var t = this.track(), f = t.facts, prof = this.profile();
    if (id === 'facts') return f.title && prof && prof.displayName ? 'done' : 'needs ' + (!f.title ? 'title' : 'artist name');
    if (id === 'sound') return f.genres.length && f.soundSummary ? 'done' : 'needs ' + (!f.genres.length ? 'genre' : 'sound description');
    if (id === 'dest') return t.destinations.length ? t.destinations.length + ' chosen' : 'none chosen';
    if (id === 'draft') { var c = this.counts(); return c.ready + ' ready · ' + c.draft + ' draft'; }
    return '';
  };
  A.renderNav = function () {
    var self = this;
    this.navEl.textContent = '';
    STAGES.forEach(function (s, i) {
      var st = self.stageState(s.id);
      var btn = h('button', { type: 'button', class: 'mpd-step', 'aria-current': self.stage === s.id ? 'step' : null, onclick: function () { self.go(s.id); } }, [
        h('span', { class: 'mpd-step-num', 'aria-hidden': 'true', text: String(i + 1) }),
        h('span', { class: 'mpd-step-label', text: s.label }),
        st ? h('span', { class: 'mpd-step-state', text: st }) : null
      ]);
      self.navEl.appendChild(h('li', null, btn));
    });
  };
  A.go = function (stage, focusKey) {
    this.stage = stage;
    this.render(focusKey ? { focusKey: focusKey } : { focusMain: true });
    try { if (this.root.scrollIntoView && this.mainEl.getBoundingClientRect().top < 0) this.root.scrollIntoView({ block: 'start' }); } catch (e) { /* ignore */ }
  };

  A.counts = function () {
    var self = this, t = this.track(), prof = this.profile();
    var c = { ready: 0, draft: 0, empty: 0, stale: 0, review: 0 };
    core.selectedOutputIds(this.state, t).forEach(function (id) {
      var st = core.outputStatus(self.state, t, id, prof);
      c[st.state] += 1; if (st.stale) c.stale += 1;
    });
    c.review = t.claimsReview.filter(function (x) { return x.status === 'unconfirmed'; }).length + (t.titleReview && t.titleReview.status === 'pending' ? 1 : 0);
    return c;
  };

  A.renderSummary = function () {
    var t = this.track(), f = t.facts, prof = this.profile(), p = this.project();
    var c = this.counts();
    function row(k, v, missing) { return [h('dt', { text: k }), h('dd', { class: missing ? 'mpd-missing' : null, text: v })]; }
    var dl = h('dl', { class: 'mpd-facts' }, [].concat(
      row('Artist', prof && prof.displayName ? prof.displayName : 'Not set yet', !(prof && prof.displayName)),
      row('Track', f.title ? f.title + (f.titleStatus === 'working' ? ' (working title)' : '') : 'Not set yet', !f.title),
      f.releaseName ? row('Release', f.releaseName + ' · ' + f.releaseType) : [],
      row('Genre', f.genres.length ? f.genres.slice(0, 2).join(', ') : 'Not set yet', !f.genres.length),
      f.moods.length ? row('Mood', f.moods.slice(0, 3).join(', ')) : [],
      row('Destinations', String(t.destinations.length)),
      row('Drafts', c.ready + ' ready to copy · ' + c.draft + ' draft · ' + c.empty + ' empty' + (c.stale ? ' · ' + c.stale + ' stale' : '')),
      c.review ? row('To review', c.review + ' item' + (c.review > 1 ? 's' : '')) : []
    ));
    this.summaryEl.textContent = '';
    this.summaryEl.appendChild(dl);
    if (t.source && t.source.kind === 'example') this.summaryEl.appendChild(h('p', { class: 'mpd-note', text: 'Example project. These are sample facts, not yours.' }));
    var le = this.state.meta.lastExportAt;
    if (!le || (Date.now() - Date.parse(le)) > 7 * 86400000) this.summaryEl.appendChild(h('p', { class: 'mpd-note', text: 'Saved only in this browser. ' + (le ? 'Last backup over a week ago.' : 'No backup exported yet.') }));
    void p;
  };

  // ---------- saving ----------
  A.changed = function (opts) {
    var self = this;
    opts = opts || {};
    this.saveInfo = { text: 'Saving…', level: 'info' }; this.saveEl.textContent = this.saveInfo.text;
    clearTimeout(this.saveTimer);
    this.saveTimer = setTimeout(function () { self.saveNow(); }, 500);
    if (!opts.quiet) { this.renderSummary(); this.renderNav(); }
  };
  A.saveNow = function () {
    clearTimeout(this.saveTimer);
    var r = this.store.save(this.state);
    var time = new Date().toTimeString().slice(0, 5);
    if (r.ok) this.saveInfo = { text: 'Saved in this browser · ' + time, level: 'ok' };
    else if (r.error === 'quota') { this.saveInfo = { text: 'Not saved: browser storage is full', level: 'warn' }; this.banner = { level: 'warn', text: 'Browser storage is full, so recent changes are not saved. Export a project backup now, then delete old tracks.' }; }
    else { this.saveInfo = { text: 'Not saved: storage blocked', level: 'warn' }; if (!this.banner) this.banner = { level: 'warn', text: 'This browser is blocking local storage. Export a project backup to keep your work.' }; }
    this.renderTop();
    return r;
  };
  A.announce = function (msg) { this.liveEl.textContent = ''; var el = this.liveEl; setTimeout(function () { el.textContent = msg; }, 30); };

  // ---------- generic form fields ----------
  A.factField = function (label, key, o) {
    var self = this; o = o || {};
    var t = this.track();
    var id = fid('f');
    var isProfile = key.indexOf('profile.') === 0;
    var get = function () {
      if (isProfile) { var p = self.profile(); return p ? p[key.slice(8)] : ''; }
      if (key.indexOf('links.') === 0) return t.facts.links[key.slice(6)];
      var v = t.facts[key]; return Array.isArray(v) ? v.join(', ') : v;
    };
    var help = o.help ? h('p', { class: 'mpd-help', id: id + '-help', text: o.help }) : null;
    var err = h('p', { class: 'mpd-field-error', id: id + '-err', hidden: true });
    var attrs = { id: id, 'data-key': key, 'aria-describedby': [help ? id + '-help' : '', id + '-err'].join(' ').trim(), value: get() || '' };
    var input;
    if (o.type === 'textarea') input = h('textarea', Object.assign(attrs, { rows: o.rows || 3 }));
    else if (o.type === 'select') {
      input = h('select', { id: id, 'data-key': key, 'aria-describedby': help ? id + '-help' : null }, o.options.map(function (op) { return h('option', { value: op[0], selected: String(get()) === op[0], text: op[1] }); }));
    } else input = h('input', Object.assign(attrs, { type: o.type || 'text', inputmode: o.inputmode || null, autocomplete: 'off' }));
    if (o.required) input.setAttribute('aria-required', 'true');
    function validate() {
      var v = input.value;
      var msg = '';
      if (o.url && v.trim() && !core.safeURL(v)) msg = 'Use a full https:// link. This link will not be used in copy until it is valid.';
      err.hidden = !msg; err.textContent = msg;
      input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    }
    var evt = o.type === 'select' ? 'change' : 'input';
    input.addEventListener(evt, function () {
      var v = input.value;
      if (isProfile) { var p = self.profile(); if (p) p[key.slice(8)] = v.slice(0, C.maxFieldChars); }
      else core.setFact(t, key, o.list ? v.split(',').map(function (x) { return x.trim(); }).filter(Boolean) : v);
      validate();
      if (o.onChange) o.onChange(v);
      self.changed();
    });
    validate();
    return h('div', { class: 'mpd-field' + (o.wide ? ' mpd-wide' : '') }, [
      h('label', { for: id }, [label, o.required ? h('span', { class: 'mpd-req', text: ' (needed for most drafts)' }) : null]), input, help, err
    ]);
  };

  A.stageHeader = function (container, title, intro) {
    container.appendChild(h('h3', { id: 'mpd-stage-heading', class: 'mpd-stage-title', text: title }));
    if (intro) container.appendChild(h('p', { class: 'mpd-intro', text: intro }));
  };
  A.stageFooter = function (container) {
    var self = this; var i = STAGES.map(function (s) { return s.id; }).indexOf(this.stage);
    container.appendChild(h('div', { class: 'mpd-stage-nav' }, [
      i > 0 ? h('button', { type: 'button', class: 'mpd-btn mpd-btn-quiet', onclick: function () { self.go(STAGES[i - 1].id); } }, '← ' + STAGES[i - 1].label) : h('span'),
      i < STAGES.length - 1 ? h('button', { type: 'button', class: 'mpd-btn mpd-btn-primary', onclick: function () { self.go(STAGES[i + 1].id); } }, STAGES[i + 1].label + ' →') : null
    ]));
  };

  // ---------- Stage 1: Track facts ----------
  A.renderFacts = function (m) {
    var self = this, t = this.track(), p = this.project();
    this.stageHeader(m, 'Track facts', 'Only the track title and artist name are needed here. Everything else is optional and only used where it fits.');
    if (t.titleReview && t.titleReview.status === 'pending') m.appendChild(this.titleReviewBox());

    // Profile
    var profSel = h('select', { id: fid('prof'), 'data-key': 'profile-select', onchange: function () {
      if (this.value === '__new') { var np = core.newProfile(''); self.state.profiles.push(np); p.profileId = np.id; }
      else p.profileId = this.value;
      self.changed(); self.render({ focusKey: 'profile.displayName' });
    } }, this.state.profiles.map(function (pr) { return h('option', { value: pr.id, selected: pr.id === p.profileId, text: pr.displayName || '(unnamed profile)' }); }).concat([h('option', { value: '__new', text: '+ New profile…' })]));
    m.appendChild(h('fieldset', { class: 'mpd-group' }, [
      h('legend', { text: 'Artist / project profile' }),
      h('p', { class: 'mpd-help', text: 'Profiles are reusable across tracks. Rights, links and formats belong to each track, so they never carry over to another project.' }),
      h('div', { class: 'mpd-field' }, [h('label', { for: profSel.id, text: 'Profile for this track' }), profSel]),
      h('div', { class: 'mpd-grid' }, [
        this.factField('Artist / project display name', 'profile.displayName', { required: true, onChange: function () { self.renderTop(); } }),
        this.factField('Solo or group', 'profile.kind', { type: 'select', options: [['solo', 'Solo (first person: I)'], ['group', 'Group (first person: we)']] }),
        this.factField('Label (optional)', 'profile.label'),
        this.factField('Artist link (optional)', 'profile.artistLink', { url: true, type: 'url' })
      ]),
      this.factField('Short artist bio (optional)', 'profile.bio', { type: 'textarea', help: 'Write only what is true. The desk never invents biography.' })
    ]));

    m.appendChild(h('fieldset', { class: 'mpd-group' }, [
      h('legend', { text: 'This track' }),
      h('div', { class: 'mpd-grid' }, [
        this.factField('Track title', 'title', { required: true, help: 'The exact release title. Promotional headlines go in the next field.', onChange: function () { self.renderTop(); } }),
        this.factField('Title status', 'titleStatus', { type: 'select', options: [['final', 'Final title'], ['working', 'Working title']] }),
        this.factField('Marketing headline (optional)', 'headline', { help: 'For YouTube or ads. Never replaces the release title on streaming services.' }),
        this.factField('Release status', 'releaseStatus', { type: 'select', options: [['upcoming', 'Upcoming'], ['released', 'Already released'], ['undated', 'No date yet']] }),
        this.factField('Release date (optional)', 'releaseDate', { type: 'date' }),
        this.factField('Time zone for release (optional)', 'timezone'),
        this.factField('Duration (optional)', 'duration', { help: 'For example 6:12.' }),
        this.factField('Parent release name (optional)', 'releaseName'),
        this.factField('Release type', 'releaseType', { type: 'select', options: [['single', 'Single'], ['ep', 'EP'], ['album', 'Album']], help: 'The desk drafts one track at a time. EP and album copy is not managed as a whole yet.' })
      ])
    ]));

    m.appendChild(h('details', { class: 'mpd-disclose' }, [
      h('summary', { text: 'Credits and links (optional)' }),
      this.factField('Collaborators and roles', 'collaborators', { type: 'textarea', help: 'One per line, for example "Sam Lee: mastering". Only listed people are credited.' }),
      h('div', { class: 'mpd-grid' }, [
        this.factField('Pre-save link', 'links.presave', { url: true, type: 'url' }),
        this.factField('Listen link', 'links.listen', { url: true, type: 'url' }),
        this.factField('Store / download link', 'links.store', { url: true, type: 'url' })
      ])
    ]));
    m.appendChild(h('details', { class: 'mpd-disclose', open: t.facts.formats.length || t.facts.rights ? true : null }, [
      h('summary', { text: 'Formats, rights and licensing (optional)' }),
      h('p', { class: 'mpd-help', text: 'Only fill these if they are true for this track. Store copy mentions formats and licensing only from these fields, word for word.' }),
      this.chipGroup(C.chipGroups.filter(function (g) { return g.id === 'formats'; })[0]),
      this.factField('Licensing / usage terms, as you want them stated', 'rights', { type: 'textarea', help: 'Example: "Licensed for use in personal and client video projects. See the licence page for terms." Leave empty if unsure.' })
    ]));
    m.appendChild(h('details', { class: 'mpd-disclose' }, [
      h('summary', { text: 'Organisation IDs (optional, never used in copy)' }),
      h('div', { class: 'mpd-grid' }, [this.factField('ISRC', 'isrc'), this.factField('UPC', 'upc')]),
      h('p', { class: 'mpd-help', text: 'Paste codes you were given. The desk never generates them.' })
    ]));
    this.stageFooter(m);
  };

  A.titleReviewBox = function () {
    var self = this, t = this.track(), r = t.titleReview;
    return h('div', { class: 'mpd-callout', role: 'group', 'aria-label': 'Title needs review' }, [
      h('h4', { text: 'Title needs your review' }),
      h('p', { text: 'The imported "' + r.source + '" begins with "' + r.alternate + '", but the track name is "' + r.canonical + '". Nothing has been renamed.' }),
      h('div', { class: 'mpd-actions' }, [
        h('button', { type: 'button', class: 'mpd-btn', onclick: function () { core.setFact(t, 'headline', r.alternate); r.status = 'headline'; self.changed(); self.render(); self.announce('Saved as the YouTube headline. Release title unchanged.'); } }, 'Use "' + r.alternate + '" as a marketing headline only'),
        h('button', { type: 'button', class: 'mpd-btn mpd-btn-quiet', onclick: function () { r.status = 'dismissed'; self.changed(); self.render(); } }, 'Keep "' + r.canonical + '", ignore the other')
      ]),
      h('p', { class: 'mpd-help', text: 'If "' + r.alternate + '" is actually the real title, change the Track title field yourself.' })
    ]);
  };

  // ---------- chips ----------
  A.chipGroup = function (g) {
    var self = this, t = this.track();
    var selected = t.facts[g.id] || [];
    var custom = (this.state.customChips[g.id] || []);
    var all = core.util.dedupe(g.options.concat(custom).concat(selected));
    var q = (this.chipSearch[g.id] || '').toLowerCase();
    var listId = fid('chips');
    var wrap = h('fieldset', { class: 'mpd-chipgroup', 'data-group': g.id });
    wrap.appendChild(h('legend', { text: g.label }));
    if (g.hint) wrap.appendChild(h('p', { class: 'mpd-help', text: g.hint }));
    if (all.length > 10) {
      var sid = fid('search');
      wrap.appendChild(h('div', { class: 'mpd-chip-search' }, [
        h('label', { for: sid, class: 'mpd-sr-only', text: 'Filter ' + g.label }),
        h('input', { id: sid, type: 'search', 'data-key': 'search-' + g.id, placeholder: 'Filter ' + g.label.toLowerCase(), value: this.chipSearch[g.id] || '', 'aria-controls': listId,
          oninput: function () { self.chipSearch[g.id] = this.value; self.renderChipList(g, list); } })
      ]));
    }
    var list = h('div', { class: 'mpd-chips', id: listId, role: 'group', 'aria-label': g.label + ' options' });
    this.renderChipList(g, list);
    wrap.appendChild(list);
    void q;
    var addId = fid('add');
    var addInput = h('input', { id: addId, type: 'text', 'data-key': 'add-' + g.id, placeholder: 'Add your own', maxlength: '60', onkeydown: function (e) { if (e.key === 'Enter') { e.preventDefault(); add(); } } });
    function add() {
      var v = addInput.value.trim().replace(/\s+/g, ' ');
      if (!v) return;
      var cc = self.state.customChips[g.id] = self.state.customChips[g.id] || [];
      if (!all.some(function (x) { return x.toLowerCase() === v.toLowerCase(); })) cc.push(v);
      var existing = all.filter(function (x) { return x.toLowerCase() === v.toLowerCase(); })[0] || v;
      if ((t.facts[g.id] || []).indexOf(existing) < 0) core.setFact(t, g.id, (t.facts[g.id] || []).concat([existing]));
      self.changed(); self.render({ focusKey: 'add-' + g.id }); self.announce('Added ' + existing);
    }
    var presets = this.state.presets.filter(function (p) { return p.group === g.id; });
    var presetSel = presets.length ? h('select', { 'aria-label': 'Apply a saved ' + g.label + ' preset', 'data-key': 'preset-' + g.id, onchange: function () {
      var pr = presets.filter(function (x) { return x.id === this.value; }, this)[0]; if (!pr) return;
      core.setFact(t, g.id, core.util.dedupe((t.facts[g.id] || []).concat(pr.values))); self.changed(); self.render({ focusKey: 'preset-' + g.id }); self.announce('Applied preset ' + pr.name);
    } }, [h('option', { value: '', text: 'Apply preset…' })].concat(presets.map(function (p) { return h('option', { value: p.id, text: p.name }); }))) : null;
    wrap.appendChild(h('div', { class: 'mpd-chip-tools' }, [
      h('label', { for: addId, class: 'mpd-sr-only', text: 'Add your own ' + g.label }), addInput,
      h('button', { type: 'button', class: 'mpd-btn', onclick: add }, 'Add'),
      selected.length ? h('button', { type: 'button', class: 'mpd-btn mpd-btn-quiet', 'data-key': 'clear-' + g.id, onclick: function () { core.setFact(t, g.id, []); self.changed(); self.render({ focusKey: 'add-' + g.id }); self.announce(g.label + ' cleared'); } }, 'Clear ' + g.label.toLowerCase()) : null,
      selected.length ? h('button', { type: 'button', class: 'mpd-btn mpd-btn-quiet', onclick: function () { self.savePreset(g); } }, 'Save as preset') : null,
      presetSel
    ]));
    return wrap;
  };
  A.renderChipList = function (g, list) {
    var self = this, t = this.track();
    var selected = t.facts[g.id] || [];
    var all = core.util.dedupe(g.options.concat(this.state.customChips[g.id] || []).concat(selected));
    var q = (this.chipSearch[g.id] || '').toLowerCase();
    list.textContent = '';
    var shown = all.filter(function (o) { return !q || o.toLowerCase().indexOf(q) >= 0 || selected.indexOf(o) >= 0; });
    shown.forEach(function (o) {
      var on = selected.indexOf(o) >= 0;
      var isCustom = g.options.indexOf(o) < 0;
      var primary = g.id === 'genres' && selected[0] === o;
      list.appendChild(h('button', { type: 'button', class: 'mpd-chip' + (on ? ' is-on' : '') + (isCustom ? ' is-custom' : ''), 'aria-pressed': on ? 'true' : 'false', 'data-key': 'chip-' + g.id + '-' + o,
        onclick: function () {
          var cur = (t.facts[g.id] || []).slice();
          var i = cur.indexOf(o); if (i >= 0) cur.splice(i, 1); else cur.push(o);
          core.setFact(t, g.id, cur); self.changed();
          self.render({ focusKey: 'chip-' + g.id + '-' + o });
          self.announce(o + (i >= 0 ? ' removed' : ' selected'));
        } }, [on ? h('span', { 'aria-hidden': 'true', class: 'mpd-chip-mark', text: '✓ ' }) : null, o, primary ? h('span', { class: 'mpd-chip-note', text: ' (primary)' }) : null, isCustom ? h('span', { class: 'mpd-sr-only', text: ' (your own)' }) : null]));
    });
    if (!shown.length) list.appendChild(h('p', { class: 'mpd-help', text: 'No match. Add it as your own below.' }));
  };
  A.savePreset = function (g) {
    var self = this, t = this.track();
    var nameId = fid('pname');
    var input = h('input', { id: nameId, type: 'text', maxlength: '60', value: t.facts[g.id].slice(0, 3).join(' + ') });
    this.openDialog({ title: 'Save ' + g.label.toLowerCase() + ' preset', body: [h('label', { for: nameId, text: 'Preset name' }), input, h('p', { class: 'mpd-help', text: 'Saves: ' + t.facts[g.id].join(', ') })],
      actions: [{ label: 'Cancel', value: null }, { label: 'Save preset', value: 'save', primary: true }], initialFocus: input }).then(function (v) {
      if (v !== 'save' || !input.value.trim()) return;
      self.state.presets.push({ id: core.util.uid('pre'), name: input.value.trim(), group: g.id, values: t.facts[g.id].slice() });
      self.changed(); self.render(); self.announce('Preset saved');
    });
  };

  // ---------- Stage 2: Sound & story ----------
  A.renderSound = function (m) {
    var self = this, t = this.track();
    this.stageHeader(m, 'Sound & story', 'Pick what is true about the music. Each chip is a fact used in drafts; nothing is hidden.');
    var pending = t.suggestions.filter(function (s) { return s.status === 'pending'; });
    if (pending.length) {
      var box = h('div', { class: 'mpd-callout' }, [h('h4', { text: 'Found in imported text: confirm before use' }),
        h('p', { class: 'mpd-help', text: 'These were matched in the imported drafts. They are not facts until you add them.' })]);
      var ul = h('ul', { class: 'mpd-suggest' });
      pending.slice(0, 40).forEach(function (s) {
        var groupLabel = s.group === 'keywords' ? 'Keyword' : s.group === 'artworkScene' ? 'Artwork scene' : (C.chipGroups.filter(function (g) { return g.id === s.group; })[0] || {}).label;
        ul.appendChild(h('li', null, [
          h('span', { text: groupLabel + ': ' }), h('strong', { text: s.value.length > 90 ? s.value.slice(0, 90) + '…' : s.value }),
          h('span', { class: 'mpd-help', text: ' (from "' + s.evidence + '")' }),
          h('span', { class: 'mpd-actions-inline' }, [
            h('button', { type: 'button', class: 'mpd-btn mpd-btn-small', 'data-key': 'sug-add-' + s.id, onclick: function () { core.acceptSuggestion(t, s); self.changed(); self.render(); self.announce('Added ' + s.value); } }, 'Add'),
            h('button', { type: 'button', class: 'mpd-btn mpd-btn-small mpd-btn-quiet', onclick: function () { s.status = 'dismissed'; self.changed(); self.render(); } }, 'Dismiss')
          ])
        ]));
      });
      box.appendChild(ul);
      box.appendChild(h('button', { type: 'button', class: 'mpd-btn mpd-btn-quiet', onclick: function () { pending.forEach(function (s) { s.status = 'dismissed'; }); self.changed(); self.render(); } }, 'Dismiss all suggestions'));
      m.appendChild(box);
    }
    m.appendChild(this.factField('Short sound description', 'soundSummary', { type: 'textarea', required: true, wide: true,
      help: 'One or two plain sentences about what you hear. Example: "Slow synth drones and soft piano over a steady low pulse."' }));
    C.chipGroups.filter(function (g) { return g.id !== 'formats'; }).forEach(function (g) { m.appendChild(self.chipGroup(g)); });

    m.appendChild(h('details', { class: 'mpd-disclose', open: t.facts.story || t.facts.frequencyNote ? true : null }, [
      h('summary', { text: 'Story, details and frequency notes (optional)' }),
      this.factField('Story or inspiration', 'story', { type: 'textarea', help: 'Your own words. Used as written.' }),
      h('div', { class: 'mpd-grid' }, [
        this.factField('Vocals', 'vocal', { type: 'select', options: [['', 'Not specified'], ['instrumental', 'Instrumental'], ['vocal', 'With vocals']] }),
        this.factField('Language (if vocal)', 'language'),
        this.factField('Tempo', 'tempo', { help: 'A number becomes "82 BPM".', inputmode: 'decimal' }),
        this.factField('Key', 'key')
      ]),
      this.factField('Frequency or tuning note', 'frequencyNote', { type: 'textarea', help: 'Used word for word. Describe it accurately, for example "The harmony centres on 963 Hz; it is not a constant pure tone." Never a health claim.' })
    ]));
    m.appendChild(h('details', { class: 'mpd-disclose', open: t.facts.artworkScene ? true : null }, [
      h('summary', { text: 'Artwork scene (visual only, optional)' }),
      this.factField('What the artwork shows', 'artworkScene', { type: 'textarea', help: 'Only used in the thumbnail brief. A castle in the artwork does not mean castle sounds, so scene words are flagged if they turn up in sound copy.' })
    ]));
    m.appendChild(h('details', { class: 'mpd-disclose', open: t.facts.references.length ? true : null }, [
      h('summary', { text: 'Similar-artist references and keywords (optional)' }),
      this.factField('Similar artists, comma separated', 'references', { list: true }),
      h('div', { class: 'mpd-field' }, [h('label', { class: 'mpd-check' }, [
        h('input', { type: 'checkbox', 'data-key': 'referencesConfirmed', checked: t.facts.referencesConfirmed, onchange: function () { core.setFact(t, 'referencesConfirmed', this.checked); self.changed(); } }),
        ' Name these as reference points in pitches. They are listed as references only, never as endorsement or affiliation.'])]),
      this.factField('Keywords for research, comma separated', 'keywords', { list: true, help: 'Used in the tag cluster only, never stuffed into sentences. Not proof of demand.' })
    ]));
    m.appendChild(this.voiceControls());
    this.stageFooter(m);
  };
  A.voiceControls = function () {
    var self = this, s = this.state.settings;
    function sel(label, key, options, help) {
      var id = fid('v');
      return h('div', { class: 'mpd-field' }, [h('label', { for: id, text: label }),
        h('select', { id: id, 'data-key': 'set-' + key, onchange: function () { s[key] = this.value; self.changed(); } }, options.map(function (o) { return h('option', { value: o[0], selected: s[key] === o[0], text: o[1] }); })),
        help ? h('p', { class: 'mpd-help', text: help }) : null]);
    }
    return h('fieldset', { class: 'mpd-group' }, [
      h('legend', { text: 'Voice' }),
      h('div', { class: 'mpd-grid' }, [
        sel('Tone', 'tone', [['warm', 'Warm'], ['plain', 'Plain'], ['concise', 'Concise'], ['descriptive', 'Descriptive']]),
        sel('Person', 'person', [['third', 'Third person (artist name)'], ['first', 'First person (I / we)']]),
        sel('Length', 'length', [['short', 'Short'], ['standard', 'Standard'], ['extended', 'Extended']], 'Applies where the output allows it.'),
        h('div', { class: 'mpd-field' }, [h('span', { class: 'mpd-label', text: 'Wording variant: ' + s.seed }),
          h('button', { type: 'button', class: 'mpd-btn', 'data-key': 'seed', onclick: function () { s.seed = (s.seed % 97) + 1; self.changed(); self.render({ focusKey: 'seed' }); self.announce('Variant ' + s.seed + '. Drafts using it are now marked stale.'); } }, 'Try another variant'),
          h('p', { class: 'mpd-help', text: 'Same facts and variant always give the same draft.' })])
      ])
    ]);
  };

  // ---------- Stage 3: Destinations ----------
  A.renderDest = function (m) {
    var self = this, t = this.track();
    this.stageHeader(m, 'Destinations', 'Choose where this track\'s copy is going. You can add your own destinations with your own templates.');
    var dests = core.allDestinations(this.state);
    var list = h('div', { class: 'mpd-dests' });
    dests.forEach(function (d) {
      var on = t.destinations.indexOf(d.id) >= 0;
      var cbId = fid('dest');
      var outs = h('ul', { class: 'mpd-dest-outputs' });
      d.outputs.forEach(function (oid) {
        var def = core.outputDef(self.state, oid); if (!def) return;
        var rule = core.ruleFor(self.state, oid);
        var limId = fid('lim');
        var ov = self.state.settings.limitOverrides[oid];
        outs.appendChild(h('li', null, [
          h('span', { class: 'mpd-out-name', text: def.label }),
          h('span', { class: 'mpd-rule', 'data-kind': rule.kind, text: ruleText(rule) }),
          rule.source ? h('a', { href: rule.source, target: '_blank', rel: 'noopener noreferrer', class: 'mpd-source' }, 'source (checked ' + rule.checked + ')') : null,
          h('span', { class: 'mpd-limit-edit' }, [
            h('label', { for: limId, text: 'Your limit' }),
            h('input', { id: limId, type: 'number', min: '1', max: '100000', inputmode: 'numeric', 'data-key': 'lim-' + oid, value: ov ? ov.max : '', placeholder: 'none',
              onchange: function () { var n = parseInt(this.value, 10); if (n > 0) self.state.settings.limitOverrides[oid] = { max: n }; else delete self.state.settings.limitOverrides[oid]; self.changed(); self.render({ focusKey: 'lim-' + oid }); } })
          ])
        ]));
      });
      var card = h('div', { class: 'mpd-dest' + (on ? ' is-on' : '') }, [
        h('div', { class: 'mpd-dest-head' }, [
          h('input', { type: 'checkbox', id: cbId, 'data-key': 'dest-' + d.id, checked: on, onchange: function () {
            var cur = t.destinations.slice(); var i = cur.indexOf(d.id); if (i >= 0) cur.splice(i, 1); else cur.push(d.id);
            t.destinations = cur; self.changed(); self.render({ focusKey: 'dest-' + d.id });
          } }),
          h('label', { for: cbId, class: 'mpd-dest-name' }, [d.name, d.builtIn ? null : h('span', { class: 'mpd-badge', text: 'custom' })])
        ]),
        d.note ? h('p', { class: 'mpd-help', text: d.note }) : null,
        outs,
        h('div', { class: 'mpd-actions' }, d.builtIn ? [
          h('button', { type: 'button', class: 'mpd-btn mpd-btn-small mpd-btn-quiet', onclick: function () { self.editDestination(null, d); } }, 'Duplicate as custom')
        ] : [
          h('button', { type: 'button', class: 'mpd-btn mpd-btn-small', onclick: function () { self.editDestination(d); } }, 'Edit'),
          h('button', { type: 'button', class: 'mpd-btn mpd-btn-small mpd-btn-quiet', onclick: function () { self.editDestination(null, d); } }, 'Duplicate'),
          h('button', { type: 'button', class: 'mpd-btn mpd-btn-small mpd-btn-danger', onclick: function () { self.deleteDestination(d); } }, 'Delete')
        ])
      ]);
      list.appendChild(card);
    });
    m.appendChild(list);
    m.appendChild(h('div', { class: 'mpd-actions' }, [h('button', { type: 'button', class: 'mpd-btn', onclick: function () { self.editDestination(null); } }, '+ Add custom destination')]));
    m.appendChild(h('p', { class: 'mpd-help', text: 'Limits are counted in ' + C.countingModel + ' "Unknown" means no official number was found, not that any length is accepted. Your own limits are labelled as yours, never as official.' }));
    this.stageFooter(m);
  };
  function ruleText(rule) {
    var parts = [];
    if (rule.min) parts.push('min ' + rule.min);
    if (rule.max) parts.push('max ' + rule.max);
    var kind = { hard: 'official maximum', 'hard-user': 'your limit, within the official maximum', guideline: 'official guideline', preference: 'suggestion, editable', user: 'your limit, not official', unknown: 'limit unknown' }[rule.kind] || rule.kind;
    return (parts.length ? parts.join(' / ') + ' · ' : '') + kind;
  }

  A.deleteDestination = function (d) {
    var self = this;
    this.confirm('Delete "' + d.name + '"?', 'This removes the destination and its templates. Text already drafted for it stays in your tracks but is no longer shown. This cannot be undone except from a backup.', 'Delete destination', true).then(function (ok) {
      if (!ok) return;
      self.state.customDestinations = self.state.customDestinations.filter(function (x) { return x.id !== d.id; });
      var stillUsed = {}; self.state.customDestinations.forEach(function (x) { x.outputs.forEach(function (o) { stillUsed[o] = 1; }); });
      self.state.customOutputs = self.state.customOutputs.filter(function (o) { return stillUsed[o.id] || d.outputs.indexOf(o.id) < 0; });
      self.state.projects.forEach(function (p) { p.tracks.forEach(function (t) { t.destinations = t.destinations.filter(function (x) { return x !== d.id; }); }); });
      self.changed(); self.render(); self.announce('Destination deleted');
    });
  };

  // Custom destination editor (dialog)
  A.editDestination = function (existing, copyFrom) {
    var self = this, t = this.track(), prof = this.profile();
    var src = existing || copyFrom;
    var draft = {
      id: existing ? existing.id : core.util.uid('dest'),
      name: src ? (existing ? src.name : src.name + ' (copy)') : '',
      note: src ? src.note || '' : '',
      outputs: (src ? src.outputs : []).map(function (oid) {
        var def = core.outputDef(self.state, oid) || {};
        var v = def.template != null ? def.template : (def.variants && def.variants[0] ? def.variants[0].text : '');
        var rule = core.ruleFor(self.state, oid);
        return { id: existing ? oid : core.util.uid('out'), label: def.label || 'Output', template: v, required: (def.required || []).slice(), limit: def.limit || (rule.max || ''), mode: def.html || def.mode === 'html' ? 'html' : 'plain', length: def.length || '' };
      })
    };
    if (!draft.outputs.length) draft.outputs.push({ id: core.util.uid('out'), label: 'Description', template: '{{title}} is {{aDescriptor}} track[[ by {{artist}}]]. {{sound}}', required: ['title', 'genre', 'sound'], limit: '', mode: 'plain', length: '' });
    var body = h('div', { class: 'mpd-editor' });
    var nameId = fid('dn');
    var nameInput = h('input', { id: nameId, type: 'text', maxlength: '120', value: draft.name, oninput: function () { draft.name = this.value; } });
    var noteId = fid('dnote');
    body.appendChild(h('div', { class: 'mpd-field' }, [h('label', { for: nameId, text: 'Destination name' }), nameInput]));
    body.appendChild(h('div', { class: 'mpd-field' }, [h('label', { for: noteId, text: 'Note (optional)' }), h('input', { id: noteId, type: 'text', maxlength: '300', value: draft.note, oninput: function () { draft.note = this.value; } })]));
    var outsWrap = h('div');
    body.appendChild(outsWrap);
    body.appendChild(h('button', { type: 'button', class: 'mpd-btn', onclick: function () { draft.outputs.push({ id: core.util.uid('out'), label: 'New output', template: '', required: ['title'], limit: '', mode: 'plain', length: '' }); drawOutputs(); } }, '+ Add output'));
    body.appendChild(h('p', { class: 'mpd-help', text: 'Templates are plain text. {{token}} inserts a fact. [[ … ]] wraps an optional part that disappears if a fact inside it is empty. [[std: …]] and [[ext: …]] only appear at standard or extended length. No code runs.' }));

    function drawOutputs() {
      outsWrap.textContent = '';
      draft.outputs.forEach(function (o, idx) {
        var box = h('fieldset', { class: 'mpd-group' }, [h('legend', { text: 'Output ' + (idx + 1) })]);
        var lid = fid('ol'), tid = fid('ot'), limid = fid('olim'), modeId = fid('om'), lenId = fid('olen'), phId = fid('oph');
        var preview = h('pre', { class: 'mpd-preview', 'aria-live': 'polite' });
        var warn = h('p', { class: 'mpd-field-error' });
        var ta = h('textarea', { id: tid, rows: 5, value: o.template, oninput: function () { o.template = this.value; refresh(); } });
        function refresh() {
          var def = core.normalizeOutputDef(Object.assign({}, o, { id: o.id }));
          var ctx = core.buildContext(t, prof, self.state.settings);
          var r = core.renderTemplate(def.template, ctx, { length: def.length || self.state.settings.length });
          preview.textContent = r.text || '(empty with the current facts)';
          var msgs = [];
          if (def.unknownTokens.length) msgs.push('Unknown placeholders: ' + def.unknownTokens.join(', ') + '. They will be left out.');
          if (/\[\[(?![\s\S]*\]\])/.test(def.template)) msgs.push('An optional section [[ is not closed.');
          warn.textContent = msgs.join(' '); warn.hidden = !msgs.length;
        }
        var ph = h('select', { id: phId }, C.placeholders.map(function (p) { return h('option', { value: p[0], text: p[1] + ' {{' + p[0] + '}}' }); }));
        box.appendChild(h('div', { class: 'mpd-grid' }, [
          h('div', { class: 'mpd-field' }, [h('label', { for: lid, text: 'Output label' }), h('input', { id: lid, type: 'text', maxlength: '120', value: o.label, oninput: function () { o.label = this.value; } })]),
          h('div', { class: 'mpd-field' }, [h('label', { for: limid, text: 'Your character limit (optional)' }), h('input', { id: limid, type: 'number', min: '1', value: o.limit, oninput: function () { o.limit = this.value; } }), h('p', { class: 'mpd-help', text: 'Shown as your limit, not an official one.' })]),
          h('div', { class: 'mpd-field' }, [h('label', { for: modeId, text: 'Format' }), h('select', { id: modeId, onchange: function () { o.mode = this.value; } }, [h('option', { value: 'plain', selected: o.mode !== 'html', text: 'Plain text' }), h('option', { value: 'html', selected: o.mode === 'html', text: 'Plain text + limited HTML copy' })])]),
          h('div', { class: 'mpd-field' }, [h('label', { for: lenId, text: 'Length' }), h('select', { id: lenId, onchange: function () { o.length = this.value; refresh(); } }, [['', 'Use voice setting'], ['short', 'Short'], ['standard', 'Standard'], ['extended', 'Extended']].map(function (x) { return h('option', { value: x[0], selected: o.length === x[0], text: x[1] }); }))])
        ]));
        box.appendChild(h('div', { class: 'mpd-field' }, [h('label', { for: tid, text: 'Template' }), ta]));
        box.appendChild(h('div', { class: 'mpd-chip-tools' }, [h('label', { for: phId, text: 'Placeholder' }), ph,
          h('button', { type: 'button', class: 'mpd-btn mpd-btn-small', onclick: function () {
            var tok = '{{' + ph.value + '}}'; var s = ta.selectionStart || ta.value.length, e = ta.selectionEnd || s;
            ta.value = ta.value.slice(0, s) + tok + ta.value.slice(e); o.template = ta.value; ta.focus(); try { ta.setSelectionRange(s + tok.length, s + tok.length); } catch (er) { /* ignore */ } refresh();
          } }, 'Insert')]));
        var req = h('div', { class: 'mpd-checks', role: 'group', 'aria-label': 'Required facts' }, [h('span', { class: 'mpd-label', text: 'Needs these facts to count as ready: ' })]);
        Object.keys(C.factLabels).forEach(function (k) {
          req.appendChild(h('label', { class: 'mpd-check' }, [h('input', { type: 'checkbox', checked: o.required.indexOf(k) >= 0, onchange: function () { var i = o.required.indexOf(k); if (this.checked && i < 0) o.required.push(k); if (!this.checked && i >= 0) o.required.splice(i, 1); } }), ' ' + C.factLabels[k].label]));
        });
        box.appendChild(req);
        box.appendChild(h('p', { class: 'mpd-label', text: 'Preview with this track\'s facts:' }));
        box.appendChild(preview); box.appendChild(warn);
        box.appendChild(h('button', { type: 'button', class: 'mpd-btn mpd-btn-small mpd-btn-danger', onclick: function () { if (draft.outputs.length > 1) { draft.outputs.splice(idx, 1); drawOutputs(); } } , disabled: draft.outputs.length < 2 }, 'Remove this output'));
        outsWrap.appendChild(box);
        refresh();
      });
    }
    drawOutputs();
    this.openDialog({ title: existing ? 'Edit destination' : 'New custom destination', body: body, wide: true, initialFocus: nameInput,
      actions: [{ label: 'Cancel', value: null }, { label: existing ? 'Save changes' : 'Create destination', value: 'save', primary: true }] }).then(function (v) {
      if (v !== 'save') return;
      var defs = draft.outputs.map(function (o) { return core.normalizeOutputDef({ id: o.id, label: o.label, template: o.template, required: o.required, limit: o.limit, mode: o.mode, length: o.length }); });
      self.state.customOutputs = self.state.customOutputs.filter(function (o) { return !(existing && existing.outputs.indexOf(o.id) >= 0); }).concat(defs);
      var dest = { id: draft.id, name: draft.name.trim() || 'Custom destination', note: draft.note.trim(), outputs: defs.map(function (d) { return d.id; }) };
      if (existing) self.state.customDestinations = self.state.customDestinations.map(function (d) { return d.id === existing.id ? dest : d; });
      else { self.state.customDestinations.push(dest); if (t.destinations.indexOf(dest.id) < 0) t.destinations.push(dest.id); }
      self.changed(); self.render(); self.announce('Destination saved');
    });
  };

  // ---------- Stage 4: Draft desk ----------
  A.renderDraft = function (m) {
    var self = this, t = this.track();
    this.stageHeader(m, 'Draft desk', 'Drafts are assembled from your facts with fixed templates (not AI). Edit anything. Your edits are never replaced without asking.');
    var ids = core.selectedOutputIds(this.state, t);
    if (!ids.length) {
      m.appendChild(h('p', { class: 'mpd-callout', text: 'No destinations chosen yet.' }));
      m.appendChild(h('button', { type: 'button', class: 'mpd-btn mpd-btn-primary', onclick: function () { self.go('dest'); } }, 'Choose destinations'));
      return;
    }
    var searchId = fid('os');
    var incId = fid('inc');
    m.appendChild(h('div', { class: 'mpd-toolbar' }, [
      h('button', { type: 'button', class: 'mpd-btn mpd-btn-primary', 'data-key': 'draft-all', onclick: function () { self.draftOutputs(self.visibleIds(ids)); } }, 'Draft shown outputs'),
      h('span', { class: 'mpd-search' }, [h('label', { for: searchId, class: 'mpd-sr-only', text: 'Filter outputs' }),
        h('input', { id: searchId, type: 'search', 'data-key': 'out-filter', placeholder: 'Filter outputs', value: this.outputFilter, oninput: function () { self.outputFilter = this.value; self.drawCards(cards, ids); } })]),
      h('button', { type: 'button', class: 'mpd-btn', onclick: function () { self.copyMany(ids.filter(function (id) { return self.selected[id]; }), 'selected'); } }, 'Copy selected'),
      h('button', { type: 'button', class: 'mpd-btn', onclick: function () { self.copyMany(ids, 'all'); } }, 'Copy all'),
      h('label', { class: 'mpd-check', for: incId }, [h('input', { id: incId, type: 'checkbox', checked: this.includeIncomplete, onchange: function () { self.includeIncomplete = this.checked; } }), ' Include drafts that still need facts'])
    ]));
    m.appendChild(this.reviewPanel(ids));
    var cards = h('div', { class: 'mpd-cards' });
    m.appendChild(cards);
    this.drawCards(cards, ids);
    this.stageFooter(m);
  };
  A.visibleIds = function (ids) {
    var self = this, q = this.outputFilter.trim().toLowerCase();
    if (!q) return ids;
    return ids.filter(function (id) { var def = core.outputDef(self.state, id); var d = core.destinationOf(self.state, id); return (def.label + ' ' + (d ? d.name : '') + ' ' + (def.family || '')).toLowerCase().indexOf(q) >= 0; });
  };
  A.drawCards = function (cards, ids) {
    var self = this;
    cards.textContent = '';
    var vis = this.visibleIds(ids);
    var lastDest = null;
    vis.forEach(function (id) {
      var d = core.destinationOf(self.state, id);
      if (d && d.id !== lastDest) { cards.appendChild(h('h4', { class: 'mpd-dest-title', text: d.name })); lastDest = d.id; }
      cards.appendChild(self.outputCard(id));
    });
    if (!vis.length) cards.appendChild(h('p', { class: 'mpd-help', text: 'No outputs match that filter.' }));
  };

  A.reviewPanel = function (ids) {
    var self = this, t = this.track(), prof = this.profile();
    var c = this.counts();
    var missing = {};
    ids.forEach(function (id) { core.outputStatus(self.state, t, id, prof).missing.forEach(function (k) { missing[k] = (missing[k] || 0) + 1; }); });
    var panel = h('details', { class: 'mpd-review', open: true }, [h('summary', null, ['Review: ', c.ready + ' ready to copy, ' + c.draft + ' draft, ' + c.empty + ' empty' + (c.stale ? ', ' + c.stale + ' stale' : '') + (c.review ? ', ' + c.review + ' to review' : '')])]);
    panel.appendChild(h('p', { class: 'mpd-help', text: '"Ready to copy" only means the draft has its facts and no blocking warnings. It does not mean a platform will accept it.' }));
    var mk = Object.keys(missing);
    if (mk.length) {
      var ul = h('ul', { class: 'mpd-missing-list' });
      mk.forEach(function (k) {
        var fl = C.factLabels[k] || { label: k, stage: 'facts' };
        ul.appendChild(h('li', null, [h('button', { type: 'button', class: 'mpd-link', onclick: function () { self.go(fl.stage, fl.field); } }, 'Add ' + fl.label), ' (needed by ' + missing[k] + ' output' + (missing[k] > 1 ? 's' : '') + ')']));
      });
      panel.appendChild(h('h5', { text: 'Missing facts' })); panel.appendChild(ul);
    }
    if (t.titleReview && t.titleReview.status === 'pending') { panel.appendChild(this.titleReviewBox()); }
    var claims = t.claimsReview.filter(function (x) { return x.status === 'unconfirmed'; });
    if (claims.length) {
      panel.appendChild(h('h5', { text: 'Imported claims to confirm (' + claims.length + ')' }));
      panel.appendChild(h('p', { class: 'mpd-help', text: 'Found in imported text. They are not used in new drafts. Confirm only what is true for this track; the warning then clears where that wording appears.' }));
      var cl = h('ul', { class: 'mpd-claims' });
      claims.forEach(function (cm) {
        cl.appendChild(h('li', { 'data-risk': cm.risk }, [
          h('span', { class: 'mpd-risk', text: cm.risk === 'high' ? 'High risk' : cm.risk === 'medium' ? 'Check' : 'Note' }), ' ',
          h('strong', { text: '"' + cm.match + '"' }), ' ', h('span', { text: cm.label + ' · in ' + cm.sources.slice(0, 3).join(', ') + (cm.sources.length > 3 ? ' +' + (cm.sources.length - 3) : '') }),
          h('span', { class: 'mpd-actions-inline' }, cm.kind === 'health' ? [h('span', { class: 'mpd-help', text: 'Health outcomes cannot be confirmed here. Remove the wording.' }),
            h('button', { type: 'button', class: 'mpd-btn mpd-btn-small mpd-btn-quiet', onclick: function () { core.setClaimStatus(t, cm.id, 'removed'); self.changed(); self.render(); } }, 'Noted')] : [
            h('button', { type: 'button', class: 'mpd-btn mpd-btn-small', onclick: function () { core.setClaimStatus(t, cm.id, 'confirmed'); self.changed(); self.render(); self.announce('Confirmed ' + cm.match); } }, 'True for this track'),
            h('button', { type: 'button', class: 'mpd-btn mpd-btn-small mpd-btn-quiet', onclick: function () { core.setClaimStatus(t, cm.id, 'removed'); self.changed(); self.render(); self.announce('Marked not confirmed. Remove it from any text that still uses it.'); } }, 'Not true / unsure')
          ])
        ]));
      });
      panel.appendChild(cl);
    }
    return panel;
  };

  function badge(text, kind) { return h('span', { class: 'mpd-badge', 'data-kind': kind || null, text: text }); }

  A.outputCard = function (id) {
    var self = this, t = this.track(), prof = this.profile();
    var st = core.outputStatus(this.state, t, id, prof);
    var def = st.def, rec = st.rec;
    var taId = 'mpd-out-' + id.replace(/[^a-z0-9_-]/gi, '');
    var card = h('article', { class: 'mpd-card', 'data-output': id, 'aria-labelledby': taId + '-h' });
    var meta = h('div', { class: 'mpd-card-meta', id: taId + '-meta', 'aria-live': 'polite' });
    var badges = h('div', { class: 'mpd-badges' });
    var selId = fid('sel');
    var ta = h('textarea', { id: taId, 'data-key': 'out-' + id, rows: Math.min(12, Math.max(2, Math.ceil((rec.text.length || 80) / 70) + rec.text.split('\n').length - 1)), value: rec.text, 'aria-describedby': taId + '-meta', readonly: rec.locked ? true : null,
      placeholder: 'Not drafted yet. Use "Draft" or type your own.' });
    ta.addEventListener('input', function () {
      rec.text = ta.value.slice(0, C.maxFieldChars);
      if (rec.origin === 'none') rec.origin = 'user';
      self.changed({ quiet: true });
      fillMeta(); self.renderSummary();
    });
    function fillMeta() {
      var s = core.outputStatus(self.state, t, id, prof);
      badges.textContent = '';
      badges.appendChild(badge(s.state === 'ready' ? 'Ready to copy' : s.state === 'draft' ? 'Draft' : 'Empty', s.state));
      if (s.importedUnreviewed) badges.appendChild(badge('Imported, unreviewed', 'imported'));
      else if (s.origin === 'imported' || (s.edited && rec.importedText)) badges.appendChild(badge('From import', 'imported'));
      if (s.edited && !s.importedUnreviewed) badges.appendChild(badge('Edited by you', 'edited'));
      if (s.locked) badges.appendChild(badge('Locked', 'locked'));
      if (s.stale) badges.appendChild(badge('Stale: facts changed', 'stale'));
      meta.textContent = '';
      var r = s.rule;
      var over = r.max && s.count > r.max;
      meta.appendChild(h('p', { class: 'mpd-count' + (over ? ' is-over' : '') }, [
        s.count + ' characters', r.max ? ' of ' + r.max : '', ' · ', ruleText(r), over ? h('strong', { text: ' · over by ' + (s.count - r.max) }) : null
      ]));
      if (s.missing.length) meta.appendChild(h('p', { class: 'mpd-needs' }, ['Needs: '].concat(s.missing.map(function (k, i) {
        var fl = C.factLabels[k] || { label: k, stage: 'facts' };
        return h('span', null, [i ? ', ' : '', h('button', { type: 'button', class: 'mpd-link', onclick: function () { self.go(fl.stage, fl.field); } }, fl.label)]);
      }))));
      if (s.stale) meta.appendChild(h('p', { class: 'mpd-warn', 'data-level': 'warn', text: 'Facts changed since this was drafted. ' + (s.edited ? 'Your edits are kept. ' : '') + 'Use "Regenerate" to compare before replacing.' }));
      if (s.warnings.length) {
        var ul = h('ul', { class: 'mpd-warnings' });
        s.warnings.forEach(function (w) { ul.appendChild(h('li', { 'data-level': w.level }, [h('span', { class: 'mpd-level', text: w.level === 'error' ? 'Fix: ' : w.level === 'warn' ? 'Check: ' : 'Note: ' }), w.msg])); });
        meta.appendChild(ul);
      }
    }
    var actions = h('div', { class: 'mpd-actions' }, [
      h('button', { type: 'button', class: 'mpd-btn mpd-btn-small', onclick: function () { if (!rec.text) { self.announce('Nothing to copy yet'); return; } self.copyText(rec.text, def.label); } }, 'Copy'),
      def.html || def.mode === 'html' ? h('button', { type: 'button', class: 'mpd-btn mpd-btn-small mpd-btn-quiet', onclick: function () { if (rec.text) self.copyText(core.textToHTML(rec.text), def.label + ' (HTML)'); } }, 'Copy HTML') : null,
      h('button', { type: 'button', class: 'mpd-btn mpd-btn-small', 'data-key': 'regen-' + id, disabled: rec.locked ? true : null, onclick: function () { self.regenerate(id); } }, rec.text ? 'Regenerate…' : 'Draft'),
      rec.generatedText && core.isEdited(rec) ? h('button', { type: 'button', class: 'mpd-btn mpd-btn-small mpd-btn-quiet', onclick: function () { self.restoreGenerated(id); } }, 'Restore last draft') : null,
      rec.previousUserText ? h('button', { type: 'button', class: 'mpd-btn mpd-btn-small mpd-btn-quiet', onclick: function () { core.restoreUserText(t, id); self.changed(); self.render({ focusKey: 'out-' + id }); self.announce('Your previous text is back'); } }, 'Undo replace') : null,
      h('button', { type: 'button', class: 'mpd-btn mpd-btn-small mpd-btn-quiet', 'aria-pressed': rec.locked ? 'true' : 'false', 'data-key': 'lock-' + id, onclick: function () { rec.locked = !rec.locked; self.changed(); self.render({ focusKey: 'lock-' + id }); self.announce(rec.locked ? 'Locked' : 'Unlocked'); } }, rec.locked ? 'Unlock' : 'Lock')
    ]);
    card.appendChild(h('div', { class: 'mpd-card-head' }, [
      h('label', { class: 'mpd-check', for: selId }, [h('input', { id: selId, type: 'checkbox', checked: !!this.selected[id], onchange: function () { self.selected[id] = this.checked; } }), h('span', { class: 'mpd-sr-only', text: 'Select ' + def.label })]),
      h('h5', { id: taId + '-h' }, [h('label', { for: taId, text: def.label })]),
      badges
    ]));
    if (def.purpose) card.appendChild(h('p', { class: 'mpd-help', text: def.purpose }));
    var rule = st.rule;
    if (rule.scope) card.appendChild(h('p', { class: 'mpd-help mpd-scope', text: rule.scope }));
    card.appendChild(ta);
    card.appendChild(meta);
    card.appendChild(actions);
    fillMeta();
    return card;
  };

  A.draftOutputs = function (ids) {
    var self = this, t = this.track(), prof = this.profile();
    var res = core.draftMany(this.state, t, ids, prof);
    this.changed();
    var msg = 'Drafted ' + res.filled.length + ' output' + (res.filled.length === 1 ? '' : 's') + '.';
    if (res.locked.length) msg += ' ' + res.locked.length + ' locked, left alone.';
    if (!res.kept.length) { this.render({ focusKey: 'draft-all' }); this.announce(msg); return; }
    msg += ' ' + res.kept.length + ' have your edits or imported text and were kept.';
    this.render({ focusKey: 'draft-all' }); this.announce(msg);
    var picks = {};
    var body = h('div', null, [h('p', { text: msg + ' Tick any you want to replace with a fresh draft. Unticked ones stay exactly as they are.' })]);
    res.kept.forEach(function (k) {
      var def = core.outputDef(self.state, k.id);
      var cid = fid('rk');
      body.appendChild(h('div', { class: 'mpd-compare' }, [
        h('label', { class: 'mpd-check', for: cid }, [h('input', { id: cid, type: 'checkbox', onchange: function () { picks[k.id] = this.checked; } }), ' Replace ' + def.label]),
        h('div', { class: 'mpd-compare-cols' }, [h('div', null, [h('p', { class: 'mpd-label', text: 'Now' }), h('pre', { class: 'mpd-preview', text: k.before })]), h('div', null, [h('p', { class: 'mpd-label', text: 'New draft' }), h('pre', { class: 'mpd-preview', text: k.after || '(empty)' })])])
      ]));
    });
    this.openDialog({ title: 'Kept your text', body: body, wide: true, actions: [{ label: 'Keep all', value: null }, { label: 'Replace ticked', value: 'go', primary: true }] }).then(function (v) {
      if (v !== 'go') return;
      var n = 0;
      res.kept.forEach(function (k) { if (picks[k.id]) { core.applyDraft(t, k.id, core.draft(self.state, t, k.id, prof)); n++; } });
      self.changed(); self.render(); self.announce('Replaced ' + n + '. "Undo replace" on each card brings your text back.');
    });
  };

  A.regenerate = function (id) {
    var self = this, t = this.track(), prof = this.profile();
    var rec = core.outputRecord(t, id);
    if (rec.locked) { this.announce('Unlock this output to regenerate it'); return; }
    var d = core.draft(this.state, t, id, prof);
    if (!rec.text || !core.isEdited(rec)) {
      core.applyDraft(t, id, d); this.changed(); this.render({ focusKey: 'out-' + id }); this.announce('Drafted ' + core.outputDef(this.state, id).label); return;
    }
    var def = core.outputDef(this.state, id);
    var body = h('div', { class: 'mpd-compare-cols' }, [
      h('div', null, [h('p', { class: 'mpd-label', text: rec.origin === 'imported' && rec.text === rec.importedText ? 'Now (imported)' : 'Now (your edits)' }), h('pre', { class: 'mpd-preview', text: rec.text })]),
      h('div', null, [h('p', { class: 'mpd-label', text: 'New draft' }), h('pre', { class: 'mpd-preview', text: d.text || '(empty: add facts first)' })])
    ]);
    this.openDialog({ title: 'Replace ' + def.label + '?', body: [body, h('p', { class: 'mpd-help', text: 'Your current text can be brought back with "Undo replace".' })], wide: true,
      actions: [{ label: 'Keep mine', value: null }, { label: 'Replace with new draft', value: 'go', primary: true }] }).then(function (v) {
      if (v !== 'go') return;
      core.applyDraft(t, id, d); self.changed(); self.render({ focusKey: 'out-' + id }); self.announce('Replaced. Undo replace is available.');
    });
  };
  A.restoreGenerated = function (id) {
    var self = this, t = this.track(), def = core.outputDef(this.state, id);
    this.confirm('Restore the last draft of ' + def.label + '?', 'Your edited text will be kept and can be brought back with "Undo replace".', 'Restore draft').then(function (ok) {
      if (!ok) return; core.restoreGenerated(t, id); self.changed(); self.render({ focusKey: 'out-' + id });
    });
  };

  // ---------- copy & download ----------
  A.copyMany = function (ids, label) {
    var t = this.track(), prof = this.profile();
    if (!ids.length) { this.announce(label === 'selected' ? 'Select outputs with their checkboxes first' : 'Nothing to copy'); return; }
    var b = core.copyBundle(this.state, t, ids, prof, { includeIncomplete: this.includeIncomplete });
    var note = b.skipped.length ? ' Left out ' + b.skipped.length + ': ' + b.skipped.map(function (s) { var d = core.outputDef(this.state, s.id); return d.label + ' (' + s.why + ')'; }, this).join('; ') + '.' : '';
    if (!b.count) { this.announce('Nothing ready to copy.' + note); this.openDialog({ title: 'Nothing copied', body: [h('p', { text: 'No outputs could be copied.' + note })], actions: [{ label: 'OK', value: null, primary: true }] }); return; }
    this.copyText(b.text, b.count + ' output' + (b.count > 1 ? 's' : ''), note);
  };
  A.copyText = function (text, label, note) {
    var self = this;
    var done = function () { self.announce('Copied ' + label + '.' + (note || '')); self.flash('Copied ' + label + '.' + (note || '')); };
    var fallback = function () { self.manualCopy(text, label, note); };
    try {
      if (root.navigator && navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, fallback);
      else fallback();
    } catch (e) { fallback(); }
  };
  A.flash = function (msg) { this.saveInfo = { text: msg.length > 90 ? msg.slice(0, 88) + '…' : msg, level: 'ok' }; this.saveEl.textContent = this.saveInfo.text; };
  A.manualCopy = function (text, label, note) {
    var id = fid('mc');
    var ta = h('textarea', { id: id, rows: 10, readonly: true, value: text, class: 'mpd-manual' });
    this.openDialog({ title: 'Copy ' + label + ' manually', body: [h('p', { text: 'Your browser did not allow automatic copying. The text is selected below: press Ctrl+C (Cmd+C on Mac), or long-press on a phone.' + (note || '') }), h('label', { for: id, class: 'mpd-sr-only', text: 'Text to copy' }), ta],
      actions: [{ label: 'Done', value: null, primary: true }], initialFocus: ta, onOpen: function () { ta.select(); } });
  };
  A.download = function (name, text, mime) {
    try {
      var blob = new Blob([text], { type: mime + ';charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = h('a', { href: url, download: name, class: 'mpd-sr-only' });
      this.root.appendChild(a); a.click();
      setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 1000);
      this.announce('Downloaded ' + name);
      this.flash('Downloaded ' + name);
      return true;
    } catch (e) { this.manualCopy(text, name); return false; }
  };

  // ---------- Stage 5: Export ----------
  A.renderExport = function (m) {
    var self = this, t = this.track(), prof = this.profile(), p = this.project();
    this.stageHeader(m, 'Export', 'Download text for your own use, or a full backup to restore later. Everything stays on this device unless you move the file.');
    var ids = core.selectedOutputIds(this.state, t);
    var selIds = ids.filter(function (id) { return self.selected[id]; });
    var scopeName = 'mpd-scope-' + (nextId++);
    var useIds = function () { return self.exportScope === 'selected' && selIds.length ? selIds : ids; };
    m.appendChild(h('fieldset', { class: 'mpd-group' }, [
      h('legend', { text: 'This track\'s drafts' }),
      h('div', { class: 'mpd-radios' }, [
        h('label', { class: 'mpd-check' }, [h('input', { type: 'radio', name: scopeName, checked: self.exportScope === 'selected' && selIds.length > 0, disabled: !selIds.length, onchange: function () { self.exportScope = 'selected'; } }), ' Selected on the draft desk (' + selIds.length + ')']),
        h('label', { class: 'mpd-check' }, [h('input', { type: 'radio', name: scopeName, checked: !(self.exportScope === 'selected' && selIds.length > 0), onchange: function () { self.exportScope = 'all'; } }), ' All outputs for chosen destinations (' + ids.length + ')'])
      ]),
      h('label', { class: 'mpd-check' }, [h('input', { type: 'checkbox', 'data-key': 'protect', checked: this.state.settings.protectFormulas, onchange: function () { self.state.settings.protectFormulas = this.checked; self.changed(); } }),
        ' Protect spreadsheets: in CSV files, cells starting with = + - @ get a leading apostrophe so spreadsheet apps do not run them as formulas.']),
      h('div', { class: 'mpd-actions' }, [
        h('button', { type: 'button', class: 'mpd-btn', onclick: function () { var r = core.exportTXT(self.state, t, useIds(), prof, { includeIncomplete: true }); self.download(core.fileName(t.facts.title || 'untitled', 'drafts', 'txt'), r.text, 'text/plain'); } }, 'Download .txt'),
        h('button', { type: 'button', class: 'mpd-btn', onclick: function () { self.download(core.fileName(t.facts.title || 'untitled', 'drafts', 'csv'), core.exportCSV(self.state, t, useIds(), prof, { protectFormulas: self.state.settings.protectFormulas, includeIncomplete: true }), 'text/csv'); } }, 'Download structured .csv'),
        h('button', { type: 'button', class: 'mpd-btn', onclick: function () { self.download(core.fileName(t.facts.title || 'untitled', 'seed-format', 'csv'), core.exportWideCSV(self.state, t, { protectFormulas: self.state.settings.protectFormulas }), 'text/csv'); } }, 'Download seed-format .csv'),
        h('button', { type: 'button', class: 'mpd-btn mpd-btn-quiet', onclick: function () { var b = core.copyBundle(self.state, t, useIds(), prof, { includeIncomplete: true }); if (b.count) self.copyText(b.text, 'raw text (no spreadsheet escaping)'); else self.announce('Nothing to copy'); } }, 'Copy raw text')
      ]),
      h('p', { class: 'mpd-help', text: 'Structured CSV: one row per output with status, counts and warnings. Seed-format CSV: one row with the 12 original columns (the store description as plain text). Copy raw text copies exactly what you wrote, with no apostrophes added.' })
    ]));

    var jsonInput = h('input', { type: 'file', accept: '.json,application/json', id: fid('ij'), class: 'mpd-file', onchange: function () { self.importFile(this, 'json'); } });
    var csvInput = h('input', { type: 'file', accept: '.csv,text/csv', id: fid('ic'), class: 'mpd-file', onchange: function () { self.importFile(this, 'csv'); } });
    m.appendChild(h('fieldset', { class: 'mpd-group' }, [
      h('legend', { text: 'Backup and import' }),
      h('div', { class: 'mpd-actions' }, [
        h('button', { type: 'button', class: 'mpd-btn mpd-btn-primary', onclick: function () {
          self.state.meta.lastExportAt = new Date().toISOString();
          self.download(core.fileName(prof && prof.displayName || 'all-projects', 'backup', 'json'), core.exportJSON(self.state), 'application/json'); self.changed();
        } }, 'Download project backup (.json)')
      ]),
      h('p', { class: 'mpd-help', text: 'The backup includes every profile, track, draft, lock, custom destination, chip and preset. Work is only saved in this browser, so download a backup regularly.' }),
      h('div', { class: 'mpd-field' }, [h('label', { for: jsonInput.id, text: 'Restore or merge a backup (.json)' }), jsonInput]),
      h('div', { class: 'mpd-field' }, [h('label', { for: csvInput.id, text: 'Import a seed CSV (one row per track, "Track Name" column)' }), csvInput,
        h('p', { class: 'mpd-help', text: 'Imported columns become imported drafts, kept as they are. Claims inside them are listed for your review, and nothing is treated as a fact until you confirm it.' })])
    ]));

    var dz = h('fieldset', { class: 'mpd-group mpd-danger' }, [h('legend', { text: 'Delete' }),
      h('div', { class: 'mpd-actions' }, [
        h('button', { type: 'button', class: 'mpd-btn mpd-btn-danger', onclick: function () { self.deleteProject(p); } }, 'Delete this track'),
        h('button', { type: 'button', class: 'mpd-btn mpd-btn-danger', onclick: function () { self.deleteProfile(); } }, 'Delete this profile'),
        h('button', { type: 'button', class: 'mpd-btn mpd-btn-danger', onclick: function () { self.resetAll(); } }, 'Delete everything in this browser')
      ])]);
    if (this.corruptRaw) dz.appendChild(h('button', { type: 'button', class: 'mpd-btn', onclick: function () { self.download('music-pitch-desk_unreadable-data.txt', self.corruptRaw, 'text/plain'); } }, 'Download the unreadable saved data'));
    m.appendChild(dz);

    var share = root.location ? root.location.origin + root.location.pathname : '';
    m.appendChild(h('fieldset', { class: 'mpd-group' }, [h('legend', { text: 'Share the tool' }),
      h('p', { class: 'mpd-help', text: 'This copies only the page address. Your track notes are never put in links.' }),
      h('button', { type: 'button', class: 'mpd-btn mpd-btn-quiet', onclick: function () { self.copyText(share, 'tool link'); } }, 'Copy link to this tool')]));
    this.stageFooter(m);
  };

  A.importFile = function (input, kind) {
    var self = this;
    var file = input.files && input.files[0];
    input.value = '';
    if (!file) return;
    if (file.size > C.maxImportBytes) { this.openDialog({ title: 'File too large', body: [h('p', { text: 'Files over ' + Math.round(C.maxImportBytes / 1048576) + ' MB are not imported.' })], actions: [{ label: 'OK', value: null, primary: true }] }); return; }
    var reader = new FileReader();
    reader.onerror = function () { self.announce('Could not read the file'); };
    reader.onload = function () { if (kind === 'json') self.importJSONText(String(reader.result), file.name); else self.importCSVText(String(reader.result), file.name); };
    reader.readAsText(file);
  };
  A.importJSONText = function (text, name) {
    var self = this;
    var v = core.validateImport(text);
    if (!v.ok) {
      var ul = h('ul'); v.errors.slice(0, 12).forEach(function (e) { ul.appendChild(h('li', { text: e })); });
      return this.openDialog({ title: 'Backup not imported', body: [h('p', { text: '"' + name + '" was not imported. Nothing changed.' }), ul], actions: [{ label: 'OK', value: null, primary: true }] });
    }
    return this.openDialog({ title: 'Import backup', body: [h('p', { text: '"' + name + '" has ' + v.summary.projects + ' track project(s), ' + v.summary.profiles + ' profile(s) and ' + v.summary.customOutputs + ' custom output(s).' }),
      h('p', { text: 'Merge adds them next to your current work. Replace deletes everything currently in this browser first.' })],
      actions: [{ label: 'Cancel', value: null }, { label: 'Replace everything…', value: 'replace', danger: true }, { label: 'Merge', value: 'merge', primary: true }] }).then(function (mode) {
      if (!mode) return;
      var go = function () {
        self.state = core.mergeState(self.state, v.data, mode);
        if (mode === 'merge' && v.data.projects[0]) self.state.activeProjectId = self.state.projects[self.state.projects.length - v.data.projects.length].id;
        self.selected = {}; self.saveNow(); self.render({ focusMain: true }); self.announce(mode === 'merge' ? 'Backup merged' : 'Backup restored');
      };
      if (mode === 'replace') return self.confirm('Replace everything?', 'All tracks, profiles and drafts in this browser will be deleted and replaced by the backup. Download a backup of the current data first if you might need it.', 'Replace everything', true).then(function (ok) { if (ok) go(); });
      go();
    });
  };
  A.importCSVText = function (text, name) {
    var self = this;
    try {
      var rep = core.importSeedCSV(this.state, text, name);
      this.selected = {};
      this.saveNow(); this.stage = 'draft'; this.render({ focusMain: true });
      var body = [h('p', { text: 'Imported ' + rep.tracks + ' track(s) from "' + name + '". Imported text is kept as imported drafts, and nothing was rewritten.' })];
      if (rep.titleFlags.length) body.push(h('p', { text: 'Title check: ' + rep.titleFlags.map(function (f) { return '"' + f.alternate + '" vs track name "' + f.canonical + '"'; }).join('; ') + '. Review it on the draft desk.' }));
      if (rep.claims) body.push(h('p', { text: rep.claims + ' claim(s) need your confirmation (licensing, formats, frequency and similar).' }));
      if (rep.unmappedHeaders.length) body.push(h('p', { text: 'Columns not used: ' + rep.unmappedHeaders.join(', ') + '.' }));
      if (rep.missingHeaders.length) body.push(h('p', { text: 'Columns not present: ' + rep.missingHeaders.join(', ') + '.' }));
      body.push(h('p', { text: 'A new, unnamed profile was created. Add the artist name under Track facts.' }));
      this.openDialog({ title: 'CSV imported', body: body, actions: [{ label: 'OK', value: null, primary: true }] });
    } catch (e) {
      this.openDialog({ title: 'CSV not imported', body: [h('p', { text: e.message + ' Nothing changed.' })], actions: [{ label: 'OK', value: null, primary: true }] });
    }
  };

  A.deleteProject = function (p) {
    var self = this;
    this.confirm('Delete "' + core.projectLabel(p) + '"?', 'This deletes the track, its facts and all its drafts from this browser. It cannot be undone except from a backup.', 'Delete track', true).then(function (ok) {
      if (!ok) return;
      self.state.projects = self.state.projects.filter(function (x) { return x.id !== p.id; });
      if (!self.state.projects.length) { var prof = self.state.profiles[0] || core.newProfile(''); if (!self.state.profiles.length) self.state.profiles.push(prof); var np = core.newProject(prof.id); self.state.projects.push(np); }
      self.state.activeProjectId = self.state.projects[0].id;
      self.selected = {}; self.saveNow(); self.render({ focusMain: true }); self.announce('Track deleted');
    });
  };
  A.deleteProfile = function () {
    var self = this, prof = this.profile(), p = this.project();
    if (!prof) return;
    var users = this.state.projects.filter(function (x) { return x.profileId === prof.id; });
    if (users.length > 1) { this.openDialog({ title: 'Profile in use', body: [h('p', { text: 'This profile is used by ' + users.length + ' tracks. Move or delete those tracks first.' })], actions: [{ label: 'OK', value: null, primary: true }] }); return; }
    this.confirm('Delete profile "' + (prof.displayName || 'unnamed') + '"?', 'The profile name, bio and label are deleted. This track gets a new blank profile.', 'Delete profile', true).then(function (ok) {
      if (!ok) return;
      self.state.profiles = self.state.profiles.filter(function (x) { return x.id !== prof.id; });
      var np = core.newProfile(''); self.state.profiles.push(np); p.profileId = np.id;
      self.saveNow(); self.render({ focusMain: true });
    });
  };
  A.resetAll = function () {
    var self = this;
    this.confirm('Delete everything?', 'Every profile, track, draft and custom destination in this browser will be deleted. Download a backup first if you might need it.', 'Delete everything', true).then(function (ok) {
      if (!ok) return;
      self.state = core.newState(); self.selected = {}; self.stage = 'facts'; self.saveNow(); self.render({ focusMain: true }); self.announce('Everything deleted. Blank project started.');
    });
  };

  // ---------- projects ----------
  A.switchProject = function (id) {
    this.saveNow();
    this.state.activeProjectId = id;
    this.selected = {}; this.chipSearch = {}; this.outputFilter = '';
    this.changed(); this.render(); this.announce('Switched to ' + core.projectLabel(this.project()));
  };
  A.newTrack = function () {
    var cur = this.project();
    var proj = core.newProject(cur ? cur.profileId : this.state.profiles[0].id);
    this.state.projects.push(proj);
    this.state.activeProjectId = proj.id;
    this.selected = {}; this.stage = 'facts';
    this.changed(); this.render({ focusKey: 'title' }); this.announce('New track started with the same artist profile');
  };
  A.loadExample = function () {
    var self = this;
    if (!MPD.example) return;
    var existing = this.state.projects.filter(function (p) { return p.tracks[0] && p.tracks[0].source && p.tracks[0].source.kind === 'example'; })[0];
    if (existing) { this.switchProject(existing.id); this.go('draft'); return; }
    this.confirm('Load the example track?', 'Adds "Infinite Current" as a separate example project with its own blank profile. Its facts are sample data, not yours, and none of its claims are confirmed.', 'Load example').then(function (ok) {
      if (!ok) return;
      var v = core.validateImport(JSON.stringify(MPD.example));
      if (!v.ok) { self.announce('Example could not be loaded'); return; }
      v.data.projects.forEach(function (p) { p.tracks.forEach(function (t) { t.source = { kind: 'example', importedAt: new Date().toISOString(), file: 'built-in example' }; }); });
      self.state = core.mergeState(self.state, v.data, 'merge');
      self.state.activeProjectId = self.state.projects[self.state.projects.length - 1].id;
      self.stage = 'draft'; self.selected = {};
      self.saveNow(); self.render({ focusMain: true }); self.announce('Example loaded');
    });
  };

  // ---------- dialogs ----------
  A.confirm = function (title, text, okLabel, danger) {
    return this.openDialog({ title: title, body: [h('p', { text: text })], actions: [{ label: 'Cancel', value: false }, { label: okLabel, value: true, primary: !danger, danger: danger }] }).then(function (v) { return v === true; });
  };
  A.openDialog = function (o) {
    var self = this, dlg = this.dialog;
    var opener = document.activeElement;
    return new Promise(function (resolve) {
      if (typeof dlg.showModal !== 'function') {
        // Very old browsers: fall back to native confirm.
        var bodyText = [].concat(o.body || []).map(function (n) { return n && n.textContent || ''; }).join('\n');
        var primary = (o.actions || []).filter(function (a) { return a.primary || a.danger; }).pop();
        resolve(primary && root.confirm(o.title + '\n\n' + bodyText) ? primary.value : null);
        return;
      }
      dlg.textContent = '';
      dlg.className = 'mpd-dialog' + (o.wide ? ' is-wide' : '');
      var closed = false;
      function close(v) { if (closed) return; closed = true; try { dlg.close(); } catch (e) { /* ignore */ } dlg.textContent = ''; if (opener && opener.focus && document.contains(opener)) opener.focus(); resolve(v); }
      var actions = h('div', { class: 'mpd-dialog-actions' }, (o.actions || []).map(function (a) {
        return h('button', { type: 'button', class: 'mpd-btn' + (a.primary ? ' mpd-btn-primary' : '') + (a.danger ? ' mpd-btn-danger' : ''), onclick: function () { close(a.value); } }, a.label);
      }));
      dlg.appendChild(h('div', { class: 'mpd-dialog-inner' }, [h('h3', { id: 'mpd-dialog-title', text: o.title }), h('div', { class: 'mpd-dialog-body' }, o.body), actions]));
      dlg.oncancel = function (e) { e.preventDefault(); close(null); };
      dlg.showModal();
      var f = o.initialFocus || actions.lastChild;
      if (f) f.focus();
      if (o.onOpen) o.onOpen();
    });
  };

  // ---------- mount ----------
  ui.mount = function (el, opts) {
    if (!el) return null;
    if (el.__mpdApp) return el.__mpdApp;
    var app = new App(el, opts);
    el.__mpdApp = app;
    el.setAttribute('data-mpd-mounted', 'true');
    return app;
  };
  ui.boot = function () {
    var el = document.getElementById('music-pitch-desk');
    if (!el) return null;
    return ui.mount(el);
  };
  ui.App = App;
})(typeof window !== 'undefined' ? window : this);

/* Music Pitch Desk: boot. Mounts once into #music-pitch-desk. Pages without that element are left alone.
 * If the builder inserts the body after this script runs, a single MutationObserver waits for it
 * and disconnects after mounting or after 15 seconds (no polling). */
(function (root) {
  'use strict';
  var MPD = root.MPD;
  if (!MPD || !MPD.ui || MPD.booted) return;
  MPD.booted = true;
  function tryMount() { return !!MPD.ui.boot(); }
  function start() {
    if (tryMount()) return;
    if (!root.MutationObserver || !document.body) return;
    var obs = new MutationObserver(function () { if (document.getElementById('music-pitch-desk')) { obs.disconnect(); clearTimeout(timer); tryMount(); } });
    obs.observe(document.body, { childList: true, subtree: true });
    var timer = setTimeout(function () { obs.disconnect(); }, 15000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})(window);


}
function find(){var r=d.getElementById('app')||d.body,t=d.createTreeWalker(r,4),n;while(n=t.nextNode())if(n.nodeValue.indexOf(M)>=0)return n.parentElement;return null}
function mount(k){var a=d.getElementById('app');if(a&&!a.__vue_app__&&(k||0)<60)return setTimeout(function(){mount((k||0)+1)},100);
var el=find();if(!el){if((k||0)<60)setTimeout(function(){mount((k||0)+1)},150);return}
if(!d.getElementById('vst-css-'+K)){var s=d.createElement('style');s.id='vst-css-'+K;s.textContent=CSS+'\n.vst-fallback{display:none!important}\n.vst-mount [data-vst-h1]{display:none!important}';d.head.appendChild(s)}
var b=d.createElement('div');b.className='vst-mount vst-'+K;b.innerHTML=HTML;el.parentNode.replaceChild(b,el);var nr=function(){b.querySelectorAll('a[href^="http"]').forEach(function(a){if(a.hostname!=location.hostname&&!/noopener/.test(a.rel))a.rel=(a.rel+' noopener').trim()})};nr();w.MutationObserver&&new MutationObserver(nr).observe(b,{childList:true,subtree:true});
if(!ran){ran=1;try{run()}catch(e){w.console&&console.warn('[VST '+K+']',e)}}else{try{window.MPD&&MPD.ui&&MPD.ui.boot()}catch(e){w.console&&console.warn('[VST '+K+']',e)}}}
V[K]=function(){mount(0)};mount(0)})();
