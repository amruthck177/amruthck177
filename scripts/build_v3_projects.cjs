const fs=require('fs'),path=require('path');
const OUT=path.resolve(__dirname,'../assets/v3/projects');fs.mkdirSync(OUT,{recursive:true});
const C={white:'#F5F7FA',silver:'#C0C9D4',muted:'#9DAFC2',cyan:'#7DDFFF',blue:'#00B4F0',card:'#0C192A',navy:'#10253F',border:'#203953'};
const E=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const R=(x,y,w,h,fill=C.card,stroke=C.border,r=12)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
const T=(x,y,text,size=14,fill=C.white,weight=400,more='')=>`<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${more}>${E(text)}</text>`;
const L=(x,y,a,size=13,fill=C.silver,lead=18)=>a.map((s,i)=>T(x,y+i*lead,s,size,fill)).join('');
const wrap=(s,max)=>{let out=[],line='';for(const word of s.split(' ')){if(line&&line.length+word.length+1>max){out.push(line);line=word}else line+=(line?' ':'')+word}if(line)out.push(line);return out};
const data=[
{id:'gradepilot',title:'GradePilot',cat:'Academic planning · Development-stage MVP',tag:'GP',diagram:['Student result PDF','FastAPI planning MVP','SQLite + GPA analysis'],note:'Frontend prototype is separate',problem:'VTU students need to understand semester results, credits, backlogs and GPA targets.',approach:'Student-assisted PDF import and a tested local backend, plus a separate responsive UI prototype.',features:['GPA calculations, target planning and backlog flags.','Manual reminders and theme-enabled frontend.'],stack:'Python · FastAPI · SQLite · HTML/CSS/JavaScript',scope:'Integration, syllabus validation and authorized live result access remain pending. Not affiliated with VTU.',cta:'Repository'},
{id:'attendance',title:'Digital Attendance System',cat:'Computer vision · Private academic team project',tag:'DA',diagram:['Student enrollment','Recognition workflow','Attendance + reports'],note:'High-level academic overview',problem:'Manual attendance consumes classroom time and complicates student records.',approach:'Recognition-based attendance with lecturer-facing session, student and reporting workflows.',features:['Student enrollment, recognition and session controls.','Reports, duplicate-session handling and database storage.'],stack:'Python · Computer Vision · MySQL · Web Development',scope:'Private academic team project; source, student records and biometric information are not published.',cta:'Case study'},
{id:'slotsync',title:'SlotSync',cat:'Automation · Constraint-based optimization',tag:'SS',diagram:['Scheduling constraints','OR-Tools CP-SAT','Timetable + export'],note:'Teacher, room and subject rules',problem:'Timetables must balance teacher, classroom and subject availability without conflicts.',approach:'Constraint-based scheduling engine with automated generation, manual adjustments and conflict checks.',features:['Hard and soft constraints, clash diagnostics.','Excel export and printable timetables.'],stack:'Python · Flask · OR-Tools · CP-SAT · SQLite · pandas',scope:'Academic scheduling application with configurable constraints.',cta:'Repository'},
{id:'campusredressal',title:'CampusRedressal',cat:'Full-stack development · Campus workflows',tag:'CR',diagram:['React student portal','Express API','MongoDB / admin'],note:'Grievance and review flow',problem:'Students and administrators need structured submission, review and grievance tracking.',approach:'A full-stack portal with student forms, administrative dashboards and status workflows.',features:['Complaint submission, tracking and admin review.','Role-based workflows and privacy-conscious handling.'],stack:'React · Node.js · Express · MongoDB · Tailwind CSS',scope:'A live demo link is published in the project README; deployment availability may change.',cta:'Repository'},
{id:'resume-analyzer',title:'AI Resume Analyzer',cat:'Applied AI · Document analysis',tag:'AI',diagram:['Resume + job description','Gemini / heuristics','Anchored feedback'],note:'Online and offline approaches',problem:'Generic resume feedback is difficult to associate with the exact content needing improvement.',approach:'Editorial-style document review using AI and offline heuristics anchored to relevant content.',features:['PDF/DOCX parsing and job-description analysis.','Document annotations and interactive resume review.'],stack:'React · Vite · FastAPI · Python · Gemini API · pypdf · python-docx',scope:'AI-generated and heuristic feedback; intended as a review aid.',cta:'Repository'},
{id:'agentguard',title:'AgentGuard 2.0',cat:'AI agent workflows · DevHack 2026, LogicLords',tag:'AG',diagram:['Simulated tool call','Approval validation','Execution + audit'],note:'Reference implementation',problem:'AI agent tool operations can differ from parameters originally approved by a human.',approach:'Gateway validating exact tool-call parameters, approved execution and an auditable event record.',features:['Canonical JSON, SHA-256 binding and single-use approvals.','Replay checking, audit records and React monitoring.'],stack:'Python · FastAPI · React · TypeScript · SQLite · Pydantic · pytest',scope:'Team leader; hackathon reference implementation with simulated tool adapters.',cta:'Repository'},
{id:'linkguard',title:'LinkGuard',cat:'Web development · Explainable URL analysis',tag:'LG',diagram:['URL input','Heuristic analysis','Risk classification'],note:'Explainable risk indicators',problem:'Users may struggle to understand why a web address looks suspicious.',approach:'A web application evaluating URL risk indicators with explainable detection heuristics.',features:['Individual and batch URL analysis.','Optional threat intelligence and risk classification.'],stack:'JavaScript · HTML · CSS · Node.js · Express',scope:'A web application; it does not guarantee that a URL is safe.',cta:'Repository'},
{id:'portfolio',title:'ACK Professional Portfolio',cat:'Frontend engineering · Personal website',tag:'ACK',diagram:['React + Vite','Responsive static site','Cloudflare Pages'],note:'Personal site and project cases',problem:'A developer needs a clear, accessible way to present projects, skills and experience.',approach:'Responsive portfolio with original branding, project case studies and accessible theme options.',features:['Cinematic intro, 3D navigation and project case studies.','Resume preview, contact links and performance work.'],stack:'React · Vite · React Router · CSS · Cloudflare Pages',scope:'Published personal portfolio website.',cta:'Live website'}
];
const style='<style>text{font-family:Inter,system-ui,-apple-system,Segoe UI,Arial,sans-serif}</style>';
function save(p){
 let out=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 362" width="760" height="362" role="img" aria-label="${E(p.title+'. '+p.problem+' '+p.approach+' '+p.scope)}"><title>${E(p.title)}</title>${style}<defs><linearGradient id="shell" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#07111F"/><stop offset="1" stop-color="#0B1B30"/></linearGradient><marker id="arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#00B4F0"/></marker></defs>
<rect x="1" y="1" width="758" height="360" rx="19" fill="url(#shell)" stroke="#304A65"/>
${R(25,20,45,45,'#102B43','#26506C',10)}${T(47.5,48,p.tag,15,C.cyan,750,'text-anchor="middle"')}
${T(83,38,p.title,20,C.white,720)}${T(83,56,p.cat,12,C.muted,500)}
${R(604,25,130,32,'#10253F','#2b455e',8)}${T(666,46,p.cta+' ↗',12,C.cyan,700,'text-anchor="middle"')}
<path d="M25 77H735" stroke="#203953"/>
${R(25,88,230,195)}
${T(40,109,'SYSTEM OVERVIEW',10,C.muted,700,'letter-spacing=".6"')}`;
 p.diagram.forEach((d,i)=>{
  const y=120+i*45;
  out+=R(40,y,200,32,i===1?'#123752':'#10253F',i===1?'#3281AB':'#294861',7)+T(140,y+20,d,12,C.cyan,600,'text-anchor="middle"');
  if(i<2)out+=`<path d="M140 ${y+33}v10" stroke="#00B4F0" stroke-width="1.4" marker-end="url(#arrow)"/>`;
 });
 out+=T(140,263,p.note,10.1,C.muted,400,'text-anchor="middle"');
 out+=T(274,108,'Problem',13,C.cyan,700)+L(274,128,wrap(p.problem,65),13,C.silver,17);
 out+=T(274,167,'Implementation',13,C.cyan,700)+L(274,187,wrap(p.approach,65),13,C.silver,17);
 out+=T(274,226,'Key features',13,C.cyan,700);
 for(let i=0;i<p.features.length;i++){out+=`<circle cx="277" cy="${242+i*18}" r="2.3" fill="#00B4F0"/>`+T(286,246+i*18,p.features[i],12,C.silver);}
 out+=R(25,290,710,27,C.navy,'#294861',7)+T(39,308,p.stack,12,C.cyan,600);
 out+=L(30,333,wrap(p.scope,110),11.5,C.muted,14);
 out+='</svg>';fs.writeFileSync(path.join(OUT,p.id+'.svg'),out);
}
for(const p of data)save(p);
const intro=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 100" width="760" height="100" role="img" aria-label="Project showcase, eight project case studies. Diagrams are schematic overviews, not screenshots."><title>Project showcase</title>${style}<rect x="1" y="1" width="758" height="98" rx="19" fill="#07111F" stroke="#304A65"/>${T(26,35,'Project showcase',23,C.white,720)}${T(26,56,'Eight academic, hackathon and personal software projects.',13,C.muted)}${T(26,78,'System diagrams are schematic illustrations of project flow, not application screenshots.',12,C.silver)}<path d="M26 90H734" stroke="#203953"/><path d="M26 90H104" stroke="#00B4F0" stroke-width="2" stroke-linecap="round"/></svg>`;
fs.writeFileSync(path.join(OUT,'intro.svg'),intro);
for (const [id,label] of [['live-demo','Live demo'],['source','Source code'],['case-study','Case study']]) {
 const s=`<svg xmlns="http://www.w3.org/2000/svg" width="142" height="36" viewBox="0 0 142 36" role="img" aria-label="${label}"><title>${label}</title>${style}${R(1,1,140,34,'#10253F','#304A65',8)}${T(71,23,label+' ↗',12,C.cyan,700,'text-anchor="middle"')}</svg>`;
 fs.writeFileSync(path.join(OUT,id+'.svg'),s);
}
