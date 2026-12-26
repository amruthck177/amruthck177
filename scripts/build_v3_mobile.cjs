const fs=require('fs'),path=require('path');
const OUT=path.resolve(__dirname,'../assets/v3/mobile');fs.mkdirSync(OUT,{recursive:true});
const C={white:'#F5F7FA',silver:'#C0C9D4',muted:'#9DAFC2',cyan:'#7DDFFF',blue:'#00B4F0',panel:'#0C192A',navy:'#10253F',stroke:'#203953',border:'#304A65'};
const E=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const T=(x,y,text,n=15,c=C.silver,w=400,a='start')=>`<text x="${x}" y="${y}" font-size="${n}"${w===400?'':` font-weight="${w}"`} fill="${c}" text-anchor="${a}">${E(text)}</text>`;
const R=(x,y,w,h,fill=C.panel,stroke=C.stroke,r=11)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
function shell(h,title,desc){return `<svg xmlns="http://www.w3.org/2000/svg" width="390" height="${h}" viewBox="0 0 390 ${h}" role="img" aria-label="${E(title)}"><title>${E(title)}</title><desc>${E(desc)}</desc><style>text{font-family:Inter,system-ui,-apple-system,Segoe UI,Arial,sans-serif}</style>${R(1,1,388,h-2,'#07111F',C.border,16)}`}
function lines(x,y,arr,n=14,c=C.silver,lead=20){return arr.map((t,i)=>T(x,y+i*lead,t,n,c)).join('')}
function heading(h,txt){return T(17,h,txt,20,C.white,700)+`<path d="M17 ${h+10}H373" stroke="${C.stroke}"/><path d="M17 ${h+10}H68" stroke="${C.blue}" stroke-width="2"/>`}
const projects=[
 ['Digital Attendance System','Academic team attendance project.'],
 ['SlotSync','Constraint-based timetable generation.'],
 ['CampusRedressal','Campus grievance management.'],
 ['AI Resume Analyzer','AI-assisted document review.'],
 ['AgentGuard 2.0','AI agent approval gateway prototype.'],
 ['LinkGuard','Explainable URL analysis.'],
 ['ACK Portfolio','Personal developer portfolio.']
];
let s=shell(966,'Amruth C K — compact mobile dashboard','AI and ML engineering student, Yenepoya Institute of Technology, 2024–2028 expected. Aspiring software engineer. Technology ecosystem and seven project summaries. For detailed case studies, analytics and workflow use the full dashboard.');
s+=T(17,42,'Amruth C K',30,C.white,760)+lines(17,68,['AI/ML engineering student','Aspiring software engineer'],16,C.silver,22)+T(17,118,'Yenepoya Institute of Technology',14,C.silver,550)+T(17,138,'B.E. in AI & ML · 2024–2028 (expected)',13,C.muted);
s+=heading(174,'Technology ecosystem');
const skills=[['Programming','Python, JavaScript, TypeScript'],['Frontend','HTML, CSS, React, Vite, Tailwind'],['Backend & data','FastAPI, Flask, Node.js, Express'],['Databases','MySQL, SQLite, MongoDB'],['Applied AI & tools','Gemini, OR-Tools, pandas, Git, pytest']];
for(const [i,[title,detail]] of skills.entries()){const y=192+i*64;s+=R(17,y,356,56)+T(29,y+20,title,14,C.cyan,700)+T(29,y+40,detail,14,C.silver)}
s+=heading(540,'Featured projects');
for(const [i,[title,detail]] of projects.entries()){const y=559+i*54;s+=R(17,y,356,49)+T(29,y+18,title,14.5,C.white,700)+T(29,y+36,detail,13.3,C.silver)}
s+=T(17,953,'Full case studies and links in the full dashboard.',12,C.muted)+'</svg>';
fs.writeFileSync(path.join(OUT,'overview.svg'),s);
let q=shell(500,'Learning, workflow and opportunities','Current learning priorities: Python, DSA, software engineering, AI and ML, system design and UI/UX. Engineering workflow: requirements, planning, design, implementation, tests, improve and deploy. Open to internship, collaboration, freelance and mentorship interests.');
q+=heading(32,'Learning priorities');
q+=R(17,50,356,126)+lines(29,73,['Python foundations · DSA','Software engineering · AI/ML','System design · UI/UX','Practice, test, revise and build.'],15,C.silver,24);
q+=heading(207,'Development workflow');
q+=R(17,225,356,99)+lines(29,248,['Requirements → Planning → Design','Implementation → Testing → Improve','Deployment + documentation'],14.5,C.silver,23);
q+=heading(355,'Open to opportunities');
q+=R(17,373,356,106)+lines(29,398,['Software and AI/ML internships','Academic & hackathon collaboration','Scoped freelance projects','Technical feedback and mentorship'],14,C.silver,20);
q+='</svg>';fs.writeFileSync(path.join(OUT,'learning.svg'),q);
for(const [id,label] of [['open','Mobile'],['full','Full dashboard']]){
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="118" height="32" viewBox="0 0 118 32" role="img" aria-label="${label}"><title>${label}</title><defs><linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#0D2038"/><stop offset="1" stop-color="#143252"/></linearGradient></defs><rect x="1" y="1" width="116" height="30" rx="8" fill="url(#b)" stroke="#2B4B6B"/><text x="59" y="20.5" font-family="system-ui,Segoe UI,Arial,sans-serif" font-size="13" font-weight="650" fill="#E6F2FC" text-anchor="middle">${label}</text></svg>`;
 fs.writeFileSync(path.join(OUT,id+'.svg'),svg);
}
