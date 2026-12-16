/* VitalSynth sister-site pop-up v1.0.0 for vitalsynth.com (One Lantern Media): Analog Gold skins launch, Dec 2026.
   Loaded by one <script src> line in the GL head, pinned to a commit on jsDelivr. Covers come from img/analog-gold/ in the same commit.
   Opens once per browser per 30 days, after 25 s on eligible pages plus a 50% scroll (short pages: time only).
   Never on the homepage, listing pages (/profiles/: banner test and Syntorial A/B), /advertise, tool pages or account pages.
   No email capture, no prices, no countdown. Close: button, Esc, backdrop. GA4 events vsp_view, vsp_click, vsp_close. */
(function(){
var d=document,w=window,KEY='vs_pop_ag1',DAYS=30,WAIT=25,STORE='https://analoggold.gumroad.com';
if(w.VSPOP)return;w.VSPOP=1;
var src=(d.currentScript&&d.currentScript.src)||'',IMG=src.replace(/[^\/]*$/,'')+'img/analog-gold/';
function seen(){try{return Date.now()-(+localStorage.getItem(KEY)||0)<DAYS*864e5}catch(e){return true}}
if(seen())return;
var SKIP=/^\/(profiles(\/|$)|advertise$|bpm-counter$|reverb-delay-calculator$|vital-synth-manual$|music-pitch-desk$|tools$|categories\/presets$|login|register|password|forgot|dashboard|account)/;
function path(){return location.pathname.replace(/\/+$/,'')}
function ok(){var p=path();return p!==''&&!SKIP.test(p)}
function ev(t){try{gtag('event','vsp_'+t)}catch(e){}}
var t=0,P='',deep=0,done=0,box,last;
function depth(){var m=d.documentElement.scrollHeight-innerHeight;if(m<200||scrollY/m>=.5)deep=1}
addEventListener('scroll',depth,{passive:true});
function busy(){var a=d.activeElement;return d.hidden||(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))||!!d.querySelector('header [aria-expanded="true"],nav [aria-expanded="true"]')}
var CSS='.vsp{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;overscroll-behavior:contain}'+
'.vsp *{box-sizing:border-box}.vsp-bg{position:absolute;inset:0;background:rgba(6,14,20,.62)}'+
'.vsp-card{position:relative;width:100%;max-width:460px;max-height:calc(100vh - 32px);overflow:auto;background:#0f1f2b;color:#eef4f7;border-radius:16px;padding:44px 22px 24px;text-align:center;box-shadow:0 18px 48px rgba(0,0,0,.4)}'+
'.vsp-x{position:absolute;top:4px;right:4px;width:44px;height:44px;display:flex;align-items:center;justify-content:center;background:transparent;border:0;border-radius:10px;color:#eef4f7;cursor:pointer;padding:0}'+
'.vsp-x:hover{background:rgba(255,255,255,.08)}.vsp-x:focus-visible,.vsp-go:focus-visible{outline:3px solid #4ecdc4;outline-offset:2px}'+
'.vsp-im{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:0 0 18px}.vsp-im img{display:block;width:100%;height:auto;aspect-ratio:1;object-fit:cover;border-radius:8px;margin:0;max-width:none;background:#000}'+
'.vsp-k{margin:0 0 6px;font-size:11px;letter-spacing:.12em;text-transform:uppercase;font-weight:700;color:#9fe7e0}'+
'.vsp-h{margin:0 0 10px;font-size:23px;line-height:1.25;font-weight:700;color:#fff}'+
'.vsp-s{margin:0 0 20px;font-size:15px;line-height:1.5;color:#cfe3ea}'+
'.vsp-go{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 24px;border-radius:99px;background:#4ecdc4;color:#0b1620!important;font-size:16px;font-weight:700;text-decoration:none!important}'+
'.vsp-go:hover{background:#7de0d9}@media (max-width:420px){.vsp-card{padding:44px 16px 20px}.vsp-h{font-size:20px}.vsp-im{gap:6px}}';
var COVERS=[['free-vital-skin-rhythm-composer','Rhythm Composer skin cover'],['tape-tubes-vital-skins','Tape and Tubes skin cover'],
['wood-grain-vital-skins','Wood Grain skin cover'],['neon-circuits-vital-skins','Neon Circuits skin cover']];
function close(q){if(!box)return;box.remove();box=null;d.removeEventListener('keydown',key,true);if(!q)ev('close');if(last&&last.focus)try{last.focus()}catch(e){}}
function key(e){if(!box)return;if(e.key==='Escape'){e.preventDefault();close();return}
if(e.key==='Tab'){var f=box.querySelectorAll('button,a[href]'),a=f[0],b=f[f.length-1];
if(!box.contains(d.activeElement)){e.preventDefault();a.focus()}
else if(e.shiftKey&&d.activeElement===a){e.preventDefault();b.focus()}else if(!e.shiftKey&&d.activeElement===b){e.preventDefault();a.focus()}}}
function open(){done=1;try{localStorage.setItem(KEY,String(Date.now()))}catch(e){}
if(!d.getElementById('vsp-css')){var s=d.createElement('style');s.id='vsp-css';s.textContent=CSS;d.head.appendChild(s)}
box=d.createElement('div');box.className='vsp';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-labelledby','vsp-h');
box.innerHTML='<div class="vsp-bg" data-x></div><div class="vsp-card">'+
'<button type="button" class="vsp-x" data-x aria-label="Close"><svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 18 18"><path d="M2 2l14 14M16 2L2 16" stroke="currentColor" stroke-width="2" fill="none"/></svg></button>'+
'<div class="vsp-im">'+COVERS.map(function(c){return '<img src="'+IMG+c[0]+'.jpg" alt="'+c[1]+'" width="320" height="320" loading="lazy" decoding="async">'}).join('')+'</div>'+
'<p class="vsp-k">From our sister site</p><h2 class="vsp-h" id="vsp-h">New: Analog Gold skins for Vital</h2>'+
'<p class="vsp-s">Analog Gold just opened its Gumroad store with hardware-inspired Vital skins: drum machines, tape and tubes, wood grain and neon. Start with Rhythm Composer, a free skin.</p>'+
'<a class="vsp-go" href="'+STORE+'" target="_blank" rel="noopener">See the skins \u2192</a></div>';
box.addEventListener('click',function(e){if(e.target.closest('[data-x]'))close()});
box.querySelector('.vsp-go').addEventListener('click',function(){ev('click');setTimeout(function(){close(1)},0)});
last=d.activeElement;d.body.appendChild(box);d.addEventListener('keydown',key,true);box.querySelector('.vsp-x').focus();ev('view')}
var iv=setInterval(function(){if(done){clearInterval(iv);return}var p=path();if(p!==P){P=p;deep=0;depth()}
if(!ok()||d.hidden)return;t++;if(t>=WAIT&&deep&&!busy())open()},1000);
})();
