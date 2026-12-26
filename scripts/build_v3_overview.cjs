const fs=require('fs'),path=require('path');
const OUT=path.resolve(__dirname,'../assets/v3');
fs.mkdirSync(OUT,{recursive:true});
const C={bg:'#07111F',panel:'#0C192A',navy:'#10253F',border:'#203953',bright:'#7DDFFF',accent:'#00B4F0',silver:'#C0C9D4',white:'#F5F7FA',muted:'#9DAFC2'};
const e=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const R=(x,y,w,h,fill=C.panel,stroke=C.border,r=12)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
const T=(x,y,text,size=14,fill=C.white,weight=400,extra='')=>`<text x="${x}" y="${y}" font-size="${size}"${weight===400?'':` font-weight="${weight}"`} fill="${fill}"${extra?' '+extra:''}>${e(text)}</text>`;
const L=(x,y,a,size=14,fill=C.silver,lead=20)=>a.map((s,i)=>T(x,y+i*lead,s,size,fill)).join('');
const icon=(type,x,y)=>{
 const items={education:'M3 10L12 5L21 10L12 15Z M6 12V17C9 20 15 20 18 17V12 M21 10V17',spark:'M12 3V7 M12 17V21 M3 12H7 M17 12H21 M7 7L9 9 M15 15L17 17 M7 17L9 15 M15 9L17 7 M12 8L16 12L12 16L8 12Z',code:'M8 5L2 12L8 19 M16 5L22 12L16 19 M14 3L10 21',workflow:'M3 6H10V12H3Z M14 12H21V18H14Z M10 9H17V12 M6.5 12V15H14',layers:'M12 3L22 8L12 13L2 8Z M2 12L12 17L22 12 M2 16L12 21L22 16',target:'M12 3A9 9 0 1 0 21 12 M12 7A5 5 0 1 0 17 12 M12 12L20 4 M20 4V9 M20 4H15'};
 return R(x,y,36,36,'#102B43','#26506C',9)+`<g transform="translate(${x+6} ${y+6})" fill="none" stroke="${C.bright}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="${items[type]}"/></g>`;
};
let s=`<defs><linearGradient id="shell" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#07111F"/><stop offset="1" stop-color="#0B1B30"/></linearGradient><linearGradient id="academic" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#10253F"/><stop offset="1" stop-color="#0C192A"/></linearGradient></defs>
<rect x="1" y="1" width="758" height="729" rx="20" fill="url(#shell)" stroke="#304A65"/>
${T(26,35,'Developer overview',23,C.white,720)}
${T(26,57,'Academic foundations, applied projects and a clear learning direction.',13,C.muted)}
<path d="M26 74H734" stroke="#203953"/><path d="M26 74H104" stroke="#00B4F0" stroke-width="2" stroke-linecap="round"/>
${R(26,91,392,199)}
${T(44,119,'About me',17,C.bright,700)}
${L(44,145,['I am an Artificial Intelligence and Machine','Learning engineering student who enjoys','turning practical problems into software.','I learn by building projects, understanding','system components, testing behavior and','improving implementations.'],14,C.silver,19)}
${T(44,270,'Goal: a capable software engineer and AI/ML developer.',11.6,C.bright,600)}
${R(434,91,300,199,'url(#academic)','#294861')}
${icon('education',449,104)}
${T(495,119,'Academic profile',16,C.white,700)}
${T(495,136,'Undergraduate student',11,C.muted,500)}
${T(449,166,'B.E. in Artificial Intelligence & ML',14,C.white,650)}
${T(449,188,'Yenepoya Institute of Technology',13,C.silver,500)}
${R(449,205,268,33,'#0C192A','#27445F',8)}
${T(463,226,'2024',14,C.bright,700)}${T(583,226,'2028 (expected)',13,C.white,600)}
<path d="M506 220H575" stroke="#36718E" stroke-width="1.5"/><circle cx="506" cy="220" r="2.5" fill="#00B4F0"/><circle cx="575" cy="220" r="2.5" fill="#7DDFFF"/>
${T(449,260,'Focus: AI, ML, computer science and math',11.7,C.muted)}
${T(26,322,'Areas I work on and explore',18,C.white,700)}
`;
const focus=[
 ['spark','Artificial intelligence & ML',['Applied AI integrations, document analysis','and learning core machine learning concepts.']],
 ['code','Full-stack development',['Python application logic, REST APIs,','responsive interfaces and databases.']],
 ['workflow','Academic automation',['GPA planning, classroom attendance','and constraint-based timetable scheduling.']],
 ['layers','Problem solving',['Data structures, algorithms, optimization','and understanding system design.']]
];
focus.forEach(([i,title,desc],j)=>{
 const x=26+(j%2)*362,y=337+Math.floor(j/2)*112;
 s+=R(x,y,346,100)+icon(i,x+14,y+13)+T(x+62,y+31,title,15,C.bright,700)+L(x+14,y+64,desc,13,C.silver,18);
});
s+=T(26,575,'Current direction',18,C.white,700);
const direction=[
 ['Strengthen foundations',['Advanced Python, DSA','and ML fundamentals.']],
 ['Build and improve',['Develop full-stack projects','and test their behavior.']],
 ['Gain experience',['Learn through teamwork,','internships and feedback.']]
];
direction.forEach(([title,a],i)=>{
 const x=26+i*241,y=589;
 s+=R(x,y,225,82,C.navy,'#294861',11)+T(x+14,y+25,title,14,C.bright,700)+L(x+14,y+47,a,13,C.silver,17);
});
s+=R(26,684,708,30,'#0C192A','#203953',8)+T(40,703,'Learning through coursework, personal projects and team collaborations.',12,C.muted,500);
const result=`<svg xmlns="http://www.w3.org/2000/svg" width="760" height="731" viewBox="0 0 760 731" role="img" aria-label="About Amruth C K: B.E. in Artificial Intelligence &amp; Machine Learning student at Yenepoya Institute of Technology, 2024 to 2028 expected. AI and ML, full-stack development, academic automation and problem solving. Goals: Python, DSA, ML fundamentals, project delivery and collaboration."><title>ACK Developer Overview</title><style>text{font-family:Inter,system-ui,-apple-system,Segoe UI,Arial,sans-serif}</style>${s}</svg>`;
fs.writeFileSync(path.join(OUT,'overview.svg'),result);
