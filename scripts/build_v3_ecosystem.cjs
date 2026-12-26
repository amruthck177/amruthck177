const fs=require('fs'),path=require('path');
const OUT=path.resolve(__dirname,'../assets/v3');fs.mkdirSync(OUT,{recursive:true});
const C={white:'#F5F7FA',silver:'#C0C9D4',muted:'#9DAFC2',cyan:'#7DDFFF',blue:'#00B4F0',card:'#0C192A',navy:'#10253F',border:'#203953'};
const e=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const R=(x,y,w,h,fill=C.card,stroke=C.border,r=12)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
const T=(x,y,text,size=14,fill=C.white,weight=400,extra='')=>`<text x="${x}" y="${y}" font-size="${size}"${weight===400?'':` font-weight="${weight}"`} fill="${fill}"${extra?' '+extra:''}>${e(text)}</text>`;
const L=(x,y,arr,size=13,fill=C.silver,lead=18)=>arr.map((s,i)=>T(x,y+i*lead,s,size,fill)).join('');
const icons={code:'M8 5L2 12L8 19 M16 5L22 12L16 19 M14 3L10 21',front:'M3 4H21V20H3Z M3 9H21 M6 6.5H7 M10 6.5H11 M7 13H17 M7 16H13',server:'M3 3H21V10H3Z M3 14H21V21H3Z M6 6.5H7 M6 17.5H7 M10 6.5H18 M10 17.5H18',data:'M3 7C3 1 21 1 21 7C21 13 3 13 3 7Z M3 7V17C3 23 21 23 21 17V7 M3 12C3 18 21 18 21 12',ai:'M12 3V7 M12 17V21 M3 12H7 M17 12H21 M7 7L9 9 M15 15L17 17 M7 17L9 15 M15 9L17 7 M12 8L16 12L12 16L8 12Z',tools:'M6 3A5 5 0 0 0 11 10L20 19L17 22L8 13A5 5 0 0 1 3 6L7 10L10 7Z'};
const I=(name,x,y)=>R(x,y,35,35,'#102B43','#26506C',9)+`<g transform="translate(${x+6} ${y+6})" fill="none" stroke="${C.cyan}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[name]}"/></g>`;
const chip=(x,y,w,label)=>R(x,y,w,25,'#112B43','#28485F',7)+T(x+w/2,y+17,label,12,C.cyan,600,'text-anchor="middle"');
let s=`<defs><linearGradient id="shell" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#07111F"/><stop offset="1" stop-color="#0B1B30"/></linearGradient><marker id="arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#00B4F0"/></marker></defs>
<rect x="1" y="1" width="758" height="776" rx="20" fill="url(#shell)" stroke="#304A65"/>
${T(26,35,'Technology ecosystem',23,C.white,720)}
${T(26,57,'Technologies used across different projects — not self-rated proficiency.',13,C.muted)}
<path d="M26 74H734" stroke="#203953"/><path d="M26 74H104" stroke="#00B4F0" stroke-width="2" stroke-linecap="round"/>
${R(26,91,708,78,C.navy,'#294861')}
${I('code',41,105)}
${T(89,119,'Programming foundations',16,C.white,700)}
${T(89,142,'Application logic, automation and web development.',13,C.silver)}
${chip(486,116,65,'Python')}${chip(557,116,84,'JavaScript')}${chip(647,116,71,'TypeScript')}
<g stroke="#285572" stroke-width="1.5" fill="none"><path d="M380 169V185H136V203 M380 185V203 M380 185H624V203"/></g>
<g fill="#7DDFFF"><circle cx="136" cy="203" r="2.5"/><circle cx="380" cy="203" r="2.5"/><circle cx="624" cy="203" r="2.5"/></g>`;
const layers=[
 ['front','Frontend',['HTML & CSS','React · Vite','Tailwind CSS'],['Responsive interfaces','and project dashboards.']],
 ['server','Backend & APIs',['FastAPI · Flask','Node.js · Express'],['REST APIs and','application workflows.']],
 ['data','Databases',['MySQL · SQLite','MongoDB'],['Persistent records','and application data.']]
];
layers.forEach(([ico,title,tech,desc],i)=>{
 let x=26+i*244,y=207;
 s+=R(x,y,220,157)+I(ico,x+12,y+11)+T(x+58,y+32,title,15,C.white,700)+L(x+14,y+63,tech,13,C.cyan,19)+L(x+14,y+126,desc,12,C.silver,17);
});
s+=`<path d="M248 282H267" stroke="#00B4F0" stroke-width="1.7" marker-end="url(#arrow)"/><path d="M492 282H511" stroke="#00B4F0" stroke-width="1.7" marker-end="url(#arrow)"/>
${T(26,388,'Applied capabilities and development workflow',17,C.white,700)}
${R(26,408,346,149)}
${I('ai',40,421)}${T(86,442,'Applied AI & optimization',15,C.white,700)}
${L(40,475,['Gemini API · pandas','Google OR-Tools · CP-SAT'],13,C.cyan,20)}
${L(40,522,['Document analysis, data handling and','constraint-based timetable generation.'],12,C.silver,17)}
${R(388,408,346,149)}
${I('tools',402,421)}${T(448,442,'Engineering tools',15,C.white,700)}
${L(402,475,['Git · GitHub · pytest','VS Code · Antigravity · Cloudflare Pages'],13,C.cyan,20)}
${L(402,522,['Version control, development, testing','and deployment across projects.'],12,C.silver,17)}
${R(26,574,708,154,C.navy,'#294861')}
${T(42,600,'Currently strengthening',17,C.white,700)}
${T(42,620,'Learning priorities, distinct from the project technology experience above.',12,C.muted)}
${R(42,636,212,73,'#0C192A','#27445F',9)}
${T(55,657,'Python & DSA',14,C.cyan,700)}
${L(55,679,['Modules, packages, problem','solving and clean code.'],12,C.silver,16)}
${R(266,636,212,73,'#0C192A','#27445F',9)}
${T(279,657,'Software engineering',14,C.cyan,700)}
${L(279,679,['API design, testing, full-stack','integration and system design.'],12,C.silver,16)}
${R(490,636,228,73,'#0C192A','#27445F',9)}
${T(503,657,'AI & ML fundamentals',14,C.cyan,700)}
${L(503,679,['Data processing, learning','model concepts and evaluation.'],12,C.silver,16)}
${T(26,754,'Connections illustrate typical project layers; not every technology is used together.',11.7,C.muted)}`;
const result=`<svg xmlns="http://www.w3.org/2000/svg" width="760" height="778" viewBox="0 0 760 778" role="img" aria-label="Technology ecosystem: Python, JavaScript and TypeScript support frontend HTML CSS React Vite Tailwind, backend FastAPI Flask Node.js Express, databases MySQL SQLite MongoDB, applied AI Gemini API pandas OR-Tools and CP-SAT, and development tools Git GitHub pytest VS Code Antigravity Cloudflare Pages. Currently strengthening Python, DSA, software engineering and AI ML fundamentals."><title>ACK Technology Ecosystem</title><style>text{font-family:Inter,system-ui,-apple-system,Segoe UI,Arial,sans-serif}</style>${s}</svg>`;
fs.writeFileSync(path.join(OUT,'ecosystem.svg'),result);
