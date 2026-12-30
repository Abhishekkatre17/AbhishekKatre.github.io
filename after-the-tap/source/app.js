(function(){
var D=document,R=D.documentElement,$=function(s,c){return (c||D).querySelector(s)},$$=function(s,c){return [].slice.call((c||D).querySelectorAll(s))};
var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
var done={};try{done=JSON.parse(localStorage.getItem('att-done')||'{}')||{}}catch(x){}
var pages=$$('.lesson').map(function(l){return l.id}),ids=$$('.lesson:not(.guide)').map(function(l){return l.id});
function paint(){
 var n=0;ids.forEach(function(i){var li=$('[data-stop="'+i+'"]');li.classList.toggle('isdone',!!done[i]);if(done[i])n++;
  var a=$('a',li),t=$('b',li).textContent;done[i]?a.setAttribute('aria-label',t+', done'):a.removeAttribute('aria-label')});
 $$('.line').forEach(function(s){s.classList.toggle('full',!$('li:not(.isdone)',s))});
 var p=$('.prog');p.hidden=!n;$('i',p).style.width=n/ids.length*100+'%';$('b',p).textContent=nx0(n);
 var nx=ids.filter(function(i){return !done[i]})[0],s=$('#start');
 if(n){s.textContent=nx?'Continue: '+$('#h-'+nx).textContent:'Ride it again';s.setAttribute('href','#'+(nx||ids[0]))}
}
function nx0(n){return n===ids.length?'Whole map done. Nice.':n+' of '+ids.length+' done'}
var V=window.ATTDATA,seenY={};
function go(id,push){
 if(push&&D.startViewTransition&&!calm&&!D.hidden){R.dataset.dir=pages.indexOf(id)>-1?'in':'out';D.startViewTransition(function(){move(id,push)})}else move(id,push)}
function move(id,push){
 var el=D.getElementById(id);if(!el){id='home';el=D.getElementById(id)}
 var les=pages.indexOf(id)>-1,was=R.classList.contains('reading'),v=les?R.dataset.view:id==='home'?'home':(el.closest('[data-view]')||{dataset:{view:'home'}}).dataset.view;
 $$('.lesson.show').forEach(function(l){l.classList.remove('show')});
 R.classList.toggle('reading',les);R.dataset.view=v;
 if(les){el.classList.add('show');v=el.matches('.tryp,#my-shortlist,#college-plan')||/^job-/.test(id)?'careers':el.matches('.guide')?'make':'learn'}
 $$('[data-v]').forEach(function(x){if(x.dataset.v===v&&x.tagName==='A')x.setAttribute('aria-current','page');else x.removeAttribute('aria-current')});
 if(push){try{history.pushState({id:id},'','#'+id)}catch(x){}}
 var first=!les&&id!=='home'&&$('.homeview>[data-view="'+v+'"]');
 if(les||id==='home'||el===first){R.style.scrollBehavior='auto';window.scrollTo(0,0);R.style.scrollBehavior='';if(les)el.focus({preventScroll:true})}
 else{R.style.scrollBehavior='auto';el.scrollIntoView();R.style.scrollBehavior=''}
 if(les){visited[id]=1;save('att-seen',visited)}
 route();ask();read();
}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(x){}}
function load(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(x){return d}}
var visited=load('att-seen',{}),my=load('att-route',null);
// personal route
function stops2(){return my?V.routes[my.want].concat(V.extra[my.who]):[]}
function route(){var s=stops2(),cur=$('.lesson.show'),i=cur?s.indexOf(cur.id):-1,bar=$('.rbar');bar.hidden=i<0;
 if(i>-1){$('.rn2',bar).textContent='Your route, '+(i+1)+' of '+s.length;$('.rp',bar).style.transform='scaleX('+(i+1)/s.length+')';var a=$('a',bar),n=s[i+1];a.textContent=n?'Next: '+V.names[n]:'Finish';a.setAttribute('href','#'+(n||'route'))
  var b=$('.done',cur);if(b){if(!b.dataset.t){b.dataset.t=b.textContent;b.dataset.n=b.dataset.next}b.textContent=n?'Got it, next: '+V.names[n]:'Got it, that was the last one';b.dataset.next=n||'route'}}
 else if(cur){var c=$('.done',cur);if(c&&c.dataset.t){c.textContent=c.dataset.t;c.dataset.next=c.dataset.n}}
 $('.rq').hidden=!!my;$('.myr').hidden=!my;if(!my)return;
 var nx=s.filter(function(x){return !visited[x]})[0];
 $('.myr ol').innerHTML=s.map(function(x,k){return '<li class="'+(visited[x]?'v':x===nx?'n':'')+'" style="--i:'+k+'"><a href="#'+x+'"><span></span>'+V.names[x]+'</a></li>'}).join('');
 var g=$('.rgo');g.textContent=nx?(s.some(function(x){return visited[x]})?'Keep going: ':'Start with: ')+V.names[nx]:'All done. Look around the map';g.setAttribute('href','#'+(nx||'map'))}
var pickR={};
$$('.rq .chips button').forEach(function(b){b.onclick=function(){var g=b.closest('.chips'),w=g.classList.contains('w1')?'who':'want';$$('button',g).forEach(function(x){x.setAttribute('aria-pressed',x===b)});pickR[w]=b.dataset.k;
 $('.q2').classList.toggle('on',!!pickR.who);if(pickR.who&&pickR.want){my=pickR;pickR={};save('att-route',my);route();var m=$('.myr');m.classList.add('fresh');var r=m.getBoundingClientRect();burst(r.left+r.width/2,r.top+60,26,170);$('.rgo').focus({preventScroll:true});if(r.top<60)m.scrollIntoView()}}});
$('.rch').onclick=function(){my=null;try{localStorage.removeItem('att-route')}catch(x){}$$('.rq .chips button').forEach(function(x){x.setAttribute('aria-pressed','false')});$('.q2').classList.remove('on');route();$('.w1 button').focus()};
// reading progress
function read(){var h=R.scrollHeight-innerHeight;$('.rd').style.transform='scaleX('+(R.classList.contains('reading')&&h>0?Math.min(1,scrollY/h):0)+')'}
addEventListener('scroll',read,{passive:true});
D.addEventListener('click',function(ev){
 var a=ev.target.closest('a[href^="#"]');
 if(a){ev.preventDefault();go(a.getAttribute('href').slice(1),true);return}
 var b=ev.target.closest('[data-done]');
 if(b){done[b.dataset.done]=1;try{localStorage.setItem('att-done',JSON.stringify(done))}catch(x){}paint();go(b.dataset.next,true);return}
 var o=ev.target.closest('.opts button');
 if(o){var q=o.closest('.quiz'),ok=o.dataset.i===q.dataset.a;
  $$('button',q).forEach(function(x){x.classList.remove('right','wrong')});
  $('[data-i="'+q.dataset.a+'"]',q).classList.add('right');if(!ok)o.classList.add('wrong');
  if(!ok){o.classList.remove('shake');void o.offsetWidth;o.classList.add('shake')}
  $('.ans span',q).textContent=ok?'Yes. ':'Not quite. ';$('.ans',q).classList.add('show')}
});
window.addEventListener('popstate',function(){go(location.hash.slice(1)||'home',false)});
// motion. Ideas from React Bits (letters that drop in, sparks on tap) and MotionSites (story moves as you scroll). Own code.
var h1=$('.hero h1'),txt=h1.textContent,k=0;
if(!calm){h1.setAttribute('aria-label',txt);h1.setAttribute('role','heading');h1.setAttribute('aria-level','1');h1.textContent='';
 txt.split(' ').forEach(function(w,j){if(j)h1.appendChild(D.createTextNode(' '));var o=D.createElement('span');o.className='wd';o.setAttribute('aria-hidden','true');
  w.split('').forEach(function(c){var s=D.createElement('span');s.className='ltr';s.style.setProperty('--i',k++);s.textContent=c;o.appendChild(s)});h1.appendChild(o)})}
function hop(el){if(calm)return;el.classList.remove('hop');void el.getBoundingClientRect();el.classList.add('hop')}
var cols=['#FFC629','#FF8FC7','#FF7A59','#6EC6FF','#5FD68B','#B79CFF'];
function burst(x,y,n,r){if(calm||!D.body.animate)return;for(var i=0;i<n;i++){var s=D.createElement('i');s.className='spark';s.style.left=x+'px';s.style.top=y+'px';s.style.background=cols[i%cols.length];D.body.appendChild(s);
  var t='rotate('+(360/n*i)+'deg) ',m=r*(i%2?1:.7);(function(s){s.animate([{transform:t+'translateY(-10px)',opacity:1},{transform:t+'translateY(-'+m+'px) scaleY(.2)',opacity:0}],{duration:560,easing:'cubic-bezier(.1,.7,.3,1)'}).onfinish=function(){s.remove()}})(s)}}
D.addEventListener('click',function(ev){var b=ev.target.closest('.btn,.opts button');if(!b)return;
 var r=b.getBoundingClientRect(),x=ev.clientX||r.left+r.width/2,y=ev.clientY||r.top+r.height/2;
 if(b.matches('.opts button')){if(b.dataset.i===b.closest('.quiz').dataset.a)burst(x,y,22,130)}else burst(x,y,12,64)},true);
// momo hops down the map as you scroll
var map=$('#map'),hopper=$('.hopper'),stops=$$('.line li'),cur=-1,tick=0;
function ride(){tick=0;if(R.classList.contains('reading'))return;var lim=innerHeight*.62,n=-1;
 stops.forEach(function(li,i){var on=$('.dot',li).getBoundingClientRect().top<lim;if(on){n=i;li.classList.add('lit')}});
 if(n<0){hopper.classList.remove('in');cur=-1;return}
 var r=stops[n].querySelector('a').getBoundingClientRect(),m=map.getBoundingClientRect(),wide=innerWidth>=1040;
 hopper.style.setProperty('--x',r.left-m.left+(wide?11:-9)+'px');hopper.style.setProperty('--y',r.top-m.top+(wide?-41:9)+'px');
 hopper.classList.add('in');if(n!==cur){cur=n;hop(hopper)}}
function ask(){if(!tick)tick=requestAnimationFrame(ride)}
addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);
// diagrams play when they come into view
var flows=$$('.flow');
if(!('IntersectionObserver' in window)||calm)flows.forEach(function(f){f.classList.add('run')});
else{var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('run');io.unobserve(x.target)}})},{threshold:.35});
 flows.forEach(function(f){io.observe(f);var b=D.createElement('button');b.type='button';b.className='again';b.textContent='Play it again';b.onclick=function(){f.classList.remove('run');void f.offsetWidth;f.classList.add('run')};f.parentNode.appendChild(b)})}
$$('.sb button').forEach(function(b){b.onclick=function(){var o=$('.strip ol');o.scrollBy({left:b.dataset.d*($('li',o).offsetWidth+18),behavior:calm?'auto':'smooth'})}});
// order demo
var d=$('.demo'),st=0,caps=$$('.cap p',d),lis=$$('.track li',d),btn=$('.go',d);
function show(){caps.forEach(function(c,i){c.classList.toggle('on',i===st)});
 var back=st===6;d.style.setProperty('--p',back||st===0?0:st-1);
 d.style.setProperty('--f',st?Math.min(st-1,4)/4:0);if(st)hop($('.rider'));
 lis.forEach(function(l,i){l.classList.toggle('on',st>i)});
 btn.textContent=st===0?'Order momos':st===5?'Send the reply back':back?'Order again':'Next stop'}
btn.addEventListener('click',function(){st=(st+1)%7;show()});show();
// guides: tick steps, copy code
var ticks={};try{ticks=JSON.parse(localStorage.getItem('att-steps')||'{}')||{}}catch(x){}
function gp(){$$('.gp').forEach(function(p){var b=$$('#'+p.dataset.g+' .steps input'),n=b.filter(function(x){return x.checked}).length;p.textContent=!n?b.length+' steps':n===b.length?'Done':n+' of '+b.length+' steps done'})}
$$('.steps input').forEach(function(x){x.checked=!!ticks[x.id];x.addEventListener('change',function(){ticks[x.id]=x.checked?1:0;try{localStorage.setItem('att-steps',JSON.stringify(ticks))}catch(y){}
 if(x.checked){var r=x.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,10,46)}gp()})});gp();
$$('.copy').forEach(function(b){b.onclick=function(){var t=b.nextElementSibling.textContent;function ok(y){b.textContent=y?'Copied':'Select the text to copy';setTimeout(function(){b.textContent='Copy'},1800)}
 function old(){var a=D.createElement('textarea');a.value=t;a.style.position='fixed';a.style.opacity=0;D.body.appendChild(a);a.select();var y=false;try{y=D.execCommand('copy')}catch(x){}a.remove();ok(y)}
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(function(){ok(true)},old);else old()}});
// next-word game
var nw=$('.nw');if(nw){var ns=$('.nws span',nw),n0=ns.textContent,rs=$$('.nwo',nw),ni=0;
 var nshow=function(){rs.forEach(function(r,i){r.hidden=i!==ni});$('.nwe',nw).hidden=ni<rs.length;$('u',nw).hidden=ni>=rs.length};nshow();
 nw.addEventListener('click',function(ev){var x=ev.target.closest('button');if(!x)return;
  if(x.className==='nwr'){ni=0;ns.textContent=n0}else{ns.textContent+=' '+x.dataset.w+rs[ni].dataset.pre;ni++}nshow();
  var f=ni<rs.length?$('button',rs[ni]):$('.nwr',nw);f.focus({preventScroll:true})})}
// agent run
var tr=$('.trace');if(tr){var tl=$$('li',tr),tn=$('.tn',tr),ti=1;
 var tshow=function(){tl.forEach(function(l,i){l.hidden=i>=ti});tn.textContent=ti<tl.length?'Next turn':'Run it again'};tshow();
 $('ol',tr).setAttribute('aria-live','polite');tn.onclick=function(){ti=ti<tl.length?ti+1:1;tshow()}}
// spot the slip, one card at a time
var gm=$('.game');if(gm){var gq=$$('.quiz',gm),gn=$('.gn',gm),gi=0,gs=function(){gq.forEach(function(q,i){q.hidden=i!==gi});gn.textContent=gi<gq.length-1?'Next one':'Play again'};gs();
 gn.onclick=function(){gi=(gi+1)%gq.length;if(!gi)gq.forEach(function(q){$('.ans',q).classList.remove('show');$$('button',q).forEach(function(x){x.classList.remove('right','wrong')})});gs();gm.scrollIntoView()}}
$('.ct').onclick=function(){$$('#check-ai .steps input').forEach(function(x){if(x.checked){x.checked=false;x.dispatchEvent(new Event('change'))}})};
// job picker
var chips=$$('#jobs .chips button'),jl=$$('.jg a'),pr=$('.pr');
chips.forEach(function(c){c.onclick=function(){var on=c.getAttribute('aria-pressed')==='true',sel=chips.filter(function(x){return x.getAttribute('aria-pressed')==='true'});
 if(!on&&sel.length>2)sel[0].setAttribute('aria-pressed','false');c.setAttribute('aria-pressed',on?'false':'true');
 sel=chips.filter(function(x){return x.getAttribute('aria-pressed')==='true'}).map(function(x){return x.dataset.k});
 pr.textContent='';if(!sel.length)return;
 var best=jl.map(function(l,i){var f=l.dataset.fun.split(' '),s=0;sel.forEach(function(k){var p=f.indexOf(k);if(p>-1)s+=p?2:3});return {l:l,s:s,i:i}}).filter(function(x){return x.s}).sort(function(p,q){return q.s-p.s||p.i-q.i}).slice(0,3);
 pr.appendChild(D.createTextNode('Start by reading about: '));
 best.forEach(function(x){var n=D.createElement('a');n.href=x.l.getAttribute('href');n.textContent=$('b',x.l).textContent;pr.appendChild(n)});
 pr.appendChild(D.createTextNode('A nudge, not a verdict. Most people try a few.'))}});
var ex=$$('.ex li'),exm=$('.exm');ex.forEach(function(l,i){l.hidden=i>5});exm.hidden=false;exm.onclick=function(){ex.forEach(function(l){l.hidden=false});exm.hidden=true};
// words
var rows=$$('.gloss dl div'),f=$('#find'),more=$('.wm'),none=$('.none'),all=false,few=18;
function filt(){var v=f.value.trim().toLowerCase(),n=0;
 var hit=rows.map(function(r){return !v||r.textContent.toLowerCase().indexOf(v)>-1});
 rows.forEach(function(r,i){var h=hit[i]&&(v||all||n<few);if(h)n++;r.hidden=!h});
 none.hidden=n>0;more.hidden=!!v||all}
f.addEventListener('input',filt);more.addEventListener('click',function(){all=true;filt()});filt();
window.ATT={burst:burst,calm:calm,route:route,go:go};
paint();var h=location.hash.slice(1);go(h||'home',false);
})();
