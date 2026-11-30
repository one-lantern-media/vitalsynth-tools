/* VitalSynth BPM Counter v1.0.0 for vitalsynth.com (One Lantern Media). Built from the tested paste kit; no outside requests.
   Mounts in place of the text marker [[vs-tool:bpm-counter]]. Source sha256 0cb90eb0e947faa9. */
(function(){var d=document,w=window,K='bpm-counter',M='[[vs-tool:'+K+']]',V=w.VST=w.VST||{};if(V[K])return;
var CSS="\n#vs-bpm-tool{--vsb-bg:#f6f6f8;--vsb-card:#fff;--vsb-text:#16151a;--vsb-muted:#5a5866;--vsb-line:#e2e0e8;--vsb-btn:#f1f0f4;--vsb-btn-hover:#e7e5ee;--vsb-accent:#6b5bd2;--vsb-accent-hover:#5a4ac0;--vsb-accent-soft:#efecfb;--vsb-accent-text:#fff;--vsb-warn:#8a4b00;--vsb-warn-bg:#fff5e6;--vsb-focus:#4b3bbd;--vsb-radius:16px;\n  all:revert;display:block;box-sizing:border-box;max-width:640px;margin:0 auto;padding:0 16px;color:var(--vsb-text);font:16px/1.5 system-ui,-apple-system,\"Segoe UI\",Roboto,Helvetica,Arial,sans-serif;text-align:left}\n#vs-bpm-tool *,#vs-bpm-tool *::before,#vs-bpm-tool *::after{box-sizing:border-box}\n#vs-bpm-tool [hidden]{display:none!important}\n#vs-bpm-tool .vsb-noscript{background:var(--vsb-card);border:1px solid var(--vsb-line);border-radius:var(--vsb-radius);padding:20px;margin:0}\n#vs-bpm-tool .vsb-panel{background:var(--vsb-card);border:1px solid var(--vsb-line);border-radius:var(--vsb-radius);padding:24px 20px;box-shadow:0 1px 2px rgba(22,21,26,.04),0 8px 24px rgba(22,21,26,.05);outline:none}\n#vs-bpm-tool .vsb-panel:focus-visible{box-shadow:0 0 0 3px var(--vsb-focus)}\n#vs-bpm-tool .vsb-head{display:flex;flex-wrap:wrap;align-items:flex-start;gap:8px 12px;margin-bottom:16px}\n#vs-bpm-tool .vsb-titles{flex:1 1 160px;min-width:0}\n#vs-bpm-tool .vsb-head-actions{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:6px;margin-left:auto}\n#vs-bpm-tool .vsb-btn.vsb-share{background:var(--vsb-accent-soft);border-color:transparent;color:var(--vsb-accent-hover)}\n#vs-bpm-tool .vsb-btn.vsb-share:hover{background:var(--vsb-accent);color:var(--vsb-accent-text)}\n#vs-bpm-tool .vsb-share svg{flex:none}\n#vs-bpm-tool .vsb-title{font-size:1.6rem;line-height:1.2;font-weight:700;margin:0;color:var(--vsb-text);letter-spacing:-.01em}\n#vs-bpm-tool .vsb-sub{margin:4px 0 0;color:var(--vsb-muted);font-size:1rem}\n#vs-bpm-tool .vsb-modebar{display:none;gap:6px;flex-wrap:wrap}\n#vs-bpm-tool .vsb-readout{text-align:center;margin:8px 0 18px}\n#vs-bpm-tool .vsb-chip{display:inline-block;font-size:.8rem;font-weight:600;letter-spacing:.02em;padding:3px 10px;border-radius:999px;background:var(--vsb-btn);color:var(--vsb-muted)}\n#vs-bpm-tool .vsb-chip[data-kind=\"measured\"]{background:var(--vsb-accent-soft);color:var(--vsb-accent-hover)}\n#vs-bpm-tool .vsb-chip[data-kind=\"seed\"]{background:var(--vsb-warn-bg);color:var(--vsb-warn)}\n#vs-bpm-tool .vsb-num{display:flex;align-items:baseline;justify-content:center;gap:8px;margin:6px 0 2px}\n#vs-bpm-tool .vsb-bpm{font-size:clamp(3.2rem,15vw,5.5rem);line-height:1;font-weight:700;font-variant-numeric:tabular-nums;letter-spacing:-.02em;color:var(--vsb-text)}\n#vs-bpm-tool .vsb-bpm.is-empty{color:var(--vsb-line);font-weight:300}\n#vs-bpm-tool .vsb-unit{font-size:1.1rem;font-weight:600;color:var(--vsb-muted)}\n#vs-bpm-tool .vsb-status{margin:4px 0 0;min-height:1.5em;color:var(--vsb-muted);font-size:.95rem}\n#vs-bpm-tool .vsb-range{margin:8px auto 0;max-width:420px;font-size:.88rem;padding:6px 10px;border-radius:10px;background:var(--vsb-warn-bg);color:var(--vsb-warn)}\n#vs-bpm-tool .vsb-stats{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 16px;margin:10px 0 0;padding:0;font-size:.88rem;color:var(--vsb-muted)}\n#vs-bpm-tool .vsb-stats div{display:flex;gap:4px}\n#vs-bpm-tool .vsb-stats dt{margin:0}\n#vs-bpm-tool .vsb-stats dd{margin:0;font-weight:600;color:var(--vsb-text);font-variant-numeric:tabular-nums}\n#vs-bpm-tool button,#vs-bpm-tool .vsb-btn{font:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}\n#vs-bpm-tool .vsb-tap{display:block;width:100%;min-height:clamp(120px,26vh,200px);border:0;border-radius:calc(var(--vsb-radius) + 4px);background:var(--vsb-accent);color:var(--vsb-accent-text);font-size:1.5rem;font-weight:800;letter-spacing:.08em;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;transition:background-color .12s}\n#vs-bpm-tool .vsb-tap small{display:block;margin-top:6px;font-size:.78rem;font-weight:500;letter-spacing:.02em;opacity:.85}\n#vs-bpm-tool .vsb-tap:hover{background:var(--vsb-accent-hover)}\n#vs-bpm-tool .vsb-tap.is-down{background:var(--vsb-accent-hover)}\n#vs-bpm-tool .vsb-row{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:12px}\n#vs-bpm-tool .vsb-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:44px;padding:8px 12px;border:1px solid var(--vsb-line);border-radius:12px;background:var(--vsb-btn);color:var(--vsb-text);font-size:.95rem;font-weight:600;text-decoration:none;line-height:1.2;text-align:center}\n#vs-bpm-tool .vsb-btn:hover{background:var(--vsb-btn-hover)}\n#vs-bpm-tool .vsb-btn[disabled],#vs-bpm-tool .vsb-btn[aria-disabled=\"true\"]{opacity:.45;cursor:not-allowed}\n#vs-bpm-tool .vsb-btn-quiet{background:transparent;border-color:transparent;color:var(--vsb-muted);font-weight:500}\n#vs-bpm-tool .vsb-btn-quiet:hover{background:var(--vsb-btn);color:var(--vsb-text)}\n#vs-bpm-tool .vsb-btn-accent{background:var(--vsb-accent);border-color:var(--vsb-accent);color:var(--vsb-accent-text)}\n#vs-bpm-tool .vsb-btn-accent:hover{background:var(--vsb-accent-hover)}\n#vs-bpm-tool .vsb-btn-danger{color:#a3221b}\n#vs-bpm-tool :focus-visible{outline:3px solid var(--vsb-focus);outline-offset:2px}\n#vs-bpm-tool .vsb-tap:focus-visible{outline-offset:3px}\n#vs-bpm-tool .vsb-opts{display:flex;justify-content:center;margin-top:12px}\n#vs-bpm-tool .vsb-check{display:inline-flex;align-items:center;gap:8px;min-height:44px;font-size:.92rem;color:var(--vsb-muted);cursor:pointer}\n#vs-bpm-tool .vsb-check input{width:18px;height:18px;margin:0;accent-color:var(--vsb-accent)}\n#vs-bpm-tool .vsb-msg{margin:10px 0 0;min-height:1.4em;text-align:center;font-size:.9rem;color:var(--vsb-text)}\n#vs-bpm-tool .vsb-manual{margin-top:8px}\n#vs-bpm-tool .vsb-manual label{display:block;font-size:.85rem;color:var(--vsb-muted);margin-bottom:4px}\n#vs-bpm-tool .vsb-input{width:100%;min-height:44px;padding:8px 12px;border:1px solid var(--vsb-line);border-radius:10px;background:var(--vsb-card);color:var(--vsb-text);font:inherit;font-size:16px}\n#vs-bpm-tool .vsb-toolbar{display:flex;flex-wrap:wrap;justify-content:center;gap:4px;margin-top:14px;padding-top:12px;border-top:1px solid var(--vsb-line)}\n#vs-bpm-tool .vsb-drawers{margin-top:12px;display:grid;gap:8px}\n#vs-bpm-tool details{border:1px solid var(--vsb-line);border-radius:12px;background:var(--vsb-card)}\n#vs-bpm-tool summary{min-height:44px;display:flex;align-items:center;padding:10px 14px;font-weight:600;cursor:pointer;list-style:none;border-radius:12px}\n#vs-bpm-tool summary::-webkit-details-marker{display:none}\n#vs-bpm-tool summary::before{content:\"\";width:8px;height:8px;margin-right:10px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(-45deg);transition:transform .15s;flex:none}\n#vs-bpm-tool details[open]>summary::before{transform:rotate(45deg)}\n#vs-bpm-tool .vsb-drawer{padding:0 14px 14px;font-size:.93rem;color:var(--vsb-text)}\n#vs-bpm-tool .vsb-drawer h3{font-size:.98rem;margin:12px 0 6px}\n#vs-bpm-tool .vsb-drawer p,#vs-bpm-tool .vsb-drawer ul{margin:6px 0}\n#vs-bpm-tool .vsb-drawer ul{padding-left:20px}\n#vs-bpm-tool .vsb-note{color:var(--vsb-muted);font-size:.86rem}\n#vs-bpm-tool .vsb-kbd{font:600 .85em ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;padding:1px 6px;border:1px solid var(--vsb-line);border-bottom-width:2px;border-radius:6px;background:var(--vsb-btn)}\n#vs-bpm-tool .vsb-hint{padding:6px 10px;border-radius:10px}\n#vs-bpm-tool .vsb-hint.is-you{background:var(--vsb-accent-soft)}\n#vs-bpm-tool .vsb-form{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}\n#vs-bpm-tool .vsb-form .vsb-input{flex:1 1 180px;width:auto}\n#vs-bpm-tool .vsb-list{list-style:none;padding:0!important;margin:8px 0;display:grid;gap:6px}\n#vs-bpm-tool .vsb-item{display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px;padding:8px 10px;border:1px solid var(--vsb-line);border-radius:10px}\n#vs-bpm-tool .vsb-item-main{flex:1 1 160px;min-width:0}\n#vs-bpm-tool .vsb-item-name{font-weight:600;overflow-wrap:anywhere}\n#vs-bpm-tool .vsb-item-time{display:block;font-size:.8rem;color:var(--vsb-muted)}\n#vs-bpm-tool .vsb-item .vsb-btn{min-height:40px;padding:6px 10px;font-size:.85rem}\n#vs-bpm-tool .vsb-btnrow{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}\n#vs-bpm-tool .vsb-sr{position:absolute!important;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}\n#vs-bpm-tool .vsb-dialog{position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:0;border:0;background:var(--vsb-bg);color:var(--vsb-text);overflow:auto;overscroll-behavior:contain}\n#vs-bpm-tool .vsb-dialog::backdrop{background:var(--vsb-bg)}\n#vs-bpm-tool .vsb-dialog:not([open]){display:none}\n#vs-bpm-tool .vsb-dialog-host{min-height:100%;display:flex;align-items:center;justify-content:center;padding:max(16px,env(safe-area-inset-top)) 16px max(16px,env(safe-area-inset-bottom))}\n#vs-bpm-tool .vsb-dialog-host>.vsb-panel{width:100%;max-width:560px}\n#vs-bpm-tool.is-focus .vsb-modebar{display:flex}\n#vs-bpm-tool.is-focus .vsb-toolbar,#vs-bpm-tool.is-focus .vsb-drawers,#vs-bpm-tool.is-focus .vsb-opts-extra{display:none}\n#vs-bpm-tool.is-focus .vsb-tap{min-height:clamp(150px,34vh,300px)}\n#vs-bpm-tool.is-focus.is-dark{--vsb-bg:#121117;--vsb-card:#1b1a22;--vsb-text:#f2f1f6;--vsb-muted:#b3b0c2;--vsb-line:#2e2c38;--vsb-btn:#25242e;--vsb-btn-hover:#302e3a;--vsb-accent:#8f80f0;--vsb-accent-hover:#7d6de6;--vsb-accent-soft:#2a2545;--vsb-accent-text:#0f0d1a;--vsb-warn:#ffcf8a;--vsb-warn-bg:#3a2a12;--vsb-focus:#c3b9ff}\n#vs-bpm-tool.is-focus.is-dark .vsb-chip[data-kind=\"measured\"]{color:#d6cffc}\n#vs-bpm-tool.is-focus.is-dark .vsb-btn-danger{color:#ff9a92}\n@media (max-width:420px){#vs-bpm-tool{padding:0 8px}#vs-bpm-tool .vsb-panel{padding:18px 14px}#vs-bpm-tool .vsb-row{grid-template-columns:repeat(2,1fr)}}\n@media (prefers-reduced-motion:reduce){#vs-bpm-tool *{transition:none!important;animation:none!important}}\n@media (forced-colors:active){#vs-bpm-tool .vsb-tap,#vs-bpm-tool .vsb-btn{border:2px solid ButtonText}}\n",HTML="<section id=\"vs-bpm-tool\" class=\"vsb\" aria-labelledby=\"vsb-title\"\n         data-reverb-url=\"/reverb-delay-calculator\" data-reverb-param=\"bpm\">\n\n\n<noscript><p class=\"vsb-noscript\"><strong>BPM Counter</strong> needs JavaScript to time your taps. Turn JavaScript on for this site to use it. Nothing is uploaded: all timing happens in your browser.</p></noscript>\n\n<div class=\"vsb-inline-host\" data-vsb-inline>\n<div class=\"vsb-panel\" data-vsb-panel tabindex=\"-1\" hidden>\n  <div class=\"vsb-head\">\n    <div class=\"vsb-titles\">\n      <h2 data-vst-h1 class=\"vsb-title\" id=\"vsb-title\">BPM Counter</h2>\n      <p class=\"vsb-sub\">Tap the beat. Find the tempo. Keep making music.</p>\n    </div>\n    <div class=\"vsb-head-actions\">\n    <button type=\"button\" class=\"vsb-btn vsb-share\" data-vsb-act=\"share\" aria-label=\"Share this tool\"><svg aria-hidden=\"true\" focusable=\"false\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 3v12\"/><path d=\"M7 8l5-5 5 5\"/><path d=\"M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7\"/></svg>Share</button>\n    <div class=\"vsb-modebar\" role=\"group\" aria-label=\"Focus mode controls\">\n      <button type=\"button\" class=\"vsb-btn vsb-btn-quiet\" data-vsb-act=\"fullscreen\" aria-pressed=\"false\" hidden>Fullscreen</button>\n      <button type=\"button\" class=\"vsb-btn vsb-btn-quiet\" data-vsb-act=\"theme\" aria-pressed=\"false\">Dark</button>\n      <button type=\"button\" class=\"vsb-btn\" data-vsb-act=\"exit\">Exit focus</button>\n      <button type=\"button\" class=\"vsb-btn\" data-vsb-act=\"close-window\" hidden>Close window</button>\n    </div>\n    </div>\n  </div>\n\n  <div class=\"vsb-readout\">\n    <span class=\"vsb-chip\" data-vsb-chip data-kind=\"idle\">Ready</span>\n    <div class=\"vsb-num\">\n      <span class=\"vsb-bpm\" data-vsb-bpm aria-describedby=\"vsb-unit\">&mdash;</span>\n      <span class=\"vsb-unit\" id=\"vsb-unit\">BPM</span>\n    </div>\n    <p class=\"vsb-status\" data-vsb-status>Tap along with the beat to start.</p>\n    <p class=\"vsb-range\" data-vsb-range hidden></p>\n    <dl class=\"vsb-stats\">\n      <div><dt>Taps</dt><dd data-vsb-taps>0</dd></div>\n      <div data-vsb-recent-wrap hidden><dt>Recent</dt><dd data-vsb-recent>&mdash;</dd></div>\n      <div data-vsb-mult-wrap hidden><dt>Scale</dt><dd data-vsb-mult>&times;1</dd></div>\n      <div data-vsb-prev-wrap hidden><dt>Previous</dt><dd data-vsb-prev>&mdash;</dd></div>\n    </dl>\n  </div>\n\n  <button type=\"button\" class=\"vsb-tap\" data-vsb-tap aria-describedby=\"vsb-tap-hint\">TAP TEMPO<small id=\"vsb-tap-hint\">Click, touch, Space or Enter</small></button>\n\n  <div class=\"vsb-row\" role=\"group\" aria-label=\"Tempo actions\">\n    <button type=\"button\" class=\"vsb-btn\" data-vsb-act=\"half\" disabled aria-label=\"Half tempo\">&divide;2 Half</button>\n    <button type=\"button\" class=\"vsb-btn\" data-vsb-act=\"double\" disabled aria-label=\"Double tempo\">&times;2 Double</button>\n    <button type=\"button\" class=\"vsb-btn\" data-vsb-act=\"copy\" disabled>Copy BPM</button>\n    <button type=\"button\" class=\"vsb-btn\" data-vsb-act=\"reset\">Reset</button>\n  </div>\n\n  <div class=\"vsb-opts\">\n    <label class=\"vsb-check\"><input type=\"checkbox\" data-vsb-whole> Show whole numbers</label>\n  </div>\n\n  <p class=\"vsb-msg\" data-vsb-msg role=\"status\" aria-live=\"polite\"></p>\n  <div class=\"vsb-manual\" data-vsb-manual hidden>\n    <label for=\"vsb-manual-input\" data-vsb-manual-label>Copy this manually</label>\n    <input class=\"vsb-input\" id=\"vsb-manual-input\" data-vsb-manual-input type=\"text\" readonly>\n  </div>\n  <p class=\"vsb-sr\" data-vsb-announce aria-live=\"polite\"></p>\n\n  <div class=\"vsb-toolbar\" role=\"group\" aria-label=\"More ways to use the counter\">\n    <button type=\"button\" class=\"vsb-btn vsb-btn-quiet\" data-vsb-act=\"focus\">Focus mode</button>\n    <button type=\"button\" class=\"vsb-btn vsb-btn-quiet\" data-vsb-act=\"fullscreen-enter\" hidden>Fullscreen</button>\n    <button type=\"button\" class=\"vsb-btn vsb-btn-quiet\" data-vsb-act=\"popout\">Pop out</button>\n    <button type=\"button\" class=\"vsb-btn vsb-btn-quiet\" data-vsb-act=\"open-bookmark\">Bookmark</button>\n  </div>\n  <div class=\"vsb-btnrow\" data-vsb-popout-fallback hidden style=\"justify-content:center\">\n    <button type=\"button\" class=\"vsb-btn\" data-vsb-act=\"focus\">Use Focus mode instead</button>\n  </div>\n\n  <div class=\"vsb-drawers\">\n    <details data-vsb-drawer=\"bookmark\">\n      <summary>Bookmark &amp; saved tempos</summary>\n      <div class=\"vsb-drawer\">\n        <h3>Bookmark this tool</h3>\n        <p class=\"vsb-note\">Websites can't add bookmarks for you, but it only takes a shortcut:</p>\n        <ul class=\"vsb-list\" data-vsb-hints>\n          <li class=\"vsb-hint\" data-os=\"mac\"><strong>Mac</strong>: press <span class=\"vsb-kbd\">&#8984; Cmd</span> + <span class=\"vsb-kbd\">D</span></li>\n          <li class=\"vsb-hint\" data-os=\"win\"><strong>Windows / Linux / ChromeOS</strong>: press <span class=\"vsb-kbd\">Ctrl</span> + <span class=\"vsb-kbd\">D</span></li>\n          <li class=\"vsb-hint\" data-os=\"ios\"><strong>iPhone / iPad (Safari)</strong>: tap Share, then <em>Add Bookmark</em> or <em>Add to Home Screen</em></li>\n          <li class=\"vsb-hint\" data-os=\"android\"><strong>Android (Chrome)</strong>: tap the &#8942; menu, then the star, or <em>Add to Home screen</em></li>\n        </ul>\n        <h3>Save tempo</h3>\n        <p class=\"vsb-note\">Saved in this browser on this device only. Nothing is synced or uploaded.</p>\n        <form class=\"vsb-form\" data-vsb-save-form>\n          <label class=\"vsb-sr\" for=\"vsb-save-name\">Tempo name</label>\n          <input class=\"vsb-input\" id=\"vsb-save-name\" data-vsb-save-name type=\"text\" maxlength=\"60\" placeholder=\"e.g. New track\" autocomplete=\"off\">\n          <button type=\"submit\" class=\"vsb-btn vsb-btn-accent\" data-vsb-save disabled>Save tempo</button>\n        </form>\n        <p class=\"vsb-note\" data-vsb-store-msg role=\"status\"></p>\n        <ul class=\"vsb-list\" data-vsb-saved aria-label=\"Saved tempos\"></ul>\n        <div class=\"vsb-btnrow\" data-vsb-clear-row hidden>\n          <button type=\"button\" class=\"vsb-btn vsb-btn-quiet vsb-btn-danger\" data-vsb-act=\"clear-all\">Clear all saved tempos</button>\n        </div>\n        <div class=\"vsb-btnrow\" data-vsb-clear-confirm hidden>\n          <span>Delete every saved tempo on this device?</span>\n          <button type=\"button\" class=\"vsb-btn vsb-btn-danger\" data-vsb-act=\"clear-yes\">Yes, delete all</button>\n          <button type=\"button\" class=\"vsb-btn\" data-vsb-act=\"clear-no\">Cancel</button>\n        </div>\n      </div>\n    </details>\n\n    <details data-vsb-drawer=\"share\">\n      <summary>More sharing options</summary>\n      <div class=\"vsb-drawer\">\n        <p class=\"vsb-note\">Links contain only this page and, if you choose, the tempo. Your taps stay on your device.</p>\n        <div class=\"vsb-btnrow\">\n          <button type=\"button\" class=\"vsb-btn\" data-vsb-act=\"share-tool\">Share this tool</button>\n          <button type=\"button\" class=\"vsb-btn\" data-vsb-act=\"share-tempo\" disabled>Share current tempo</button>\n        </div>\n        <p data-vsb-reverb-wrap hidden><a class=\"vsb-btn\" data-vsb-reverb href=\"#\" aria-disabled=\"true\">Use this tempo in Reverb &amp; Delay Calculator</a></p>\n      </div>\n    </details>\n\n    <details data-vsb-drawer=\"helper\">\n      <summary>Producer helper</summary>\n      <div class=\"vsb-drawer\">\n        <p data-vsb-helper>Tap or load a tempo to see note timing.</p>\n        <p class=\"vsb-note\">Quarter-note length in milliseconds is 60000 &divide; BPM. Quarter-note rate in hertz is BPM &divide; 60.</p>\n      </div>\n    </details>\n\n    <details data-vsb-drawer=\"help\">\n      <summary>How to tap</summary>\n      <div class=\"vsb-drawer\">\n        <p>Tap on each beat you'd count &ldquo;1, 2, 3, 4&rdquo; to, usually the kick or snare pulse, for several bars. The number settles as you go. Uneven tapping makes it wobble.</p>\n        <p>Half-time or double-time feel? If the result is twice or half what you hear, use <strong>&divide;2</strong> or <strong>&times;2</strong>. Later taps keep that scaling until you reset or pause for more than 3 seconds.</p>\n        <p>Pause more than 3 seconds and your next tap starts a new measurement. The last result stays visible as &ldquo;Previous&rdquo;.</p>\n        <p class=\"vsb-note\">Keys work once the counter has focus (click the card or the tap button): Space or Enter taps, R resets, Escape leaves focus mode. This is a manual estimate. It doesn't listen to audio.</p>\n      </div>\n    </details>\n  </div>\n</div>\n</div>\n\n<dialog class=\"vsb-dialog\" data-vsb-dialog aria-labelledby=\"vsb-title\"><div class=\"vsb-dialog-host\" data-vsb-dialog-host></div></dialog>\n</section>",ran=0;
function run(){

/* Early pop-out hook: runs in <head> only when ?bpmView=popout, before page content paints.
   Hides the page with visibility and shows only #vs-bpm-tool. No effect on any other URL. */
(function () {
  try {
    if (new URLSearchParams(window.location.search).get('bpmView') !== 'popout') return;
    var d = document.documentElement;
    d.classList.add('vsb-popout');
    var st = document.createElement('style');
    st.id = 'vsb-popout-style';
    st.textContent =
      'html.vsb-popout,html.vsb-popout body{overflow:hidden!important;background:#f6f6f8!important}' +
      'html.vsb-popout body{visibility:hidden!important}' +
      'html.vsb-popout #vs-bpm-tool{visibility:visible!important;position:fixed!important;inset:0!important;' +
      'z-index:2147483000!important;max-width:none!important;margin:0!important;padding:16px!important;' +
      'overflow:auto!important;background:#f6f6f8!important}';
    (document.head || d).appendChild(st);
    // Safety net if the main script never runs: reveal the page once it has loaded and no tool exists.
    window.addEventListener('load', function () {
      setTimeout(function () {
        if (document.getElementById('vs-bpm-tool')) return;
        d.classList.remove('vsb-popout');
        if (st.parentNode) st.parentNode.removeChild(st);
      }, 10500);
    }, { once: true });
  } catch (e) {}
})();

;

/* VitalSynth BPM Counter — pure core (no DOM). Timestamps are injected (ms, e.g. performance.now()). */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.VSBpmCore = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var C = Object.freeze({
    MAX_INTERVALS: 8,
    SERIES_TIMEOUT_MS: 3000,
    MIN_INTERVAL_MS: 30,          // double-fired event guard (~2000 BPM), not a tempo filter
    STABILITY_MIN_INTERVALS: 4,
    STEADY_CV: 0.04,              // coefficient of variation thresholds
    UNEVEN_CV: 0.10,
    RANGE_MIN: 20,
    RANGE_MAX: 400,
    MULT_MIN: 0.25,
    MULT_MAX: 4,
    RECENT_INTERVALS: 4,
    SAVED_MAX: 20,
    NAME_MAX: 60,
    STORAGE_VERSION: 1
  });

  function isNum(n) { return typeof n === 'number' && isFinite(n); }
  function validBpm(n) { return isNum(n) && n > 0; }

  function mean(arr) {
    if (!arr.length) return NaN;
    var s = 0;
    for (var i = 0; i < arr.length; i++) s += arr[i];
    return s / arr.length;
  }

  /** BPM from a list of intervals: 60000 / mean interval (NOT the mean of per-interval BPMs). */
  function bpmFromIntervals(intervals) {
    var m = mean(intervals);
    return isNum(m) && m > 0 ? 60000 / m : NaN;
  }

  function stability(intervals) {
    if (intervals.length < C.STABILITY_MIN_INTERVALS) return null;
    var m = mean(intervals), v = 0, mad = 0;
    for (var i = 0; i < intervals.length; i++) {
      var d = intervals[i] - m;
      v += d * d;
      mad += Math.abs(d);
    }
    var sd = Math.sqrt(v / intervals.length);
    var cv = sd / m;
    var level = cv <= C.STEADY_CV ? 'steady' : cv <= C.UNEVEN_CV ? 'uneven-slight' : 'uneven';
    return { cv: cv, sdMs: sd, madMs: mad / intervals.length, level: level };
  }

  function createState() {
    return {
      series: 0,
      tapCount: 0,          // taps in current series
      lastTap: null,        // timestamp of last accepted tap
      intervals: [],        // last <= 8 intervals (ms)
      multiplier: 1,
      seed: null,           // { bpm, source: 'shared'|'saved'|'popout', label }
      previous: null        // { bpm, tapCount } from the last timed-out series
    };
  }

  function clone(s) {
    return {
      series: s.series, tapCount: s.tapCount, lastTap: s.lastTap,
      intervals: s.intervals.slice(), multiplier: s.multiplier,
      seed: s.seed ? { bpm: s.seed.bpm, source: s.seed.source, label: s.seed.label } : null,
      previous: s.previous ? { bpm: s.previous.bpm, tapCount: s.previous.tapCount } : null
    };
  }

  /** Raw + multiplied BPM for the current state; NaN when none. */
  function currentBpm(s) {
    if (s.intervals.length) return bpmFromIntervals(s.intervals) * s.multiplier;
    if (s.seed && s.tapCount === 0) return s.seed.bpm * s.multiplier;
    return NaN;
  }

  /**
   * Apply one tap at time t. Returns { state, accepted, reason, newSeries }.
   * reason: 'ok' | 'invalid' | 'duplicate' | 'too-fast'
   */
  function applyTap(state, t) {
    if (!isNum(t)) return { state: state, accepted: false, reason: 'invalid', newSeries: false };
    var s = clone(state);
    if (s.lastTap !== null) {
      if (t <= s.lastTap) return { state: state, accepted: false, reason: 'duplicate', newSeries: false };
      var dt = t - s.lastTap;
      if (dt < C.MIN_INTERVAL_MS) return { state: state, accepted: false, reason: 'too-fast', newSeries: false };
      if (dt > C.SERIES_TIMEOUT_MS) {
        var prevBpm = currentBpm(s);
        s.previous = validBpm(prevBpm) && s.intervals.length ? { bpm: prevBpm, tapCount: s.tapCount } : s.previous;
        s.series += 1; s.tapCount = 1; s.lastTap = t; s.intervals = []; s.multiplier = 1;
        return { state: s, accepted: true, reason: 'ok', newSeries: true };
      }
      s.intervals.push(dt);
      if (s.intervals.length > C.MAX_INTERVALS) s.intervals.splice(0, s.intervals.length - C.MAX_INTERVALS);
      s.tapCount += 1; s.lastTap = t;
      return { state: s, accepted: true, reason: 'ok', newSeries: false };
    }
    // First tap of a series (from idle or from a seed): fresh measurement at x1.
    var fresh = s.seed !== null || s.tapCount === 0;
    s.series += 1; s.seed = null; s.tapCount = 1; s.lastTap = t; s.intervals = []; s.multiplier = 1;
    return { state: s, accepted: true, reason: 'ok', newSeries: fresh };
  }

  function isTimedOut(state, now) {
    return state.lastTap !== null && isNum(now) && now - state.lastTap > C.SERIES_TIMEOUT_MS;
  }

  /** factor: 2 (double) or 0.5 (half). Returns new state; unchanged when out of bounds or nothing to scale. */
  function scale(state, factor) {
    if (factor !== 2 && factor !== 0.5) return state;
    if (!validBpm(currentBpm(state))) return state;
    var m = state.multiplier * factor;
    if (m < C.MULT_MIN || m > C.MULT_MAX) return state;
    var s = clone(state);
    s.multiplier = m;
    return s;
  }
  function canScale(state, factor) { return scale(state, factor) !== state; }

  function seed(bpm, source, label) {
    var s = createState();
    if (!validBpm(bpm)) return s;
    s.seed = { bpm: bpm, source: source || 'shared', label: label ? String(label) : '' };
    return s;
  }

  function reset() { return createState(); }

  function phase(state, now) {
    if (state.seed && state.tapCount === 0) return 'seeded';
    if (state.tapCount === 0) return 'idle';
    if (isTimedOut(state, now)) return 'paused';
    if (state.intervals.length === 0) return 'first-tap';
    if (state.intervals.length < C.STABILITY_MIN_INTERVALS) return 'provisional';
    return 'measured';
  }

  function recentBpm(state) {
    var n = state.intervals.length;
    if (n < C.STABILITY_MIN_INTERVALS) return NaN;
    return bpmFromIntervals(state.intervals.slice(n - C.RECENT_INTERVALS)) * state.multiplier;
  }

  function inRange(bpm) { return validBpm(bpm) && bpm >= C.RANGE_MIN && bpm <= C.RANGE_MAX; }

  /** Displayed string. whole=true rounds; otherwise 2 decimals. '—' when invalid. */
  function formatBpm(bpm, whole) {
    if (!validBpm(bpm)) return '—';
    return whole ? String(Math.round(bpm)) : bpm.toFixed(2);
  }

  /** Compact URL value: max 2 decimals, trailing zeros trimmed (126.50 -> 126.5). */
  function urlBpm(bpm, whole) {
    if (!validBpm(bpm)) return null;
    var s = whole ? String(Math.round(bpm)) : bpm.toFixed(2);
    return s.indexOf('.') >= 0 ? s.replace(/0+$/, '').replace(/\.$/, '') : s;
  }

  /** Strict parser for ?bpm=. Accepts 20–400, up to 2 decimals. Returns number or null. */
  function parseBpmParam(raw) {
    if (typeof raw !== 'string') return null;
    if (!/^\d{1,3}(\.\d{1,2})?$/.test(raw)) return null;
    var n = Number(raw);
    return inRange(n) ? n : null;
  }

  function parseViewParam(raw) { return raw === 'popout' ? 'popout' : null; }

  /** Canonical share URL: origin + path (+ ?bpm=). Drops every other parameter and the hash. */
  function buildShareUrl(href, bpm, whole) {
    var u = new URL(href);
    var out = new URL(u.origin + u.pathname);
    var v = bpm === null || bpm === undefined ? null : urlBpm(bpm, whole);
    if (v !== null && parseBpmParam(v) !== null) out.searchParams.set('bpm', v);
    return out.toString();
  }

  function buildPopoutUrl(href, bpm, whole) {
    var u = new URL(buildShareUrl(href, bpm, whole));
    u.searchParams.set('bpmView', 'popout');
    return u.toString();
  }

  /** Remove the tool-owned ?bpm= from a URL, keeping other params and hash. Returns null if unchanged. */
  function stripBpmParam(href) {
    var u = new URL(href);
    if (!u.searchParams.has('bpm')) return null;
    u.searchParams.delete('bpm');
    return u.toString();
  }

  /** Destination link for the Reverb & Delay Calculator. Null when unconfigured or unsafe. */
  function buildDestinationUrl(dest, param, bpm, pageHref, whole) {
    if (!dest || typeof dest !== 'string') return null;
    var u;
    try { u = new URL(dest, pageHref); } catch (e) { return null; }
    if (u.protocol !== 'https:' && u.protocol !== 'http:') return null;
    var p = typeof param === 'string' && /^[A-Za-z][A-Za-z0-9_-]{0,31}$/.test(param) ? param : 'bpm';
    var v = urlBpm(bpm, whole);
    if (v === null) return null;
    u.searchParams.set(p, v);
    return u.toString();
  }

  function cleanName(raw) {
    var s = typeof raw === 'string' ? raw : '';
    s = s.replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim();
    if (s.length > C.NAME_MAX) s = s.slice(0, C.NAME_MAX).trim();
    return s;
  }

  /** Validate/normalize a stored payload. Returns { data, corrupt }. */
  function parseStore(raw) {
    var empty = { version: C.STORAGE_VERSION, tempos: [], prefs: {} };
    if (raw === null || raw === undefined || raw === '') return { data: empty, corrupt: false };
    var obj;
    try { obj = JSON.parse(raw); } catch (e) { return { data: empty, corrupt: true }; }
    if (!obj || typeof obj !== 'object' || obj.version !== C.STORAGE_VERSION || !Array.isArray(obj.tempos)) {
      return { data: empty, corrupt: true };
    }
    var tempos = [], seen = {};
    for (var i = 0; i < obj.tempos.length && tempos.length < C.SAVED_MAX; i++) {
      var t = obj.tempos[i];
      if (!t || typeof t !== 'object') continue;
      var bpm = Number(t.bpm);
      if (!inRange(bpm)) continue;
      var id = typeof t.id === 'string' && /^[a-z0-9-]{1,40}$/i.test(t.id) ? t.id : null;
      if (!id || seen[id]) continue;
      seen[id] = 1;
      tempos.push({
        id: id,
        name: cleanName(t.name) || 'Untitled tempo',
        bpm: bpm,
        savedAt: isNum(t.savedAt) ? t.savedAt : 0
      });
    }
    var prefs = {};
    if (obj.prefs && typeof obj.prefs === 'object') {
      if (typeof obj.prefs.whole === 'boolean') prefs.whole = obj.prefs.whole;
      if (obj.prefs.focusTheme === 'dark' || obj.prefs.focusTheme === 'light') prefs.focusTheme = obj.prefs.focusTheme;
    }
    return { data: { version: C.STORAGE_VERSION, tempos: tempos, prefs: prefs }, corrupt: false };
  }

  /** Add a tempo. Returns { data, error } where error is null | 'invalid' | 'full'. Never evicts silently. */
  function addTempo(data, name, bpm, now, id) {
    if (!inRange(bpm)) return { data: data, error: 'invalid' };
    if (data.tempos.length >= C.SAVED_MAX) return { data: data, error: 'full' };
    var entry = { id: id, name: cleanName(name) || 'Untitled tempo', bpm: bpm, savedAt: now };
    return { data: { version: data.version, tempos: [entry].concat(data.tempos), prefs: data.prefs }, error: null };
  }

  function removeTempo(data, id) {
    return { version: data.version, tempos: data.tempos.filter(function (t) { return t.id !== id; }), prefs: data.prefs };
  }

  function quarterNote(bpm) {
    if (!validBpm(bpm)) return null;
    return { ms: 60000 / bpm, hz: bpm / 60 };
  }

  return {
    C: C,
    mean: mean,
    bpmFromIntervals: bpmFromIntervals,
    stability: stability,
    createState: createState,
    applyTap: applyTap,
    isTimedOut: isTimedOut,
    currentBpm: currentBpm,
    recentBpm: recentBpm,
    scale: scale,
    canScale: canScale,
    seed: seed,
    reset: reset,
    phase: phase,
    inRange: inRange,
    validBpm: validBpm,
    formatBpm: formatBpm,
    urlBpm: urlBpm,
    parseBpmParam: parseBpmParam,
    parseViewParam: parseViewParam,
    buildShareUrl: buildShareUrl,
    buildPopoutUrl: buildPopoutUrl,
    stripBpmParam: stripBpmParam,
    buildDestinationUrl: buildDestinationUrl,
    cleanName: cleanName,
    parseStore: parseStore,
    addTempo: addTempo,
    removeTempo: removeTempo,
    quarterNote: quarterNote
  };
});
/* VitalSynth BPM Counter — DOM app. Requires VSBpmCore (bpm-core.js). Mounts on #vs-bpm-tool only. */
(function () {
  'use strict';
  if (window.VSBpmCounter && window.VSBpmCounter.version) return; // duplicate script guard
  var Core = window.VSBpmCore;
  if (!Core) return;

  var ROOT_ID = 'vs-bpm-tool';
  var STORE_KEY = 'vsBpmCounter.v1';
  var ANNOUNCE_DELAY = 1500;
  var OBSERVE_MS = 10000;
  var current = null;

  function $(root, sel) { return root.querySelector(sel); }
  function $$(root, sel) { return Array.prototype.slice.call(root.querySelectorAll(sel)); }
  function now() { return performance.now(); }
  function noop() {}

  function getParams() {
    try { return new URLSearchParams(window.location.search); } catch (e) { return { get: function () { return null; } }; }
  }

  function undoPopoutHook() {
    var d = document.documentElement;
    d.classList.remove('vsb-popout');
    var st = document.getElementById('vsb-popout-style');
    if (st && st.parentNode) st.parentNode.removeChild(st);
  }

  /* ---------- storage (local only, versioned, failure tolerant) ---------- */
  function makeStore() {
    var ls = null, mem = null, mode = 'local';
    try {
      ls = window.localStorage;
      var k = '__vsb_probe';
      ls.setItem(k, '1');
      ls.removeItem(k);
    } catch (e) { ls = null; mode = 'memory'; }
    return {
      mode: function () { return mode; },
      read: function () {
        if (!ls) return mem;
        try { return ls.getItem(STORE_KEY); } catch (e) { mode = 'memory'; ls = null; return mem; }
      },
      write: function (str) {
        if (!ls) { mem = str; return 'memory'; }
        try { ls.setItem(STORE_KEY, str); return 'ok'; } catch (e) {
          var quota = e && (e.name === 'QuotaExceededError' || e.name === 'NS_ERROR_DOM_QUOTA_REACHED' || e.code === 22);
          return quota ? 'quota' : 'error';
        }
      },
      clear: function () {
        mem = null;
        if (!ls) return 'memory';
        try { ls.removeItem(STORE_KEY); return 'ok'; } catch (e) { return 'error'; }
      }
    };
  }

  /* ---------- fullscreen helpers (progressive enhancement) ---------- */
  var FS = {
    supported: function () { return !!(document.fullscreenEnabled || document.webkitFullscreenEnabled); },
    element: function () { return document.fullscreenElement || document.webkitFullscreenElement || null; },
    request: function (el) {
      try {
        if (el.requestFullscreen) return Promise.resolve(el.requestFullscreen());
        if (el.webkitRequestFullscreen) { el.webkitRequestFullscreen(); return Promise.resolve(); }
      } catch (e) { return Promise.reject(e); }
      return Promise.reject(new Error('unsupported'));
    },
    exit: function () {
      try {
        if (document.exitFullscreen) return Promise.resolve(document.exitFullscreen());
        if (document.webkitExitFullscreen) { document.webkitExitFullscreen(); return Promise.resolve(); }
      } catch (e) { return Promise.reject(e); }
      return Promise.resolve();
    }
  };

  function detectOS() {
    var p = '';
    try { p = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || ''; } catch (e) {}
    var ua = navigator.userAgent || '';
    if (/iPhone|iPad|iPod/.test(ua) || (/Mac/.test(p) && navigator.maxTouchPoints > 1)) return 'ios';
    if (/Android/i.test(ua)) return 'android';
    if (/Mac/i.test(p)) return 'mac';
    if (/Win|Linux|CrOS|X11/i.test(p + ' ' + ua)) return 'win';
    return '';
  }

  function makeId() {
    return 't' + Date.now().toString(36) + '-' + Math.floor(Math.random() * 1e9).toString(36);
  }

  function formatWhen(ts) {
    if (!ts) return '';
    try {
      return new Date(ts).toLocaleString(undefined, { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    } catch (e) { return new Date(ts).toISOString(); }
  }

  function multLabel(m) {
    return { 0.25: '×¼', 0.5: '×½', 1: '×1', 2: '×2', 4: '×4' }[m] || '×' + m;
  }

  /* ---------- instance ---------- */
  function mount(root) {
    if (!root || root.__vsb) return root ? root.__vsb : null;
    var panel = $(root, '[data-vsb-panel]');
    var dialog = $(root, '[data-vsb-dialog]');
    if (!panel || !dialog) return null;

    var el = {
      inline: $(root, '[data-vsb-inline]'),
      host: $(root, '[data-vsb-dialog-host]'),
      tap: $(root, '[data-vsb-tap]'),
      bpm: $(root, '[data-vsb-bpm]'),
      chip: $(root, '[data-vsb-chip]'),
      status: $(root, '[data-vsb-status]'),
      range: $(root, '[data-vsb-range]'),
      taps: $(root, '[data-vsb-taps]'),
      recent: $(root, '[data-vsb-recent]'), recentWrap: $(root, '[data-vsb-recent-wrap]'),
      mult: $(root, '[data-vsb-mult]'), multWrap: $(root, '[data-vsb-mult-wrap]'),
      prev: $(root, '[data-vsb-prev]'), prevWrap: $(root, '[data-vsb-prev-wrap]'),
      whole: $(root, '[data-vsb-whole]'),
      msg: $(root, '[data-vsb-msg]'),
      announce: $(root, '[data-vsb-announce]'),
      manual: $(root, '[data-vsb-manual]'), manualInput: $(root, '[data-vsb-manual-input]'), manualLabel: $(root, '[data-vsb-manual-label]'),
      popFallback: $(root, '[data-vsb-popout-fallback]'),
      saveForm: $(root, '[data-vsb-save-form]'), saveName: $(root, '[data-vsb-save-name]'), saveBtn: $(root, '[data-vsb-save]'),
      storeMsg: $(root, '[data-vsb-store-msg]'), saved: $(root, '[data-vsb-saved]'),
      clearRow: $(root, '[data-vsb-clear-row]'), clearConfirm: $(root, '[data-vsb-clear-confirm]'),
      reverbWrap: $(root, '[data-vsb-reverb-wrap]'), reverb: $(root, '[data-vsb-reverb]'),
      helper: $(root, '[data-vsb-helper]'),
      hints: $(root, '[data-vsb-hints]')
    };
    function act(name) { return $$(root, '[data-vsb-act="' + name + '"]'); }

    var params = getParams();
    var isPopout = Core.parseViewParam(params.get('bpmView')) === 'popout';
    var store = makeStore();
    var loaded = Core.parseStore(store.read());
    var data = loaded.data;

    var inst = {
      root: root,
      state: Core.createState(),
      whole: data.prefs.whole === true,
      dark: data.prefs.focusTheme === 'dark',
      focus: false,
      fallbackDialog: false,
      saved: null,
      timers: { pause: 0, announce: 0, msg: 0 },
      pointerPendingAt: -1,
      spaceTapAt: -1
    };

    /* ----- seed from URL (validated, one-time) ----- */
    var seedBpm = Core.parseBpmParam(params.get('bpm'));
    if (seedBpm !== null) {
      inst.state = isPopout ? Core.seed(seedBpm, 'popout', '') : Core.seed(seedBpm, 'shared', '');
    } else if (params.get('bpm') !== null) {
      setTimeout(function () { say('That link’s tempo wasn’t valid (20–400 BPM), so the counter starts empty.'); }, 0);
    }

    /* ----- rendering ----- */
    function displayed() {
      var b = Core.currentBpm(inst.state);
      var str = Core.formatBpm(b, inst.whole);
      return { raw: b, str: str, num: Core.validBpm(b) ? Number(str) : NaN };
    }

    function chipFor(ph) {
      var s = inst.state;
      if (ph === 'seeded') {
        if (s.seed.source === 'saved') return ['seed', 'Loaded: ' + (s.seed.label.length > 28 ? s.seed.label.slice(0, 27) + '…' : s.seed.label)];
        if (s.seed.source === 'popout') return ['seed', 'From main page'];
        return ['seed', 'Shared tempo'];
      }
      if (ph === 'idle') return ['idle', 'Ready'];
      if (ph === 'measured' || ph === 'paused') return ['measured', 'Measured'];
      return ['measured', 'Measuring'];
    }

    function statusFor(ph) {
      var s = inst.state;
      switch (ph) {
        case 'idle': return 'Tap along with the beat to start.';
        case 'first-tap': return 'Keep tapping…';
        case 'provisional': return 'Keep tapping… rough estimate so far.';
        case 'paused': return 'Paused. Your next tap starts a new measurement.';
        case 'seeded':
          return s.seed.source === 'shared' ? 'Shared via link, not measured here. Tap to measure your own.'
            : s.seed.source === 'popout' ? 'Carried over from the main page. Tap to measure.'
            : 'Saved tempo. Tap to measure a new one.';
        case 'measured':
          var st = Core.stability(s.intervals);
          var ms = Math.round(st.madMs);
          if (st.level === 'steady') return 'Steady · taps vary about ±' + ms + ' ms';
          if (st.level === 'uneven-slight') return 'A little uneven · ±' + ms + ' ms';
          return 'Uneven · ±' + ms + ' ms. Keep tapping or pause to restart.';
      }
      return '';
    }

    function render() {
      var s = inst.state;
      var ph = Core.phase(s, now());
      var d = displayed();
      var valid = Core.validBpm(d.raw);
      el.bpm.textContent = d.str;
      el.bpm.classList.toggle('is-empty', !valid);
      var c = chipFor(ph);
      el.chip.setAttribute('data-kind', c[0]);
      el.chip.textContent = c[1];
      el.status.textContent = statusFor(ph);

      if (valid && !Core.inRange(d.raw)) {
        el.range.hidden = false;
        el.range.textContent = 'Outside 20–400 BPM, the range this counter is tuned for. If it’s double or half what you hear, try ÷2 or ×2.';
      } else el.range.hidden = true;

      el.taps.textContent = String(s.tapCount);
      var rec = Core.recentBpm(s);
      el.recentWrap.hidden = !Core.validBpm(rec) || ph === 'seeded';
      if (!el.recentWrap.hidden) el.recentWrap.title = 'Estimate from the last 4 intervals';
      el.recent.textContent = Core.formatBpm(rec, inst.whole);
      el.multWrap.hidden = s.multiplier === 1;
      el.mult.textContent = multLabel(s.multiplier);
      el.prevWrap.hidden = !s.previous;
      el.prev.textContent = s.previous ? Core.formatBpm(s.previous.bpm, inst.whole) : '—';

      act('half').forEach(function (b) { b.disabled = !Core.canScale(s, 0.5); });
      act('double').forEach(function (b) { b.disabled = !Core.canScale(s, 2); });
      act('copy').forEach(function (b) { b.disabled = !valid; });
      var shareable = valid && Core.inRange(d.num);
      act('share-tempo').forEach(function (b) { b.disabled = !shareable; });
      act('share').forEach(function (b) {
        var label = shareable ? 'Share this tempo' : 'Share this tool';
        if (b.getAttribute('aria-label') !== label) { b.setAttribute('aria-label', label); b.title = label; }
      });
      el.saveBtn.disabled = !shareable;

      var q = Core.quarterNote(d.num);
      el.helper.textContent = q
        ? 'Quarter note at ' + d.str + ' BPM: ' + q.ms.toFixed(2) + ' ms · ' + q.hz.toFixed(3) + ' Hz'
        : 'Tap or load a tempo to see note timing.';

      renderReverb(shareable ? d.num : NaN);
      el.whole.checked = inst.whole;
      act('theme').forEach(function (b) { b.setAttribute('aria-pressed', String(inst.dark)); b.textContent = inst.dark ? 'Light' : 'Dark'; });
      root.classList.toggle('is-dark', inst.dark);
    }

    function renderReverb(bpm) {
      var dest = root.getAttribute('data-reverb-url') || '';
      var param = root.getAttribute('data-reverb-param') || 'bpm';
      if (!dest.trim()) { el.reverbWrap.hidden = true; return; }
      el.reverbWrap.hidden = false;
      var href = Core.validBpm(bpm) ? Core.buildDestinationUrl(dest.trim(), param, bpm, location.href, inst.whole) : null;
      if (href) { el.reverb.setAttribute('href', href); el.reverb.removeAttribute('aria-disabled'); }
      else { el.reverb.removeAttribute('href'); el.reverb.setAttribute('aria-disabled', 'true'); }
    }

    function say(text) {
      clearTimeout(inst.timers.msg);
      el.msg.textContent = text;
      if (text) inst.timers.msg = setTimeout(function () { el.msg.textContent = ''; }, 6000);
    }

    function scheduleAnnounce() {
      clearTimeout(inst.timers.announce);
      inst.timers.announce = setTimeout(function () {
        var d = displayed();
        if (!Core.validBpm(d.raw)) return;
        el.announce.textContent = d.str + ' BPM, ' + inst.state.tapCount + ' taps.';
      }, ANNOUNCE_DELAY);
    }

    function hideManual() { el.manual.hidden = true; }
    function showManual(text, label) {
      el.manualLabel.textContent = label || 'Copy this manually';
      el.manualInput.value = text;
      el.manual.hidden = false;
      try { el.manualInput.focus({ preventScroll: true }); el.manualInput.select(); } catch (e) {}
    }

    /* ----- actions ----- */
    function stripUrlSeed() {
      try {
        var next = Core.stripBpmParam(location.href);
        if (next) history.replaceState(history.state, '', next);
      } catch (e) {}
    }

    function doTap(t) {
      var hadSeed = inst.state.seed !== null;
      var r = Core.applyTap(inst.state, t);
      if (!r.accepted) return false;
      inst.state = r.state;
      if (hadSeed) stripUrlSeed();
      if (r.newSeries) hideManual();
      clearTimeout(inst.timers.pause);
      inst.timers.pause = setTimeout(render, Core.C.SERIES_TIMEOUT_MS + 50);
      render();
      scheduleAnnounce();
      return true;
    }

    function doReset() {
      inst.state = Core.reset();
      clearTimeout(inst.timers.pause);
      clearTimeout(inst.timers.announce);
      el.announce.textContent = '';
      stripUrlSeed();
      hideManual();
      render();
      say('Reset. Tap to start again.');
    }

    function doScale(f) {
      var next = Core.scale(inst.state, f);
      if (next === inst.state) return;
      inst.state = next;
      render();
      say((f === 2 ? 'Doubled' : 'Halved') + ': ' + displayed().str + ' BPM');
    }

    function legacyCopy(text) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;';
      panel.appendChild(ta); // inside the panel so it works inside a modal dialog
      var ok = false;
      try { ta.select(); ok = document.execCommand && document.execCommand('copy'); } catch (e) { ok = false; }
      panel.removeChild(ta);
      return !!ok;
    }

    function copyText(text, okMsg, manualLabel) {
      hideManual();
      var focusBack = document.activeElement;
      function done() { say(okMsg); }
      function fail() {
        if (legacyCopy(text)) { done(); try { focusBack && focusBack.focus({ preventScroll: true }); } catch (e) {} return; }
        showManual(text, manualLabel);
        say('Couldn’t copy automatically. The text is selected below.');
      }
      if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext !== false) {
        navigator.clipboard.writeText(text).then(done, fail);
      } else fail();
    }

    function doCopy() {
      var d = displayed();
      if (!Core.validBpm(d.raw)) return;
      copyText(d.str, 'Copied ' + d.str + ' BPM.', 'Copy this BPM');
    }

    function doShare(withTempo) {
      var d = displayed();
      if (withTempo && !(Core.validBpm(d.num) && Core.inRange(d.num))) return;
      var url = Core.buildShareUrl(location.href, withTempo ? d.num : null, inst.whole);
      var payload = { title: 'BPM Counter', text: withTempo ? 'Tempo: ' + d.str + ' BPM' : 'Tap the beat. Find the tempo.', url: url };
      var canShare = typeof navigator.share === 'function';
      try { if (canShare && navigator.canShare && !navigator.canShare(payload)) canShare = false; } catch (e) { canShare = false; }
      if (canShare) {
        navigator.share(payload).then(function () { say('Shared.'); }, function (err) {
          if (err && err.name === 'AbortError') return; // user cancelled: not an error
          copyText(url, 'Link copied.', 'Copy this link');
        });
      } else copyText(url, 'Link copied.', 'Copy this link');
    }

    /* ----- focus mode ----- */
    var saved = {};
    function trapTab(e) {
      if (e.key !== 'Tab' || !inst.fallbackDialog) return;
      var f = $$(dialog, 'button:not([disabled]):not([hidden]), input:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')
        .filter(function (n) { return n.offsetParent !== null; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }

    function enterFocus() {
      if (inst.focus) return true;
      saved.focus = document.activeElement;
      saved.x = window.scrollX; saved.y = window.scrollY;
      saved.htmlOverflow = document.documentElement.style.overflow;
      el.host.appendChild(panel);
      root.classList.add('is-focus');
      inst.focus = true;
      var modal = false;
      if (typeof dialog.showModal === 'function') {
        try { dialog.showModal(); modal = true; } catch (e) { modal = false; }
      }
      if (!modal) {
        inst.fallbackDialog = true;
        dialog.setAttribute('open', '');
        dialog.setAttribute('aria-modal', 'true');
        dialog.setAttribute('role', 'dialog');
        dialog.style.zIndex = '2147483000';
      }
      document.documentElement.style.overflow = 'hidden';
      try { el.tap.focus({ preventScroll: true }); } catch (e) { el.tap.focus(); }
      render();
      return true;
    }

    function exitFocus() {
      if (!inst.focus || isPopout) return;
      inst.focus = false;
      if (FS.element()) FS.exit().catch(noop);
      if (inst.fallbackDialog) {
        dialog.removeAttribute('open');
        inst.fallbackDialog = false;
      } else if (dialog.open) {
        try { dialog.close(); } catch (e) {}
      }
      el.inline.appendChild(panel);
      root.classList.remove('is-focus');
      document.documentElement.style.overflow = saved.htmlOverflow || '';
      window.scrollTo(saved.x || 0, saved.y || 0);
      var back = saved.focus && saved.focus !== document.body && document.contains(saved.focus) ? saved.focus : act('focus')[0];
      try { back.focus({ preventScroll: true }); } catch (e) {}
      render();
    }

    dialog.addEventListener('cancel', function (e) {
      e.preventDefault();
      if (!isPopout) exitFocus();
    });
    dialog.addEventListener('close', function () {
      // Closed by the browser (e.g. close-watcher) rather than by us: clean up so state matches.
      // A stale close event from an earlier exit arrives after a re-open: dialog.open is true then, so ignore it.
      if (dialog.open) return;
      if (inst.focus && !inst.fallbackDialog) {
        if (isPopout) { inst.focus = false; el.inline.appendChild(panel); render(); }
        else exitFocus();
      }
    });

    function toggleFullscreen() {
      if (FS.element()) { FS.exit().catch(noop); return; }
      enterFocus();
      FS.request(dialog).catch(function () {
        say('Fullscreen isn’t available here. Focus mode is still on.');
        updateFsButtons();
      });
    }

    function updateFsButtons() {
      var sup = FS.supported();
      var on = FS.element() === dialog;
      act('fullscreen').forEach(function (b) {
        b.hidden = !sup;
        b.setAttribute('aria-pressed', String(on));
        b.textContent = on ? 'Exit fullscreen' : 'Fullscreen';
      });
      act('fullscreen-enter').forEach(function (b) { b.hidden = !sup; });
    }
    function onFsChange() { updateFsButtons(); }
    root.addEventListener('fullscreenchange', onFsChange);
    root.addEventListener('webkitfullscreenchange', onFsChange);

    /* ----- pop out ----- */
    function doPopout() {
      el.popFallback.hidden = true;
      var d = displayed();
      var seedNum = Core.validBpm(d.num) && Core.inRange(d.num) ? d.num : null;
      var url = Core.buildPopoutUrl(location.href, seedNum, inst.whole);
      var w = null;
      try { w = window.open(url, 'vsBpmPopout', 'popup=yes,width=420,height=680'); } catch (e) { w = null; }
      if (!w) {
        el.popFallback.hidden = false;
        say('Your browser blocked the pop-out. Focus mode gives you a distraction-free counter on this page.');
        return;
      }
      try { w.opener = null; } catch (e) {}
      say('Pop-out opened. Taps there are separate from this page. Your browser decides its size, and may open a tab instead.');
    }

    function closeWindow() {
      try { window.close(); } catch (e) {}
      setTimeout(function () { if (!window.closed) say('Close this tab or window with your browser.'); }, 300);
    }

    /* ----- saved tempos ----- */
    function persist(nextData, okMsg) {
      var res = store.write(JSON.stringify(nextData));
      if (res === 'quota') { storeMsg('Couldn’t save: this browser’s storage is full.'); return false; }
      if (res === 'error') { storeMsg('Couldn’t save: this browser refused storage.'); return false; }
      data = nextData;
      storeMsg(res === 'memory' ? 'Storage is blocked in this browser mode, so this lasts until you close the tab. ' + (okMsg || '') : (okMsg || ''));
      return true;
    }
    function storeMsg(t) { el.storeMsg.textContent = t; }

    function renderSaved() {
      var list = el.saved;
      while (list.firstChild) list.removeChild(list.firstChild);
      data.tempos.forEach(function (t) {
        var li = document.createElement('li');
        li.className = 'vsb-item';
        var main = document.createElement('div');
        main.className = 'vsb-item-main';
        var name = document.createElement('span');
        name.className = 'vsb-item-name';
        name.textContent = t.name + ' — ' + Core.urlBpm(t.bpm, false) + ' BPM';
        var when = document.createElement('span');
        when.className = 'vsb-item-time';
        when.textContent = 'Saved ' + formatWhen(t.savedAt);
        main.appendChild(name); main.appendChild(when);
        li.appendChild(main);
        [['load', 'Load'], ['copy', 'Copy'], ['delete', 'Delete']].forEach(function (a) {
          var b = document.createElement('button');
          b.type = 'button';
          b.className = 'vsb-btn' + (a[0] === 'delete' ? ' vsb-btn-quiet vsb-btn-danger' : '');
          b.textContent = a[1];
          b.setAttribute('aria-label', a[1] + ' ' + t.name);
          b.setAttribute('data-vsb-saved-act', a[0]);
          b.setAttribute('data-id', t.id);
          li.appendChild(b);
        });
        list.appendChild(li);
      });
      el.clearRow.hidden = data.tempos.length === 0 || !el.clearConfirm.hidden;
      if (!data.tempos.length) el.clearConfirm.hidden = true;
    }

    function reloadSaved() {
      var r = Core.parseStore(store.read());
      if (r.corrupt) storeMsg('Saved tempos on this device couldn’t be read. Saving a new tempo will replace them.');
      else if (store.mode() === 'memory') storeMsg('Storage is blocked in this browser mode. Saved tempos last until you close the tab.');
      data = r.corrupt ? data : r.data;
      renderSaved();
    }

    function savedAction(kind, id) {
      var t = null;
      data.tempos.forEach(function (x) { if (x.id === id) t = x; });
      if (!t) return;
      if (kind === 'load') {
        inst.state = Core.seed(t.bpm, 'saved', t.name);
        clearTimeout(inst.timers.pause);
        stripUrlSeed();
        render();
        say('Loaded “' + t.name + '”. Tap to measure a new tempo.');
      } else if (kind === 'copy') {
        var s = Core.urlBpm(t.bpm, false);
        copyText(s, 'Copied ' + s + ' BPM.', 'Copy this BPM');
      } else if (kind === 'delete') {
        if (persist(Core.removeTempo(data, id), 'Deleted “' + t.name + '”.')) renderSaved();
      }
    }

    function doSave(e) {
      if (e) e.preventDefault();
      var d = displayed();
      var r = Core.addTempo(data, el.saveName.value, d.num, Date.now(), makeId());
      if (r.error === 'full') { storeMsg('You have ' + Core.C.SAVED_MAX + ' saved tempos. Delete one to save another.'); return; }
      if (r.error) { storeMsg('Only tempos between 20 and 400 BPM can be saved.'); return; }
      if (persist(r.data, 'Saved “' + r.data.tempos[0].name + '” (' + d.str + ' BPM).')) {
        el.saveName.value = '';
        renderSaved();
      }
    }

    function openDrawer(name) {
      var det = $(root, '[data-vsb-drawer="' + name + '"]');
      if (!det) return;
      det.open = true;
      if (name === 'bookmark') reloadSaved();
      var sum = $(det, 'summary');
      try { sum.focus({ preventScroll: true }); det.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e2) { sum.focus(); }
    }

    /* ----- input handling: one tap path ----- */
    function isTapTarget(t) {
      return t === panel || t === dialog || t === el.host;
    }

    function onPointerDown(e) {
      if (e.button !== 0 || e.isPrimary === false) return;
      var t = now();
      inst.pointerPendingAt = t;
      el.tap.classList.add('is-down');
      doTap(t);
    }
    function onPointerEnd() { el.tap.classList.remove('is-down'); }

    function onTapClick(e) {
      var t = now();
      // A pointer tap was already counted on pointerdown; swallow its click.
      if (e.detail > 0 && inst.pointerPendingAt >= 0 && t - inst.pointerPendingAt < 2500) { inst.pointerPendingAt = -1; return; }
      // Space was handled on keydown; swallow a native keyup click if the browser still sends one.
      if (e.detail === 0 && inst.spaceTapAt >= 0 && t - inst.spaceTapAt < 1000) { inst.spaceTapAt = -1; return; }
      inst.pointerPendingAt = -1;
      doTap(t); // keyboard Enter, screen readers, switch access
    }

    function onKeyDown(e) {
      if (e.defaultPrevented) return;
      if (e.isComposing || e.keyCode === 229) return;
      if (inst.focus && inst.fallbackDialog) {
        if (e.key === 'Escape') { e.preventDefault(); exitFocus(); return; }
        trapTab(e);
      }
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      var target = e.target;
      var onTap = target === el.tap;
      if (!onTap && !isTapTarget(target)) return; // other buttons, inputs, links, summaries: native only
      var k = e.key;
      if (k === ' ' || k === 'Spacebar' || k === 'Enter') {
        if (e.repeat) { e.preventDefault(); return; }
        if (onTap && k === 'Enter') { inst.spaceTapAt = -1; return; } // native click → onTapClick
        e.preventDefault();
        var t = now();
        if (onTap) inst.spaceTapAt = t;
        doTap(t);
        return;
      }
      if ((k === 'r' || k === 'R') && !e.repeat && !e.shiftKey) {
        e.preventDefault();
        doReset();
      }
    }
    function onKeyUp(e) {
      if (e.target === el.tap && (e.key === ' ' || e.key === 'Spacebar')) e.preventDefault();
    }

    function onClick(e) {
      var b = e.target.closest ? e.target.closest('[data-vsb-act], [data-vsb-saved-act]') : null;
      if (!b || !root.contains(b)) return;
      var sa = b.getAttribute('data-vsb-saved-act');
      if (sa) { savedAction(sa, b.getAttribute('data-id')); return; }
      switch (b.getAttribute('data-vsb-act')) {
        case 'half': doScale(0.5); break;
        case 'double': doScale(2); break;
        case 'copy': doCopy(); break;
        case 'reset': doReset(); break;
        case 'focus': el.popFallback.hidden = true; enterFocus(); break;
        case 'exit': exitFocus(); break;
        case 'fullscreen': case 'fullscreen-enter': toggleFullscreen(); break;
        case 'theme':
          inst.dark = !inst.dark;
          var p = {}; for (var key in data.prefs) p[key] = data.prefs[key];
          p.focusTheme = inst.dark ? 'dark' : 'light';
          store.write(JSON.stringify({ version: data.version, tempos: data.tempos, prefs: p }));
          data = { version: data.version, tempos: data.tempos, prefs: p };
          render();
          break;
        case 'popout': doPopout(); break;
        case 'close-window': closeWindow(); break;
        case 'open-bookmark': openDrawer('bookmark'); break;
        case 'share': // primary: current tempo when there is a valid one, otherwise the tool
          var dd = displayed();
          doShare(Core.validBpm(dd.num) && Core.inRange(dd.num));
          break;
        case 'share-tool': doShare(false); break;
        case 'share-tempo': doShare(true); break;
        case 'clear-all': el.clearRow.hidden = true; el.clearConfirm.hidden = false; $(el.clearConfirm, '[data-vsb-act="clear-no"]').focus(); break;
        case 'clear-no': el.clearConfirm.hidden = true; renderSaved(); act('clear-all')[0].focus(); break;
        case 'clear-yes':
          // Deletes tempos only; explicit display preferences are kept.
          var keepPrefs = data.prefs;
          var r = store.clear();
          data = { version: data.version, tempos: [], prefs: keepPrefs };
          if (r !== 'error' && Object.keys(keepPrefs).length) store.write(JSON.stringify(data));
          el.clearConfirm.hidden = true;
          storeMsg(r === 'error' ? 'Couldn’t clear storage in this browser.' : 'All saved tempos deleted.');
          renderSaved();
          break;
      }
    }

    function onWholeChange() {
      inst.whole = !!el.whole.checked;
      var p = {}; for (var key in data.prefs) p[key] = data.prefs[key];
      p.whole = inst.whole;
      data = { version: data.version, tempos: data.tempos, prefs: p };
      store.write(JSON.stringify(data)); // explicit preference only
      render();
    }

    function onToggle(e) {
      var det = e.target;
      if (det && det.getAttribute && det.getAttribute('data-vsb-drawer') === 'bookmark' && det.open) reloadSaved();
    }

    el.tap.addEventListener('pointerdown', onPointerDown);
    el.tap.addEventListener('pointerup', onPointerEnd);
    el.tap.addEventListener('pointercancel', onPointerEnd);
    el.tap.addEventListener('pointerleave', onPointerEnd);
    el.tap.addEventListener('click', onTapClick);
    el.tap.addEventListener('contextmenu', function (e) { if (e.pointerType !== 'mouse') e.preventDefault(); });
    root.addEventListener('keydown', onKeyDown);
    root.addEventListener('keyup', onKeyUp);
    root.addEventListener('click', onClick);
    root.addEventListener('toggle', onToggle, true);
    el.whole.addEventListener('change', onWholeChange);
    el.saveForm.addEventListener('submit', doSave);

    /* ----- initial UI ----- */
    var os = detectOS();
    if (os) $$(el.hints, '[data-os]').forEach(function (li) {
      if (li.getAttribute('data-os') === os) { li.classList.add('is-you'); li.parentNode.insertBefore(li, li.parentNode.firstChild); }
    });
    if (loaded.corrupt) storeMsg('Saved tempos on this device couldn’t be read. Saving a new tempo will replace them.');
    else if (store.mode() === 'memory') storeMsg('Storage is blocked in this browser mode. Saved tempos last until you close the tab.');
    renderSaved();
    updateFsButtons();
    panel.hidden = false;
    render();

    if (isPopout) {
      act('exit').forEach(function (b) { b.hidden = true; });
      act('close-window').forEach(function (b) { b.hidden = false; });
      act('popout').forEach(function (b) { b.hidden = true; });
      try { document.title = 'BPM Counter · pop-out'; } catch (e) {}
      enterFocus();
    }

    inst.destroy = function () {
      if (inst.focus) { var p = isPopout; isPopout = false; exitFocus(); isPopout = p; }
      for (var k in inst.timers) clearTimeout(inst.timers[k]);
      root.removeEventListener('keydown', onKeyDown);
      root.removeEventListener('keyup', onKeyUp);
      root.removeEventListener('click', onClick);
      root.removeEventListener('toggle', onToggle, true);
      root.removeEventListener('fullscreenchange', onFsChange);
      root.removeEventListener('webkitfullscreenchange', onFsChange);
      root.__vsb = null;
      root.removeAttribute('data-vsb-mounted');
    };
    // Exposed for tests/debugging only; the UI never depends on these.
    inst.getState = function () { return inst.state; };
    inst.isFocus = function () { return inst.focus; };
    inst.isPopout = isPopout;

    root.__vsb = inst;
    root.setAttribute('data-vsb-mounted', '1');
    return inst;
  }

  function tryMount() {
    var r = document.getElementById(ROOT_ID);
    if (!r || r.__vsb) return current;
    if (current && !current.root.isConnected) current.destroy();
    current = mount(r) || current;
    return current;
  }

  function boot() {
    tryMount();
    if (!('MutationObserver' in window)) { if (!current) undoPopoutHook(); return; }
    // Bounded watch for embeds that mount late (editor preview, client rendering). Stops after 10 s.
    var mo = new MutationObserver(function () {
      if (current && current.root.isConnected) return;
      tryMount();
    });
    mo.observe(document.documentElement, { childList: true, subtree: true });
    setTimeout(function () { mo.disconnect(); if (!current) undoPopoutHook(); }, OBSERVE_MS);
  }

  window.VSBpmCounter = {
    version: '1.0.0',
    mount: function (el) { return el ? mount(el) : tryMount(); },
    instance: function () { return current; }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();
})();

}
function find(){var r=d.getElementById('app')||d.body,t=d.createTreeWalker(r,4),n;while(n=t.nextNode())if(n.nodeValue.indexOf(M)>=0)return n.parentElement;return null}
function mount(k){var a=d.getElementById('app');if(a&&!a.__vue_app__&&(k||0)<60)return setTimeout(function(){mount((k||0)+1)},100);
var el=find();if(!el){if((k||0)<60)setTimeout(function(){mount((k||0)+1)},150);return}
if(!d.getElementById('vst-css-'+K)){var s=d.createElement('style');s.id='vst-css-'+K;s.textContent=CSS+'\n.vst-fallback{display:none!important}\n.vst-mount [data-vst-h1]{display:none!important}';d.head.appendChild(s)}
var b=d.createElement('div');b.className='vst-mount vst-'+K;b.innerHTML=HTML;el.parentNode.replaceChild(b,el);var nr=function(){b.querySelectorAll('a[href^="http"]').forEach(function(a){if(a.hostname!=location.hostname&&!/noopener/.test(a.rel))a.rel=(a.rel+' noopener').trim()})};nr();w.MutationObserver&&new MutationObserver(nr).observe(b,{childList:true,subtree:true});
if(!ran){ran=1;try{run()}catch(e){w.console&&console.warn('[VST '+K+']',e)}}else{try{window.VSBpmCounter&&VSBpmCounter.mount()}catch(e){w.console&&console.warn('[VST '+K+']',e)}}}
V[K]=function(){mount(0)};mount(0)})();
