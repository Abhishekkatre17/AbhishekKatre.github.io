const fs=require('fs');const {lines,lessons,meeting,tools}=require('./content.js');const {examples,guides}=require('./extras.js');const {scene,strip}=require('./scenes.js');
const b64=p=>fs.readFileSync(p).toString('base64');
const e=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const L=id=>lines.find(x=>x.id===id), T=id=>lessons.find(x=>x.id===id);
const icons={
phone:'<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
wifi:'<path d="M3 9.5c5-4.6 13-4.6 18 0M6.3 13.2c3.300-3 8.100-3 11.400 0M9.500 16.700c1.500-1.300 3.500-1.300 5 0"/><circle cx="12" cy="20" r=".8" fill="currentColor"/>',
globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3.500 3 3.500 15 0 18M12 3c-3.500 3-3.500 15 0 18"/>',
server:'<rect x="3.500" y="3.500" width="17" height="7" rx="2"/><rect x="3.500" y="13.500" width="17" height="7" rx="2"/><path d="M7 7h.01M7 17h.01M11 7h6M11 17h6"/>',
db:'<ellipse cx="12" cy="5.500" rx="8" ry="3"/><path d="M4 5.500v13c0 1.700 3.600 3 8 3s8-1.300 8-3v-13M4 12c0 1.700 3.600 3 8 3s8-1.300 8-3"/>',
book:'<path d="M5 4.500A2 2 0 0 1 7 2.500h12v16H7a2 2 0 0 0-2 2zM5 20.500a2 2 0 0 0 2 1h12v-3M9 7.500h6"/>',
screen:'<rect x="3" y="4" width="18" height="16" rx="2.500"/><path d="M3 9h18M6.500 6.600h.01M9.500 6.600h.01"/>',
doc:'<path d="M6 2.500h8l4.500 4.500v14.500H6zM14 2.500V7h4.500M9 12h6M9 16h6"/>',
brush:'<path d="M20.500 3.500 11 13M11 13c-2.500-1-5 .5-5 3.500 0 2-1 3-2.500 3.500 4 1.500 9.500.5 9.500-4 0-1.500-.8-2.500-2-3z"/>',
bolt:'<path d="M13.500 2.500 5 13.500h6l-1 8 8.500-11h-6z"/>',
counter:'<path d="M3 9.500 5 4h14l2 5.500M3 9.500h18M5 9.500V20h14V9.500M9 20v-6h6v6"/>',
branch:'<circle cx="6" cy="5" r="2.200"/><circle cx="6" cy="19" r="2.200"/><circle cx="18" cy="8" r="2.200"/><path d="M6 7.200v9.600M18 10.200c0 4-12 2-12 6"/>',
merge:'<circle cx="6" cy="5" r="2.200"/><circle cx="6" cy="19" r="2.200"/><circle cx="18" cy="15" r="2.200"/><path d="M6 7.200v9.600M6 7.200c0 5 5 7.800 9.800 7.800"/>',
check:'<circle cx="12" cy="12" r="9"/><path d="m8 12.300 2.800 2.800L16.200 9.300"/>',
chat:'<path d="M4 4.500h16v11.500H11l-4.500 4v-4H4z"/><path d="M8 8.700h8M8 12h5"/>',
laptop:'<rect x="5" y="4.500" width="14" height="10.500" rx="1.800"/><path d="M2.500 19h19"/>',
eye:'<path d="M2.500 12c4.500-8 14.500-8 19 0-4.500 8-14.500 8-19 0z"/><circle cx="12" cy="12" r="2.800"/>',
cloud:'<path d="M7 18.500a4.500 4.500 0 0 1-.5-9 6 6 0 0 1 11.500 1.500 3.800 3.800 0 0 1-.5 7.500z"/>',
box:'<path d="m12 2.800 8.500 4.600v9.200L12 21.200l-8.500-4.600V7.400zM3.500 7.400 12 12l8.500-4.600M12 12v9.200"/>',
boxes:'<rect x="3" y="13" width="8" height="8" rx="1.200"/><rect x="13" y="13" width="8" height="8" rx="1.200"/><rect x="8" y="3" width="8" height="8" rx="1.200"/>',
scale:'<circle cx="12" cy="4.800" r="2.200"/><path d="M12 7v5M12 12 4.500 17M12 12v5M12 12l7.500 5"/><circle cx="4.500" cy="19" r="1.800"/><circle cx="12" cy="19" r="1.800"/><circle cx="19.500" cy="19" r="1.800"/>',
brain:'<path d="M12 4.500a3 3 0 0 0-5.500 1A3.500 3.500 0 0 0 4 11a3.700 3.700 0 0 0 2 6 3 3 0 0 0 6 1.500zM12 4.500a3 3 0 0 1 5.500 1A3.500 3.500 0 0 1 20 11a3.700 3.700 0 0 1-2 6 3 3 0 0 1-6 1.500z"/>',
gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2.500v4M12 17.500v4M2.500 12h4M17.500 12h4M5.300 5.300l2.800 2.800M15.900 15.900l2.800 2.800M5.300 18.700l2.800-2.800M15.900 8.100l2.800-2.800"/>',
plug:'<path d="M9 2.500v5M15 2.500v5M6 7.500h12v3.500a6 6 0 0 1-12 0zM12 17v4.500"/>'};
const ic=n=>{if(!icons[n])throw Error('icon '+n);return `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${icons[n]}</svg>`};
const momo=`<svg class="momo" viewBox="0 0 100 90" aria-hidden="true"><path d="M50 9C61 15 91 36 93 61 94 79 74 84 50 84S6 79 7 61C9 36 39 15 50 9Z" fill="#fff" stroke="#2A0E3F" stroke-width="5" stroke-linejoin="round"/><path d="M50 11c-6 9-15 15-24 24M50 11c-2 10-7 16-11 25M50 11c2 10 7 16 11 25M50 11c6 9 15 15 24 24" fill="none" stroke="#2A0E3F" stroke-width="4" stroke-linecap="round"/><circle cx="36" cy="56" r="4.500" fill="#2A0E3F"/><circle cx="64" cy="56" r="4.500" fill="#2A0E3F"/><path d="M43 63c3 6 11 6 14 0" fill="none" stroke="#2A0E3F" stroke-width="4" stroke-linecap="round"/><ellipse cx="25" cy="65" rx="6" ry="4" fill="#FF8FC7"/><ellipse cx="75" cy="65" rx="6" ry="4" fill="#FF8FC7"/></svg>`;

const demo=[
 ['phone','Phone','frontend','You tap. The button and the photo are the <b>frontend</b>, the part you can see.'],
 ['globe','Internet','internet','Your order becomes a tiny message and shoots through Wi-Fi and cables on <b>the internet</b>.'],
 ['counter','API','api','It lands at the <b>API</b>, a counter that only takes orders written the right way.'],
 ['server','Backend','backend','The <b>backend</b> checks everything. Is the shop open? Any momos left? What is the total?'],
 ['db','Database','database','The <b>database</b> writes it down: order 482, one plate, steamed. Now nobody can forget it.'],
];
const fig=f=>f.vs?`<div class="vs">${f.vs.map(([t,i])=>`<div><h3>${e(t)}</h3><ul>${i.map(x=>`<li>${e(x)}</li>`).join('')}</ul></div>`).join('')}</div>`
 :`<div class="flowwrap"><ol style="--k:${f.flow.length}" class="flow">${f.flow.map(([i,l,s],n)=>`<li style="--i:${n}"><span class="node">${ic(i)}</span><span class="lab"><b>${e(l)}</b><span>${e(s)}</span></span></li>`).join('')}</ol>${f.back?`<p class="back">${e(f.back)}</p>`:''}</div>`;

Object.keys(examples).forEach(k=>{const l=T(k);examples[k].color=L(l.line).color;examples[k].stop=k;l.tools=[...(l.tools||[]),'x:'+k]});
const tool=k=>k.startsWith('x:')?examples[k.slice(2)]:tools[k];
const toolCard=k=>{const t=tool(k);return `<div class="tool" style="--t:${t.color}"><p class="kind">${e(t.kind)}</p><h3>${e(t.name)}</h3><p>${e(t.text)}</p>${t.try?`<p class="try"><b>Try this:</b> ${e(t.try)}</p>`:''}<p class="note">${e(t.note)}</p><p class="tl"><a class="ext" href="${t.url}" target="_blank" rel="noopener">Open ${e(t.name)}</a>${t.more?`<a href="${t.more[1]}" target="_blank" rel="noopener">${e(t.more[0])}</a>`:''}</p></div>`};
const ghRow={name:'Unsloth on GitHub',url:tools.unsloth.url,kind:'A real, busy repo',try:'Open the “Issues” tab and read one. That is how real projects talk to their users.'};
const row=l=>{const t=l.id==='github'?ghRow:examples[l.id]||tools[l.tools[0]];return `<li style="--c:${L(l.line).color}"><a class="rt" href="${t.url}" target="_blank" rel="noopener">${e(t.name)}</a><span class="rk">${e(t.kind)}</span><span class="rs">${e(t.try||t.note)}</span><a class="rl" href="#${l.id}">Topic: ${e(l.title)}</a></li>`};
const guideLink=l=>{const g=guides.filter(g=>g.from===l.id);return g.map(g=>`<p class="gl"><a href="#${g.id}">Do it yourself, step by step: ${e(g.title)}</a></p>`).join('')};
const guideHtml=(g,i)=>{const nx=guides[i+1];return `
<article class="lesson guide" id="${g.id}" style="--c:${g.color}" tabindex="-1" aria-labelledby="h-${g.id}">
<header><div class="wrap"><a class="tomap" href="#guides">Back to the guides</a><p class="where">Guide ${i+1} of ${guides.length}</p><h1 id="h-${g.id}">${e(g.title)}</h1><p class="one">${e(g.short)}</p></div></header>
<div class="wrap body"><h2>You need</h2><ul class="need">${g.need.map(n=>`<li>${e(n)}</li>`).join('')}</ul>${g.warn?`<p class="warn">${e(g.warn)}</p>`:''}
<h2>Steps</h2><ol class="steps">${g.steps.map(([t,d,c],n)=>`<li><input type="checkbox" id="${g.id}-${n}"><div><label for="${g.id}-${n}">${n+1}. ${e(t)}</label><p>${e(d)}</p>${c?`<div class="code"><button type="button" class="copy">Copy</button><pre><code>${e(c)}</code></pre></div>`:''}</div></li>`).join('')}</ol>
<p class="win">${e(g.win)}</p>
<h2>Stuck?</h2><dl class="points">${g.stuck.map(([h,t])=>`<div><dt>${e(h)}</dt><dd>${e(t)}</dd></div>`).join('')}</dl>
<p class="docs">${g.docs.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${e(t)}</a>`).join('')}</p>
<nav class="next" aria-label="Guide"><a class="btn" href="#${nx?nx.id:'guides'}">${nx?`Next guide: ${e(nx.title)}`:'Back to the guides'}</a><a href="#${g.from}">The idea behind it: ${e(T(g.from).title)}</a></nav></div></article>`};
const repo=r=>`<h2>Read a real repo</h2><p>${e(r.intro)}</p><div class="repo"><p class="rn">${ic('book')}<b>${e(r.name)}</b></p><dl>${r.rows.map(([a,d])=>`<div><dt>${e(a)}</dt><dd>${e(d)}</dd></div>`).join('')}</dl><p class="rf">${e(r.foot)} <a href="${r.url}" target="_blank" rel="noopener">Open it on GitHub</a></p></div>`;
const lessonHtml=(l,i)=>{const ln=L(l.line),nx=lessons[i+1],pv=lessons[i-1];return `
<article class="lesson" id="${l.id}" style="--c:${ln.color}" tabindex="-1" aria-labelledby="h-${l.id}">
<header><div class="wrap"><a class="tomap" href="#map">Back to the map</a>
<p class="where">Stop ${i+1} of ${lessons.length}, ${e(ln.name)}</p>
<h1 id="h-${l.id}">${e(l.title)}</h1><p class="one">${e(l.one)}</p></div></header>
<div class="wrap body">
<figure class="story">${scene(l.id)}<figcaption><h2>At MomoRush</h2><p>${e(l.story)}</p></figcaption></figure>
<h2>Picture it</h2>${fig(l.fig)}
<h2>What to know</h2><dl class="points">${l.points.map(([h,t])=>`<div><dt>${e(h)}</dt><dd>${e(t)}</dd></div>`).join('')}</dl>
${l.repo?repo(l.repo):''}
<h2>Watch</h2><div class="vids">${l.vids.map(([id,t,by,m,why])=>`<a class="vid" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener"><span class="play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span><span class="vt"><b>${e(t)}</b><span class="by">${e(by)}, ${e(m)}</span><span class="why">${e(why)}</span></span></a>`).join('')}</div>
<h2>Words you will hear</h2><dl class="words">${l.words.map(([w,d])=>`<div><dt>${e(w)}</dt><dd>${e(d)}</dd></div>`).join('')}</dl>${l.tools?`<h2>Go and poke at it</h2>${l.tools.map(toolCard).join('')}`:''}${guideLink(l)}
<section class="quiz" data-a="${l.quiz[2]}"><h2>Quick check</h2><p class="q">${e(l.quiz[0])}</p><div class="opts">${l.quiz[1].map((o,j)=>`<button type="button" data-i="${j}">${e(o)}</button>`).join('')}</div><p class="ans" aria-live="polite"><span></span>${e(l.quiz[3])}</p></section>
<nav class="next" aria-label="Lesson"><button type="button" class="btn done" data-done="${l.id}" data-next="${nx?nx.id:'map'}">${nx?`Got it, next: ${e(nx.title)}`:'Got it, back to the map'}</button>${pv?`<a href="#${pv.id}">Previous: ${e(pv.title)}</a>`:''}</nav>
</div></article>`};

const seen=new Set(),gloss=[];
lessons.forEach(l=>l.words.forEach(([w,d])=>{const k=w.toLowerCase();if(seen.has(k))return;seen.add(k);gloss.push([w,d,l.id])}));
[['API','A fixed list of things one piece of software lets another ask for.','api'],['Frontend','Everything you can see and touch in an app.','frontend'],['Backend','The hidden part that checks rules and makes decisions.','backend'],['Database','Organised storage an app can search and update.','database'],['Git','A save history for code.','git'],['GitHub','A website where teams store and review code.','github'],['HTML','The structure of a web page.','frontend'],['CSS','The styling of a web page.','frontend'],['JavaScript','The language that makes web pages react.','frontend'],['React','A popular toolkit for building web screens.','frontend'],['Cloud','Computers you rent over the internet.','cloud'],['System design','Choosing the parts of a system and how they connect.','system-design']].forEach(g=>{if(!seen.has(g[0].toLowerCase()))gloss.push(g)});
gloss.sort((a,b)=>a[0].localeCompare(b[0],'en',{sensitivity:'base'}));

const html=`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>After the Tap: how tech works, one stop at a time</title>
<meta name="description" content="Follow one momo order through the whole of tech. ${lessons.length} short stops, no coding.">
<meta name="robots" content="noindex"><meta name="theme-color" content="#FFC629">
<style>
@font-face{font-family:Dela;src:url(data:font/woff2;base64,${b64('node_modules/@fontsource/dela-gothic-one/files/dela-gothic-one-latin-400-normal.woff2')}) format('woff2')}
@font-face{font-family:Onest;font-weight:100 900;src:url(data:font/woff2;base64,${b64('node_modules/@fontsource-variable/onest/files/onest-latin-wght-normal.woff2')}) format('woff2')}
${fs.readFileSync('style.css','utf8')}</style></head><body>
<script>document.documentElement.className='js'</script>
<header class="top"><div class="wrap"><a class="logo" href="#home">After the Tap</a><nav><a href="#story">Story</a><a href="#map">Map</a><a href="#guides">Guides</a><a class="wide" href="#decoder">Decoder</a><a class="wide" href="#toolbox">Tools</a><a href="#words">Words</a></nav></div></header>
<main>
<div id="home" class="homeview">
<section class="hero"><div class="wrap">
<div class="htext"><h1>You tap “Order”. Then what?</h1>
<p>Frontend, backend, APIs, databases, cloud, GitHub, MCP. They are all stops on one trip. Follow a plate of momos through every one of them, no coding needed.</p>
<a class="btn" id="start" href="#${lessons[0].id}">Start at stop 1</a></div>
<div class="demo" data-step="-1"><div class="track">${momo.replace('class="momo"','class="momo rider"')}<ol>${demo.map(([i,l])=>`<li><span>${ic(i)}</span><b>${l}</b></li>`).join('')}</ol></div>
<div class="cap" aria-live="polite">${['<p>Steamed momos, one plate, ₹120. Go on, order them and watch where your tap goes.</p>',...demo.map(([,l,id,t])=>`<p>${t} <a href="#${id}">Learn this</a></p>`),'<p>The reply runs all the way back to your phone: <b>order confirmed</b>. That whole trip usually takes less than a second.</p>'].join('')}</div>
<button type="button" class="btn go">Order momos</button></div>
</div></section>
<section id="story" class="strip"><div class="wrap sh"><div><h2>The story in eight pictures</h2><p class="lead">Meet Riya, who just wants momos. The dark labels are the tech words.</p></div><p class="sb"><button type="button" data-d="-1" aria-label="Previous picture"><svg class="ic" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><button type="button" data-d="1" aria-label="Next picture"><svg class="ic" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></p></div>
<ol tabindex="0" aria-label="Picture story">${strip.map(([id,h,t],i)=>`<li style="--c:${L(T(id).line).color}">${scene(id)}<div><h3>${i+1}. ${e(h)}</h3><p>${e(t)}</p><a href="#${id}">Learn about ${id==='internet'?'the internet':id==='scaling'?'load balancers':e(T(id).title)}</a></div></li>`).join('')}</ol></section>
<section id="map" class="map"><div class="wrap"><h2>The map</h2><p class="lead">Eight lines, ${lessons.length} stops. Go in order the first time, because each stop uses the one before it.</p><p class="prog" hidden><span class="bar"><i></i></span><b></b></p></div>
${momo.replace('class="momo"','class="momo hopper"')}${lines.map(ln=>`<section class="line" style="--c:${ln.color}"><div class="wrap"><div class="lh"><h3>${e(ln.name)}</h3><p>${e(ln.about)}</p></div><ol>${lessons.filter(l=>l.line===ln.id).map(l=>`<li data-stop="${l.id}"><a href="#${l.id}"><span class="dot"></span><span><b>${e(l.title)}</b><span class="s">${e(l.one)}</span></span></a></li>`).join('')}</ol></div></section>`).join('')}
</section>
<section id="guides" class="guides"><div class="wrap"><h2>Now make something</h2><p class="lead">Six beginner guides that build on each other. By the end you have your own small MomoRush page, live on the internet. Tick the steps as you go.</p>
<ol>${guides.map((g,i)=>`<li style="--c:${g.color}"><a href="#${g.id}"><b>${i+1}. ${e(g.title)}</b><span>${e(g.short)}</span><i class="gp" data-g="${g.id}">${g.steps.length} steps</i></a></li>`).join('')}</ol></div></section>
<section id="decoder" class="decoder"><div class="wrap"><h2>Meeting decoder</h2><p class="lead">Things people really say at work. Tap one to see what it means.</p>
${meeting.map(([q,a,ids])=>`<details><summary>“${e(q)}”</summary><p>${e(a)}</p><p class="rel">${ids.map(i=>`<a href="#${i}">${e(T(i).title)}</a>`).join('')}</p></details>`).join('')}</div></section>
<section id="toolbox" class="toolbox"><div class="wrap"><h2>Real things to poke at</h2><p class="lead">Start with these three, then there is one real thing to try for every topic below.</p><div class="tools">${Object.keys(tools).map(k=>toolCard(k).replace(/<\/p><\/div>$/,`<a href="#${tools[k].stop}">Stop: ${e(T(tools[k].stop).title)}</a></p></div>`)).join('')}</div>
<h3 class="eh">One for every topic</h3><ol class="ex">${lessons.map(row).join('')}</ol><button type="button" class="more exm" hidden>Show all ${lessons.length} examples</button></div></section>
<section id="words" class="gloss"><div class="wrap"><h2>Every word, plain English</h2><label for="find">Heard something confusing? Look it up.</label><input id="find" type="search" placeholder="Try “deploy” or “token”" autocomplete="off">
<p class="none" hidden>That word is not here yet. Try a shorter version of it.</p>
<dl>${gloss.map(([w,d,id])=>`<div><dt>${e(w)}</dt><dd>${e(d)} <a href="#${id}">${e(T(id).title)}</a></dd></div>`).join('')}</dl><button type="button" class="more wm" hidden>Show all ${gloss.length} words</button></div></section>
<footer><div class="wrap"><p>MomoRush is made up. The videos belong to their creators and open on YouTube. Your progress is saved on this device only.</p></div></footer>
</div>
${lessons.map(lessonHtml).join('')}${guides.map(guideHtml).join('')}
</main><script>${fs.readFileSync('app.js','utf8')}</script></body></html>`;
fs.writeFileSync('after-the-tap.html',html);console.log((html.length/1024|0)+'KB',gloss.length+' words');
