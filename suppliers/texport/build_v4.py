#!/usr/bin/env python3
"""Build v4.html from v3.html: The work goes full screen, and scrolling gets real
motion (pinned cover, parallax columns, pinned quote, counters, word-by-word
headings, a moving tagline band, a scroll progress line). One switch in the
layouts panel turns the scroll effects off.

    python3 build_v3.py && python3 build_v4.py
"""
import pathlib

HERE = pathlib.Path(__file__).parent
html = (HERE / 'v3.html').read_text()

def rep(old, new, count=1):
    global html
    assert old in html, old[:80]
    html = html.replace(old, new, count)

rep('<title>Texport Industries — Version 3</title>', '<title>Texport Industries — Version 4</title>')
rep('   TEXPORT · Version 3 · 17 Dec 2026', '   TEXPORT · Version 4 · 17 Dec 2026 · full-screen work + scroll effects')

CSS = r"""
/* ==========================================================================
   VERSION 4 · full-screen work + scroll effects
   (everything here reads --p / --e set by one scroll loop; body.still turns it off)
   ========================================================================== */
/* scroll progress, a lime line along the top */
.sprog{position:fixed;z-index:60;left:var(--rail);right:0;top:0;height:2px;pointer-events:none}
.sprog i{display:block;height:100%;background:var(--lime);transform-origin:left;transform:scaleX(var(--sp,0))}
body.menu-open .sprog{display:none}

/* opening: pinned, the page slides over it like a curtain */
body.curtain .sec[data-s=open]{position:sticky;top:0;z-index:0}
main>.sec:not([data-s=open]),main>.band{position:relative;z-index:1;background:#fff}
.open .t{translate:0 calc(var(--hero,0) * -140px);opacity:calc(1 - var(--hero,0) * 1.5)}
.open .ph:nth-child(1) img{translate:0 calc(var(--hero,0) * -9%)}
.open .ph:nth-child(2) img{translate:0 calc(var(--hero,0) * 7%)}
.open .ph:nth-child(3) img{translate:0 calc(var(--hero,0) * -14%)}
.open .ph img{scale:calc(1 + var(--hero,0) * .12)}
.open:before{content:'';position:absolute;inset:0;z-index:1;background:#0a0e1e;opacity:calc(var(--hero,0) * .55);pointer-events:none}

/* headings rise in, word by word */
.split.rv{opacity:1;transform:none}
.split .w{display:inline-block;overflow:hidden;vertical-align:top;padding:0 .02em .12em;margin:0 -.02em -.12em}
.split .w>span{display:inline-block;transform:translateY(108%);transition:transform 1.1s var(--ease);transition-delay:calc(var(--i,0) * 60ms)}
.split.in-v .w>span{transform:none}

/* the moving tagline band, above The work */
.band{overflow:hidden;padding:var(--s8) 0 var(--s2);pointer-events:none}
.band .track{display:flex;width:max-content;white-space:nowrap;will-change:transform}
.band .track>span{display:inline-block;padding-right:.32em;font-size:clamp(64px,10vw,168px);font-weight:400;letter-spacing:-.05em;line-height:1;color:var(--navy);text-transform:lowercase}
.band .track>span:nth-child(even){color:transparent;-webkit-text-stroke:1.2px var(--navy)}
.band .dot{width:.17em;height:.17em}

/* THE WORK · full screen, edge to edge, columns move at different speeds */
.sec[data-s=work]{overflow:clip}
.sec[data-s=work] .v.pad{padding:var(--s6) 0 var(--s8)}
.sec[data-s=work] .v.pad>.in{max-width:none}
.sec[data-s=work] .v.pad .head{padding-inline:max(var(--gut),calc((100% - var(--max)) / 2));margin-bottom:var(--s6)}
.mason{columns:auto;display:flex;gap:4px;align-items:flex-start}
.mason .col,.mosaic .col{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px;translate:0 calc((var(--p,.5) - .5) * var(--sp,0) * 1px);will-change:translate}
.mason .it{margin:0}
.sec[data-s=work] .v1 .l-grid{padding-inline:0}
.sec[data-s=work] .v1 .l-grid .head{padding-inline:max(var(--gut),calc((100% - var(--max)) / 2))}
.sec[data-s=work] .v1 .l-grid .grid{grid-template-columns:repeat(6,1fr)}

/* humane mosaic: same moving columns */
.sec[data-s=humane]{overflow:clip}
.mosaic{columns:auto;display:flex;gap:4px;align-items:flex-start}
.mosaic figure{margin:0}

/* products: circles grow in as they arrive, one after another */
.dots a{translate:0 calc((1 - var(--e,1)) * 60px * var(--k,1))}
.dots .c{scale:calc(.62 + .38 * var(--e,1))}
.dots .c img{rotate:calc((1 - var(--e,1)) * -10deg)}

/* who we are: tiles arrive one after another */
.facts .f.rv{transition-delay:var(--d,0ms)}

/* fabric: swatch columns drift apart */
.sw .s{translate:0 calc((var(--p,.5) - .5) * var(--sp,0) * 1px)}
.sec[data-s=fabric]{overflow:clip}

/* facilities: photos wipe open and drift inside their frames */
.bento .ph{clip-path:inset(calc((1 - var(--e,1)) * 22%) calc((1 - var(--e,1)) * 8%))}
.bento .ph img{scale:1.14;translate:0 calc((var(--p,.5) - .5) * -9%)}
.bento .k{clip-path:inset(calc((1 - var(--e,1)) * 30%) 0 0)}

/* lab: tests slide in one by one */
.tests li.rv{transition-delay:var(--d,0ms)}

/* people: the circle opens up and turns into place */
.people .ring{scale:calc(.66 + .34 * var(--e,1));rotate:calc((1 - var(--e,1)) * -12deg)}
.people .ring img{scale:calc(1.25 - .25 * var(--e,1))}

/* how we work: pinned while the words light up */
.creed{height:250vh;padding:0!important}
.creed .in{position:sticky;top:0;height:100svh;display:flex;flex-direction:column;justify-content:center;padding:0 var(--gut)}
.creed p span{transition:color .35s,opacity .35s}

/* contact: the email underline draws itself */
.contact .mail{box-shadow:none;background:linear-gradient(var(--lime),var(--lime)) left bottom / calc(var(--e,1) * 100%) 2px no-repeat}

/* scroll effects off (switch in the layouts panel, or reduced motion) */
body.still .sec[data-s=open]{position:relative}
body.still .open .t{translate:none;opacity:1} body.still .open .ph img{translate:none;scale:none} body.still .open:before{display:none}
body.still .mason .col,body.still .mosaic .col,body.still .sw .s,body.still .dots a,body.still .dots .c,body.still .dots .c img,
body.still .bento .ph img,body.still .people .ring,body.still .people .ring img{translate:none;scale:none;rotate:none}
body.still .bento .ph,body.still .bento .k{clip-path:none}
body.still .split .w>span{transform:none;transition:none}
body.still .band .track{transform:none!important}
body.still .creed{height:auto;padding:var(--s8) var(--gut)!important} body.still .creed .in{position:static;height:auto;padding:0}
body.still .contact .mail{background-size:100% 2px}
body.still .sprog{display:none}
@media (max-width:820px){
  .sec[data-s=work] .v.pad{padding:var(--s5) 0 var(--s7)}
  .band{padding-top:var(--s7)}
  .creed{height:200vh}
  .creed .in{padding:0 var(--gut)}
  .sec[data-s=work] .v1 .l-grid .grid{grid-template-columns:repeat(2,1fr)}
}
"""
rep('</style>', CSS + '\n</style>')

# progress line + band
rep('<main id="top">', '<div class="sprog" aria-hidden="true"><i></i></div>\n<main id="top">')
BAND = ('<div class="band" aria-hidden="true"><div class="track">' +
        ''.join('<span>apparel unparallel<i class="dot"></i></span>' for _ in range(8)) + '</div></div>\n')
rep('<section class="sec" data-s="work" id="work">', BAND + '<section class="sec" data-s="work" id="work">')

# panel: a scroll effects switch on top
rep(" nav:{n:'Navigation',", " motion:{n:'Scroll effects',o:[['on','On'],['off','Off']]},\n nav:{n:'Navigation',")
rep("const DEF=Object.fromEntries(Object.entries(VAR).map(([k,v])=>[k,v.o[0][0]]));",
    "const DEF=Object.fromEntries(Object.entries(VAR).map(([k,v])=>[k,v.o[0][0]]));\nif(matchMedia('(prefers-reduced-motion:reduce)').matches)DEF.motion='off';")
rep("$('.js-groups').innerHTML=Object.entries(VAR).map(([k,v],i)=>`<div class=\"g\"><p data-go=\"${k}\"><i>${String(i).padStart(2,'0')}</i>${v.n}</p>",
    "$('.js-groups').innerHTML=Object.entries(VAR).map(([k,v],i)=>`<div class=\"g\"><p data-go=\"${k}\">${k==='motion'?'':`<i>${String(i-1).padStart(2,'0')}</i>`}${v.n}</p>")
rep("function goTo(k){const s=$(`.sec[data-s=\"${k}\"]`);if(s&&k!=='nav')", "function goTo(k){const s=$(`.sec[data-s=\"${k}\"]`);if(s&&k!=='nav'&&k!=='motion')")
rep(" onScroll();onScroll2();\n}", " document.body.classList.toggle('still',st.motion==='off');\n window.__fx&&__fx();\n onScroll();onScroll2();\n}")
# re-pack the masonry columns after a filter
rep("if(it.closest('.l-shelf'))it.style.display=h?'none':''})}",
    "if(it.closest('.l-shelf'))it.style.display=h?'none':''});window.__cols&&__cols()}")
# creed: words light up while the quote is pinned
rep("function onScroll(){const r=words.getBoundingClientRect();const p=Math.min(1,Math.max(0,(innerHeight*.85-r.top)/(r.height+innerHeight*.25)));",
    "function onScroll(){const c=words.closest('.creed');let p;if(c&&c.offsetParent&&!document.body.classList.contains('still')){const r=c.getBoundingClientRect();p=(innerHeight*.2-r.top)/(r.height-innerHeight*1.1)}else{const r=words.getBoundingClientRect();p=(innerHeight*.85-r.top)/(r.height+innerHeight*.25)}p=Math.min(1,Math.max(0,p));")

JS = r"""
/* ---------- Version 4 · scroll effects ---------- */
const still=()=>document.body.classList.contains('still');
/* moving columns for the masonry and the mosaic */
const SPEEDS=[-130,70,-190,40,-100,90];
function columnize(box,sel,nFor,amp){if(!box)return;
 const items=$$(sel,box);const n=nFor(innerWidth);
 const vis=items.filter(x=>!x.classList.contains('hide')),hid=items.filter(x=>x.classList.contains('hide'));
 box.innerHTML='';const cols=[];for(let i=0;i<n;i++){const c=document.createElement('div');c.className='col';c.style.setProperty('--sp',SPEEDS[i%SPEEDS.length]*amp);box.append(c);cols.push(c)}
 vis.forEach((x,i)=>cols[i%n].append(x));hid.forEach(x=>cols[0].append(x))}
let colW=0;
function cols(force){const w=innerWidth;if(!force&&w===colW)return;colW=w;
 columnize($('.js-mason'),'.it',w=>w>1500?5:w>1100?4:w>820?3:2,w>820?1:.45);
 columnize($('.js-mosaic'),'figure',w=>w>820?4:2,w>820?.6:.3);
 fxList()}
window.__cols=()=>cols(true);
/* fabric swatch columns */
function swCols(){const sw=$('.js-sw');if(!sw)return;const n=getComputedStyle(sw).gridTemplateColumns.split(' ').length;const s=[-60,50,-90,30,-40];
 $$('.s',sw).forEach((x,i)=>x.style.setProperty('--sp',(n>2?s[i%n]:s[i%n]*.5)))}
/* headings rise in word by word */
function splitHead(h){if(h.classList.contains('split'))return;
 if(h.closest('.v1')){const tw=document.createTreeWalker(h,NodeFilter.SHOW_TEXT);let t;while((t=tw.nextNode())){if(t.textContent.trim()){t.textContent=t.textContent.replace(/^(\s*)(\S)/,(m,a,b)=>a+b.toUpperCase());break}}}
 const parts=[];[...h.childNodes].forEach(n=>{if(n.nodeType===3){n.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;parts.push(/^\s+$/.test(w)?document.createTextNode(w):w)})}else parts.push(n)});
 h.textContent='';let i=0;parts.forEach(p=>{if(p.nodeType===3){h.append(p);return}const w=document.createElement('span');w.className='w';const s=document.createElement('span');s.style.setProperty('--i',i++);if(typeof p==='string')s.textContent=p;else s.append(p);w.append(s);h.append(w)});
 h.classList.add('split')}
$$('.h2.rv,.v1 .ttl.rv').forEach(splitHead);
/* staggers */
$$('.dots a').forEach((a,i)=>a.style.setProperty('--k',1+i*.5));
$$('.facts .f.rv').forEach((f,i)=>f.style.setProperty('--d',(i%4)*80+'ms'));
$$('.js-tests li').forEach((l,i)=>{l.classList.add('rv');l.style.setProperty('--d',(i%9)*45+'ms');io.observe(l)});
/* numbers count up once, when they come into view */
function countUp(b){if(b._done)return;b._done=1;const tw=document.createTreeWalker(b,NodeFilter.SHOW_TEXT);let t;while((t=tw.nextNode())){if(/\d/.test(t.textContent))break}if(!t)return;
 const m=t.textContent.match(/^(\D*)(\d+)(.*)$/);if(!m)return;const to=+m[2],from=to>1900?1950:0,t0=performance.now(),D=1400;
 (function step(now){const k=Math.min(1,(now-t0)/D),e=1-Math.pow(1-k,3);t.textContent=m[1]+Math.round(from+(to-from)*e)+m[3];if(k<1)requestAnimationFrame(step)})(t0)}
const cio=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){cio.unobserve(en.target);if(!still())countUp(en.target)}}),{threshold:.5});
$$('.facts b,.bento .k b,.people .num').forEach(b=>cio.observe(b));
/* the one scroll loop */
let FX=[];
function fxList(){$$('.js-mason,.js-mosaic,.js-sw,.dots a,.bento .ph,.bento .k,.people .ring,.contact .mail').forEach(e=>e.setAttribute('data-fx',''));FX=$$('[data-fx]')}
const band=$('.band .track');let bandW=0;
const sprog=$('.sprog');
let raf=0;
function fx(){raf=0;const vh=innerHeight,y=scrollY,root=document.documentElement;
 sprog.style.setProperty('--sp',(y/Math.max(1,root.scrollHeight-vh)).toFixed(4));
 if(still())return;
 root.style.setProperty('--hero',Math.min(1,Math.max(0,y/vh)).toFixed(4));
 for(const el of FX){if(!el.offsetParent)continue;const r=el.getBoundingClientRect();if(r.bottom<-300||r.top>vh+300)continue;
  const p=Math.min(1,Math.max(0,(vh-r.top)/(vh+r.height))),e=Math.min(1,Math.max(0,(vh-r.top)/(vh*.55)));
  el.style.setProperty('--p',p.toFixed(4));el.style.setProperty('--e',(1-Math.pow(1-e,2)).toFixed(4))}
 if(band&&band.offsetParent){if(!bandW)bandW=band.scrollWidth/2;const r=band.getBoundingClientRect();const x=((vh-r.top)*.45)%bandW;band.style.transform=`translate3d(${-x}px,0,0)`}}
const kick=()=>{if(!raf)raf=requestAnimationFrame(fx)};
addEventListener('scroll',kick,{passive:true});
addEventListener('resize',()=>{bandW=0;cols();swCols();curtain();kick()});
/* the cover is pinned only when the opening fits on one screen */
function curtain(){const s=$('.sec[data-s="open"]');document.body.classList.toggle('curtain',!still()&&s.offsetHeight<=innerHeight+2)}
window.__fx=()=>{fxList();curtain();if(still()){FX.forEach(e=>{e.style.removeProperty('--p');e.style.removeProperty('--e')});document.documentElement.style.removeProperty('--hero')}kick()};
cols(true);swCols();apply();
"""
rep("\n/* dot cursor */", JS + "\n/* dot cursor */")

(HERE / 'v4.html').write_text(html)
print('wrote v4.html', len(html))
