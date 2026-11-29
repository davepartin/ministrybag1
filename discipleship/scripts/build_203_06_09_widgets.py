# Builds widgets/second-space.html (203-06) and widgets/hold-the-rope.html (203-09) from the Front Yard Life shell. Run from discipleship/: python3 scripts/build_203_06_09_widgets.py .
import json, re, sys
root = sys.argv[1]
tpl = open(f'{root}/widgets/front-yard-life.html').read()
head = tpl[:tpl.index('</style>') + len('</style>')]

EXTRA_CSS = """
<style>
.lay { opacity: 0; }
.lay.is-on { opacity: 1; }
.svg-label { font: 700 10.5px/1 system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; fill: #2C2416; letter-spacing: 0.4px; }
.svg-small { font: 600 9.5px/1 system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; fill: #6E6559; letter-spacing: 0.3px; }
@media (prefers-reduced-motion: no-preference) {
  .lay { transition: opacity 0.5s ease; }
  .lay.d1.is-on { transition-delay: 0.15s; }
  .lay.d2.is-on { transition-delay: 0.3s; }
  .lay.d3.is-on { transition-delay: 0.45s; }
}
@media (min-width: 560px) { .widget-outer { border-radius: 16px; } }
.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
</style>
</head>"""

ENGINE = r"""
<script>
(function () {
  'use strict';
  var STEPS = __STEPS__;
  var LAYERS = __LAYERS__;
  var current = 0;
  var svgDesc = document.getElementById('fy-svg-desc');
  var stripEl = document.getElementById('step-strip');
  var cardContent = document.getElementById('card-content');
  var headingEl = document.getElementById('card-heading');
  var verseWrap = document.getElementById('card-verse');
  var verseText = document.getElementById('verse-text');
  var verseRef = document.getElementById('verse-ref');
  var noteEl = document.getElementById('card-note');
  var prevBtn = document.getElementById('prev-btn');
  var nextBtn = document.getElementById('next-btn');
  var countEl = document.getElementById('step-count');
  var statusEl = document.getElementById('status');
  var dots = [];
  STEPS.forEach(function (st, idx) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'step-dot';
    btn.style.setProperty('--dot-color', st.accent);
    btn.setAttribute('aria-label', st.dotLabel);
    btn.setAttribute('aria-pressed', 'false');
    var fill = document.createElement('span');
    fill.className = 'step-dot-fill';
    btn.appendChild(fill);
    btn.addEventListener('click', function () { goTo(idx, true); });
    stripEl.appendChild(btn);
    dots.push(btn);
  });
  function applyCard(st) {
    headingEl.textContent = st.heading;
    verseText.textContent = st.verse + ' ';
    verseRef.textContent = st.ref;
    noteEl.textContent = st.note;
  }
  function applyScene(st) {
    LAYERS.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.classList.toggle('is-on', st.on.indexOf(id) !== -1);
    });
    svgDesc.textContent = st.desc;
  }
  function goTo(idx, announce) {
    current = Math.max(0, Math.min(STEPS.length - 1, idx));
    var st = STEPS[current];
    document.documentElement.style.setProperty('--step-color', st.accent);
    document.documentElement.style.setProperty('--step-dark', st.accentDark);
    applyScene(st);
    applyCard(st);
    dots.forEach(function (btn, i) {
      btn.classList.toggle('active', i === current);
      btn.classList.toggle('passed', i < current);
      btn.setAttribute('aria-pressed', i === current ? 'true' : 'false');
    });
    prevBtn.disabled = current === 0;
    nextBtn.textContent = current === 0 ? 'Begin →' : (current === STEPS.length - 1 ? '↻ Start Over' : 'Next →');
    var label = current === 0 ? 'Start' : ('Step ' + current + ' of ' + (STEPS.length - 1));
    countEl.textContent = label;
    if (announce) statusEl.textContent = label + ': ' + st.heading;
  }
  prevBtn.addEventListener('click', function () { if (current > 0) goTo(current - 1, true); });
  nextBtn.addEventListener('click', function () { goTo(current === STEPS.length - 1 ? 0 : current + 1, true); });
  var lastW = window.innerWidth, measuredW = 0;
  function fitCardHeight() {
    var w = cardContent.clientWidth;
    if (w > 0 && w === measuredW) return;
    measuredW = w;
    var tallest = 0;
    document.documentElement.style.setProperty('--card-h', '0px');
    STEPS.forEach(function (st) { applyCard(st); tallest = Math.max(tallest, cardContent.offsetHeight); });
    applyCard(STEPS[current]);
    document.documentElement.style.setProperty('--card-h', Math.max(112, tallest) + 'px');
  }
  var resizeTimer = null;
  window.addEventListener('resize', function () {
    if (window.innerWidth === lastW) return;
    lastW = window.innerWidth;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(fitCardHeight, 140);
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitCardHeight);
  goTo(0, false);
  fitCardHeight();
})();
</script>
</body>
</html>
"""

def page(title, tag, aria, viewbox, svg_inner, desc0, steps, layers):
    h = head.replace('<title>Front Yard Life</title>', f'<title>{title}</title>')
    h = h.replace('</style>', '</style>', 1)
    h = h[:h.rindex('</style>') + len('</style>')] + EXTRA_CSS.replace('</head>', '') 
    body = f"""
</head>
<body>
<main class="widget-outer" id="widget" aria-label="{aria}">
  <header class="title-bar">
    <h1>{title}</h1>
    <span class="course-tag lesson-code">{tag}</span>
  </header>
  <div class="stage">
    <svg id="fy-svg" viewBox="{viewbox}" width="100%" role="img" aria-labelledby="fy-svg-title fy-svg-desc">
      <title id="fy-svg-title">{title}</title>
      <desc id="fy-svg-desc">{desc0}</desc>
{svg_inner}
    </svg>
  </div>
  <div class="step-strip" id="step-strip" role="group" aria-label="{title} steps"></div>
  <section class="card-area" aria-label="Teaching note and navigation">
    <div class="verse-card">
      <div class="verse-card-bar" id="card-bar"></div>
      <div class="verse-card-content" id="card-content">
        <h2 class="card-heading" id="card-heading"></h2>
        <p class="card-verse" id="card-verse"><span id="verse-text"></span><span class="verse-ref" id="verse-ref"></span></p>
        <p class="card-note" id="card-note"></p>
      </div>
    </div>
    <div class="nav-bar">
      <button type="button" class="nav-btn" id="prev-btn">&larr; Back</button>
      <span class="step-count" id="step-count"></span>
      <button type="button" class="nav-btn primary" id="next-btn">Next &rarr;</button>
    </div>
  </section>
  <p class="visually-hidden" id="status" aria-live="polite"></p>
</main>"""
    eng = ENGINE.replace('__STEPS__', json.dumps(steps, ensure_ascii=False, indent=2)).replace('__LAYERS__', json.dumps(layers))
    return h + body + eng

INK='#2C2416'
# ---------------- Your 2nd Space ----------------
segs=[('Sleep',56,'#E9E4DA','#8C8478',''),('1st Space',38,'#E2EEF6','#2A5B7C','Home'),('2nd Space',50,'#E1F1E9','#1F684A','Work or School'),('3rd Space',24,'#EDE7F6','#5F4684','Everywhere Else')]
x=20; bar=[]
for i,(name,h,fill,stroke,sub) in enumerate(segs):
    w=400*h/168
    sw='3' if name=='2nd Space' else '1.6'
    bar.append(f'<g id="seg{i}" class="lay d{i}"><rect x="{x:.1f}" y="70" width="{w:.1f}" height="40" rx="6" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>'
               f'<text class="svg-label" x="{x+w/2:.1f}" y="128" text-anchor="middle" fill="{stroke}" style="fill:{stroke}">{name}</text>'
               + (f'<text class="svg-small" x="{x+w/2:.1f}" y="142" text-anchor="middle">{sub}</text>' if sub else '')
               + f'<text class="svg-small" x="{x+w/2:.1f}" y="95" text-anchor="middle">{h} hrs</text></g>')
    x+=w
week = '<g id="week" class="lay" transform="translate(0 28)"><text class="svg-label" x="220" y="54" text-anchor="middle">YOUR WEEK: 168 HOURS</text>' + ''.join(bar) + '</g>'
# room
desks=[]; pos={}
cols=[40,104,168,232]; rows=[104,150,196]
for r,y in enumerate(rows):
    for c,xx in enumerate(cols):
        pos[(r,c)]=(xx,y)
        if (r,c)==(1,1): continue
        desks.append(f'<rect x="{xx}" y="{y}" width="46" height="22" rx="4" fill="#FFFFFF" stroke="#B8AFA1" stroke-width="1.4"/><circle cx="{xx+23}" cy="{y-8}" r="6.5" fill="#E9E4DA" stroke="#8C8478" stroke-width="1.2"/>')
ux,uy=pos[(1,1)]
room = ('<g id="room" class="lay">'
        '<rect x="22" y="62" width="398" height="168" rx="10" fill="#FBFAF6" stroke="#2C2416" stroke-width="1.8"/>'
        '<line x1="300" y1="62" x2="300" y2="128" stroke="#2C2416" stroke-width="1.8"/><line x1="300" y1="164" x2="300" y2="230" stroke="#2C2416" stroke-width="1.8"/>'
        '<text class="svg-label" x="32" y="80">YOUR 2ND SPACE</text>'
        '<text class="svg-small" x="360" y="80" text-anchor="middle">BREAK ROOM</text>'
        + ''.join(desks) +
        f'<rect x="{ux}" y="{uy}" width="46" height="22" rx="4" fill="#FFFFFF" stroke="#2C2416" stroke-width="2"/>'
        f'<g id="you-at-desk"><circle cx="{ux+23}" cy="{uy-8}" r="7.5" fill="#2C2416"/><text class="svg-small" x="{ux+23}" y="{uy+15}" text-anchor="middle" style="fill:#2C2416">You</text></g>'
        '<circle cx="360" cy="150" r="22" fill="#FFFFFF" stroke="#B8AFA1" stroke-width="1.4"/>'
        '</g>')
faith = (f'<g id="faith" class="lay"><rect x="{ux-6}" y="{uy-20}" width="58" height="48" rx="8" fill="#FCF2D6" opacity="0.9"/>'
         f'<rect x="{ux-6}" y="{uy-20}" width="58" height="48" rx="8" fill="none" stroke="#A8760A" stroke-width="1.6"/>'
         f'<rect x="{ux-10}" y="{uy-24}" width="66" height="56" rx="10" fill="none" stroke="#A8760A" stroke-width="0.9"/>'
         f'<rect x="{ux}" y="{uy}" width="46" height="22" rx="4" fill="#FFFFFF" stroke="#2C2416" stroke-width="2"/>'
         f'<circle cx="{ux+23}" cy="{uy-8}" r="7.5" fill="#2C2416"/><text class="svg-small" x="{ux+23}" y="{uy+15}" text-anchor="middle" style="fill:#2C2416">You</text></g>')
targets=[pos[(0,0)],pos[(0,3)],pos[(2,2)]]
pr=['<g id="prayer" class="lay">']
for (tx,ty) in targets:
    pr.append(f'<path d="M {ux+23} {uy-8} Q {(ux+23+tx+23)/2} {min(uy,ty)-30} {tx+23} {ty-8}" fill="none" stroke="#A8760A" stroke-width="1.6" stroke-dasharray="3 4" stroke-linecap="round"/>'
              f'<circle cx="{tx+23}" cy="{ty-8}" r="7.5" fill="#FCF2D6" stroke="#A8760A" stroke-width="1.6"/>')
pr.append('</g>')
prayer=''.join(pr)
ox,oy=pos[(2,2)]
table = ('<g id="table" class="lay">'
         f'<path d="M {ux+46} {uy+11} C 270 150, 300 146, 332 150" fill="none" stroke="#1F684A" stroke-width="1.6" stroke-dasharray="4 4"/>'
         f'<path d="M {ox+46} {oy+11} C 300 214, 370 212, 387 159" fill="none" stroke="#1F684A" stroke-width="1.6" stroke-dasharray="4 4"/>'
         '<circle cx="360" cy="150" r="22" fill="#E1F1E9" stroke="#1F684A" stroke-width="1.8"/>'
         '<circle cx="333" cy="150" r="8" fill="#2C2416"/><circle cx="387" cy="150" r="8" fill="#FCF2D6" stroke="#1F684A" stroke-width="1.8"/>'
         '<text class="svg-small" x="333" y="190" text-anchor="middle" style="fill:#2C2416">You</text><text class="svg-small" x="388" y="190" text-anchor="middle" style="fill:#1F684A">Your one</text>'
         '</g>')
lord = ('<g id="lord" class="lay">'
        '<rect x="22" y="62" width="398" height="168" rx="10" fill="#FCF2D6" opacity="0.35"/>'
        '<rect x="22" y="62" width="398" height="168" rx="10" fill="none" stroke="#A8760A" stroke-width="1.6"/>'
        '<rect x="17" y="57" width="408" height="178" rx="13" fill="none" stroke="#A8760A" stroke-width="0.9"/>'
        '</g>')
mini=['<g id="mini" class="lay">']
x=60
for i,(name,h,fill,stroke,sub) in enumerate(segs):
    w=320*h/168
    mini.append(f'<rect x="{x:.1f}" y="18" width="{w:.1f}" height="18" rx="4" fill="#FCF2D6" stroke="#A8760A" stroke-width="1.4"/>')
    short={'1st Space':'1st','2nd Space':'2nd','3rd Space':'3rd'}.get(name)
    if short: mini.append(f'<text class="svg-small" x="{x+w/2:.1f}" y="31" text-anchor="middle" style="fill:#7D5604">{short}</text>')
    x+=w
mini.append('</g>')
mini=''.join(mini)
svgA = week + room + faith + prayer + table + lord + mini
stepsA=[
 dict(heading='Your 2nd Space', dotLabel='Start: Your 2nd Space', verse='"Whatever you do, work heartily, as for the Lord and not for men."', ref='Colossians 3:23', note='Where does your week actually go?', accent='#2C2416', accentDark='#2C2416', on=[], desc='An empty page, ready to draw your week.'),
 dict(heading='Your Week', dotLabel='Step 1: Your Week', verse='"So teach us to number our days that we may get a heart of wisdom."', ref='Psalm 90:12', note='Count the hours. After sleep, your 2nd Space, work or school, is where most of your week goes.', accent='#1F684A', accentDark='#164E37', on=['week','seg0','seg1','seg2','seg3'], desc='A bar of 168 hours split into sleep, the 1st Space at home, the 2nd Space at work or school, and the 3rd Space everywhere else. The 2nd Space is the largest waking block.'),
 dict(heading='Zoom In', dotLabel='Step 2: Zoom In', verse='"The LORD God took the man and put him in the garden of Eden to work it and keep it."', ref='Genesis 2:15', note='An office, a job site, a classroom, or wherever your work happens: God has placed you here, among people He loves.', accent='#1F684A', accentDark='#164E37', on=['room'], desc='A simple floor plan of a workplace seen from above, with rows of desks and people. Your desk is marked You. A break room sits to the right.'),
 dict(heading='Faithful Work', dotLabel='Step 3: Faithful Work', verse='"Because he was faithful, and no error or fault was found in him."', ref='Daniel 6:4', note='Do honest, good work when no one is checking. Let them find nothing but faith.', accent='#A8760A', accentDark='#7D5604', on=['room','faith'], desc='Your desk is framed in gold.'),
 dict(heading='Begin with Prayer', dotLabel='Step 4: Begin with Prayer', verse='"Seek the welfare of the city where I have sent you into exile, and pray to the LORD on its behalf."', ref='Jeremiah 29:7', note='Pray for the people around you by name. Your one may sit a few desks away.', accent='#A8760A', accentDark='#7D5604', on=['room','faith','prayer'], desc='Dotted gold lines of prayer reach from your desk to three other people in the room.'),
 dict(heading='Listen, Eat, Serve', dotLabel='Step 5: Listen, Eat, Serve', verse='"So then, as we have opportunity, let us do good to everyone."', ref='Galatians 6:10', note='Listen to their week, eat lunch together, and serve when they are behind, without keeping score.', accent='#1F684A', accentDark='#164E37', on=['room','faith','prayer','table'], desc='You and your one sit together at a table in the break room.'),
 dict(heading='Lord of All Three', dotLabel='Step 6: Lord of All Three', verse='"And whatever you do, in word or deed, do everything in the name of the Lord Jesus."', ref='Colossians 3:17', note='Home, work and school, and everywhere else: Jesus is Lord of all three.', accent='#A8760A', accentDark='#7D5604', on=['room','faith','prayer','table','lord','mini'], desc='The whole room glows with a soft gold frame, and the full week bar returns above it in gold: every space belongs to Jesus.'),
]
layersA=['week','seg0','seg1','seg2','seg3','room','faith','prayer','table','lord','mini']
open(f'{root}/widgets/second-space.html','w').write(page('Your 2nd Space','203-06','Interactive Your 2nd Space diagram for 203-06','0 0 440 240',svgA,'An empty page, ready to draw your week.',stepsA,layersA))

# ---------------- Hold the Rope ----------------
def person(cx, headY, color, fill, label=None, labelY=None, labelColor=None, armTo=None):
    s=(f'<circle cx="{cx}" cy="{headY}" r="7.5" fill="{fill}" stroke="{color}" stroke-width="1.8"/>'
       f'<path d="M {cx-9} {headY+30} Q {cx-9} {headY+10} {cx} {headY+10} Q {cx+9} {headY+10} {cx+9} {headY+30} Z" fill="{fill}" stroke="{color}" stroke-width="1.8"/>')
    if armTo: s+=f'<line x1="{cx}" y1="{headY+16}" x2="{armTo[0]}" y2="{armTo[1]}" stroke="{color}" stroke-width="2" stroke-linecap="round"/>'
    if label: s+=f'<text class="svg-label" x="{cx}" y="{labelY}" text-anchor="middle" style="fill:{labelColor or color}">{label}</text>'
    return s
ground=('<g id="ground">'
 '<rect x="0" y="100" width="440" height="140" fill="#F3EBDD"/>'
 '<path d="M 196 100 L 196 186 L 244 186 L 244 100 Z" fill="#4A4136"/>'
 '<ellipse cx="220" cy="208" rx="150" ry="26" fill="#4A4136"/>'
 '<line x1="0" y1="100" x2="196" y2="100" stroke="#2C2416" stroke-width="1.8"/><line x1="244" y1="100" x2="440" y2="100" stroke="#2C2416" stroke-width="1.8"/>'
 '<path d="M 192 100 L 220 58 L 248 100" fill="none" stroke="#2C2416" stroke-width="2.2" stroke-linejoin="round"/>'
 '<circle cx="220" cy="58" r="5" fill="#FFFFFF" stroke="#2C2416" stroke-width="2"/>'
 '</g>')
people=['<g id="people" class="lay">']
for i,cx in enumerate([110,150,190,250,290,330]):
    people.append(f'<circle cx="{cx}" cy="{196+(i%2)*4}" r="6" fill="#8C8478"/><path d="M {cx-7} {218+(i%2)*4} Q {cx-7} {203+(i%2)*4} {cx} {203+(i%2)*4} Q {cx+7} {203+(i%2)*4} {cx+7} {218+(i%2)*4} Z" fill="#8C8478"/>')
people.append('</g>')
people=''.join(people)
gold=['<g id="glow" class="lay">','<ellipse cx="220" cy="208" rx="150" ry="26" fill="#FCF2D6" opacity="0.9"/>','<rect x="196" y="100" width="48" height="90" fill="#FCF2D6" opacity="0.55"/>']
for i,cx in enumerate([110,150,190,250,290,330]):
    gold.append(f'<circle cx="{cx}" cy="{196+(i%2)*4}" r="6" fill="#FCF2D6" stroke="#A8760A" stroke-width="1.6"/><path d="M {cx-7} {218+(i%2)*4} Q {cx-7} {203+(i%2)*4} {cx} {203+(i%2)*4} Q {cx+7} {203+(i%2)*4} {cx+7} {218+(i%2)*4} Z" fill="#FCF2D6" stroke="#A8760A" stroke-width="1.6"/>')
gold.append('<ellipse cx="220" cy="208" rx="156" ry="31" fill="none" stroke="#A8760A" stroke-width="1.4"/><ellipse cx="220" cy="208" rx="162" ry="36" fill="none" stroke="#A8760A" stroke-width="0.8"/></g>')
glow=''.join(gold)
goer_mid=('<g id="goerMid" class="lay"><line x1="220" y1="58" x2="220" y2="128" stroke="#7A5C32" stroke-width="2"/>'
          + person(220,135,'#5F4684','#EDE7F6') + '<text class="svg-label" x="256" y="152" style="fill:#5F4684">GO</text></g>')
goer_low=('<g id="goerLow" class="lay"><line x1="220" y1="58" x2="220" y2="164" stroke="#7A5C32" stroke-width="2"/>'
          + person(220,171,'#5F4684','#EDE7F6') + '<text class="svg-label" x="256" y="186" style="fill:#5F4684">GO</text></g>')
rope_pray='<g id="ropePray" class="lay"><line x1="220" y1="58" x2="150" y2="83" stroke="#7A5C32" stroke-width="2"/>' + person(150,70,'#2A5B7C','#E2EEF6','PRAY',118,armTo=(160,80)) + '</g>'
rope_more=('<g id="ropeMore" class="lay"><line x1="150" y1="83" x2="40" y2="92" stroke="#7A5C32" stroke-width="2"/>'
           + person(110,74,'#1F684A','#E1F1E9','GIVE',122,armTo=(118,86)) + person(66,76,'#A8760A','#FCF2D6','SERVE',124,armTo=(74,90)) + '</g>')
svgB = ground + people + glow + goer_mid + goer_low + rope_pray + rope_more
stepsB=[
 dict(heading='Hold the Rope', dotLabel='Start: Hold the Rope', verse='"Your kingdom come, your will be done, on earth as it is in heaven."', ref='Matthew 6:10', note="God's kingdom work needs every one of His people.", accent='#2C2416', accentDark='#2C2416', on=[], desc='A deep opening in the ground with a simple frame and pulley over it.'),
 dict(heading='The Need', dotLabel='Step 1: The Need', verse='"And how are they to hear without someone preaching?"', ref='Romans 10:14', note='Many people around the world have never heard the good news of Jesus.', accent='#5A4E3C', accentDark='#3F3629', on=['people'], desc='At the bottom of the opening, people wait in the dark.'),
 dict(heading='Sent', dotLabel='Step 2: Sent', verse='"Then after fasting and praying they laid their hands on them and sent them off."', ref='Acts 13:3', note='Some are called and sent: missionaries, church planters, pastors, and ministry staff.', accent='#5F4684', accentDark='#473366', on=['people','goerMid'], desc='One person ties on the rope and goes down into the opening.'),
 dict(heading='Pray', dotLabel='Step 3: Pray', verse='"Pray earnestly to the Lord of the harvest to send out laborers into his harvest."', ref='Matthew 9:38', note='Hold the rope in prayer for the ones who go, by name.', accent='#2A5B7C', accentDark='#1E435C', on=['people','goerMid','ropePray'], desc='A rope holder at the top takes hold of the rope, labeled Pray.'),
 dict(heading='Give and Serve', dotLabel='Step 4: Give and Serve', verse='"Therefore we ought to support people like these, that we may be fellow workers for the truth."', ref='3 John 8', note='Give generously and serve faithfully. Every rope holder is a fellow worker.', accent='#1F684A', accentDark='#164E37', on=['people','goerMid','ropePray','ropeMore'], desc='Two more rope holders join, labeled Give and Serve.'),
 dict(heading='Every Nation', dotLabel='Step 5: Every Nation', verse='"From every nation, from all tribes and peoples and languages."', ref='Revelation 7:9', note='"I will go down, if you will hold the rope." Which part of the rope is yours?', accent='#A8760A', accentDark='#7D5604', on=['people','glow','goerLow','ropePray','ropeMore'], desc='The one who went reaches the bottom, and gold light fills the opening as the people below are reached. Pray, give, and serve hold the rope from above.'),
]
layersB=['people','glow','goerMid','goerLow','ropePray','ropeMore']
open(f'{root}/widgets/hold-the-rope.html','w').write(page('Hold the Rope','203-09','Interactive Hold the Rope diagram for 203-09','0 34 440 214',svgB,'A deep opening in the ground with a simple frame and pulley over it.',stepsB,layersB))
print('ok')
