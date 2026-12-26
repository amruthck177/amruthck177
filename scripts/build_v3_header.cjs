const fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'..'),OUT=path.join(ROOT,'assets/v3');fs.mkdirSync(OUT,{recursive:true});
const logo=fs.readFileSync(path.join(ROOT,'assets/ack-logo-dark.svg'),'utf8')
 .replace(/<svg[^>]*>/,'<svg x="457" y="69" width="276" height="199" viewBox="235 125 1070 770" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">')
 .replace(/<g mask=/g,'<g class="logo-motion" mask=');
const hero=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="760" height="330" viewBox="0 0 760 330" role="img" aria-label="Amruth C K, ACK Intelligence OS. Artificial Intelligence and Machine Learning engineering student, Yenepoya Institute of Technology. Learning software engineering and building practical applications.">
<title>Amruth C K | ACK Intelligence OS</title>
<defs>
 <linearGradient id="body" x1="0" y1="0" x2="1" y2=".85"><stop stop-color="#07111F"/><stop offset=".55" stop-color="#0B1B30"/><stop offset="1" stop-color="#10253F"/></linearGradient>
 <radialGradient id="glow"><stop stop-color="#00B4F0" stop-opacity=".17"/><stop offset="1" stop-color="#00B4F0" stop-opacity="0"/></radialGradient>
 <linearGradient id="accent"><stop stop-color="#00B4F0" stop-opacity="0"/><stop offset=".3" stop-color="#00B4F0"/><stop offset=".7" stop-color="#C0C9D4"/><stop offset="1" stop-color="#00B4F0" stop-opacity="0"/></linearGradient>
 <pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" fill="none" stroke="#3c6386" stroke-opacity=".13" stroke-width=".6"/></pattern>
 <clipPath id="shell"><rect x="1" y="1" width="758" height="328" rx="21"/></clipPath>
 <clipPath id="typing"><rect width="410" height="24" x="28" y="210"><animate attributeName="width" values="0;410;410" keyTimes="0;.36;1" dur="5s" fill="freeze"/></rect></clipPath>
</defs>
<style>text{font-family:Inter,system-ui,-apple-system,Segoe UI,Arial,sans-serif}.typing{clip-path:url(#typing)}@media(prefers-reduced-motion:reduce){.neural-motion,.logo-motion{display:none}.typing{clip-path:none}}</style>
<g clip-path="url(#shell)">
 <rect width="760" height="330" fill="url(#body)"/>
 <path d="M0 0H760V330H0Z" fill="url(#grid)" opacity=".55"/>
 <ellipse cx="598" cy="169" rx="223" ry="185" fill="url(#glow)"/>
 <g fill="none" stroke="#3B789B" stroke-width=".8" opacity=".23">
  <ellipse cx="598" cy="164" rx="154" ry="104" transform="rotate(-18 598 164)"/>
  <ellipse cx="598" cy="164" rx="173" ry="72" transform="rotate(28 598 164)"/>
  <path d="M456 80L509 104L535 54L620 72L682 48L724 100L693 147L746 200L690 252L622 222L582 275L512 254L460 205L488 166Z"/>
  <path d="M509 104L620 72L693 147L622 222L512 254L488 166L535 54M682 48L693 147L690 252M460 205L622 222L746 200"/>
 </g>
 <g fill="#67D5FF" opacity=".55">
  <circle cx="509" cy="104" r="2"/><circle cx="535" cy="54" r="2.4"/><circle cx="620" cy="72" r="2"/><circle cx="682" cy="48" r="2.6"/><circle cx="724" cy="100" r="2"/><circle cx="693" cy="147" r="2.6"/><circle cx="746" cy="200" r="2.1"/><circle cx="690" cy="252" r="2.4"/><circle cx="622" cy="222" r="2"/><circle cx="582" cy="275" r="2.2"/><circle cx="512" cy="254" r="2.6"/><circle cx="488" cy="166" r="2"/>
 </g>
 <g class="neural-motion"><circle r="2.8" fill="#E0F7FF"><animateMotion path="M509 104 L620 72 L693 147 L622 222 L512 254 L488 166 L509 104" dur="9s" repeatCount="indefinite"/></circle><circle r="2.2" fill="#00B4F0"><animateMotion path="M682 48 L724 100 L693 147 L746 200 L690 252 L622 222 L693 147 L682 48" dur="11s" repeatCount="indefinite"/></circle></g>
 <path d="M28 63H732" stroke="#203953"/>
 <rect x="28" y="27" width="3" height="18" rx="1.5" fill="#00b4f0"/>
 <text x="41" y="42" fill="#F5F7FA" font-size="14" font-weight="700" letter-spacing=".9">ACK INTELLIGENCE OS</text>
 <text x="28" y="104" fill="#7DDFFF" font-size="13" font-weight="650" letter-spacing=".5">AI &amp; ML ENGINEERING STUDENT</text>
 <text x="27" y="153" fill="#F5F7FA" font-size="44" font-weight="780" letter-spacing="-1.6">Amruth C K</text>
 <text x="29" y="184" fill="#C0C9D4" font-size="17" font-weight="550">Aspiring software engineer &amp; AI/ML developer</text>
 <g class="typing"><text x="29" y="227" fill="#7ddfff" font-size="15" font-family="monospace" font-weight="550">Learn continuously. Build practical applications.</text></g>
 ${logo}
 <path d="M28 267H432" stroke="#28475e"/>
 <text x="29" y="290" fill="#F5F7FA" font-size="13" font-weight="650">Yenepoya Institute of Technology</text>
 <text x="29" y="309" fill="#9dafc2" font-size="12">B.Tech · Artificial Intelligence &amp; ML · 2024–2028 (expected)</text>
 <rect x="25" y="325" width="710" height="2" rx="1" fill="url(#accent)" opacity=".8"/>
</g>
<rect x="1" y="1" width="758" height="328" rx="21" fill="none" stroke="#304A65"/>
</svg>`;
fs.writeFileSync(path.join(OUT,'hero.svg'),hero);
const items=[['about','About'],['skills','Skills'],['projects','Projects'],['analytics','Analytics'],['learning','Learning'],['contact','Contact'],['portfolio','Portfolio'],['linkedin','LinkedIn'],['resume','Resume'],['email','Email'],['text-version','Text version']];
for(let [id,label] of items){
 const button=`<svg xmlns="http://www.w3.org/2000/svg" width="142" height="40" viewBox="0 0 142 40" role="img" aria-label="${label}"><title>${label}</title><rect x="1" y="1" width="140" height="38" rx="9" fill="#10253F" stroke="#2B455E"/><circle cx="15" cy="20" r="2.5" fill="#00B4F0"/><text x="71" y="24.5" text-anchor="middle" font-family="system-ui,Segoe UI,Arial,sans-serif" font-size="13" font-weight="650" fill="#E6F2FC">${label}</text><path d="M124 15l5 5-5 5" fill="none" stroke="#7DDFFF" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
 fs.writeFileSync(path.join(OUT,id+'.svg'),button);
}
