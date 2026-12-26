const fs=require('fs'),path=require('path');
const OUT=path.resolve(__dirname,'../assets/v3/contact');fs.mkdirSync(OUT,{recursive:true});
const C={white:'#F5F7FA',silver:'#C0C9D4',muted:'#9DAFC2',cyan:'#7DDFFF',blue:'#00B4F0',panel:'#0C192A',navy:'#10253F',stroke:'#203953',border:'#304A65'};
const E=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const T=(x,y,t,n=13,c=C.silver,w=400,a='start')=>`<text x="${x}" y="${y}" font-size="${n}"${w===400?'':` font-weight="${w}"`} fill="${c}" text-anchor="${a}">${E(t)}</text>`;
const R=(x,y,w,h,fill=C.panel,stroke=C.stroke,r=11)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
const L=(x,y,arr,n=13,c=C.silver,lead=19)=>arr.map((t,i)=>T(x,y+i*lead,t,n,c)).join('');
const icons={
 internship:'M5 8H19A2 2 0 0 1 21 10V19H3V10A2 2 0 0 1 5 8Z M8 8V5H16V8 M3 13H21 M10 12V15H14V12',
 collaboration:'M5 18V15A4 4 0 0 1 9 11H15A4 4 0 0 1 19 15V18 M12 3A4 4 0 1 0 12 11A4 4 0 1 0 12 3 M2 19H22',
 freelance:'M3 5H21V18H3Z M7 10L5 12L7 14 M17 10L19 12L17 14 M13 8L11 16',
 growth:'M4 19V13H8V19 M10 19V9H14V19 M16 19V5H20V19 M3 21H21 M5 9L11 5L15 6L20 2',
 portfolio:'M3 4H21V20H3Z M3 8H21 M6 6H7 M10 6H11 M7 12H17 M7 16H14',
 resume:'M5 3H15L19 7V21H5Z M15 3V7H19 M8 11H16 M8 15H16 M8 18H13',
 linkedin:'M5 9V19 M5 5V5.1 M10 19V9 M10 13C10 9 19 7 19 13V19',
 email:'M3 5H21V19H3Z M3 5L12 13L21 5'
};
const I=(x,y,key)=>`<g transform="translate(${x} ${y})" stroke="${C.cyan}" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="${icons[key]}"/></g>`;
function shell(h,title,desc){
 return `<svg xmlns="http://www.w3.org/2000/svg" width="760" height="${h}" viewBox="0 0 760 ${h}" role="img" aria-label="${E(title)}"><title>${E(title)}</title><desc>${E(desc)}</desc><style>text{font-family:Inter,system-ui,-apple-system,Segoe UI,Arial,sans-serif}</style><defs><linearGradient id="shell" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#07111F"/><stop offset="1" stop-color="#0B1B30"/></linearGradient></defs>${R(1,1,758,h-2,'url(#shell)',C.border,19)}`;
}
const opportunities=[
 {title:'Internships',icon:'internship',focus:'Software development · AI / ML',lines:['Learn in an engineering team and contribute','to practical software, data or AI projects.'],extra:'Interest: development and applied AI roles'},
 {title:'Project collaboration',icon:'collaboration',focus:'Academic projects · hackathons',lines:['Collaborate on real problems and build','maintainable applications with peers.'],extra:'Interest: open-source learning and teamwork'},
 {title:'Freelance development',icon:'freelance',focus:'Web development · practical applications',lines:['Explore scoped website and small','application development opportunities.'],extra:'Interest: clearly defined project work'},
 {title:'Professional growth',icon:'growth',focus:'Mentorship · technical feedback',lines:['Learn from experienced developers, review','project decisions and grow engineering skills.'],extra:'Interest: networking and continuous learning'}
];
let s=shell(430,'Open to opportunities','Interested in software development and AI or ML internships, academic and hackathon collaboration, open-source learning, scoped freelance projects and professional mentorship. Connect through the separate portfolio, resume, LinkedIn and email links.');
s+=T(25,35,'Open to opportunities',23,C.white,700)+T(25,56,'Amruth C K · AI/ML engineering student · aspiring software engineer',13,C.muted);
s+=`<path d="M25 74H735" stroke="${C.stroke}"/><path d="M25 74H104" stroke="${C.blue}" stroke-width="2" stroke-linecap="round"/>`;
for(const [i,o] of opportunities.entries()){
 const x=25+(i%2)*360,y=89+Math.floor(i/2)*143;
 s+=R(x,y,350,133)+R(x+13,y+12,37,37,'#102B43','#26506C',9)+I(x+19,y+18,o.icon);
 s+=T(x+60,y+27,o.title,15,C.white,700)+T(x+60,y+45,o.focus,11.5,C.cyan,600);
 s+=L(x+14,y+69,o.lines,12.5,C.silver,18)+T(x+14,y+114,o.extra,11.2,C.muted,500);
}
s+=R(25,377,710,37,C.navy,'#294861',9)+T(39,400,'Contact and professional links',15,C.white,650)+T(720,400,'Choose a channel below',11.5,C.muted,400,'end')+'</svg>';
fs.writeFileSync(path.join(OUT,'opportunities.svg'),s);
const contacts=[
 ['portfolio','Portfolio','Selected projects and developer portfolio','View portfolio'],
 ['resume','Résumé','Academic background, experience and skills','View résumé'],
 ['linkedin','LinkedIn','Professional networking and career conversations','Connect'],
 ['email','Email','Internships, project enquiries and collaborations','Send email']
];
for(const [id,title,desc,cta] of contacts){
 let v=shell(68,title,desc);
 v+=R(17,11,44,44,'#102B43','#26506C',10)+I(27,21,id);
 v+=T(76,27,title,17,C.white,700)+T(76,45,desc,12.5,C.muted);
 v+=R(561,17,181,34,C.navy,'#294861',8)+T(651.5,39,cta+' ↗',13,C.cyan,700,'middle')+'</svg>';
 fs.writeFileSync(path.join(OUT,id+'.svg'),v);
}
