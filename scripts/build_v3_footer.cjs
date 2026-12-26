const fs=require('fs'),path=require('path');
const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="760" height="133" viewBox="0 0 760 133" role="img" aria-label="ACK Intelligence OS, Amruth C K. Back to top.">
<title>ACK Intelligence OS — back to top</title>
<desc>Amruth C K, AI and ML engineering student. Learn continuously. Build thoughtfully. Improve with evidence. Select this closing panel to return to the profile navigation.</desc>
<style>text{font-family:Inter,system-ui,-apple-system,Segoe UI,Arial,sans-serif}</style>
<defs><linearGradient id="shell" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#07111F"/><stop offset=".6" stop-color="#0B1B30"/><stop offset="1" stop-color="#10253F"/></linearGradient><linearGradient id="accent"><stop stop-color="#00B4F0" stop-opacity="0"/><stop offset=".35" stop-color="#00B4F0"/><stop offset=".65" stop-color="#C0C9D4"/><stop offset="1" stop-color="#00B4F0" stop-opacity="0"/></linearGradient></defs>
<rect x="1" y="1" width="758" height="131" rx="19" fill="url(#shell)" stroke="#304A65"/>
<rect x="25" y="23" width="3" height="17" rx="1.5" fill="#00B4F0"/>
<text x="38" y="36" font-size="14" font-weight="700" fill="#F5F7FA" letter-spacing=".9">ACK INTELLIGENCE OS</text>
<text x="25" y="67" font-size="18" font-weight="700" fill="#F5F7FA">Amruth C K</text>
<text x="25" y="88" font-size="13" fill="#C0C9D4">Learn continuously. Build thoughtfully. Improve with evidence.</text>
<path d="M25 105H735" stroke="#203953"/>
<text x="25" y="120" font-size="10.5" fill="#9DAFC2">AI &amp; ML engineering student · aspiring software engineer</text>
<rect x="573" y="28" width="160" height="46" rx="10" fill="#10253F" stroke="#294861"/>
<path d="M590 55V43M585 48L590 43L595 48" stroke="#7DDFFF" stroke-width="1.7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<text x="657" y="56" font-size="14" font-weight="650" text-anchor="middle" fill="#7DDFFF">Back to top</text>
<rect x="25" y="128" width="710" height="2" rx="1" fill="url(#accent)" opacity=".85"/>
</svg>`;
fs.writeFileSync(path.resolve(__dirname,'../assets/v3/footer.svg'),svg);
