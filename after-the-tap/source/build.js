const fs=require('fs');const {lines,lessons,meeting,tools}=require('./content.js');const {examples,guides}=require('./extras.js');const {scene,strip,portrait}=require('./scenes.js');
const ai=require('./ai2.js'),{groups,jobs,fun,relay}=require('./jobs.js');lines.push(ai.line);lessons.push(...ai.aiLessons);meeting.push(...ai.aiMeeting);Object.assign(examples,ai.aiExamples);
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
${l.demo?nextWord():''}${l.trace?traceHtml():''}
<h2>What to know</h2><dl class="points">${l.points.map(([h,t])=>`<div><dt>${e(h)}</dt><dd>${e(t)}</dd></div>`).join('')}</dl>
${l.repo?repo(l.repo):''}
<h2>Watch</h2><div class="vids">${l.vids.map(([id,t,by,m,why])=>`<a class="vid" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener"><span class="play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span><span class="vt"><b>${e(t)}</b><span class="by">${e(by)}, ${e(m)}</span><span class="why">${e(why)}</span></span></a>`).join('')}</div>
<h2>Words you will hear</h2><dl class="words">${l.words.map(([w,d])=>`<div><dt>${e(w)}</dt><dd>${e(d)}</dd></div>`).join('')}</dl>${l.tools?`<h2>Go and poke at it</h2>${l.tools.map(toolCard).join('')}`:''}${guideLink(l)}${jobLink(l)}
<section class="quiz" data-a="${l.quiz[2]}"><h2>Quick check</h2><p class="q">${e(l.quiz[0])}</p><div class="opts">${l.quiz[1].map((o,j)=>`<button type="button" data-i="${j}">${e(o)}</button>`).join('')}</div><p class="ans" aria-live="polite"><span></span>${e(l.quiz[3])}</p></section>
<nav class="next" aria-label="Lesson"><button type="button" class="btn done" data-done="${l.id}" data-next="${nx?nx.id:'map'}">${nx?`Got it, next: ${e(nx.title)}`:'Got it, back to the map'}</button>${pv?`<a href="#${pv.id}">Previous: ${e(pv.title)}</a>`:''}</nav>
</div></article>`};

const K=require('./code.js'),CC='#C6E84A';
const codeBlock=c=>`<div class="code"><pre><code>${e(c)}</code></pre></div>`;
const codePages=[['learn-code','Learn to code, step by step','Six stages. Move on when you pass the checkpoint, not when the calendar says so.'],['read-code','Read code like a sentence','Nine ideas. They cover most of what you will see in any program.'],['check-ai','Check what the AI wrote','A game, a checklist, and prompts that make the AI check itself.']];
const codeBody=[
()=>`<h2>Is it still worth learning?</h2><p>Yes, but the job has changed. You will type less and judge more. Think of AI as a very fast cook who never tastes the food. Somebody has to know what good tastes like, and that is the part you are learning.</p>
<h2>Where to begin</h2><p>Start with Python. It reads almost like English, and it is used for data and AI. If you mainly want to make web pages, start with HTML, CSS and JavaScript instead. The ideas carry over, so you cannot pick wrong.</p>
<h2>The six stages</h2><ol class="steps path">${K.path.map((p,n)=>`<li><input type="checkbox" id="learn-code-${n}"><div><label for="learn-code-${n}">${n+1}. ${e(p.t)}</label><p class="wk">${e(p.w)}</p><p>${e(p.learn)}</p><p><b>Build:</b> ${e(p.make)}</p><p class="cp"><b>Checkpoint</b> ${e(p.pass)}</p></div></li>`).join('')}</ol><p class="small">The weeks are a rough guess for about five hours a week. Slower is fine.</p>
<h2>Using AI without fooling yourself</h2><div class="vs"><div><h3>Helps you learn</h3><ul>${K.useAi.good.map(x=>`<li>${e(x)}</li>`).join('')}</ul></div><div><h3>Feels fast, teaches little</h3><ul>${K.useAi.bad.map(x=>`<li>${e(x)}</li>`).join('')}</ul></div></div>
<h2>Free places to start</h2><ul class="frees">${K.start.map(s=>`<li><a href="${s.u}" target="_blank" rel="noopener">${e(s.n)}</a><b>${e(s.k)}</b><span>${e(s.t)}</span></li>`).join('')}</ul>
<h2>Watch</h2>${vidCard(['v4F1gFy-hqg','Software Fundamentals Matter More Than Ever','Matt Pocock, AI Engineer','18 min, 2026','Why knowing the basics makes AI more useful, not less. Made for developers, so come back to it around stage 5.'])}`,
()=>`<p class="intro">You do not have to memorise these. Read the code, read the sentence, then look again. The snippets are Python.</p><ol class="ideas">${K.ideas.map(([n,c,t,s],i)=>`<li><h2>${i+1}. ${e(n)}</h2>${codeBlock(c)}<p>${e(t)}</p><p class="slip"><b>Where AI slips:</b> ${e(s)}</p></li>`).join('')}</ol><div class="win"><b>Try it now</b><br>Copy any snippet into <a href="https://pythontutor.com/visualize.html" target="_blank" rel="noopener">Python Tutor</a> and step through it. The first two run as they are. Others need the missing pieces, and working out which ones is good practice.</div>`,
()=>`<h2>Spot the slip</h2><p>An AI was asked for each of these. Every one looks tidy. Read the request, then the code. What is wrong, if anything?</p>
<div class="game">${K.slips.map((s,i)=>`<section class="quiz" data-a="${s.a}"><h3>${i+1} of ${K.slips.length}</h3><p class="q">${e(s.ask)}</p>${codeBlock(s.code)}<div class="opts">${s.o.map((o,j)=>`<button type="button" data-i="${j}">${e(o)}</button>`).join('')}</div><p class="ans" aria-live="polite"><span></span>${e(s.why)}</p></section>`).join('')}<p class="gb"><button type="button" class="btn gn">Next one</button></p></div>
<h2>How careful do you need to be?</h2><ul class="risk">${K.risk.map(([a,t,c])=>`<li style="background:${c}"><b>${e(a)}</b>${e(t)}</li>`).join('')}</ul>
<h2>The checklist</h2><p>Tick these off each time. The ticks stay on this device.</p>${(n=>K.checks.map(([h,l])=>`<h3 class="ch">${e(h)}</h3><ol class="steps">${l.map(([t,d])=>{n++;return `<li><input type="checkbox" id="check-ai-${n}"><div><label for="check-ai-${n}">${e(t)}</label><p>${e(d)}</p></div></li>`}).join('')}</ol>`).join(''))(0)}<button type="button" class="more ct">Clear the ticks</button>
<h2>Prompts worth keeping</h2>${K.prompts.map(([h,t])=>`<h3 class="ch">${e(h)}</h3><div class="code wrapc"><button type="button" class="copy">Copy</button><pre><code>${e(t)}</code></pre></div>`).join('')}
<p class="warn">An AI checking an AI helps, but both can miss the same thing. You are the last checkpoint.</p>`];
const codeHtml=([id,t,s],i)=>{const nx=codePages[i+1];return `<article class="lesson guide job" id="${id}" style="--c:${CC}" tabindex="-1" aria-labelledby="h-${id}"><header><div class="wrap"><a class="tomap" href="#code">Back to learning to code</a><div class="jh"><div><p class="where">Part ${i+1} of 3</p><h1 id="h-${id}">${e(t)}</h1><p class="one">${e(s)}</p></div>${portrait(id)}</div></div></header><div class="wrap body">${codeBody[i]()}<nav class="next" aria-label="Learn to code"><a class="btn" href="#${nx?nx[0]:'code'}">${nx?`Next: ${e(nx[1])}`:'Back to learning to code'}</a></nav></div></article>`};
const Y=require('./try.js');
const tabIcons={home:'<path d="M3.500 11 12 3.500 20.500 11M5.500 9.500V20h13V9.500M10 20v-5.500h4V20"/>',learn:'<circle cx="6" cy="5" r="2.500"/><circle cx="18" cy="19" r="2.500"/><path d="M8.500 5H15a3.500 3.500 0 0 1 0 7H9a3.500 3.500 0 0 0 0 7h6.500"/>',careers:'<rect x="3" y="7.500" width="18" height="12.500" rx="2.500"/><path d="M8.500 7.500V5a1.500 1.500 0 0 1 1.500-1.500h4A1.500 1.500 0 0 1 15.500 5v2.500M3 13h18"/>',make:'<path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.500 4.500l-3 15"/>',words:'<circle cx="10.500" cy="10.500" r="6.500"/><path d="m15.500 15.500 5 5"/>'};
const tic=k=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${tabIcons[k]}</svg>`;
const feelRow='<div class="feel"><p><b>Be honest. Could you do this for a whole morning?</b></p><button type="button" data-v="3">Loved it</button><button type="button" data-v="2">It was OK</button><button type="button" data-v="1">Not for me</button></div>';
const tryHtml=(t,i)=>{const j=J(t.job),nx=Y.tryouts[i+1];return `
<article class="lesson guide job tryp" id="${t.id}" style="--c:${t.color}" tabindex="-1" aria-labelledby="h-${t.id}"><header><div class="wrap"><a class="tomap" href="#careers">Back to all tryouts</a><div class="jh"><div><p class="where">You are the ${e(j.title.replace(/^[A-Z](?=[a-z])/,c=>c.toLowerCase()).replace('devOps','DevOps'))} for ${t.mins} ${t.mins>1?'minutes':'minute'}</p><h1 id="h-${t.id}">${e(t.title)}</h1><p class="one">${e(t.brief)}</p></div>${portrait(t.job)}</div></div></header>
<div class="wrap body"><noscript><p class="warn">This game needs JavaScript.</p></noscript><div class="gamebox" data-game="${t.id}"></div>
<section class="res" hidden><p class="rt2" role="status"></p><p>${e(t.lesson)}</p></section>
${feelRow}<p class="nx3 two" hidden><a class="btn" href="#${nx?nx.id:'my-shortlist'}">${nx?`Next tryout: ${e(nx.title)}`:'See my shortlist'}</a><a href="#my-shortlist">See my shortlist so far</a></p>
<p class="docs"><a href="#${j.id}">Read about the real job: ${e(j.title)}</a></p></div></article>`};
const shortHtml=()=>`<article class="lesson guide job" id="my-shortlist" style="--c:#FFC629" tabindex="-1" aria-labelledby="h-sl"><header><div class="wrap"><a class="tomap" href="#careers">Back to all tryouts</a><h1 id="h-sl">My shortlist</h1><p class="one">What you tried, in the order you enjoyed it.</p></div></header><div class="wrap body short"><div class="s0"><h2>Nothing here yet</h2><p>Try a job, tell us how it felt, and it will show up here.</p><p class="two" style="margin-top:20px"><a class="btn" href="#${Y.tryouts[0].id}">Start with ${e(Y.tryouts[0].title)}</a></p></div>
<div class="s1" hidden><ol class="rank"></ol><p class="small more3"></p><div class="top3"><h2>If <span class="tn3"></span> keeps winning</h2><p class="win"><b>Prove it to yourself with a project</b><br><span class="pf3"></span></p><h3 class="ch">You might also like</h3><p class="rel2 nr3"></p></div><p class="none3 warn">Nothing clicked yet, and that is useful to know. Keep trying, or read about the jobs we have no game for.</p><p class="two"><a class="btn toplan" href="#college-plan">Make my college plan</a><button type="button" class="more card3">Save it as a picture</button></p><p class="small cn3" aria-live="polite"></p></div></div></article>`;
const planHtml=()=>`<article class="lesson guide job" id="college-plan" style="--c:#4ADBC8" tabindex="-1" aria-labelledby="h-cp"><header><div class="wrap"><a class="tomap" href="#careers">Back to careers</a><h1 id="h-cp">From college to your first tech job</h1><p class="one">Four years, four different goals. Tap the one you are in.</p></div></header><div class="wrap body plan"><div class="yl"><i></i><div class="yr">${Y.years.map((y,i)=>`<button type="button" aria-pressed="${!i}"><span></span><b>${y.n}</b>${e(y.t)}</button>`).join('')}</div></div>
${Y.years.map((y,i)=>`<section class="ybox"><h2>${y.n}: ${e(y.t)}</h2><p>${e(y.s)}</p><ol class="steps">${y.do.map(([a,d,l],n)=>`<li><input type="checkbox" id="plan-${i}-${n}"><div><label for="plan-${i}-${n}">${e(a)}</label><p>${e(d)}${l?` <a href="#${l}">${l==='careers'?'Open the tryouts':'Open the guide'}</a>`:''}</p></div></li>`).join('')}</ol></section>`).join('')}
<p class="small">Three-year degree? Do years 2 and 3 together. Starting late? Begin with year 1 anyway and move faster.</p>
<h2>A project for the job you want</h2><label class="sel">I’m curious about<select><option value="">I don’t know yet</option>${Y.tryouts.map(t=>`<option value="${t.job}">${e(J(t.job).title)}</option>`).join('')}</select></label><p class="win pj"></p>
<h2>Not studying computer science?</h2><p>Plenty of people in tech did not. Your subject can be the interesting part.</p><dl class="facts">${Y.degrees.map(([a,d,l])=>`<div><dt>${e(a)}</dt><dd>${e(d)} ${l.map(x=>`<a href="#${x}">Try ${e(Y.tryouts.find(t=>t.id===x).title)}</a>`).join(' or ')}</dd></div>`).join('')}</dl>
<h2>What employers are looking for</h2><div class="why w3">${Y.hire.map(([n,x,u])=>`<p><b>${n}</b> ${e(x)} <a href="${u}" target="_blank" rel="noopener">Source</a></p>`).join('')}</div><p class="small">These are American figures from 2026. Many campus placement drives in India still set a minimum mark, so ask your placement office about theirs.</p>
<h2>Doors that are open to students</h2><ul class="frees">${Y.opps.map(([n,u,k,d])=>`<li><a href="${u}" target="_blank" rel="noopener">${e(n)}</a><b>${e(k)}</b><span>${e(d)}</span></li>`).join('')}</ul><p class="small">Checked in December 2026. Dates and rules change, so read the official page. Never pay to apply for an internship.</p>
<nav class="next"><a class="btn" href="#careers">Try some jobs</a></nav></div></article>`;
const J=id=>{const j=jobs.find(x=>x.id===id);if(!j)throw Error('job '+id);return j},jc=j=>groups.find(g=>g.id===j.g).color;
const playBig='<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>';
const vidCard=([id,t,by,m,why])=>`<a class="vid" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener"><span class="play" aria-hidden="true">${playBig}</span><span class="vt"><b>${e(t)}</b><span class="by">${e(by)}, ${e(m)}</span><span class="why">${e(why)}</span></span></a>`;
const codeWord=['Almost none','A little','Quite a bit','Most of the day'];
const jobHtml=(j,i)=>{const nx=jobs[i+1],m=J(j.mix[0]),g=guides.find(x=>x.id===j.guide);if(j.guide&&!g)throw Error(j.guide);return `
<article class="lesson guide job" id="${j.id}" style="--c:${jc(j)}" tabindex="-1" aria-labelledby="h-${j.id}">
<header><div class="wrap"><a class="tomap" href="#jobs">Back to all jobs</a><div class="jh"><div><p class="where">${e(groups.find(x=>x.id===j.g).name)}</p><h1 id="h-${j.id}">${e(j.title)}</h1><p class="one">${e(j.one)}</p></div>${portrait(j.id)}</div></div></header>
<div class="wrap body"><p class="also"><b>Also called:</b> ${e(j.also)}</p>
<h2>At MomoRush</h2><p>${e(j.at)}</p>
<h2>A normal day</h2><ol class="day">${j.day.map(x=>`<li>${e(x)}</li>`).join('')}</ol>
<dl class="facts"><div><dt>What they make</dt><dd>${e(j.makes)}</dd></div><div><dt>How much code?</dt><dd><span class="cm" aria-hidden="true">${[1,2,3].map(n=>`<i${j.code>=n?' class="f"':''}></i>`).join('')}</span>${codeWord[j.code]}</dd></div><div><dt>Tools you will hear about</dt><dd>${j.tools.map(e).join(' · ')}</dd></div><div><dt>You may like it if you enjoy</dt><dd>${j.fun.map(f=>e(fun.find(x=>x[0]===f)[1].toLowerCase().replace(/\bai\b/,'AI'))).join(', or ')}</dd></div></dl>
${j.senior?'<p class="warn">Usually not a first job. People grow into it after some years of building.</p>':''}
<h2>Easily mixed up with</h2><p class="mx"><b>${e(m.title)}.</b> ${e(j.mix[1])} <a href="#${m.id}">See that job</a></p>
<div class="win"><b>Try it this weekend</b><br>${e(j.first)}${g?` <a href="#${g.id}">Open the guide: ${e(g.title)}</a>`:''}</div>
${j.vid?`<h2>Watch</h2>${vidCard(j.vid)}`:''}
<h2>Learn the ideas behind it</h2><p class="rel2">${j.stops.map(s=>`<a href="#${s}">${e(T(s).title)}</a>`).join('')}</p>
<p class="docs"><a href="https://roadmap.sh/${j.road}" target="_blank" rel="noopener">See the full learning path on roadmap.sh</a> It is long. Nobody knows all of it on day one.</p>
<nav class="next" aria-label="Jobs"><a class="btn" href="#${nx?nx.id:'jobs'}">${nx?`Next job: ${e(nx.title)}`:'Back to all jobs'}</a></nav></div></article>`};
const jobLink=l=>{const js=jobs.filter(j=>j.stops.includes(l.id));return js.length?`<p class="who"><b>Who does this for a living?</b> ${js.map(j=>`<a href="#${j.id}">${e(j.title)}</a>`).join('')}</p>`:''};
const nextWord=()=>`<h2>Be the language model</h2><p>Pick the next word. The bars show how likely each one is.</p><div class="nw"><p class="nws" aria-live="polite"><span>${e(ai.nextword[0][0])}</span> <u></u></p>${ai.nextword.map(([t,o],i)=>`<div class="nwo" data-pre="${e(ai.nextword[i+1]?ai.nextword[i+1][0]:'.')}">${o.map(([w,p])=>`<button type="button" data-w="${e(w)}"><span>${e(w)}</span><i style="width:${p}%"></i><b>${p}%</b></button>`).join('')}</div>`).join('')}<p class="nwe">That is the whole trick: score the options, pick one, repeat. A real model does it over a huge list of tokens, and works out every score again after each pick. <button type="button" class="nwr">Start over</button></p></div><p class="small">We made these numbers up to show the idea.</p>`;
const traceHtml=()=>`<h2>Watch one run, turn by turn</h2><div class="trace"><ol>${ai.trace.map(([w,t])=>`<li class="t-${w.toLowerCase()}"><b>${w}</b><span>${e(t)}</span></li>`).join('')}</ol><button type="button" class="btn tn">Next turn</button></div>`;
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
<script>document.documentElement.className='js';document.documentElement.dataset.view='home'</script>
<header class="top"><div class="wrap"><a class="logo" href="#home">After the Tap</a><nav aria-label="Main">${Object.entries(Y.views).filter(([k])=>k!=='home').map(([k,[id,n]])=>`<a href="#${id}" data-v="${k}">${n}</a>`).join('')}</nav><button type="button" class="sbtn" aria-label="Search">${tic('words')}<span>Search</span></button></div><div class="rbar" hidden><div class="wrap"><p><span class="rn2"></span><i class="rp"></i></p><a href="#"></a></div></div><i class="rd" aria-hidden="true"></i></header>
<nav class="tabs" aria-label="Main">${Object.entries(Y.views).map(([k,[id,n]])=>`<a href="#${id}" data-v="${k}">${k==='words'?ic('book'):tic(k)}${n}</a>`).join('')}</nav>
<dialog class="find" aria-label="Search the site"><div class="fh"><input type="search" placeholder="Search topics, jobs and words" aria-label="Search" autocomplete="off"><button type="button" class="cl">Close</button></div><ol></ol><p class="nf" hidden>Nothing yet for that. Try a shorter word.</p></dialog>
<main>
<div id="home" class="homeview">
<section class="hero" id="top" data-view="home"><div class="wrap">
<div class="htext"><h1>You tap “Order”. Then what?</h1>
<p>Frontend, backend, APIs, databases, cloud, GitHub, MCP. They are all stops on one trip. Follow a plate of momos through every one of them, no coding needed.</p>
<a class="btn" id="start" href="#${lessons[0].id}">Start at stop 1</a><a class="alt" href="#careers">Try a tech job</a></div>
<div class="demo" data-step="-1"><div class="track">${momo.replace('class="momo"','class="momo rider"')}<ol>${demo.map(([i,l])=>`<li><span>${ic(i)}</span><b>${l}</b></li>`).join('')}</ol></div>
<div class="cap" aria-live="polite">${['<p>Steamed momos, one plate, ₹120. Go on, order them and watch where your tap goes.</p>',...demo.map(([,l,id,t])=>`<p>${t} <a href="#${id}">Learn this</a></p>`),'<p>The reply runs all the way back to your phone: <b>order confirmed</b>. That whole trip usually takes less than a second.</p>'].join('')}</div>
<button type="button" class="btn go">Order momos</button></div>
</div></section>
<section id="route" class="route" data-view="home"><div class="wrap"><div class="pick rq"><h2>Make this site yours</h2><p>Two taps, and you get a short route instead of the whole thing.</p><div class="q1"><h3>Who are you?</h3><div class="chips w1">${Y.who.map(([k,t])=>`<button type="button" aria-pressed="false" data-k="${k}">${e(t)}</button>`).join('')}</div></div><div class="q2"><h3>What do you want first?</h3><div class="chips w2">${Y.want.map(([k,t])=>`<button type="button" aria-pressed="false" data-k="${k}">${e(t)}</button>`).join('')}</div></div></div><div class="myr" hidden><div class="mh"><h2>Your route</h2><button type="button" class="more rch">Change it</button></div><ol></ol><a class="btn rgo" href="#">Start</a></div></div></section>
<section id="story" class="strip" data-view="home"><div class="wrap sh"><div><h2>The story in eight pictures</h2><p class="lead">Meet Riya, who just wants momos. The dark labels are the tech words.</p></div><p class="sb"><button type="button" data-d="-1" aria-label="Previous picture"><svg class="ic" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><button type="button" data-d="1" aria-label="Next picture"><svg class="ic" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></p></div>
<ol tabindex="0" aria-label="Picture story">${strip.map(([id,h,t],i)=>`<li style="--c:${L(T(id).line).color}">${scene(id)}<div><h3>${i+1}. ${e(h)}</h3><p>${e(t)}</p><a href="#${id}">Learn about ${id==='internet'?'the internet':id==='scaling'?'load balancers':e(T(id).title)}</a></div></li>`).join('')}</ol></section>
<section class="doors" data-view="home"><div class="wrap"><h2>Or just wander in</h2><ol>${[['map','#6EC6FF','learn','Learn how it works',`${lessons.length} short stops, from Wi-Fi to AI agents`,'job-software'],['careers','#FFC629','careers','Try a tech job','Nine mini games. Two minutes each','try'],['code','#C6E84A','make','Make something','Learn to code, and check what AI writes','learn-code']].map(([id,c,v,h,s,a])=>`<li style="--c:${c}"><a href="#${id}">${portrait(a==='try'?'job-qa':a)}<b>${h}</b><span>${s}</span></a></li>`).join('')}</ol></div></section>
<section id="map" class="map" data-view="learn"><div class="wrap"><h2>The map</h2><p class="lead">Nine lines, ${lessons.length} stops. Go in order the first time, because each stop uses the one before it.</p><p class="prog" hidden><span class="bar"><i></i></span><b></b></p></div>
${momo.replace('class="momo"','class="momo hopper"')}${lines.map(ln=>`<section class="line" style="--c:${ln.color}"><div class="wrap"><div class="lh"><h3>${e(ln.name)}</h3><p>${e(ln.about)}</p></div><ol>${lessons.filter(l=>l.line===ln.id).map(l=>`<li data-stop="${l.id}"><a href="#${l.id}"><span class="dot"></span><span><b>${e(l.title)}</b><span class="s">${e(l.one)}</span></span></a></li>`).join('')}</ol></div></section>`).join('')}
</section>
<section id="careers" class="careers" data-view="careers"><div class="wrap"><h1 class="vh">Try a job before you pick one</h1><p class="lead">Do a tiny piece of the real work, then say how it felt. No sign-up and no wrong answers.</p><p class="tb"><b class="tryn"></b><a href="#my-shortlist">My shortlist</a><a href="#college-plan">College plan</a></p>
<ol class="tg">${Y.tryouts.map(t=>`<li style="--c:${t.color}" data-try="${t.id}" data-m="${t.mins} min"><a href="#${t.id}">${portrait(t.job)}<b>${e(t.title)}</b><span>${e(J(t.job).title)}</span><i class="tv">${t.mins} min</i></a></li>`).join('')}</ol></div></section>
<section id="jobs" class="jobs" data-view="careers"><div class="wrap"><h2>Who does what</h2><p class="lead">${jobs.length} jobs behind the apps you use, in plain words. No coding needed to follow along.</p>
<div class="relay"><h3 class="eh">One small button, eight people</h3><p>MomoRush adds an “Order Again” button. Here is everyone’s part.</p><ol>${relay.map(([id,t])=>`<li style="--c:${jc(J(id))}"><a href="#${id}">${portrait(id)}<span><b>${e(J(id).title)}</b>${e(t)}</span></a></li>`).join('')}</ol><p class="small">In a small company, two or three people play all of these parts. Bigger ones split them up, and names differ from place to place.</p></div>
<div class="pick"><h3 class="eh">Which one might suit you?</h3><p>Tap up to three things you enjoy.</p><div class="chips">${fun.map(([k,t])=>`<button type="button" aria-pressed="false" data-k="${k}">${e(t)}</button>`).join('')}</div><p class="pr" aria-live="polite"></p></div>
<h3 class="eh">All ${jobs.length} jobs</h3>
${groups.map(g=>`<div class="jg" style="--c:${g.color}"><h4>${e(g.name)}</h4><p>${e(g.about)}</p><ol>${jobs.filter(j=>j.g===g.id).map(j=>`<li><a href="#${j.id}" data-fun="${j.fun.join(' ')}">${portrait(j.id)}<b>${e(j.title)}</b><span>${e(j.one)}</span></a></li>`).join('')}</ol></div>`).join('')}</div></section>
<section id="code" class="guides codes" data-view="make"><div class="wrap"><h2>AI can write the code. Can you check it?</h2><p class="lead">You do not need to out-type a machine. You need to understand what it made, and know where mistakes like to hide.</p>
<ol>${codePages.map(([id,t,s],i)=>`<li style="--c:${CC}"><a href="#${id}">${portrait(id)}<b>${i+1}. ${e(t)}</b><span>${e(s)}</span>${i==0?`<i class="gp" data-g="learn-code">${K.path.length} steps</i>`:''}</a></li>`).join('')}</ol>
<div class="why">${K.facts.map(([n,t,u,l])=>`<p><b>${e(n)}</b> ${e(t)} <a href="${u}" target="_blank" rel="noopener">${e(l)}</a></p>`).join('')}</div></div></section>
<section id="guides" class="guides" data-view="make"><div class="wrap"><h2>Now make something</h2><p class="lead">Six beginner guides that build on each other. By the end you have your own small MomoRush page, live on the internet. Tick the steps as you go.</p>
<ol>${guides.map((g,i)=>`<li style="--c:${g.color}"><a href="#${g.id}"><b>${i+1}. ${e(g.title)}</b><span>${e(g.short)}</span><i class="gp" data-g="${g.id}">${g.steps.length} steps</i></a></li>`).join('')}</ol></div></section>
<section id="decoder" class="decoder" data-view="learn"><div class="wrap"><h2>Meeting decoder</h2><p class="lead">Things people really say at work. Tap one to see what it means.</p>
${meeting.map(([q,a,ids])=>`<details><summary>“${e(q)}”</summary><p>${e(a)}</p><p class="rel">${ids.map(i=>`<a href="#${i}">${e(T(i).title)}</a>`).join('')}</p></details>`).join('')}</div></section>
<section id="toolbox" class="toolbox" data-view="make"><div class="wrap"><h2>Real things to poke at</h2><p class="lead">Start with these three, then there is one real thing to try for every topic below.</p><div class="tools">${Object.keys(tools).map(k=>toolCard(k).replace(/<\/p><\/div>$/,`<a href="#${tools[k].stop}">Stop: ${e(T(tools[k].stop).title)}</a></p></div>`)).join('')}</div>
<h3 class="eh">One for every topic</h3><ol class="ex">${lessons.map(row).join('')}</ol><button type="button" class="more exm" hidden>Show all ${lessons.length} examples</button></div></section>
<section id="words" class="gloss" data-view="words"><div class="wrap"><h2>Every word, plain English</h2><label for="find">Heard something confusing? Look it up.</label><input id="find" type="search" placeholder="Try “deploy” or “token”" autocomplete="off">
<p class="none" hidden>That word is not here yet. Try a shorter version of it.</p>
<dl>${gloss.map(([w,d,id])=>`<div><dt>${e(w)}</dt><dd>${e(d)} <a href="#${id}">${e(T(id).title)}</a></dd></div>`).join('')}</dl><button type="button" class="more wm" hidden>Show all ${gloss.length} words</button></div></section>
<footer><div class="wrap"><p>MomoRush is made up. The videos belong to their creators and open on YouTube. Your progress is saved on this device only.</p></div></footer>
</div>
${lessons.map(lessonHtml).join('')}${jobs.map(jobHtml).join('')}${Y.tryouts.map(tryHtml).join('')}${shortHtml()}${planHtml()}${codePages.map(codeHtml).join('')}${guides.map(guideHtml).join('')}
</main><script>window.ATTDATA=${JSON.stringify({views:Y.views,routes:Y.routes,extra:Y.extra,names:Object.fromEntries([...lessons.map(l=>[l.id,l.title]),...jobs.map(j=>[j.id,j.title]),...Y.tryouts.map(t=>[t.id,t.title]),...codePages.map(c=>[c[0],c[1]]),...guides.map(g=>[g.id,g.title]),['my-shortlist','My shortlist'],['college-plan','College plan'],['decoder','Meeting decoder']]),
tries:Y.tryouts.map(t=>({id:t.id,job:t.job,name:J(t.job).title,color:t.color,proof:t.proof,near:Y.near[t.job].map(x=>[x,J(x).title])})),
pages:[...lessons.map(l=>[l.title,l.one,l.id,'Topic']),...Y.tryouts.map(t=>[t.title,'Try being a '+J(t.job).title,t.id,'Game']),...jobs.map(j=>[j.title,j.also+'. '+j.one,j.id,'Job']),...codePages.map(c=>[c[1],c[2],c[0],'Coding']),...guides.map(g=>[g.title,g.short,g.id,'Guide']),['College plan','Internships, hackathons, projects and placements, year by year','college-plan','Career'],['My shortlist','The jobs you tried and liked','my-shortlist','Career'],['Meeting decoder','What people say at work, in plain words','decoder','Topic']],
starts:[['What is an API?','The word you will hear most','api','Topic'],['Try being a tester','Break an order form','try-tester','Game'],['How AI agents work','Turn by turn','agent-run','Topic'],['College plan','Year by year','college-plan','Career']]}).replace(/</g,'\\u003c')}</script><script>${fs.readFileSync('app.js','utf8')}</script><script>${fs.readFileSync('play.js','utf8')}</script></body></html>`;
fs.writeFileSync('after-the-tap.html',html);console.log((html.length/1024|0)+'KB',gloss.length+' words');
