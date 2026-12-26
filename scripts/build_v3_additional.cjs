const fs=require('fs'),path=require('path');
const OUT=path.resolve(__dirname,'../assets/v3/additional');fs.mkdirSync(OUT,{recursive:true});
const C={white:'#F5F7FA',silver:'#C0C9D4',muted:'#9DAFC2',cyan:'#7DDFFF',navy:'#10253F',stroke:'#203953',border:'#304A65'};
const E=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const T=(x,y,t,n=13,c=C.silver,w=400,a='start')=>`<text x="${x}" y="${y}" font-size="${n}"${w===400?'':` font-weight="${w}"`} fill="${c}" text-anchor="${a}">${E(t)}</text>`;
const R=(x,y,w,h,fill='#0C192A',stroke=C.stroke,r=11)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
const data=[
 {id:'aetheria',repo:'Atheria',name:'Aetheria',tag:'WEB',category:'Web application',desc:'A wellness journal with mood tracking, breathing and meditation tools.'},
 {id:'calculator',repo:'calculator_with_ai',name:'Calculator with AI',tag:'AI',category:'AI application',desc:'A scientific calculator with a Gemini-assisted maths tutor.'},
 {id:'campusledger',repo:'Student_management_system',name:'CampusLedger',tag:'EDU',category:'Academic application',desc:'A college management application for student and academic records.'},
 {id:'campusfind',repo:'CampusFind',name:'CampusFind',tag:'EDU',category:'Academic application',desc:'A campus lost-and-found portal for reporting and claiming items.'},
 {id:'tradedesk',repo:'trade_desk',name:'TradeDesk',tag:'WEB',category:'Business application',desc:'A field-service tool for recording jobs and generating invoices.'},
 {id:'atmosvibe',repo:'weather_app',name:'AtmosVibe',tag:'WEB',category:'Utility',desc:'A weather dashboard for forecasts and map-based weather information.'},
 {id:'securegen',repo:'Password_generator',name:'SecureGen',tag:'UTIL',category:'Utility',desc:'A configurable password generator with a React interface.'},
 {id:'xp-card',repo:'xp_card',name:'XP & Streak Card',tag:'XP',category:'Gamification',desc:'A gamified activity tracker with quests, XP and streak history.'},
 {id:'space-escaper',repo:'space_escaper',name:'Space Escaper',tag:'GAME',category:'Game',desc:'A browser arcade shooter with asteroids, power-ups and leaderboards.'},
 {id:'deadbeef',repo:'DEADBEEF',name:'DEADBEEF',tag:'GAME',category:'Game',desc:'A browser survival game with escalating hazards and accessibility controls.'},
 {id:'gradepilot',repo:'GradePilot',name:'GradePilot',tag:'EDU',category:'Academic application · In development',desc:'In development: VTU academic planning MVP (FastAPI/SQLite); integration pending.'}
];
const shell=(h,title,desc)=>`<svg xmlns="http://www.w3.org/2000/svg" width="760" height="${h}" viewBox="0 0 760 ${h}" role="img" aria-label="${E(title)}"><title>${E(title)}</title><desc>${E(desc)}</desc><style>text{font-family:Inter,system-ui,-apple-system,Segoe UI,Arial,sans-serif}</style>${R(1,1,758,h-2,'#07111F',C.border,15)}`;
let intro=shell(86,'Additional projects','Selected public projects with documented setup and implemented core source. Descriptions identify the demonstrated scope, rather than asserting production readiness or end-to-end testing.');
intro+=T(25,34,'Additional projects',23,C.white,700)+T(25,56,'Selected public repositories with implemented core features and documented setup.',13,C.muted)+'<path d="M25 73H735" stroke="#203953"/><path d="M25 73H103" stroke="#00B4F0" stroke-width="2" stroke-linecap="round"/></svg>';
fs.writeFileSync(path.join(OUT,'intro.svg'),intro);
for(const p of data){
 let s=shell(85,p.name,p.category+'. '+p.desc+' Select to view source repository.');
 s+=R(17,19,52,46,'#102B43','#26506C',10)+T(43,47,p.tag,12,C.cyan,700,'middle');
 s+=T(83,29,p.name,17,C.white,700)+T(83,48,p.desc,13,C.silver)+T(83,66,p.category,11,C.muted,500);
 s+=R(620,24,122,36,C.navy,'#294861',8)+T(681,47,'Repository ↗',12,C.cyan,700,'middle')+'</svg>';
 fs.writeFileSync(path.join(OUT,p.id+'.svg'),s);
}
