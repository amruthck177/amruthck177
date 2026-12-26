const fs=require('fs'),path=require('path');
const OUT=path.resolve(__dirname,'../assets/dashboard');fs.mkdirSync(OUT,{recursive:true});
const C={bg:'#07111f',card:'#0c192a',border:'#203953',cyan:'#7ddfff',accent:'#00b4f0',white:'#f5f7fa',silver:'#c0c9d4',muted:'#9dafc2'};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const rect=(x,y,w,h,fill=C.card,stroke=C.border,r=12)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
const txt=(x,y,s,size=14,color=C.white,weight=400,extra='')=>`<text x="${x}" y="${y}" fill="${color}" font-size="${size}" font-weight="${weight}" ${extra}>${esc(s)}</text>`;
const lines=(x,y,arr,size=14,color=C.silver,lh=20)=>arr.map((v,i)=>txt(x,y+i*lh,v,size,color)).join('');
const wrap=(s,max=86)=>{const out=[];let line='';for(const word of s.split(' ')){if(line&&line.length+word.length+1>max){out.push(line);line=word}else line+=(line?' ':'')+word}if(line)out.push(line);return out};
const head=(title,sub)=>txt(25,35,title,21,C.white,700)+txt(25,55,sub,12,C.muted)+`<path d="M25 72H735" stroke="${C.border}"/><path d="M25 72H92" stroke="${C.accent}" stroke-width="2.3" stroke-linecap="round"/>`;
const save=(name,title,h,s)=>fs.writeFileSync(path.join(OUT,name+'.svg'),`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 ${h}" width="760" height="${h}" role="img" aria-label="${esc(title)}"><title>${esc(title)}</title><style>text{font-family:Inter,system-ui,-apple-system,Segoe UI,Arial,sans-serif}</style><rect x="1" y="1" width="758" height="${h-2}" rx="19" fill="${C.bg}" stroke="${C.border}"/>${s}</svg>`);
let content=head('Developer overview','AI & ML student • Software engineering learner • Practical project builder');
content+=rect(25,87,710,125)+txt(43,112,'About me',17,C.cyan,700)+lines(43,137,wrap('I am pursuing a B.Tech in Artificial Intelligence and Machine Learning at Yenepoya Institute of Technology (2024–2028, expected). I enjoy building software that solves practical problems, understanding how components work together, testing behavior and improving systems.',88),14,C.silver,20);
const f=[['Academic focus',['Artificial intelligence and machine learning','Computer science and mathematics']],['Development focus',['Python, backend APIs and web development','Database-backed applications and automation']],['Problem solving',['Data structures and algorithms','Constraint-based optimization']],['Professional goal',['Become a capable software engineer','and AI/ML developer through practical work']]];
f.forEach(([t,a],i)=>{let x=25+i%2*364,y=225+Math.floor(i/2)*88;content+=rect(x,y,346,76)+txt(x+16,y+24,t,15,C.cyan,700)+lines(x+16,y+46,a,13,C.silver,17)});
save('overview-full','About Amruth C K, academic focus, learning, interests and career goal',403,content);

content=head('Technical toolkit','Project exposure and practical use — not claims of mastery');
const tech=[
['Programming','Python · JavaScript · TypeScript · HTML · CSS','Application logic, automation, API implementation and web development.'],
['Frontend development','React · Vite · Tailwind CSS','Responsive layouts, accessible interfaces, dashboards and project websites.'],
['Backend development','FastAPI · Flask · Node.js · Express','REST APIs, backend workflows, validation and application structure.'],
['Databases','MySQL · SQLite · MongoDB','Database-backed records, persistent storage and application data.'],
['Applied AI & optimization','Gemini API · pandas · Google OR-Tools · CP-SAT','Document analysis, data handling and constraint-based scheduling.'],
['Development tools','Git · GitHub · VS Code · Antigravity · pytest · Cloudflare Pages','Version control, project development, testing and deployment.']];
tech.forEach(([t,s,d],i)=>{let y=87+i*82;content+=rect(25,y,710,71)+txt(42,y+21,t,15,C.cyan,700)+txt(42,y+41,s,13,C.white,600)+txt(42,y+59,d,12,C.muted)});
save('toolkit-full','Detailed technical toolkit, practical technologies and project experience',594,content);

const projects=[
{n:'GradePilot',cat:'Academic planning · Development-stage MVP',problem:'Students need to understand results, credits, backlogs and academic targets.',solution:'Local GPA and academic planning backend with a separate responsive UI prototype.',features:['Student-assisted PDF result import, GPA calculations and target planning.','Backlog flags, manual reminders, frontend themes and academic workflows.'],stack:'Python · FastAPI · SQLite · HTML/CSS/JavaScript',scope:'Frontend/backend integration, syllabus validation and authorized live access are pending. Not affiliated with VTU.'},
{n:'Digital Attendance System',cat:'Computer vision · Private academic team project',problem:'Manual attendance consumes classroom time and complicates records.',solution:'Recognition-based classroom attendance and lecturer management workflows.',features:['Student enrollment, face recognition, lecturer authentication and session controls.','Attendance reports, duplicate-session handling and database-backed records.'],stack:'Python · Computer Vision · MySQL · Web Development',scope:'Private source code, student records and biometric information are not published.'},
{n:'SlotSync',cat:'Automation · Constraint-based optimization',problem:'Timetable generation must balance teachers, classrooms, subjects and conflicts.',solution:'College scheduling using OR-Tools CP-SAT and constraint programming.',features:['Hard/soft scheduling constraints, automated generation and manual adjustments.','Conflict diagnostics, Excel exports and printable timetables.'],stack:'Python · Flask · OR-Tools · CP-SAT · SQLite · pandas',scope:'Academic scheduling application with configurable constraints.'},
{n:'CampusRedressal',cat:'Full-stack development · Campus management',problem:'Students and administrators need structured grievance handling and tracking.',solution:'A full-stack portal for grievance submission, review and status management.',features:['Student submissions, administrative dashboard and status tracking.','Role-based workflows, login and privacy-conscious identity handling.'],stack:'React · Node.js · Express · MongoDB · Tailwind CSS',scope:'Campus grievance management project.'},
{n:'AI Resume Analyzer',cat:'Applied AI · Document analysis',problem:'Generic resume feedback is hard to connect to specific document sections.',solution:'Editorial-style document review with contextual, anchored feedback.',features:['PDF/DOCX parsing, job-description analysis and AI-powered feedback.','Offline heuristic analysis and document-anchored interactive annotations.'],stack:'React · Vite · FastAPI · Python · Gemini API · pypdf · python-docx',scope:'AI and heuristic feedback system.'},
{n:'AgentGuard 2.0',cat:'AI agent workflows · DevHack 2026, Team LogicLords',problem:'AI agent tool operations may differ from what a human originally approved.',solution:'Gateway for exact tool-call parameter checks and approved execution.',features:['Canonical JSON, SHA-256 binding, single-use approvals and replay checks.','Policy validation, audit logging and React-based execution monitoring.'],stack:'Python · FastAPI · React · TypeScript · SQLite · Pydantic · pytest',scope:'Team leader; reference implementation with simulated tool adapters.'},
{n:'LinkGuard',cat:'Web development · URL analysis',problem:'Users need help understanding why a web address may look suspicious.',solution:'Explainable URL risk analysis based on transparent heuristics.',features:['Individual and batch URL analysis with explainable classification.','Optional threat-intelligence integration.'],stack:'JavaScript · HTML · CSS · Node.js · Express',scope:'Web application; not a guarantee of URL safety.'},
{n:'ACK Professional Portfolio',cat:'Personal website · Frontend engineering',problem:'A developer needs a clear way to present projects, skills and experience.',solution:'Responsive personal portfolio with an original brand and project case studies.',features:['Cinematic opening, theme options, 3D navigation and responsive layouts.','Resume preview, contact links, accessibility and performance improvements.'],stack:'React · Vite · React Router · CSS · Cloudflare Pages',scope:'Live personal portfolio website.'}
];
function projectGroup(name,title,entries){
 let out=head(title,'Problem → implementation → features → technology → scope');
 entries.forEach((p,i)=>{
   let y=88+i*232;
   out+=rect(25,y,710,220)+txt(43,y+27,p.n,19,C.white,700)+txt(43,y+47,p.cat,12,C.cyan,600);
   out+=txt(43,y+71,'PROBLEM',10,C.muted,700,'letter-spacing=".7"')+txt(144,y+71,p.problem,13,C.silver);
   out+=txt(43,y+93,'APPROACH',10,C.muted,700,'letter-spacing=".7"')+txt(144,y+93,p.solution,13,C.silver);
   out+=p.features.map((t,j)=>`<circle cx="47" cy="${y+112+j*19}" r="2.5" fill="${C.accent}"/>`+txt(57,y+116+j*19,t,13,C.silver)).join('');
   out+=rect(40,y+150,680,27,'#10253f','#203953',7)+txt(51,y+168,p.stack,12,C.cyan,600);
   out+=lines(43,y+193,wrap(p.scope,93),12,C.muted,15);
 });
 save(name,title,88+entries.length*232+6,out);
}
projectGroup('projects-full-a','Selected projects · Academic & full-stack',projects.slice(0,4));
projectGroup('projects-full-b','Selected projects · AI & personal applications',projects.slice(4));

content=head('Engineering workflow','How I approach practical software projects');
const steps=[
['Requirements','Understand the problem, users, constraints and the expected outcome.'],
['Planning','Break work into manageable tasks, determine responsibilities and identify evidence needed.'],
['System design','Plan interfaces, APIs, data models and relationships between components.'],
['Implementation','Develop features incrementally, apply version control and maintain clear structure.'],
['Testing','Check functionality, edge cases, integration and regressions where applicable.'],
['Improvement','Review usability, correctness, responsiveness and performance; document limitations.'],
['Deployment','Prepare reliable builds and instructions when the project is ready for release.']];
steps.forEach(([t,d],i)=>{let y=87+i*55;content+=rect(25,y,710,46)+txt(42,y+19,t,14,C.cyan,700)+txt(42,y+36,d,12,C.silver)});
save('workflow-full','My engineering workflow: requirements, planning, design, implementation, testing, improvement and deployment',486,content);

content=head('Learning & problem solving','Current learning priorities — a roadmap, not a list of completed skills');
const l=[
['Python foundations',['Modules, packages, environments, exceptions and object-oriented programming.','Application structure, tests and maintainable Python code.']],
['Data structures & algorithms',['Arrays, strings, sorting, hashing, linked lists, stacks, queues and recursion.','Trees, graphs, greedy methods and dynamic programming.']],
['Software engineering',['Clean code, modular architecture, REST APIs, databases, Git and testing.','Frontend/backend integration, deployment and reliable development workflows.']],
['Artificial intelligence & ML',['Core concepts, data preparation, model development and evaluation.','Practical integration of applied AI tools.']],
['System design & UI/UX',['Requirements, data flow, API design, service boundaries and architecture.','Responsive layouts, accessibility, usability and thoughtful presentation.']]];
l.forEach(([t,a],i)=>{let y=87+i*83;content+=rect(25,y,710,72)+txt(42,y+23,t,15,C.cyan,700)+lines(42,y+44,a,13,C.silver,18)});
content+=rect(25,507,710,70,'#10253f','#25536c')+txt(42,530,'Coding practice',15,C.cyan,700)+lines(42,552,['Understand the approach, alternatives, edge cases, time and space complexity.','Continue building consistent problem-solving habits through LeetCode.'],13,C.silver,17);
save('learning-full','Learning roadmap: Python, DSA, software engineering, AI and ML, system design and UI UX',594,content);

content=head('Open to opportunities','Learning by collaborating and building useful applications');
const opp=[['Internships','Software development and AI/ML opportunities'],['Collaborations','Academic projects, hackathons and open source'],['Freelance','Web development and practical application projects'],['Professional growth','Technical feedback, mentorship and networking']];
opp.forEach(([t,d],i)=>{let x=25+i%2*364,y=87+Math.floor(i/2)*71;content+=rect(x,y,346,61)+txt(x+16,y+23,t,15,C.cyan,700)+txt(x+16,y+43,d,12,C.silver)});
content+=txt(25,246,'Learn continuously. Build thoughtfully. Improve with evidence.',15,C.white,650);
save('opportunities-full','Internships, collaborations, freelance and professional growth opportunities',264,content);

// Link panels remain clickable when used as a single <a><img/></a> in the README.
let lc=head('LeetCode · Coding practice','Live profile and problem-solving history');
lc+=rect(25,87,710,58,'#10253f','#25536c')+txt(43,110,'AMRUTHCK',16,C.white,700)+txt(43,129,'Open the live profile for solved counts, submissions and current rank.',13,C.silver)+txt(703,121,'↗',22,C.cyan,600,'text-anchor="middle"');
save('leetcode-full','Open Amruth C K’s live LeetCode profile',163,lc);
