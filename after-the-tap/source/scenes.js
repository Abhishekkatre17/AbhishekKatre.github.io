// Hand-drawn SVG scenes, 480 x 280, floor at y=232. Colour --c comes from the line.
const K='#2A0E3F',W='#fff',PK='#FF8FC7',OR='#FF7A59',YE='#FFC629',BL='#6EC6FF',GR='#5FD68B',LI='#B79CFF',BR='#C98B4E';
const S=[['#F2C39B','#2A0E3F'],['#C68A5E','#2A0E3F'],['#8A5636','#160620'],['#E0A878','#6B3A1E']];
const o=(w=4)=>`stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const R=(x,y,w,h,f=W,r=6,sw=4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${o(sw)}/>`;
const P=(d,f='none',sw=4)=>`<path d="${d}" fill="${f}" ${o(sw)}/>`;
const C=(x,y,r,f=W,sw=4)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${o(sw)}/>`;
const T=(x,y,t,s=16,f=K,a='middle')=>`<text x="${x}" y="${y}" font-size="${s}" fill="${f}" text-anchor="${a}">${t}</text>`;
const G=(x,y,s,b,flip)=>`<g transform="translate(${x} ${y}) scale(${flip?-s:s} ${s})">${b}</g>`;
const wid=(t,s=17)=>[...t].reduce((n,c)=>n+(/[iljt.,!’:]/.test(c)?.36:/[mwMW]/.test(c)?.92:/[A-Z]/.test(c)?.72:.58),0)*s;
// tag = tech word, dark pill. say = speech bubble, white.
const tag=(x,y,t)=>{const w=wid(t)+22;x=Math.max(w/2+6,Math.min(474-w/2,x));return `<rect x="${x-w/2}" y="${y-15}" width="${w}" height="30" rx="15" fill="${K}"/>`+T(x,y+6,t,17,W)};
const say=(x,y,t,tx,ty)=>{const w=wid(t,16)+24;x=Math.max(w/2+7,Math.min(473-w/2,x));return `<path d="M${x-7} ${y+13} L${tx} ${ty} L${x+9} ${y+13}" fill="#fff" ${o(3.5)}/><rect x="${x-w/2}" y="${y-17}" width="${w}" height="34" rx="12" fill="#fff" ${o(3.5)}/><path d="M${x-5} ${y+14}h12" stroke="#fff" stroke-width="6"/>`+T(x,y+6,t,16)};
const face=(y,m,d=0)=>`<g class="eye" style="--b:${d}s"><circle cx="-7" cy="${y}" r="2.6" fill="${K}"/><circle cx="7" cy="${y}" r="2.6" fill="${K}"/></g>`+(m==='o'?`<circle cx="0" cy="${y+9}" r="3.5" fill="${K}"/>`:m==='sad'?P(`M-5 ${y+11}q5 -5 10 0`,'none',3):P(`M-6 ${y+7}q6 6 12 0`,'none',3));
const arm=(x,ex,ey,sh)=>`<path d="M${x} -64L${ex} ${ey}" stroke="${K}" stroke-width="15" stroke-linecap="round"/><path d="M${x} -64L${ex} ${ey}" stroke="${sh}" stroke-width="7.500" stroke-linecap="round"/>`;
// person: feet at 0,0, about 125 tall
const man=(x,y,p={})=>{const [sk,ha]=S[p.k||0],sh=p.c||PK;const long=p.long;return G(x,y,p.s||1,
 (long?`<path d="M-24 -100C-26 -132 26 -132 24 -100L27 -72H-27Z" fill="${ha}" ${o()}/>`:'')+
 (p.sit?'':P('M-9 -28V-2M9 -28V-2','none',11)+`<path d="M-9 -28V-4M9 -28V-4" stroke="${p.leg||'#7A5C99'}" stroke-width="4"/>`)+
 `<path d="M-23 -26V-62Q-23 -78 0 -78T23 -62V-26Z" fill="${sh}" ${o()}/>`+(p.chef?P('M-11 -76V-26M11 -76V-26M-11 -52H11','none',3):'')+
 C(0,-98,20,sk)+(long?`<path d="M-20 -101C-18 -122 18 -122 20 -101C8 -104 0 -108 -4 -113C-8 -106 -14 -103 -20 -101Z" fill="${ha}"/>`:p.chef?'':`<path d="M-21 -100C-22 -126 22 -126 21 -100C12 -104 4 -110 -2 -112C-8 -106 -14 -104 -21 -100Z" fill="${ha}" ${o(3)}/>`)+
 (p.chef?`<path d="M-17 -111V-123C-34 -128 -24 -148 -11 -142C-6 -154 9 -152 11 -142C26 -147 32 -128 17 -123V-111Z" fill="#fff" ${o()}/>`:'')+
 (p.cap?`<path d="M-21 -106C-20 -126 20 -126 21 -106H32" fill="${p.cap}" ${o()}/>`:'')+
 face(-97,p.m,-(x*7%50)/10)+(p.L?arm(-19,p.L[0],p.L[1],sh):'')+(p.R?arm(19,p.R[0],p.R[1],sh):''),p.flip)};
const bot=(x,y,p={})=>G(x,y,p.s||1,P('M0 -122V-134')+C(0,-138,5,YE)+P('M-10 -20V-3M10 -20V-3','none',9)+R(-26,-72,52,52,W,12)+C(0,-46,8,LI)+R(-30,-122,60,46,LI,14)+R(-21,-112,42,27,K,8,0)+
 `<g class="eye" style="--b:-${(x*3%40)/10}s"><circle cx="-9" cy="-101" r="3.600" fill="#fff"/><circle cx="9" cy="-101" r="3.600" fill="#fff"/></g><path d="M-7 -93q7 5 14 0" stroke="#fff" stroke-width="2.500" fill="none" stroke-linecap="round"/>`+(p.L?arm(-26,p.L[0],p.L[1],W):'')+(p.R?arm(26,p.R[0],p.R[1],W):''),p.flip);
const dump=(x,y,s=1)=>G(x,y,s,`<path d="M0 -20C6 -17 18 -9 17 -2Q16 2 0 2T-17 -2C-18 -9 -6 -17 0 -20Z" fill="#fff" ${o(3)}/><path d="M0 -19L-6 -11M0 -19V-10M0 -19L6 -11" ${o(2)}/>`);
const plate=(x,y,s=1)=>G(x,y,s,dump(-15,-3,.8)+dump(15,-3,.8)+dump(0,-9,.8)+`<path d="M-36 -2H36Q30 8 0 8T-36 -2Z" fill="${BL}" ${o(3.5)}/>`);
const steam=(x,y)=>`<g class="steam">${P(`M${x-10} ${y}q-7 -9 0 -17t0 -17M${x+8} ${y}q-7 -9 0 -17t0 -17`,'none',3.5)}</g>`;
const pot=(x,y)=>steam(x,y-60)+R(x-30,y-24,60,24,BR,5)+R(x-30,y-46,60,22,'#E3B27A',5)+P(`M${x-28} ${y-46}Q${x} ${y-64} ${x+28} ${y-46}Z`,'#E3B27A');
const counter=(x,y,w,f='var(--c)')=>R(x,y+10,w,232-y-10,f,3)+R(x-8,y,w+16,13,W,5);
const shop=(x,y,w,h,name,f=OR)=>{const n=5,u=w/n;return R(x,y,w,h,W,4)+[...Array(n)].map((_,i)=>`<path d="M${x+i*u} ${y}h${u}v18a${u/2} ${u/2} 0 0 1 ${-u} 0z" fill="${i%2?W:f}" ${o(3.5)}/>`).join('')+(name?R(x+w/2-wid(name,16)/2-10,y-30,wid(name,16)+20,28,YE,6)+T(x+w/2,y-10,name,16):'')};
const phone=(x,y,s=1)=>G(x,y,s,R(-11,-19,22,38,K,5,0)+`<rect x="-8" y="-15" width="16" height="27" rx="2" fill="${BL}"/>`);
const page=(x,y,w,h,n=3,f=W)=>R(x,y,w,h,f,4,3.5)+P([...Array(n)].map((_,i)=>`M${x+9} ${y+14+i*12}H${x+w-(i%2?20:9)}`).join(''),'none',3);
const tick=(x,y,c='#14703A')=>`<path d="M${x-7} ${y}l5 6 10 -13" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
const arrow=(x1,y1,x2,y2,d)=>{const a=Math.atan2(y2-y1,x2-x1),q=t=>`${(x2-13*Math.cos(a+t)).toFixed(1)} ${(y2-13*Math.sin(a+t)).toFixed(1)}`;return `<path d="M${x1} ${y1}L${x2} ${y2}" ${o(4)} ${d?'stroke-dasharray="2 10"':''}/>`+P(`M${q(.55)}L${x2} ${y2}L${q(-.55)}`)};
const books=(x,y,n,h=34)=>[...Array(n)].map((_,i)=>R(x+i*15,y-h+(i%3)*4,15,h-(i%3)*4,[OR,BL,YE,GR,PK][i%5],2,3)).join('');
const scooter=(x,y,cargo)=>G(x,y,1,C(-30,-10,11,W)+C(32,-10,11,W)+P('M-42 -22H4L14 -38L24 -16','none',8)+P('M14 -38L10 -58H20','none',5)+R(-48,-60,34,34,YE,5)+dump(-31,-36,.75));
const lamp=x=>P(`M${x} 0V34`)+`<path d="M${x-22} 54Q${x-20} 34 ${x} 34T${x+22} 54Z" fill="${YE}" ${o()}/>`;
const night='';

const scenes={
internet:['Riya taps on her sofa while a scooter carries her order along the road to the MomoRush kitchen',
 R(14,150,104,82,PK,16)+R(6,176,24,56,PK,10)+R(104,176,24,56,PK,10)+man(66,224,{k:1,c:BL,long:1,R:[34,-58]})+phone(104,164)+
 P('M136 226H344','none',22)+`<path d="M146 226H338" stroke="#fff" stroke-width="4" stroke-dasharray="14 12"/>`+scooter(236,216)+
 shop(346,122,120,110,'MomoRush')+R(388,172,36,60,BL,3)+tag(66,72,'Your phone')+tag(236,122,'The internet')+tag(406,60,'Their computer')],
'client-server':['A customer at a table asks for the menu and a waiter brings it',
 lamp(240)+man(92,226,{k:0,c:YE,long:1,L:[-34,-108],sit:0})+R(116,176,96,12,W,5)+P('M164 188V230')+plate(164,172,.8)+
 man(372,232,{k:2,c:W,cap:OR,L:[-52,-76]})+page(284,132,40,54)+say(126,62,'Menu, please!',104,104)+say(340,62,'Here you go',362,100)+tag(92,256,'Client')+tag(372,256,'Server')],
url:['Someone looks up MomoRush in a big address book, then walks to the shop',
 man(58,232,{k:3,c:GR,R:[38,-66]})+phone(98,164)+R(156,106,120,104,YE,4)+P('M216 106V210')+T(186,134,'mithai',14)+T(186,156,'momo',14)+T(186,178,'Rush',14)+T(246,134,'Lane 3',14)+T(246,167,'Lane 9',14)+R(160,140,112,44,'none',8,3.5)+P('M176 210V232M256 210V232')+
 arrow(286,158,330,158)+shop(346,122,120,110,'MomoRush')+R(388,172,36,60,BL,3)+tag(58,82,'Browser')+tag(216,82,'DNS')+tag(406,60,'Website')],
frontend:['The dining area, with tables, lamps, a menu board and a bell on the counter',
 lamp(60)+lamp(250)+R(110,46,104,82,K,6)+T(162,72,'MENU',16,YE)+T(162,94,'Steamed ₹120',13,W)+T(162,114,'Fried ₹140',13,W)+
 R(34,178,116,12,W,5)+P('M92 190V232')+plate(92,174)+man(244,232,{k:1,c:BL,long:1,R:[36,-74]})+counter(300,156,160)+
 P('M326 154Q326 134 344 134T362 154Z',YE)+C(344,131,4,YE,3)+P('M314 128l-8 -8M374 128l8 -8M344 118v-11','none',3.5)+
 tag(92,210,'HTML: tables')+tag(390,62,'CSS: lamps, paint')+tag(372,200,'JavaScript: bell')],
apps:['One kitchen serves two doors, one for iPhone and one for Android',
 R(14,104,104,128,BL,6)+R(34,140,64,92,W,4)+C(86,188,4,K,0)+R(362,104,104,128,GR,6)+R(382,140,64,92,W,4)+C(394,188,4,K,0)+
 man(240,196,{chef:1,k:2,c:W,L:[-62,-74],R:[62,-74]})+plate(170,116,.7)+plate(310,116,.7)+counter(168,170,144)+arrow(146,122,124,146)+arrow(334,122,356,146)+
 tag(66,124,'iPhone')+tag(414,124,'Android')+tag(240,208,'One codebase')],
backend:['A chef steams momos next to a checklist of rules',
 R(28,44,142,120,W,6)+T(99,70,'Before cooking',15)+tick(48,93)+T(62,98,'Shop open',15,K,'start')+tick(48,118)+T(62,123,'In stock',15,K,'start')+tick(48,143)+T(62,148,'Coupon real',15,K,'start')+
 man(250,226,{chef:1,k:1,c:W,R:[58,-56]})+counter(196,186,262)+pot(338,186)+pot(414,186)+tag(99,190,'Business logic')+tag(320,214,'Backend')],
api:['A customer orders through a counter window; the kitchen is behind the wall',
 `<rect x="262" y="0" width="218" height="232" fill="#fff" opacity=".55"/>`+man(64,232,{k:1,c:BL,long:1,R:[52,-70]})+page(108,142,34,40,2,YE)+
 R(176,40,92,192,OR,4)+R(188,86,68,66,W,4)+man(222,197,{k:3,c:W,cap:YE,s:.72})+R(176,156,92,76,OR,4)+R(168,150,108,14,W,5)+T(222,70,'ORDERS',15)+
 man(372,226,{chef:1,k:2,c:W,L:[-46,-60]})+counter(306,186,156)+pot(420,186)+say(72,50,'1 plate, steamed',72,98)+tag(64,256,'App')+tag(222,200,'API')+tag(384,214,'Backend')],
security:['A guard checks an ID card at the door while the kitchen door stays locked',
 man(72,232,{k:1,c:PK,long:1,R:[48,-72]})+R(108,146,42,28,W,4)+C(120,158,5,PK,2.5)+P('M130 154h12M130 163h9','none',3)+man(202,232,{k:2,c:K,cap:BL,L:[-34,-74],R:[34,-40]})+
 R(262,96,82,136,GR,4)+C(276,168,4,K,0)+T(303,130,'Dining',16)+R(372,96,90,136,OR,4)+T(417,130,'Kitchen',16)+R(402,166,30,26,YE,5)+P('M408 166v-8a9 9 0 0 1 18 0v8')+
 say(196,62,'ID, please',204,104)+tag(136,256,'Authentication')+tag(362,256,'Authorization')+tick(303,152)],
database:['A clerk writes order 482 in a giant order book beside shelves of older books',
 R(16,60,112,10,W,3)+books(24,60,6)+R(16,122,112,10,W,3)+books(24,122,6)+R(16,184,112,10,W,3)+books(24,184,6)+
 man(186,232,{k:3,c:GR,R:[52,-72]})+`<path d="M244 72Q296 56 348 74Q400 56 452 72V206Q400 192 348 208Q296 192 244 206Z" fill="#fff" ${o()}/>`+P('M348 74V208')+
 T(258,104,'481',15,K,'start')+T(296,104,'Dev',15,K,'start')+`<rect x="252" y="114" width="90" height="26" rx="5" fill="var(--c)"/>`+T(258,133,'482',15,K,'start')+T(296,133,'Riya',15,K,'start')+T(258,163,'483',15,K,'start')+T(296,163,'Omar',15,K,'start')+
 T(362,104,'2 fried',15,K,'start')+T(362,133,'1 steam',15,K,'start')+T(362,163,'4 mixed',15,K,'start')+tag(400,232,'One row = one order')+tag(72,214,'Database')+tag(348,42,'Table')],
cache:['Ready menus sit on the counter so nobody walks to the far storeroom',
 man(60,232,{k:0,c:YE,R:[46,-70]})+page(102,132,36,46,3)+counter(134,176,118)+[0,1,2,3].map(i=>R(166,166-i*9,62,10,W,2,3)).join('')+
 `<path d="M262 206H352" ${o()} stroke-dasharray="2 11"/>`+R(366,74,100,158,W,4)+books(376,122,5,30)+P('M366 124H466M366 176H466')+books(376,174,5,30)+
 T(308,186,'long walk',15)+tag(196,112,'Cache')+tag(416,54,'Database')+say(76,62,'That was quick!',66,104)],
git:['Two cooks each try changes on their own copy of the main recipe',
 R(186,30,108,92,YE,6)+T(240,56,'Momo recipe',14)+P('M202 72H278M202 88H278M202 104H252','none',3)+
 arrow(182,92,134,126)+arrow(298,92,346,126)+man(52,232,{chef:1,k:1,c:PK,R:[46,-62]})+page(94,134,64,66,2,PK)+T(126,190,'+ chilli',14)+
 man(428,232,{chef:1,k:2,c:BL,L:[-46,-62]})+page(322,134,64,66,2,BL)+T(354,190,'+ cheese',13)+arrow(166,186,214,148,1)+arrow(314,186,266,148,1)+tag(240,14+4,'Main')+T(240,186,'merge',16)+tag(126,220,'Branch')+tag(354,220,'Branch')],
github:['A cook pins a new recipe on the shared board and a teammate checks it',
 R(112,38,256,142,BR,6)+R(122,48,236,122,'#F0D3A8',3)+page(134,64,52,60,3)+page(198,60,52,60,3)+R(266,60,78,92,YE,4)+P('M278 76H332M278 90H320','none',3)+T(305,116,'+ chilli',15)+C(305,60,4,OR,2.500)+
 man(58,232,{chef:1,k:1,c:PK,R:[42,-86]})+man(420,232,{chef:1,k:2,c:BL,L:[-46,-92]})+C(362,136,15,'#ffffffaa')+P('M371 147L379 158','none',6)+tag(180,148,'Repo')+tag(305,172,'Pull request')+say(424,22,'Looks good!',420,76)+tag(66,72,'You')],
shipping:['A dish moves along a belt past a taste test and a practice table to real customers',
 R(12,176,456,18,W,9)+[36,96,156,216,276,336,396,446].map(x=>C(x,206,9,'var(--c)')).join('')+plate(62,166,.7)+plate(200,166,.7)+plate(336,166,.7)+
 R(110,78,60,96,BL,6)+tick(140,122)+man(258,174,{chef:1,k:3,c:W,s:.72,L:[-34,-40]})+man(410,174,{k:1,c:PK,long:1,s:.72,L:[-34,-42]})+man(452,174,{k:2,c:GR,s:.72})+
 tag(140,56,'Tests')+tag(262,40,'Staging')+tag(410,56,'Production')+T(262,248,'cooks only',15)+T(410,248,'real customers',15)+T(140,248,'robot check',15)],
cloud:['A landlord rents out kitchens in one huge building, and MomoRush uses one of them',
 `<path d="M30 238C-4 232 6 196 34 200C36 178 70 178 76 196H410C420 176 456 184 452 206C480 206 478 240 450 238Z" fill="#fff" ${o()}/>`+R(118,54,262,150,'#D9CBE6',6)+
 [0,1,2,3].map(i=>[0,1].map(j=>R(132+i*61,68+j*66,50,52,i===3&&j===0?YE:W,4,3.5)+(i===3&&j===0?dump(340,108,.9):P(`M${142+i*61} ${84+j*66}h30M${142+i*61} ${98+j*66}h30`,'none',3))).join('')).join('')+
 man(66,232,{k:2,c:GR,R:[34,-84]})+C(106,142,8,YE,3.500)+P('M112 148l12 12m-5 -5l5 -5','none',4)+tag(249,34,'Data centre')+tag(330,222,'Cloud')+arrow(430,96,374,96)+T(430,82,'MomoRush',15)+T(66,84,'landlord',15)],
containers:['A whole mini kitchen packed inside a box, and a manager watching over many boxes',
 R(20,84,196,148,BR,6)+R(34,98,168,120,'#F0D3A8',4)+counter(50,178,64)+`<rect x="34" y="214" width="168" height="4" fill="${K}"/>`+pot(82,178)+man(158,216,{chef:1,k:1,c:W,s:.66})+
 [0,1,2].map(i=>R(266+i*52,184,46,46,[YE,GR,PK][i],4)+dump(289+i*52,218,.8)).join('')+[0,1].map(i=>R(292+i*52,134,46,46,[BL,YE][i],4)+dump(315+i*52,168,.8)).join('')+
 man(444,232,{k:3,c:BL,L:[-40,-84]})+tag(118,60,'Container')+tag(356,60,'Kubernetes')+T(356,92,'keeps every box running',15)],
'system-design':['A plan of the restaurant on the wall, showing door, counter, kitchen and order book',
 R(110,34,346,164,'#3B5BA9',6)+[[128,'Door',PK],[212,'Counter',OR],[296,'Kitchen',GR],[380,'Book',BL]].map(([x,t,f],i)=>R(x,86,62,50,f,6)+T(x+31,117,t,t.length>5?13.500:16)+(i<3?`<path d="M${x+64} 111h16m-6 -6l6 6l-6 6" stroke="#fff" stroke-width="3.500" fill="none" stroke-linecap="round"/>`:'')).join('')+
 T(283,66,'What if everyone comes at once?',16,W)+T(159,162,'app',15,W)+T(243,162,'API',15,W)+T(327,162,'backend',15,W)+T(411,162,'database',15,W)+man(62,232,{chef:1,k:2,c:W,R:[52,-88]})+tag(283,222,'Architecture')],
scaling:['A host at the door sends a long queue to the shortest of three counters',
 [0,1,2].map(i=>counter(336,62+i*0+0,0)&&'').join('')+[[340,OR],[388,YE],[436,GR]].map(([x,f],i)=>man(x,176,{chef:1,k:i,c:W,s:.62})+R(x-20,168,40,64,f,3)+T(x,206,i+1,20)).join('')+
 [18,62,106,150].map((x,i)=>man(x,232,{k:i,c:[PK,BL,GR,OR][i],long:i%2,s:.8})).join('')+man(222,232,{k:2,c:K,cap:YE,R:[50,-78]})+arrow(284,158,316,158)+say(236,62,'Counter 3 is free!',226,102)+tag(222,256,'Load balancer')+tag(390,62,'Servers')+tag(78,106,'Traffic')],
microservices:['Three separate stalls each do one job, with order tickets hanging on a rail above',
 P('M20 44H460','none',5)+[60,104,148,192].map((x,i)=>R(x,46,30,36,[YE,PK,BL,GR][i],3,3)+P(`M${x+7} 60h16M${x+7} 70h10`,'none',2.500)).join('')+
 [[20,'Orders',OR,0],[136,'Payments',GR,1],[252,'Delivery',BL,2]].map(([x,t,f,k])=>shop(x,122,96,110,'',f)+man(x+48,232,{k,c:f,s:.6,chef:1})+R(x+4,196,88,36,YE,4)+T(x+48,220,t,16)).join('')+
 `<g opacity=".75">${shop(368,122,96,110,'','#BBB')}${R(372,196,88,36,W,4)}${T(416,220,'Ratings',16)}${T(416,176,'closed',16)}</g>`+tag(290,64,'Queue')+T(416,100,'others still open',14)],
llm:['A robot waiter who has read a wall of books answers a customer',
 R(284,36,180,10,W,3)+books(290,96,11,40)+R(284,96,180,10,W,3)+books(290,156,11,40)+R(284,156,180,10,W,3)+bot(250,232,{L:[-46,-50]})+man(74,232,{k:1,c:YE,long:1})+
 say(92,28,'Spicy, no garlic?',80,104)+say(186,76,'Try chilli momos',232,108)+tag(92,256,'Prompt')+tag(250,256,'LLM')+T(376,190,'learned from lots of text',14)],
agents:['A robot finds one shop closed, crosses it off and goes to the next',
 shop(20,112,112,120,'','#BBB')+R(36,166,80,30,W,4)+T(76,187,'CLOSED',15)+shop(352,112,112,120,'',GR)+R(368,166,80,30,YE,4)+T(408,187,'OPEN',15)+
 bot(236,232,{L:[-44,-68],R:[46,-60]})+R(156,136,44,54,W,4)+P('M164 150h10M164 164h10M164 178h10','none',4)+tick(188,152)+tick(188,166)+arrow(290,206,340,206)+arrow(178,212,146,212,1)+
 say(236,46,'Closed. Next one!',236,92)+tag(236,256,'Agent')+tag(76,88,'Check')+tag(408,88,'Act again')],
mcp:['A robot plugs one standard plug into a socket on the MomoRush counter',
 bot(80,232,{R:[54,-62]})+`<path d="M134 170C166 206 176 150 206 164" ${o(7)} fill="none"/>`+R(204,146,34,36,YE,6)+P('M238 156h14M238 172h14','none',5)+
 R(268,112,58,104,W,6)+`<circle cx="284" cy="156" r="4" fill="${K}"/><circle cx="284" cy="172" r="4" fill="${K}"/>`+shop(330,84,136,148,'MomoRush')+R(346,136,104,34,W,4)+T(398,159,'Menu',16)+R(346,180,104,34,W,4)+T(398,203,'Orders',16)+
 tag(80,72,'AI app')+tag(218,118,'MCP')+tag(270,242,'MCP server')],
rag:['A robot opens the policy file before answering a refund question',
 man(62,232,{k:2,c:PK})+R(356,84,106,148,BL,5)+[0,1,2].map(i=>R(366,96+i*45,86,36,W,4,3.500)+C(409,114+i*45,4,K,0)).join('')+bot(236,232,{R:[50,-66]})+page(284,120,56,68,4,YE)+
 say(86,28,'Can I get a refund?',66,104)+say(196,74,'Page 4 says yes',226,106)+tag(410,62,'Your documents')+tag(312,210,'Found page')+tag(236,256,'LLM')],
training:['A chef teaches a robot by showing examples of good replies on a board',
 R(126,34,212,124,'#2F6B52',6)+T(232,60,'Good replies',16,YE)+T(140,88,'“Momos on the way!”',15,W,'start')+T(140,112,'“Extra chutney? Done.”',15,W,'start')+T(140,136,'“Sorry! Fixing it now.”',15,W,'start')+
 man(94,232,{chef:1,k:1,c:W,R:[34,-88]})+bot(408,232,{L:[-40,-52]})+R(300,184,94,12,W,4)+P('M312 196V230M382 196V230')+page(322,166,40,18,1)+tag(214,184,'Your examples')+tag(408,72,'Base model')+tag(94,256,'Fine-tuning')],
'how-llms':['A robot waiter reads half a sentence and weighs up which word comes next',
 man(60,232,{k:1,c:YE,long:1,R:[36,-60]})+say(112,30,'One plate of steamed…',64,104)+bot(196,232,{R:[48,-66]})+R(268,70,196,126,W,6)+
 [['momos',116,GR,96],['rice',50,YE,126],['corn',28,OR,156],['shoes',5,PK,186]].map(([t,w,c,y])=>T(328,y-3,t,16,K,'end')+R(338,y-17,w,16,c,3,3)).join('')+tag(366,62,'Next word?')+tag(196,256,'LLM')],
'model-school':['A robot reads a tower of books, then a chef tastes its cooking and gives a thumbs up',
 books(18,232,7,60)+books(26,172,6,52)+bot(180,232,{L:[-46,-52]})+P('M236 40V226','none',4)+bot(300,232,{R:[42,-52]})+plate(362,178,.9)+man(424,232,{chef:1,k:2,c:W,L:[-38,-70]})+say(396,42,'This one is better',420,72)+
 tag(110,256,'1. Read a lot')+tag(360,256,'2. Get feedback')],
'context':['A robot waiter with a tray holding house rules, the chat so far, and a new message',
 bot(74,232,{R:[60,-52]})+R(126,176,330,14,OR,5)+P('M160 190V232M422 190V232')+page(140,104,68,70,4,YE)+page(222,86,68,88,6,W)+page(304,118,60,56,3,BL)+page(378,132,64,42,2,PK)+
 tag(172,76,'House rules')+tag(292,54,'Chat so far')+tag(334,220,'Context window')+tag(412,97,'Your message')+tag(74,256,'Model')],
'agent-run':['A robot writes a slip, a runner carries it to a shop and brings the answer back',
 bot(76,232,{R:[50,-58]})+page(118,146,38,40,2,YE)+man(262,226,{k:0,c:GR,cap:OR,L:[-46,-60],R:[46,-60]})+arrow(164,140,212,140)+arrow(212,206,150,206)+shop(352,112,112,120,'Shop 12',PK)+R(384,172,48,60,BL,3)+arrow(312,158,344,158)+
 say(110,34,'Is Shop 12 open?',80,86)+say(286,66,'Yes, till 9!',264,100)+tag(76,256,'Model')+tag(262,256,'Program')+tag(408,256,'Tool')],
'ai-system':['A robot works between two checkpoints, with an order book behind it',
 man(40,232,{k:1,c:BL,long:1,s:.9,R:[32,-60]})+[116,356].map(x=>R(x,112,16,120,OR,3)+R(x-12,96,40,26,YE,5)+tick(x+8,110)).join('')+bot(240,232,{L:[-48,-62],R:[48,-62]})+page(162,142,36,34,2)+page(286,142,36,34,2,GR)+
 arrow(76,190,108,190)+arrow(376,190,408,190)+man(442,232,{k:3,c:PK,s:.9})+R(196,28,88,40,W,4)+T(240,54,'Order 482',15)+P('M240 68V84','none',4)+tag(116,76,'Check in')+tag(364,76,'Check out')+tag(240,256,'Model')+tag(442,256,'Human help')]
};
const art=require('./jobs-art.js')({R,P,C,T,man,bot,plate,pot,page,tick,phone,dump,arrow,K,W,PK,OR,YE,BL,GR,LI,BR,o});
exports.portrait=id=>{if(!art[id])throw Error('art '+id);return `<svg class="scene pt" viewBox="0 0 240 170" aria-hidden="true"><rect width="240" height="150" class="wall"/><rect y="150" width="240" height="20" class="floor"/><path d="M0 150H240" ${o()}/>${art[id]}</svg>`};
exports.scene=id=>{const s=scenes[id];if(!s)throw Error('scene '+id);return `<svg class="scene" viewBox="0 0 480 280" role="img" aria-label="${s[0]}"><rect width="480" height="232" class="wall"/><rect y="232" width="480" height="48" class="floor"/><path d="M0 232H480" ${o()}/>${s[1]}</svg>`};
exports.strip=[
 ['internet','Riya is hungry','She is on her sofa and taps Order. Her tap speeds down a road called the internet, all the way to MomoRush.'],
 ['frontend','She walks in','The tables, the lamps, the little bell. Everything she can see and touch is the frontend.'],
 ['api','She orders at the counter','She cannot walk into the kitchen. She asks at the window, using the menu. That window is the API.'],
 ['backend','The kitchen gets busy','The chef checks the rules first. Open? In stock? Real coupon? Then the cooking starts. This is the backend.'],
 ['database','It gets written down','Order 482, Riya, one plate. The order book never forgets, and that book is the database.'],
 ['scaling','Then the whole city arrives','India wins the match. A host at the door sends each person to a free counter. That host is a load balancer.'],
 ['cloud','They need a bigger kitchen','Nobody builds one. MomoRush rents space in a giant shared building. That is the cloud.'],
 ['mcp','A robot places an order','Riya’s AI assistant plugs in with a standard plug and orders for her. That plug is MCP.']];
