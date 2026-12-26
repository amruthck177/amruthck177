const fs=require('fs'),path=require('path');
const OUT=path.resolve(__dirname,'../assets/v3/learning');fs.mkdirSync(OUT,{recursive:true});
const C={white:'#F5F7FA',silver:'#C0C9D4',muted:'#9DAFC2',cyan:'#7DDFFF',blue:'#00B4F0',panel:'#0C192A',navy:'#10253F',border:'#203953'};
const E=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const T=(x,y,v,n=13,c=C.silver,w=400,anchor='start')=>`<text x="${x}" y="${y}" font-size="${n}"${w===400?'':` font-weight="${w}"`} fill="${c}" text-anchor="${anchor}">${E(v)}</text>`;
const R=(x,y,w,h,fill=C.panel,stroke=C.border,r=11)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
const L=(x,y,lines,n=13,c=C.silver,step=19)=>lines.map((s,i)=>T(x,y+i*step,s,n,c)).join('');
const line=(x1,y1,x2,y2,color=C.border,w=1)=>`<path d="M${x1} ${y1}H${x2}V${y2}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`;
const arrow=(x,y)=>`<path d="M${x} ${y-5}v10m-4 -4 4 4 4 -4" stroke="${C.cyan}" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
function frame(h,title,subtitle,desc){
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 ${h}" width="760" height="${h}" role="img" aria-label="${E(title)}"><title>${E(title)}</title><desc>${E(desc)}</desc><style>text{font-family:Inter,system-ui,-apple-system,Segoe UI,Arial,sans-serif}</style><defs><linearGradient id="shell" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#07111F"/><stop offset="1" stop-color="#0B1B30"/></linearGradient></defs>${R(1,1,758,h-2,'url(#shell)','#304A65',19)}${T(25,35,title,23,C.white,700)}${T(25,56,subtitle,13,C.muted)}${line(25,74,735,74)}${line(25,74,103,74,C.blue,2)}`;
}
const tracks=[
 {title:'Python foundations',tag:'PY',topics:['Modules and packages • virtual environments','Exceptions • OOP • application organisation'],out:'Practice: build structured Python utilities with tests.'},
 {title:'Data structures & algorithms',tag:'DSA',topics:['Arrays • strings • hashing • sorting • linked lists','Stacks • queues • recursion • trees • graphs','Greedy methods • dynamic programming'],out:'Practice: solve progressively harder problems.'},
 {title:'Software engineering',tag:'SE',topics:['Readable code • modular architecture • Git','REST APIs • databases • testing • deployments','Frontend and backend integration'],out:'Practice: design, build, test and document features.'},
 {title:'AI & machine learning',tag:'AI',topics:['Core concepts • data preparation • model building','Evaluation • practical use of AI tools'],out:'Practice: implement and evaluate small AI experiments.'},
 {title:'System design',tag:'SD',topics:['Requirements • architecture • data flow','API contracts • service boundaries • reliability'],out:'Practice: design a small system from requirements.'},
 {title:'UI / UX development',tag:'UX',topics:['Responsive layouts • accessibility • usability','Interface hierarchy • user flows • prototyping'],out:'Practice: build usable interfaces and iterate.'}
];
let s=frame(832,'Learning roadmap','Ongoing development as an AI/ML engineering student and aspiring software engineer.','A self-reported baseline of Python loops, lists, dictionaries and functions. Six learning tracks: Python foundations, data structures and algorithms, software engineering, AI and machine learning, system design, and UI/UX. Topics and practice outcomes are goals, not claims of mastery.');
s+=R(25,89,710,69,C.navy,'#294861')+T(40,111,'Starting foundation',15,C.white,700)+T(40,134,'Python loops, lists, dictionaries and functions — familiar; continuing to strengthen.',13,C.silver)+arrow(380,169);
s+=T(25,190,'Learning tracks',16,C.white,700)+T(735,190,'Topics + hands-on practice goals',11,C.muted,400,'end');
function wrap(s,max){const out=[];let line='';for(const word of s.split(' ')){if(line&&line.length+word.length+1>max){out.push(line);line=word}else line+=(line?' ':'')+word}if(line)out.push(line);return out}
for(const [i,t] of tracks.entries()){
 const y=203+i*98;
 s+=R(25,y,710,88)+R(39,y+15,43,43,'#102B43','#26506C',9)+T(60.5,y+41,t.tag,13,C.cyan,700,'middle');
 s+=T(95,y+23,t.title,15,C.white,700);
 s+=L(95,y+44,t.topics,12,C.silver,16);
 s+=T(444,y+23,'Practice goal',11,C.cyan,650);
 s+=L(444,y+44,wrap(t.out.replace('Practice: ',''),34),12,C.silver,16);
}
s+=T(25,815,'Roadmap reflects learning priorities; no completion percentages or proficiency scores are implied.',11,C.muted)+'</svg>';
fs.writeFileSync(path.join(OUT,'roadmap.svg'),s);

let p=frame(370,'Coding practice','LeetCode · deliberate problem solving and regular revision.','LeetCode account AMRUTHCK. A proposed practice loop: understand constraints, plan approach, implement, test edge cases, analyze complexity, review and revisit. Click through to the official live profile for current solved counts, submissions and rank.');
p+=R(25,89,710,73,C.navy,'#294861')+T(40,113,'AMRUTHCK',20,C.white,700)+T(40,136,'Official profile • solved problems, submissions and current rank',13,C.silver)+R(572,108,147,33,'#102B43','#26506C',8)+T(645,129,'Open LeetCode ↗',12,C.cyan,700,'middle');
p+=T(25,188,'Problem-solving routine',16,C.white,650);
const steps=[['Understand','Read constraints'],['Plan','Choose approach'],['Implement','Write clean code'],['Test','Check edge cases'],['Analyze','Time + space'],['Review','Revisit patterns']];
steps.forEach(([name,note],i)=>{
 const x=25+i*119;
 p+=R(x,202,111,60)+T(x+55.5,225,name,13,C.cyan,700,'middle')+T(x+55.5,246,note,10.5,C.muted,400,'middle');
 if(i<5)p+=`<path d="M${x+112} 232h6" stroke="${C.blue}" stroke-width="1.5"/>`;
});
p+=R(25,278,710,67)+T(40,299,'Practice priorities',14,C.white,650);
p+=T(40,321,'Pattern recognition • alternate solutions • complexity analysis • spaced revision',13,C.silver);
p+=T(25,361,'Live statistics are available on LeetCode; this graphic does not invent current counts or rank.',11,C.muted)+'</svg>';
fs.writeFileSync(path.join(OUT,'coding-practice.svg'),p);
