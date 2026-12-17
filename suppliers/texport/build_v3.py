#!/usr/bin/env python3
"""Build v3.html: Version 2 layouts as defaults, every Version 1 layout kept as an
alternative, and one small floating button to switch layouts section by section.

    python3 build_v3.py            # reads v2.html + index.html, writes v3.html
"""
import re, pathlib

HERE = pathlib.Path(__file__).parent
V2 = (HERE / 'v2.html').read_text()
V1 = (HERE / 'index.html').read_text()
V1_LINES = V1.split('\n')

# --------------------------------------------------------------------------
# 1. Version 1 CSS, scoped under .v1 so it only styles the Version 1 layouts
# --------------------------------------------------------------------------
def v1_css(a, b):  # 1-based inclusive line range of index.html
    return '\n'.join(V1_LINES[a - 1:b])

def prefix_css(css, pre='.v1 '):
    css = re.sub(r'/\*.*?\*/', '', css, flags=re.S)
    out, i, n = [], 0, len(css)
    while i < n:
        j = css.find('{', i)
        if j < 0:
            break
        prelude = css[i:j].strip()
        depth, k = 1, j + 1
        while depth:
            if css[k] == '{': depth += 1
            elif css[k] == '}': depth -= 1
            k += 1
        body = css[j + 1:k - 1]
        if prelude.startswith('@media'):
            out.append(prelude + '{' + prefix_css(body, pre) + '}')
        elif prelude.startswith('@'):
            out.append(prelude + '{' + body + '}')
        else:
            sels, d, cur = [], 0, ''
            for ch in prelude:
                if ch == '(': d += 1
                if ch == ')': d -= 1
                if ch == ',' and not d:
                    sels.append(cur); cur = ''
                else:
                    cur += ch
            sels.append(cur)
            out.append(','.join(pre + s.strip() for s in sels) + '{' + body.strip() + '}')
        i = k
    return '\n'.join(out)

# brand atoms + reveal + layout bits + every section (not nav/menu, not footer, not tools)
main_css = v1_css(42, 83) + '\n' + v1_css(140, 426)
main_css = main_css.replace('.rv.in{', '.rv.in-v{')
media_css = v1_css(488, 519)
SCOPED = prefix_css(main_css) + '\n' + prefix_css(media_css)

V1_TYPE = r"""
/* Version 1 layouts, re-set in the Version 2 type scale */
.v1{--top:var(--navh,0px)}
.v1 .wrap{padding:var(--s8) max(var(--gut),calc((100% - var(--max)) / 2))}
.v1 .eb{font-size:var(--t-label);letter-spacing:.14em}
.v1 .p{font-size:var(--t-body);line-height:1.6}
.v1 .ttl{font-size:var(--t-h2);font-weight:400;letter-spacing:-.022em;line-height:1.08;text-transform:none}
.v1 .ttl::first-letter,.v1 h3::first-letter,.v1 .p-q .big::first-letter{text-transform:uppercase}
.v1 .disp{font-weight:400}
.v1 .o-dot h1{font-size:var(--t-display)}
.v1 .o-split h1{font-size:clamp(52px,5.8vw,100px)}
.v1 .w-st .big{font-size:clamp(28px,3vw,46px);font-weight:400;letter-spacing:-.025em;line-height:1.2}
.v1 .w-pl li b{font-size:clamp(26px,2.6vw,40px);font-weight:400;letter-spacing:-.025em}
.v1 .d-doors .t h3{font-size:clamp(36px,3.4vw,56px);font-weight:400;letter-spacing:-.03em;text-transform:none}
.v1 .d-spread .txt .ttl{font-size:var(--t-h2)}
.v1 .d-index .row h3{font-size:clamp(56px,8vw,140px);font-weight:400;letter-spacing:-.045em;text-transform:none}
.v1 .l-mag .q p{font-weight:400}
.v1 .fa-sticky .l li b{font-size:36px}
.v1 .p-q .big{font-size:clamp(40px,5vw,84px);font-weight:400;letter-spacing:-.035em;text-transform:none}
.v1 .h-fo .c h3,.v1 .k-of .o h3{font-size:26px;font-weight:400;letter-spacing:-.02em;text-transform:none}
.v1 .c-tk .lane span{font-weight:400;letter-spacing:-.03em}
.v1 .k-big h2{font-size:clamp(72px,10vw,180px)}
.v1 .k-big .mail{font-weight:400}
.v1 .lb-ce figure{padding:var(--s5) var(--s5) var(--s4)}
"""
V1_TYPE_MOBILE = r"""
@media (max-width:820px){
  .v1 .wrap{padding:var(--s7) var(--gut)}
  .v1 .d-index .row h3{font-size:clamp(44px,14vw,72px)}
}
"""

NEW_CSS = r"""
/* ==========================================================================
   VARIANTS: one section, several layouts; Version 2 layout is the default
   ========================================================================== */
.sec{padding:0;position:relative}
.v{display:none} .v.on{display:block}
.pad{padding:var(--s8) var(--gut)}
@keyframes lane{to{transform:translateX(-50%)}}
.lb iframe{width:min(1100px,90vw);aspect-ratio:16/9;border:0;background:#000}

/* navigation: rail (default) | top bar | floating dot */
body{--navh:0px}
body.nav-top{--rail:0px;--navh:76px} body.nav-float{--rail:0px}
body:not(.nav-rail) .rail{display:none}
body.nav-top main{padding-top:76px} body.nav-float main{padding-top:0}
.nav{display:none}
body.nav-top .nav.top,body.nav-float .nav.flt{display:flex}
.nav.top{position:fixed;z-index:50;inset:0 0 auto 0;height:76px;align-items:center;justify-content:space-between;padding:0 var(--gut);background:rgba(255,255,255,.88);-webkit-backdrop-filter:var(--blur);backdrop-filter:var(--blur);transition:transform .45s var(--ease)}
body.scroll-down.nav-top .nav.top{transform:translateY(-100%)}
.nav.top .logo img{height:22px;width:auto}
.nav.top ul{display:flex;gap:var(--s6);list-style:none;margin:0;padding:0}
.nav.top ul a{position:relative;font-size:14px;color:var(--label);transition:color .2s}
.nav.top ul a:hover,.nav.top ul a.cur{color:var(--ink)}
.nav.top ul a.cur:after{content:'';position:absolute;left:50%;bottom:-12px;width:6px;height:6px;margin-left:-3px;border-radius:50%;background:var(--lime)}
.nav.top .tel{font-size:13px;color:var(--label)}
.nav.flt{position:fixed;z-index:50;inset:0 0 auto 0;pointer-events:none;justify-content:space-between;padding:var(--s5) var(--s6)}
.nav.flt>*{pointer-events:auto}
.nav.flt .logo{background:#fff;padding:12px 16px;box-shadow:var(--float)}
.nav.flt .logo img{height:18px;width:auto}
.dotbtn{position:fixed;z-index:55;right:var(--s5);bottom:var(--s5);width:60px;height:60px;border-radius:50%;background:var(--lime);box-shadow:var(--float);display:none;place-items:center;transition:transform .4s var(--ease)}
body.nav-float .dotbtn{display:grid}
.dotbtn:hover{transform:scale(1.06)}
.dotbtn span{position:absolute;width:18px;height:1.5px;background:var(--ink);transition:transform .4s var(--ease)}
.dotbtn span:nth-child(1){transform:translateY(-3px)} .dotbtn span:nth-child(2){transform:translateY(3px)}
body.menu-open .dotbtn span:nth-child(1){transform:rotate(45deg)}
body.menu-open .dotbtn span:nth-child(2){transform:rotate(-45deg)}

/* the layouts button + panel */
.fab{position:fixed;z-index:70;right:var(--s5);bottom:var(--fab-b,var(--s5));width:48px;height:48px;border-radius:50%;background:var(--ink);color:#fff;box-shadow:var(--float);display:grid;place-items:center;transition:transform .35s var(--ease),background .3s}
.fab:hover{transform:scale(1.06)}
.fab svg{width:18px;height:18px}
.fab i{position:absolute;top:1px;right:1px;width:11px;height:11px;border-radius:50%;background:var(--lime);box-shadow:0 0 0 2px #fff}
body.panel-open .fab{background:var(--navy)}
body.nav-float{--fab-b:96px}
body.menu-open .fab,body.menu-open .panel{display:none}
.panel{position:fixed;z-index:71;right:var(--s5);bottom:calc(var(--fab-b,var(--s5)) + 60px);width:360px;max-height:min(74vh,700px);overflow:auto;overscroll-behavior:contain;
  background:#fff;box-shadow:var(--float);padding:var(--s5) var(--s5) var(--s4);
  opacity:0;transform:translateY(10px);pointer-events:none;transition:opacity .3s var(--ease),transform .45s var(--ease)}
body.panel-open .panel{opacity:1;transform:none;pointer-events:auto}
.panel h2{font-size:15px;font-weight:500;letter-spacing:-.005em}
.panel .sub{font-size:12px;color:var(--label);margin-top:2px}
.panel .g{padding:12px 0;box-shadow:inset 0 -1px 0 var(--hair)}
.panel .g:last-of-type{box-shadow:none}
.panel .g p{display:flex;gap:8px;font-size:10.5px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;color:var(--label);cursor:pointer}
.panel .g p i{font-style:normal;color:var(--deco)}
.panel .g p:hover{color:var(--ink)}
.panel .o{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.panel .o button{height:30px;padding:0 12px;border-radius:99px;background:var(--sh2);font-size:12.5px;color:var(--body);display:inline-flex;align-items:center;gap:6px;transition:background .2s,color .2s}
.panel .o button:hover{color:var(--ink);background:#e9e9e9}
.panel .o button.on{background:var(--ink);color:#fff}
.panel .o button.on:before{content:'';width:6px;height:6px;border-radius:50%;background:var(--lime)}
.panel .o button small{font-size:10px;color:var(--deco)}
.panel .o button.on small{color:rgba(255,255,255,.5)}
.panel .ft{display:flex;gap:6px;margin-top:var(--s2);position:sticky;bottom:calc(-1 * var(--s4));background:#fff;padding:var(--s3) 0 var(--s4);margin-bottom:calc(-1 * var(--s4))}
.open .cue{right:auto;left:var(--s6)}
.panel .ft button{flex:1;height:36px;border-radius:99px;background:var(--sh2);font-size:12.5px}
.panel .ft button:hover{background:#e9e9e9}
@media (max-width:820px){
  .pad{padding:var(--s7) var(--gut)}
  .nav.top ul,.nav.top .tel{display:none}
  body.nav-top{--navh:64px} .nav.top{height:64px} body.nav-top main{padding-top:64px}
  .fab{right:var(--s4)} body:not(.nav-float){--fab-b:16px}
  .panel{left:var(--s3);right:var(--s3);width:auto;max-height:70svh}
}
"""

# --------------------------------------------------------------------------
# 2. Markup
# --------------------------------------------------------------------------
def v1_section(name):
    m = re.search(r'<section class="sec" data-s="%s"[^>]*>\n(.*?)\n</section>' % name, V1, re.S)
    return m.group(1)

def v1_blocks(name):
    body = v1_section(name)
    parts = re.findall(r'(  <div class="v" data-v="([a-z]+)">.*?)(?=\n  <div class="v" data-v=|\Z)', body, re.S)
    return {k: b for b, k in parts}

V1_NUM = {'who': '02', 'dept': '03', 'look': '04', 'fabric': '05', 'fac': '06', 'lab': '07',
          'people': '08', 'humane': '09', 'creed': '10', 'contact': '11'}

def fix_v1(block, v1name, key):
    block = block.replace('<div class="v" data-v="', '<div class="v v1" data-v="', 1)
    block = block.replace('href="#look"', 'href="#work"').replace('href="#dept"', 'href="#products"').replace('href="#fac"', 'href="#facilities"')
    sn = V1_NUM.get(v1name)
    if sn and not (v1name == 'dept' and 'data-v="spreads"' in block):
        nn = '%02d' % (int(sn) - 1)
        block = re.sub(r'(class="eb[^"]*"(?: style="[^"]*")?><i(?: style="[^"]*")?>)%s(</i>)' % sn, r'\g<1>%s\2' % nn, block)
        block = block.replace('%s · Infrastructure' % sn, '%s · Infrastructure' % nn)
    return block

# section key -> (V1 section name, V2 default variant id, [V1 variants kept], tone/extra class)
PLAN = [
    ('open',       'open',    'cover',    ['dot', 'film', 'split']),
    ('who',        'who',     'facts',    ['statement', 'places']),
    ('products',   'dept',    'dots',     ['doors', 'spreads', 'index']),
    ('work',       'look',    'masonry',  ['grid', 'shelf', 'magazine']),
    ('fabric',     'fabric',  'swatches', ['rings']),
    ('facilities', 'fac',     'bento',    ['sticky', 'strip']),
    ('lab',        'lab',     'index',    ['certificates']),
    ('people',     'people',  'number',   ['quote']),
    ('humane',     'humane',  'mosaic',   ['focus']),
    ('creed',      'creed',   'reveal',   ['ticker']),
    ('contact',    'contact', 'offices',  ['big']),
]

html = V2
for key, v1name, defv, alts in PLAN:
    blocks = v1_blocks(v1name)
    extra = '\n'.join(fix_v1(blocks[a], v1name, key) for a in alts)
    if key == 'open':
        m = re.search(r'<header class="open">.*?</header>', html, re.S)
        new = ('<section class="sec" data-s="open" aria-label="Opening">\n'
               '<div class="v" data-v="cover">\n' + m.group(0) + '\n</div>\n' + extra + '\n</section>')
    else:
        if key == 'creed':
            m = re.search(r'<section class="sec creed">\n(.*?)\n</section>', html, re.S)
            cls = ' creed'
        else:
            m = re.search(r'<section class="sec( tone)?" id="%s">\n(.*?)\n</section>' % key, html, re.S)
            cls = m.group(1) or ''
        inner = m.group(m.lastindex)
        sid = '' if key == 'creed' else ' id="%s"' % key
        new = ('<section class="sec" data-s="%s"%s>\n<div class="v pad%s" data-v="%s">\n%s\n</div>\n%s\n</section>'
               % (key, sid, cls, defv, inner, extra))
    html = html[:m.start()] + new + html[m.end():]

# navigation alternatives (top bar, floating dot) next to the rail
NAV = '''<nav class="nav top" aria-label="Main">
  <a class="logo" href="#top"><img src="media/Texport-Industries-New-Logo.png" alt="texport."></a>
  <ul><li><a href="#who">Company</a></li><li><a href="#products">Products</a></li><li><a href="#facilities">Infrastructure</a></li><li><a href="#humane">Humane</a></li><li><a href="#contact">Contact</a></li></ul>
  <a class="tel" href="tel:+918039284500">+91 80 3928 4500</a>
</nav>
<nav class="nav flt" aria-label="Main"><a class="logo" href="#top"><img src="media/Texport-Industries-New-Logo.png" alt="texport."></a></nav>
<button class="dotbtn js-menu" aria-label="Menu"><span></span><span></span></button>
'''
html = html.replace('<div class="menu">', NAV + '<div class="menu">', 1)

FAB = '''<button class="fab js-fab" aria-label="Layouts" aria-expanded="false" title="Change the layout of each section"><svg viewBox="0 0 18 18" fill="currentColor" aria-hidden="true"><rect x="1" y="1" width="7" height="7"/><rect x="10" y="1" width="7" height="7"/><rect x="1" y="10" width="7" height="7"/><rect x="10" y="10" width="7" height="7"/></svg><i></i></button>
<div class="panel" role="dialog" aria-label="Layouts">
  <h2>Layouts</h2>
  <p class="sub">Pick a layout for each section. Version 2 choices are the defaults.</p>
  <div class="js-groups"></div>
  <div class="ft"><button class="js-reset">Defaults</button><button class="js-copy">Copy link</button></div>
</div>
'''
html = html.replace('<div class="lb" role="dialog"', FAB + '<div class="lb" role="dialog"', 1)

# --------------------------------------------------------------------------
# 3. CSS + title
# --------------------------------------------------------------------------
html = html.replace('<title>Texport Industries — Version 2</title>', '<title>Texport Industries — Version 3</title>')
html = html.replace('   TEXPORT · Version 2 · 17 Dec 2026\n   One chosen layout per section.',
                    '   TEXPORT · Version 3 · 17 Dec 2026\n   Version 2 layouts by default, every Version 1 layout one click away.')
# menu opens from whichever button was pressed
html = html.replace('clip-path:circle(0% at 36px calc(100% - 44px))', 'clip-path:circle(0% at var(--mx,36px) var(--my,calc(100% - 44px)))')
html = html.replace('clip-path:circle(150% at 36px calc(100% - 44px))', 'clip-path:circle(150% at var(--mx,36px) var(--my,calc(100% - 44px)))')
# the mobile .sec padding now lives on .pad
html = html.replace('  .sec{padding:var(--s7) var(--gut)}\n', '')
STYLE_ADD = NEW_CSS + '\n/* ---------- Version 1 layouts (scoped) ---------- */\n' + SCOPED + '\n' + V1_TYPE + V1_TYPE_MOBILE
html = html.replace('</style>', STYLE_ADD + '\n</style>', 1)

# --------------------------------------------------------------------------
# 4. Script
# --------------------------------------------------------------------------
JS_HEAD_ADD = r"""$$('[data-mp]').forEach(v=>{v.poster=R(v.dataset.mp)});
$$('video').forEach(v=>{if(v.querySelector('source[data-m]'))v.load()});
"""
html = html.replace("$$('[data-m]').forEach(e=>{e.src=R(e.dataset.m)});\n", "$$('[data-m]').forEach(e=>{e.src=R(e.dataset.m)});\n" + JS_HEAD_ADD, 1)

JS_FILL = r"""
/* Version 1 layouts */
const INF1=INF.concat([M+'infrastructure/20190208_144732.jpg']);
const FILMS=['W-TIljZ36LM','NYtBbeJM0oA','4NvkWMm3F9A','ms3SaxsavBg','siIT4xmnsa4','ZPpOefXIimg','TAyQ826vGto','EyAn8_UCTwI'];
const CERTS1=[['H&M','H&M.JPG'],['VF Corp','VF-Corp-Certification.jpg'],['Kohl’s','Kohls.jpg'],['Tom Tailor','Tom-Tailor.jpg']];
const fillers={
 grid:el=>{el.innerHTML=ALL.map(x=>`<div class="it cut" data-d="${x.d}" data-lb="${x.src}"><img loading="lazy" src="${R(x.src)}" alt="${x.d}"><span>${x.d}</span></div>`).join('')},
 shelf:el=>{el.innerHTML=ALL.map(x=>`<div class="it cut" data-d="${x.d}" data-lb="${x.src}"><img loading="lazy" src="${R(x.src)}" alt="${x.d}" draggable="false"></div>`).join('')},
 mag:el=>{
  const L=[[MEN[4],'1 / span 4','span 6'],[WOMEN[0],'5 / span 3','span 4'],[KIDS[0],'8 / span 2','span 3'],[MEN[6],'10 / span 3','span 4'],
           [null,'8 / span 5','span 3'],[WOMEN[4],'1 / span 3','span 4'],[MEN[1],'4 / span 4','span 5'],[KIDS[2],'1 / span 3','span 4'],[WOMEN[2],'8 / span 2','span 3'],[MEN[10],'10 / span 3','span 4'],[KIDS[8],'4 / span 2','span 3'],[WOMEN[9],'6 / span 2','span 3']];
  el.innerHTML=L.map(([x,c,r],i)=>x?`<figure class="rv" style="grid-column:${c};grid-row:${r}" data-lb="${x.src}"><div class="cut"><img loading="lazy" src="${R(x.src)}" alt="${x.d}"></div><figcaption><span>${x.d}</span><span>${String(i+1).padStart(2,'0')}</span></figcaption></figure>`
   :`<div class="q rv" style="grid-column:${c};grid-row:${r}"><p>All of the images are co-created and manufactured in-house on our machines<i class="dot"></i></p></div>`).join('')},
 ring:el=>{el.innerHTML=FAB.map(s=>`<div class="ring" data-lb="${s}"><img loading="lazy" src="${R(s)}" alt="Knitted fabric"></div>`).join('')},
 stack:el=>{el.innerHTML=INF1.slice(0,6).map(s=>`<div class="shot" data-lb="${s}"><img loading="lazy" src="${R(s)}" alt="Texport facility"></div>`).join('')},
 lane:el=>{const a=INF1.slice(1).map(s=>`<div class="shot" data-lb="${s}"><img loading="lazy" src="${R(s)}" alt="Texport facility"></div>`).join('');el.innerHTML=a+a},
 films:el=>{el.innerHTML=FILMS.map(id=>`<button data-yt="${id}" aria-label="Play film"><img loading="lazy" src="${R('yt/'+id+'.jpg','https://img.youtube.com/vi/'+id+'/hqdefault.jpg')}" alt=""></button>`).join('')},
 certs:el=>{el.innerHTML=CERTS1.map(([n,f])=>`<figure class="rv" data-lb="${M}lab-certificates/${f}"><div class="im"><img loading="lazy" src="${R(M+'lab-certificates/'+f)}" alt="${n} lab accreditation"></div><figcaption><b style="font-weight:500">${n}</b><span>Lab accreditation</span></figcaption></figure>`).join('')}
};
$$('.js-fill').forEach(el=>fillers[el.dataset.kind]&&fillers[el.dataset.kind](el));
"""
html = html.replace("/* keep the dot with its word */", JS_FILL + "/* keep the dot with its word */", 1)

# tabs: there are now two sets (masonry + grid), and three kinds of tiles
html = html.replace("$('.js-tabs').innerHTML=Object.keys(counts).map((k,i)=>`<button data-f=\"${k.toLowerCase()}\" class=\"${i?'':'on'}\">${k}<sup>${counts[k]}</sup></button>`).join('');",
                    "$$('.js-tabs').forEach(t=>{t.innerHTML=Object.keys(counts).map((k,i)=>`<button data-f=\"${k.toLowerCase()}\" class=\"${i?'':'on'}\">${k}<sup>${counts[k]}</sup></button>`).join('')});")
html = html.replace("$$('.mason .it').forEach(it=>it.classList.toggle('hide',f!=='all'&&it.dataset.d!==f))}",
                    "$$('.mason .it,.l-grid .it,.l-shelf .it').forEach(it=>{const h=f!=='all'&&it.dataset.d!==f;it.classList.toggle('hide',h);if(it.closest('.l-shelf'))it.style.display=h?'none':''})}")
# menu: every menu button, opening from where it was pressed
html = html.replace("$('.js-menu').addEventListener('click',()=>document.body.classList.toggle('menu-open'));",
                    "$$('.js-menu').forEach(b=>b.addEventListener('click',()=>{const r=b.getBoundingClientRect(),m=$('.menu');m.style.setProperty('--mx',(r.left+r.width/2)+'px');m.style.setProperty('--my',(r.top+r.height/2)+'px');document.body.classList.toggle('menu-open')}));")
# lightbox: films play in place
html = html.replace("function show(){lbb.innerHTML=",
                    "function film(id){lbb.innerHTML=`<iframe src=\"https://www.youtube.com/embed/${id}?autoplay=1&rel=0\" allow=\"autoplay; encrypted-media; picture-in-picture\" allowfullscreen></iframe>`;$('.lb .cn').textContent='';$('.lb .pv').style.display=$('.lb .nx').style.display='none';lb.classList.add('on')}\nfunction show(){$('.lb .pv').style.display=$('.lb .nx').style.display='';lbb.innerHTML=")
html = html.replace("document.addEventListener('click',e=>{const el=e.target.closest('[data-lb]');if(el&&!el.closest('.lb'))open(el)});",
                    "document.addEventListener('click',e=>{const y=e.target.closest('[data-yt]');if(y&&!e.defaultPrevented){film(y.dataset.yt);return}const el=e.target.closest('[data-lb]');if(el&&!e.defaultPrevented&&!el.closest('.lb'))open(el)});")
html = html.replace("addEventListener('keydown',e=>{if(e.key==='Escape'){close();document.body.classList.remove('menu-open')}",
                    "addEventListener('keydown',e=>{if(e.key==='Escape'){close();document.body.classList.remove('menu-open','panel-open')}")
# cursor: films and product index rows count too
html = html.replace("const t=e.target.closest('[data-lb],.dots a');cu.classList.toggle('big',!!t);cu.querySelector('span').textContent=t?(t.dataset.lb?'view':'see'):''",
                    "pk.style.left=tx+'px';pk.style.top=ty+'px';const t=e.target.closest('[data-lb],[data-yt],[data-cursor],.dots a');cu.classList.toggle('big',!!t);cu.querySelector('span').textContent=t?(t.dataset.yt?'play':t.dataset.lb?'view':t.dataset.cursor||'see'):''")

JS_VAR = r"""
/* ---------- Version 1 behaviours ---------- */
$$('.js-fade').forEach(r=>{const im=$$('img',r),ix=$$('.ix i',r);let i=0;setInterval(()=>{if(!r.offsetParent)return;im[i].classList.remove('on');ix[i].classList.remove('on');i=(i+1)%im.length;im[i].classList.add('on');ix[i].classList.add('on')},4200)});
const pk=$('.peek'),pki=$('.peek img');
$$('[data-peek]').forEach(r=>{r.addEventListener('mouseenter',()=>{pki.src=R(r.dataset.peek);pk.classList.add('on')});r.addEventListener('mouseleave',()=>pk.classList.remove('on'))});
$$('.js-drag').forEach(t=>{let d=false,x0,s0,moved=0;
 t.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;d=true;moved=0;x0=e.clientX;s0=t.scrollLeft;t.classList.add('drag')});
 addEventListener('pointermove',e=>{if(!d)return;moved=Math.abs(e.clientX-x0);t.scrollLeft=s0-(e.clientX-x0)});
 addEventListener('pointerup',()=>{if(!d)return;d=false;t.classList.remove('drag');t._moved=moved>6});
 t.addEventListener('click',e=>{if(t._moved){e.stopPropagation();e.preventDefault();t._moved=false}},true);
 const p=t.parentElement.querySelector('.prog i');t.addEventListener('scroll',()=>{const m=t.scrollWidth-t.clientWidth;const w=t.clientWidth/t.scrollWidth*100;p.style.width=w+'%';p.style.left=(m?t.scrollLeft/m*(100-w):0)+'%'})});
let lastY=scrollY;
function onScroll2(){
 const y=scrollY;document.body.classList.toggle('scroll-down',y>lastY&&y>200);lastY=y;
 const steps=$('.js-steps');if(steps&&steps.offsetParent){const sh=$$('.fa-sticky .r .shot');let k=0;sh.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.55)k=i});$$('li',steps).forEach((l,i)=>l.classList.toggle('on',i<=k))}
 let id='';$$('main>.sec[id]').forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.4)id=s.id});$$('.nav.top ul a').forEach(a=>a.classList.toggle('cur',a.getAttribute('href')==='#'+id||(id==='work'&&a.getAttribute('href')==='#products')))}
addEventListener('scroll',onScroll2,{passive:true});

/* ---------- layouts: one choice per section ---------- */
const VAR={
 nav:{n:'Navigation',o:[['rail','Vertical rail'],['top','Top bar'],['float','Floating dot']]},
 open:{n:'Opening',o:[['cover','Cover'],['dot','The dot'],['film','Film'],['split','Navy split']]},
 who:{n:'Who we are',o:[['facts','Numbers'],['statement','Statement'],['places','Places']]},
 products:{n:'Products',o:[['dots','Dots'],['doors','Four doors'],['spreads','Spreads'],['index','Index']]},
 work:{n:'The work',o:[['masonry','Masonry'],['grid','Grid'],['shelf','Shelf'],['magazine','Magazine']]},
 fabric:{n:'Knitted fabric',o:[['swatches','Swatches'],['rings','Rings']]},
 facilities:{n:'Facilities',o:[['bento','Bento'],['sticky','Numbers'],['strip','Strip + films']]},
 lab:{n:'Lab',o:[['index','Index'],['certificates','Certificates']]},
 people:{n:'People and values',o:[['number','10000+'],['quote','People first']]},
 humane:{n:'Humane',o:[['mosaic','Mosaic'],['focus','Focus areas']]},
 creed:{n:'How we work',o:[['reveal','Reveal'],['ticker','Ticker']]},
 contact:{n:'Contact',o:[['offices','Offices'],['big','Navy']]}
};
const DEF=Object.fromEntries(Object.entries(VAR).map(([k,v])=>[k,v.o[0][0]]));
let st={...DEF};
try{const s=JSON.parse(localStorage.getItem('tx-v3')||'{}');Object.keys(s).forEach(k=>{if(VAR[k]&&VAR[k].o.some(o=>o[0]===s[k]))st[k]=s[k]})}catch(e){}
function readHash(){const h=new URLSearchParams(location.hash.slice(1)).get('v');
 if(h)h.split(',').forEach(p=>{const[k,v]=p.split(':');if(VAR[k]&&VAR[k].o.some(o=>o[0]===v))st[k]=v})}
readHash();
addEventListener('hashchange',()=>{if(location.hash.startsWith('#v=')){readHash();apply()}});
function apply(){
 document.body.classList.remove('nav-rail','nav-top','nav-float');document.body.classList.add('nav-'+st.nav);
 Object.keys(VAR).forEach(k=>{const s=$(`.sec[data-s="${k}"]`);if(!s)return;
  $$(':scope>.v',s).forEach(v=>{const on=v.dataset.v===st[k];v.classList.toggle('on',on);$$('video',v).forEach(vd=>{on?vd.play().catch(()=>{}):vd.pause()})})});
 $$('.js-groups .o button').forEach(b=>b.classList.toggle('on',st[b.dataset.k]===b.dataset.v));
 try{localStorage.setItem('tx-v3',JSON.stringify(st))}catch(e){}
 const diff=Object.keys(st).filter(k=>st[k]!==DEF[k]).map(k=>k+':'+st[k]).join(',');
 try{history.replaceState(null,'',diff?'#v='+diff:location.pathname+location.search)}catch(e){}
 onScroll();onScroll2();
}
$('.js-groups').innerHTML=Object.entries(VAR).map(([k,v],i)=>`<div class="g"><p data-go="${k}"><i>${String(i).padStart(2,'0')}</i>${v.n}</p><div class="o">${v.o.map((o,j)=>`<button data-k="${k}" data-v="${o[0]}">${o[1]}${j?'':' <small>v2</small>'}</button>`).join('')}</div></div>`).join('');
function goTo(k){const s=$(`.sec[data-s="${k}"]`);if(s&&k!=='nav')s.scrollIntoView({behavior:'smooth',block:'start'})}
$('.js-groups').addEventListener('click',e=>{const b=e.target.closest('button[data-k]');if(b){const ch=st[b.dataset.k]!==b.dataset.v;st[b.dataset.k]=b.dataset.v;apply();if(ch)goTo(b.dataset.k);return}
 const g=e.target.closest('[data-go]');if(g)goTo(g.dataset.go)});
const fab=$('.js-fab');
function panel(on){document.body.classList.toggle('panel-open',on);fab.setAttribute('aria-expanded',on)}
fab.addEventListener('click',e=>{e.stopPropagation();panel(!document.body.classList.contains('panel-open'))});
document.addEventListener('click',e=>{if(document.body.classList.contains('panel-open')&&!e.target.closest('.panel,.js-fab'))panel(false)});
$('.js-reset').addEventListener('click',()=>{st={...DEF};apply()});
$('.js-copy').addEventListener('click',e=>{const b=e.currentTarget;navigator.clipboard&&navigator.clipboard.writeText(location.href).catch(()=>{});b.textContent='Copied';setTimeout(()=>b.textContent='Copy link',1400)});
apply();
"""
html = html.replace("/* dot cursor */", JS_VAR + "\n/* dot cursor */", 1)

# the reveal observer must also reveal layouts that are switched on later: already true
# (hidden .rv elements simply intersect once shown). Words reveal: keep but tolerate hidden.

assert html.count('<section class="sec" data-s=') == 11
(HERE / 'v3.html').write_text(html)
print('wrote v3.html', len(html))
