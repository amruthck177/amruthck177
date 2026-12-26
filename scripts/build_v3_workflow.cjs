const fs=require('fs'),path=require('path');
const OUT=path.resolve(__dirname,'../assets/v3/workflow.svg');
const C={white:'#F5F7FA',silver:'#C0C9D4',muted:'#9DAFC2',cyan:'#7DDFFF',blue:'#00B4F0',panel:'#0C192A',navy:'#10253F',stroke:'#203953',border:'#304A65'};
const E=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const T=(x,y,text,size=13,fill=C.silver,weight=400,anchor='start')=>`<text x="${x}" y="${y}" font-size="${size}"${weight===400?'':` font-weight="${weight}"`} fill="${fill}" text-anchor="${anchor}">${E(text)}</text>`;
const R=(x,y,w,h,fill=C.panel,stroke=C.stroke,r=12)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
const L=(x,y,arr,size=13,color=C.silver,lead=19)=>arr.map((s,i)=>T(x,y+i*lead,s,size,color)).join('');
const A=d=>`<path d="${d}" stroke="${C.blue}" stroke-width="1.7" fill="none" stroke-linejoin="round" stroke-linecap="round" marker-end="url(#arrow)"/>`;
const stages=[
 {x:25,y:91,n:1,title:'Requirements',lines:['Understand users, goals and constraints.','Define scope and acceptance criteria.'],out:'Problem statement + requirements'},
 {x:397,y:91,n:2,title:'Planning',lines:['Break work into actionable tasks.','Identify priorities, dependencies and risks.'],out:'Task plan + verification checklist'},
 {x:397,y:243,n:3,title:'System design',lines:['Map data, APIs and component boundaries.','Plan interface flow and data models.'],out:'Architecture sketch + interface plan'},
 {x:25,y:243,n:4,title:'Implementation',lines:['Build small, maintainable features.','Use version control and review changes.'],out:'Working increments + commits'},
 {x:25,y:395,n:5,title:'Testing',lines:['Check unit, integration and edge cases.','Reproduce and resolve defects.'],out:'Test results + known issues'},
 {x:397,y:395,n:6,title:'Improvement',lines:['Refine usability, correctness and speed.','Repeat tests after significant changes.'],out:'Verified fixes + documented limits'}
];
let s=`<svg xmlns="http://www.w3.org/2000/svg" width="760" height="762" viewBox="0 0 760 762" role="img" aria-label="Engineering workflow and development methodology: requirements, planning, design, implementation, testing, improvement, deployment"><title>Engineering workflow</title><desc>Seven development stages with typical outputs: define problem and requirements, plan tasks and verification, design architecture and interfaces, implement maintainable increments, test functionality and regressions, improve and retest, and prepare release documentation and deployment. Revisit earlier stages when evidence reveals a problem. The workflow describes an approach rather than guaranteed practices for all projects.</desc><style>text{font-family:Inter,system-ui,-apple-system,Segoe UI,Arial,sans-serif}</style><defs><linearGradient id="shell" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#07111F"/><stop offset="1" stop-color="#0B1B30"/></linearGradient><marker id="arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0L7 3.5L0 7Z" fill="#00B4F0"/></marker></defs>`;
s+=R(1,1,758,760,'url(#shell)',C.border,19)+T(25,35,'Engineering workflow',23,C.white,700)+T(25,56,'My approach to practical software projects — from problem definition to release.',13,C.muted);
s+=`<path d="M25 74H735" stroke="${C.stroke}"/><path d="M25 74H103" stroke="${C.blue}" stroke-width="2" stroke-linecap="round"/>`;
for(const p of stages){
 const {x,y,n,title,lines,out}=p;
 s+=R(x,y,338,128)+R(x+13,y+12,34,34,'#102B43','#26506C',9)+T(x+30,y+34,String(n).padStart(2,'0'),13,C.cyan,700,'middle')+T(x+58,y+33,title,16,C.white,700);
 s+=L(x+14,y+58,lines,12.5,C.silver,18);
 s+=R(x+13,y+91,312,26,C.navy,'#294861',7)+T(x+23,y+108,out,11.5,C.cyan,600);
}
s+=A('M365 155H393')+A('M566 221V239')+A('M395 307H367')+A('M194 373V391')+A('M365 459H393')+A('M566 525V543');
s+=R(25,547,710,89,C.navy,'#294861',12)+R(39,559,34,34,'#102B43','#26506C',9)+T(56,581,'07',13,C.cyan,700,'middle')+T(85,573,'Deployment & documentation',16,C.white,700)+T(85,596,'Prepare repeatable builds, configuration and release notes when ready.',13,C.silver)+T(85,616,'Typical output: release or prototype handover + setup instructions.',12,C.cyan,600);
s+=R(25,650,710,81,C.panel,C.stroke,12)+T(39,673,'Iterative feedback',15,C.white,700)+T(39,694,'If requirements change or checks fail, return to the relevant design or implementation step.',12.5,C.silver)+T(39,714,'Before release: confirm core behavior, review limitations, and document how to reproduce.',12,C.muted);
s+=T(25,751,'Typical outputs are goals; the exact process depends on project scope and maturity.',11,C.muted)+'</svg>';
fs.writeFileSync(OUT,s);
