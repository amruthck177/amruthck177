const fs=require('fs');
const path=require('path'); const ROOT=path.resolve(__dirname,'..');const out=path.join(ROOT,'assets/dashboard/');fs.mkdirSync(out,{recursive:true});
const W=760;
const C={bg:'#07111f',panel:'#10253f',border:'#203953',cyan:'#00b4f0',silver:'#c0c9d4',white:'#f5f7fa',muted:'#9dafc2',deep:'#0c192a'};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const rect=(x,y,w,h,fill=C.panel,stroke=C.border,r=13)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
const txt=(x,y,s,size=13,color=C.white,weight=400,extra='')=>`<text x="${x}" y="${y}" fill="${color}" font-size="${size}" font-weight="${weight}" ${extra}>${esc(s)}</text>`;
const lines=(x,y,a,size=13,color=C.muted,leading=19)=>a.map((s,i)=>txt(x,y+i*leading,s,size,color)).join('');
const root=(title,h,s)=>`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 760 ${h}" width="760" height="${h}" role="img" aria-label="${esc(title)}"><title>${esc(title)}</title><style>text{font-family:Inter,system-ui,-apple-system,Segoe UI,Arial,sans-serif}</style><rect x="1" y="1" width="758" height="${h-2}" rx="19" fill="${C.bg}" stroke="${C.border}"/>${s}</svg>`;
const save=(name,title,h,s)=>fs.writeFileSync(out+name+'.svg',root(title,h,s));
const head=(name,sub)=>txt(25,35,name,21,C.white,700)+txt(25,56,sub,12,C.muted)+`<path d="M25 72H735" stroke="${C.border}"/><path d="M25 72H92" stroke="${C.cyan}" stroke-width="2.3" stroke-linecap="round"/>`;
const roundIcon=(x,y,letter)=>rect(x,y,32,32,'#0b3047','#1f526e',9)+txt(x+16,y+21,letter,14,'#7ee2ff',700,'text-anchor="middle"');
let logo=fs.readFileSync(path.join(ROOT,'assets/ack-logo-dark.svg'),'utf8').replace(/<svg[^>]*>/,`<svg x="469" y="55" width="265" height="191" viewBox="235 125 1070 770" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">`);
let hero=`<defs><radialGradient id="hbg" cx="82%" cy="42%" r="75%"><stop stop-color="#173959"/><stop offset="1" stop-color="#07111f"/></radialGradient><linearGradient id="rule"><stop stop-color="#00b4f0" stop-opacity="0"/><stop offset=".5" stop-color="#00b4f0"/><stop offset="1" stop-color="#00b4f0" stop-opacity="0"/></linearGradient></defs>
<rect x="2" y="2" width="756" height="266" rx="18" fill="url(#hbg)"/>
<g opacity=".25" stroke="#326080" fill="none"><ellipse cx="602" cy="149" rx="129" ry="102" transform="rotate(-20 602 149)"/><ellipse cx="602" cy="149" rx="150" ry="80" transform="rotate(-20 602 149)"/><path d="M480 55L710 244 M473 225L710 59" stroke-dasharray="2 12"/></g>
<rect x="25" y="21" width="148" height="27" rx="13.5" fill="#0d2b40" stroke="#245b76"/>
${txt(99,39,'ACK • INTELLIGENCE OS',10,'#7ee2ff',700,'text-anchor="middle" letter-spacing=".7"')}
${txt(28,96,'Amruth C K',35,C.white,750)}
${txt(29,124,'AI & ML engineering student',19,'#7ddfff',600)}
${lines(29,153,['Learning software engineering.','Building practical applications with AI,','Python and modern web technologies.'],15,C.silver,23)}
<path d="M29 219H432" stroke="#28475e"/>${txt(29,240,'Yenepoya Institute of Technology  |  2024–2028',12,C.muted)}
${logo}
<rect x="28" y="257" width="704" height="2" rx="1" fill="url(#rule)"><animate attributeName="opacity" values=".45;1;.45" dur="4s" repeatCount="indefinite"/></rect>`;
save('hero','Amruth C K — AI and ML engineering student, ACK Intelligence OS',270,hero);
let about=head('Developer overview','Learning, building and improving through practical work.');
about+=rect(25,87,346,160,C.deep)+rect(389,87,346,160,C.deep);
about+=roundIcon(40,102,'AI')+txt(84,123,'Areas of interest',17,C.white,700)+lines(43,154,['Artificial intelligence & machine learning','Software and full-stack development','Automation & practical problem solving','Data structures, algorithms & system design'],13,C.silver,21);
about+=roundIcon(404,102,'ED')+txt(448,123,'Academic journey',17,C.white,700)+txt(407,154,'B.Tech · Artificial Intelligence & ML',14,C.silver,600)+txt(407,177,'Yenepoya Institute of Technology',13,C.muted)+txt(407,199,'2024–2028 (expected)',13,'#7ddfff',600)+txt(407,226,'Learning through projects and coursework',12,C.muted);
save('overview','Developer overview: interests and academic journey',265,about);
let tools=head('Technical toolkit','Technologies used in projects and areas currently being developed.');
const groups=[
['Programming',['Python · JavaScript · TypeScript','HTML · CSS']],
['Frontend',['React · Vite · Tailwind CSS','Responsive UI development']],
['Backend & data',['FastAPI · Flask · Node.js · Express','MySQL · SQLite · MongoDB']],
['Tools & applied AI',['Git · GitHub · pytest · Cloudflare','Gemini API · pandas · OR-Tools']]
];
groups.forEach(([title,a],i)=>{let x=25+(i%2)*364,y=88+Math.floor(i/2)*99;tools+=rect(x,y,346,87,C.deep)+txt(x+16,y+24,title,15,'#7ddfff',650)+lines(x+16,y+48,a,13,C.silver,18)});
tools+=rect(25,289,710,64,'#102b42','#25536c',12)+txt(42,313,'Currently learning',14,'#7ddfff',700)+txt(42,335,'Advanced Python • DSA • Full-stack engineering • ML fundamentals • System design',13,C.silver);
save('toolkit','Technical toolkit: project exposure and currently learning',370,tools);
const projects=[
['GradePilot','Academic planning MVP',['GPA analysis, PDF result import and','target planning; integration in progress.'],'Python · FastAPI · SQLite','GP'],
['Digital Attendance System','Academic team project',['Recognition-based attendance, lecturer','workflows and academic reporting.'],'Python · MySQL · Computer Vision','DA'],
['SlotSync','Scheduling & optimization',['Constraint-based timetable generation','and conflict-aware scheduling.'],'Python · Flask · OR-Tools','SS'],
['CampusRedressal','Full-stack application',['Structured campus grievances and','administrative tracking workflows.'],'React · Express · MongoDB','CR'],
['AI Resume Analyzer','Applied AI',['Document-anchored feedback, resume','parsing and job-description analysis.'],'React · FastAPI · Gemini API','AI'],
['AgentGuard 2.0','AI agent workflow project',['Approval validation and execution','controls for simulated AI agent tools.'],'Python · FastAPI · React','AG'],
['LinkGuard','Web application',['URL analysis and explainable risk','classification based on heuristics.'],'JavaScript · Node.js · Express','LG'],
['ACK Portfolio','Personal website',['Responsive portfolio, project case','studies and accessible theme options.'],'React · Vite · Cloudflare Pages','AC']];
let p=head('Selected projects','Academic work, hackathon builds and personal software projects.');
projects.forEach(([name,cat,desc,stack,mon],i)=>{let x=25+i%2*364,y=88+Math.floor(i/2)*131;p+=rect(x,y,346,119,C.deep)+roundIcon(x+13,y+12,mon)+txt(x+55,y+26,name,15,C.white,700)+txt(x+55,y+42,cat,10,'#7ddfff',550)+lines(x+14,y+64,desc,12,C.silver,17)+txt(x+14,y+105,stack,10,C.muted,500)});
save('projects','Selected projects: GradePilot, Digital Attendance System, SlotSync, CampusRedressal, AI Resume Analyzer, AgentGuard, LinkGuard and ACK Portfolio',625,p);
let focus=head('Learning & problem solving','A structured learning path for software engineering and AI/ML.');
const items=[['01','Python & software foundations','Modules, packages, testing and clean code'],['02','Data structures & algorithms','Arrays, hashing, recursion, trees and graphs'],['03','Full-stack development','Frontend, REST APIs, databases and deployment'],['04','AI & machine learning','Core concepts, model development and applied AI']];
items.forEach(([n,t,d],i)=>{let y=88+i*48;focus+=rect(25,y,710,41,C.deep)+txt(43,y+26,n,12,'#7ddfff',700)+txt(77,y+18,t,13,C.white,650)+txt(77,y+33,d,11,C.muted)});
save('learning','Learning and problem solving roadmap',294,focus);
let footer=txt(27,32,'Learn continuously. Build thoughtfully. Improve with evidence.',16,C.white,650)+txt(27,53,'Amruth C K · Open to internships, project collaborations and learning opportunities.',12,C.muted)+`<rect x="27" y="68" width="706" height="2" rx="1" fill="${C.cyan}" opacity=".6"/>`;
save('footer','ACK closing statement',84,footer);
