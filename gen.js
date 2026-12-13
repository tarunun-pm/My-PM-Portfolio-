const fs=require('fs');const A=__dirname.replace(/\\\\/g,'/')+'/assets/';
const INK='#121212',G='#2B493C',T='#DDE6E0',GR='#5C5C57',S='#D9D6CC';
const w=(n,s)=>fs.writeFileSync(A+n,s);

// Presentation-only crops of existing site assets. Originals stay untouched.
// Embed raster bytes so these SVGs remain self-contained when loaded as <img>.
const raster=name=>`data:image/${name.endsWith('.jpg')?'jpeg':'png'};base64,${fs.readFileSync(A+name).toString('base64')}`;
const boardRaster=raster('board-discovery.png');
w('research-discovery-crop.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 770 468"><defs><clipPath id="needs"><rect width="250" height="468"/></clipPath><clipPath id="questions"><rect x="270" width="500" height="468"/></clipPath></defs><rect width="770" height="468" fill="#fff"/><image href="${boardRaster}" width="1040" height="468" clip-path="url(#needs)"/><image href="${boardRaster}" x="-270" width="1040" height="468" clip-path="url(#questions)"/></svg>`);
const cropRaster=(output,input,x,y,width,height,nativeWidth,nativeHeight)=>w(output,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}"><defs><clipPath id="crop"><rect width="${width}" height="${height}"/></clipPath></defs><image href="${raster(input)}" x="${-x}" y="${-y}" width="${nativeWidth}" height="${nativeHeight}" clip-path="url(#crop)"/></svg>`);
cropRaster('research-wireframes-crop.svg','wireframes.png',0,64,1210,256,1210,320);
cropRaster('research-scheduling-crop.svg','research-scheduling.jpg',322,310,260,350,595,1678);
cropRaster('research-booking-crop.svg','flow-booking.png',0,0,680,410,772,436);
const open=(vb,extra='')=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" fill="none" stroke="${INK}" ${extra.includes('stroke-width')?'':'stroke-width="1.5"'} stroke-linecap="square" font-family="IBM Plex Mono, monospace" ${extra}>`;

// 1 venue registry: nested hierarchy
w('ill-venue.svg',open('0 0 400 260')+`
<rect x="20" y="20" width="360" height="220"/>
<text x="32" y="40" font-size="10" fill="${GR}" stroke="none">PROJECT</text>
<rect x="40" y="56" width="150" height="164" fill="${T}" stroke="${G}"/>
<rect x="210" y="56" width="150" height="164" />
<text x="50" y="74" font-size="10" fill="${GR}" stroke="none">CLUSTER</text>
<rect x="54" y="86" width="122" height="64" stroke="${G}" fill="#fff"/>
<rect x="64" y="100" width="46" height="36" stroke="${G}"/><rect x="118" y="100" width="46" height="36" stroke="${G}"/>
<rect x="54" y="160" width="122" height="46" stroke="${G}" fill="#fff"/><line x1="115" y1="160" x2="115" y2="206" stroke="${G}"/>
<rect x="224" y="86" width="122" height="46"/><line x1="285" y1="86" x2="285" y2="132"/>
<rect x="224" y="144" width="122" height="62"/><line x1="224" y1="175" x2="346" y2="175"/><line x1="285" y1="144" x2="285" y2="206"/>
<circle cx="340" cy="40" r="6" fill="${G}" stroke="none"/></svg>`);

// 2 booking: slot grid
let cells='';const cols=5,rows=5;
for(let c=0;c<cols;c++)for(let r=0;r<rows;r++){const x=70+c*58,y=58+r*34;const filled=[[0,1],[0,2],[1,3],[2,0],[2,1],[3,2],[3,3],[4,1]].some(p=>p[0]==c&&p[1]==r);const sel=(c==2&&r==3);
 cells+=`<rect x="${x}" y="${y}" width="52" height="28" ${sel?`fill="${G}" stroke="${G}"`:filled?`fill="${T}" stroke="${G}"`:`stroke="${S}"`}/>`;}
let hdr='';['MON','TUE','WED','THU','FRI'].forEach((d,i)=>hdr+=`<text x="${96+i*58}" y="48" font-size="9" fill="${GR}" stroke="none" text-anchor="middle">${d}</text>`);
let tm='';['06','08','10','12','14'].forEach((d,i)=>tm+=`<text x="58" y="${76+i*34}" font-size="9" fill="${GR}" stroke="none" text-anchor="end">${d}</text>`);
w('ill-booking.svg',open('0 0 400 260')+hdr+tm+cells+`<text x="212" y="250" font-size="10" fill="${G}" stroke="none" text-anchor="middle">ONE SLOT, ONE OWNER, ONE PAYMENT</text></svg>`);

// 3 ticket
let qr='';const q=[[0,0],[1,0],[2,0],[4,0],[0,1],[2,1],[3,1],[0,2],[1,2],[2,2],[4,2],[1,3],[3,3],[4,3],[0,4],[2,4],[3,4]];
q.forEach(([a,b])=>qr+=`<rect x="${252+a*14}" y="${82+b*14}" width="12" height="12" fill="${INK}" stroke="none"/>`);
w('ill-ticketing.svg',open('0 0 400 260')+`
<path d="M40 60 H340 V112 a14 14 0 0 0 0 28 V200 H40 V140 a14 14 0 0 0 0 -28 Z" fill="#fff"/>
<line x1="226" y1="60" x2="226" y2="200" stroke-dasharray="4 5"/>
<text x="62" y="92" font-size="10" fill="${GR}" stroke="none">ADMIT ONE</text>
<line x1="62" y1="112" x2="190" y2="112" stroke="${G}" stroke-width="3"/>
<line x1="62" y1="132" x2="160" y2="132" stroke="${S}"/><line x1="62" y1="148" x2="176" y2="148" stroke="${S}"/>
<text x="62" y="184" font-size="10" fill="${G}" stroke="none">ZONE · GATE · CATEGORY</text>${qr}</svg>`);

// 4 bracket
{let out="";let ys=[0,1,2,3,4,5,6,7].map(i=>34+i*28);let x=24,wd=64,gap=36;
 for(let r=0;r<4;r++){ ys.forEach(y=>out+=`<rect x="${x}" y="${y-10}" width="${wd}" height="20" ${r==3?`fill="${G}" stroke="${G}"`:(r==2?`fill="${T}" stroke="${G}"`:"")}/>`);
  if(r<3){const nx=x+wd+gap/2;let ny=[];for(let i=0;i<ys.length;i+=2){const m=(ys[i]+ys[i+1])/2;out+=`<path d="M${x+wd} ${ys[i]} H${nx} V${ys[i+1]} H${x+wd} M${nx} ${m} H${x+wd+gap}"/>`;ny.push(m)};ys=ny;x=x+wd+gap}}
 w("ill-tournament.svg",open("0 0 400 260")+out+"</svg>");}
// 5 athlete: trend + bars
const pts=[[40,170],[90,150],[140,158],[190,120],[240,128],[290,90],[340,70]];
w('ill-athlete.svg',open('0 0 400 260')+`
<line x1="30" y1="200" x2="370" y2="200" stroke="${S}"/><line x1="30" y1="140" x2="370" y2="140" stroke="${S}"/><line x1="30" y1="80" x2="370" y2="80" stroke="${S}"/>
<polyline points="${pts.map(p=>p.join(',')).join(' ')}" stroke="${G}" stroke-width="2.5" stroke-linejoin="round"/>
${pts.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="${i==6?6:3.5}" fill="${i==6?G:'#fff'}" stroke="${G}"/>`).join('')}
${[26,44,34,52,40,60,48].map((h,i)=>`<rect x="${34+i*50}" y="${244-h*0.9}" width="14" height="${h*0.9}" fill="${T}" stroke="${G}"/>`).join('')}
<rect x="30" y="24" width="136" height="22" fill="#fff"/><text x="38" y="39" font-size="10" fill="${GR}" stroke="none">PRIVATE BY DESIGN</text></svg>`);

// 6 team prep: table -> funnel -> box
w('ill-teamprep.svg',open('0 0 400 260')+`
<rect x="24" y="54" width="130" height="152" fill="#fff"/>
${[0,1,2,3,4].map(i=>`<line x1="24" y1="${84+i*24}" x2="154" y2="${84+i*24}" stroke="${S}"/>`).join('')}
<line x1="74" y1="54" x2="74" y2="206" stroke="${S}"/><rect x="24" y="54" width="130" height="30" fill="${T}" stroke="${G}"/>
<path d="M170 100 H212 M200 90 L212 100 L200 110"/><path d="M170 160 H212 M200 150 L212 160 L200 170" stroke="${G}"/>
<path d="M228 70 H318 L290 150 H256 Z" fill="${T}" stroke="${G}"/><line x1="273" y1="150" x2="273" y2="180" stroke="${G}"/>
<rect x="240" y="180" width="66" height="40" fill="${G}" stroke="${G}"/><text x="273" y="205" font-size="10" fill="#fff" stroke="none" text-anchor="middle">GAMES</text>
<path d="M330 150 H376" stroke-dasharray="4 4" stroke="${GR}"/><text x="353" y="140" font-size="9" fill="${GR}" stroke="none" text-anchor="middle">FREE</text></svg>`);

// quadrant
const F=[["Venue hierarchy",.22,.91,"r"],["Activation and upload",.12,.84,"r"],["Online payment",.30,.79,"r"],["Module toggles",.18,.72,"r"],["Slot creation",.46,.92,"r"],["Map view",.40,.70,"r"],["Training and attendance",.34,.62,"r"],["Refund and policy",.62,.84,"r"],["Scoring engine",.78,.87,"r"],["Draw and brackets",.66,.74,"r"],["Person identity",.58,.66,"r"],["Readiness",.54,.54,"r"],["AI injury risk",.90,.55,"l"],["Payment dashboard",.30,.38,"r"],["Map-based editing",.70,.35,"r"],["Wearables",.90,.28,"l"]];
const px=70,py=30,pw=700,ph=420;
let qd=open(`0 0 820 510`,'stroke-width="1"');
qd+=`<rect x="${px}" y="${py}" width="${pw}" height="${ph}" fill="#fff" stroke="${INK}"/>`;
qd+=`<rect x="${px}" y="${py}" width="${pw/2}" height="${ph/2}" fill="${T}" stroke="none"/>`;
qd+=`<line x1="${px+pw/2}" y1="${py}" x2="${px+pw/2}" y2="${py+ph}" stroke="${S}"/><line x1="${px}" y1="${py+ph/2}" x2="${px+pw}" y2="${py+ph/2}" stroke="${S}"/>`;
qd+=`<text x="${px+14}" y="${py+26}" font-size="12" fill="${G}" stroke="none" letter-spacing="1.5">DO FIRST</text><text x="${px+pw-14}" y="${py+26}" font-size="12" fill="${GR}" stroke="none" text-anchor="end" letter-spacing="1.5">PHASE IT</text><text x="${px+14}" y="${py+ph-16}" font-size="12" fill="${GR}" stroke="none" letter-spacing="1.5">FILL IN</text><text x="${px+pw-14}" y="${py+ph-16}" font-size="12" fill="${GR}" stroke="none" text-anchor="end" letter-spacing="1.5">PARK</text>`;
F.forEach(([n,x,y,sd])=>{const cx=px+x*pw,cy=py+(1-y)*ph;const first=(x<.5&&y>.5);qd+=`<circle cx="${cx}" cy="${cy}" r="${first?6:5}" fill="${first?G:'#fff'}" stroke="${first?G:INK}" stroke-width="1.5"/><text x="${sd=='l'?cx-11:cx+11}" y="${cy+4}" ${sd=='l'?'text-anchor="end"':''} font-size="11" fill="${INK}" stroke="none">${n}</text>`});
qd+=`<text x="${px+pw/2}" y="${py+ph+34}" font-size="11" fill="${GR}" stroke="none" text-anchor="middle" letter-spacing="1.5">COMPLEXITY  →</text><text transform="translate(26 ${py+ph/2}) rotate(-90)" font-size="11" fill="${GR}" stroke="none" text-anchor="middle" letter-spacing="1.5">IMPACT  →</text></svg>`;
w('quadrant.svg',qd);

// gantt
const start=new Date('2026-12-15'),end=new Date('2027-05-10'),span=(end-start)/864e5;
const gx=210,gw=590,rowH=30;const X=d=>gx+((new Date(d)-start)/864e5)/span*gw;
const L=[['FOUNDATION'],['Venue registry enhancements','2026-12-15',60,'g'],['FREE TOOL AND DATA LOAD'],['V1 spec','2026-12-15',14,'g'],['V1 build','2026-12-29',45,'g'],['Data contract','2026-12-29',30,'g'],['Load build and test','2027-01-28',30,'g'],['PROGRAMME A'],['Booking configuration','2026-12-20',35,'g'],['Ticketing configuration','2027-01-24',30,'g'],['Tournament setup','2027-01-10',60,'g'],['UAT and training','2027-02-23',21,'g'],['PROGRAMME B'],['Ticketing go-live','2026-12-20',40,'g'],['Booking verification','2027-01-05',30,'g'],['Athlete pilot','2027-02-04',45,'g'],['EXTERNAL DEPENDENCY'],['External system (other owner)','2027-01-15',90,'x']];
const H=L.length*rowH+70;let gt=open(`0 0 820 ${H}`,'stroke-width="1"');
['2026-12-15','2027-01-15','2027-02-15','2027-03-15','2027-04-15'].forEach(d=>{const x=X(d);gt+=`<line x1="${x}" y1="36" x2="${x}" y2="${H-20}" stroke="${S}"/><text x="${x+4}" y="28" font-size="10" fill="${GR}" stroke="none">${new Date(d).toLocaleString('en',{month:'short'}).toUpperCase()} ${new Date(d).getFullYear()}</text>`});
L.forEach((r,i)=>{const y=44+i*rowH;if(r.length==1){gt+=`<text x="12" y="${y+18}" font-size="10" fill="${G}" stroke="none" letter-spacing="1.5">${r[0]}</text>`;return}
 const [n,s,d,k]=r;const x=X(s),wd=d/span*gw;gt+=`<text x="24" y="${y+17}" font-size="11" fill="${INK}" stroke="none">${n}</text><rect x="${x}" y="${y+5}" width="${wd}" height="16" fill="${k=='x'?'#fff':G}" stroke="${k=='x'?GR:G}" ${k=='x'?'stroke-dasharray="4 3"':''}/>`});
const mx=X('2027-05-01');gt+=`<line x1="${mx}" y1="36" x2="${mx}" y2="${H-20}" stroke="${INK}" stroke-width="1.5"/><path d="M${mx-6} ${H-14} L${mx} ${H-24} L${mx+6} ${H-14} Z" fill="${INK}" stroke="none"/><text x="${mx-8}" y="${H-3}" font-size="10" fill="${INK}" stroke="none" text-anchor="end">HARD DATE</text></svg>`;
w('gantt.svg',gt);

// booking versions timeline
w('ill-versions.svg',open('0 0 820 200','stroke-width="1.5"')+`
<line x1="60" y1="100" x2="760" y2="100" stroke="${INK}"/>
${[['V1','Slots, payment,','receipts, history',100],['V2','Subscriptions,','operational reports',360],['V3','Multi-day slots, blocking,','booking-native price',620]].map(([v,a,b,x],i)=>`<circle cx="${x}" cy="100" r="9" fill="${i<2?G:'#fff'}" stroke="${G}" stroke-width="2"/><text x="${x}" y="68" font-size="18" fill="${INK}" stroke="none" text-anchor="middle" font-family="Newsreader, Georgia, serif">${v}</text><text x="${x}" y="136" font-size="11" fill="${INK}" stroke="none" text-anchor="middle">${a}</text><text x="${x}" y="152" font-size="11" fill="${GR}" stroke="none" text-anchor="middle">${b}</text>`).join('')}
</svg>`);
// Chapter-based reconstructions, not reproductions of original research artifacts.
// Same 400 × 260 viewBox, square corners, ink strokes and forest accents.
const safe=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const label=(x,y,text,{size=11,color=INK,anchor='start'}={})=>`<text x="${x}" y="${y}" font-size="${size}" fill="${color}" stroke="none" text-anchor="${anchor}">${safe(text)}</text>`;
const box=(x,y,width,height,{fill='#fff',color=INK,dashed=false}={})=>`<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="${fill}" stroke="${color}"${dashed?' stroke-dasharray="4 4"':''}/>`;
const arrow=(x1,y,x2,{color=G,dashed=false}={})=>`<path d="M${x1} ${y} H${x2} M${x2-6} ${y-5} L${x2} ${y} L${x2-6} ${y+5}" stroke="${color}"${dashed?' stroke-dasharray="4 4"':''}/>`;
const diagram=(file,title,content)=>w(file,open('0 0 400 260')+label(20,28,title,{size:10,color:GR})+content+'</svg>');

// Chapter 09: physical identity versus operational data, then disable impact.
diagram('case-registry-ownership.svg','OWNERSHIP BEFORE SCREENS',
  box(20,54,165,154,{fill:T,color:G})+box(215,54,165,154)+
  label(34,79,'REGISTRY',{color:G})+label(229,79,'BOOKING')+
  label(34,112,'Place IDs')+label(34,136,'Geography')+label(34,160,'Type and sport')+label(34,184,'Place status')+
  label(229,112,'Price')+label(229,136,'Capacity')+label(229,160,'Availability')+label(229,184,'Reservations')+
  arrow(185,102,215)+label(200,235,'Read the place. Own the operation.',{size:10,anchor:'middle'}));
diagram('case-registry-change.svg','DISABLE WITHOUT ERASING HISTORY',
  box(20,54,360,42,{fill:T,color:G})+label(200,80,'Zone becomes unavailable',{anchor:'middle',color:G})+
  `<path d="M200 96 V118 M100 118 H300 M100 118 V136 M300 118 V136"/>`+
  box(20,136,160,62)+box(220,136,160,62)+label(100,160,'Consumers react',{anchor:'middle'})+
  label(100,181,'History stays',{size:10,anchor:'middle',color:GR})+label(300,160,'Sold tickets?',{anchor:'middle'})+
  label(300,181,'Response unresolved',{size:10,anchor:'middle',color:GR})+
  label(200,235,'A cascade needs an impact owner.',{size:10,anchor:'middle'}));

// Chapter 11: role ∩ scope and the audited entry path.
diagram('case-ticketing-access.svg','A ROLE DOES NOT PICK THE EVENTS',
  box(20,56,165,84,{fill:T,color:G})+box(215,56,165,84)+
  label(102,84,'ROLE',{anchor:'middle',color:G})+label(102,112,'Allowed actions',{anchor:'middle'})+
  label(298,84,'SCOPE',{anchor:'middle'})+label(298,112,'Allowed events',{anchor:'middle'})+
  `<path d="M102 140 V164 H298 V140 M200 164 V183"/>`+box(70,183,260,45,{fill:G,color:G})+
  label(200,211,'Both limits must allow it',{size:10,anchor:'middle',color:'#fff'}));
diagram('case-ticketing-entry.svg','PURCHASE, CHECK, KEEP THE RECORD',
  box(20,60,100,58,{fill:T,color:G})+box(150,60,100,58)+box(280,60,100,58)+
  label(70,94,'Payment',{anchor:'middle'})+label(200,94,'Ticket',{anchor:'middle'})+label(330,94,'Entry check',{size:10,anchor:'middle'})+
  arrow(120,88,150)+arrow(250,88,280)+`<path d="M330 118 V157 H200 V183"/>`+
  label(246,149,'Allow or reject',{size:10,color:GR})+box(70,183,260,45,{fill:G,color:G})+
  label(200,211,'Always write the scan log',{size:10,anchor:'middle',color:'#fff'}));

// Chapter 12: independent axes, concrete template, typed result.
diagram('case-tournaments-nature.svg','MODEL THE RESULT, NOT THE SPORT NAME',
  box(20,54,165,64,{fill:T,color:G})+box(215,54,165,64,{fill:T,color:G})+
  label(102,80,'QUANTITY',{anchor:'middle',color:G})+label(102,102,'What is measured',{size:10,anchor:'middle'})+
  label(298,80,'COMPOSITION',{anchor:'middle',color:G})+label(298,102,'How it combines',{size:10,anchor:'middle'})+
  `<path d="M102 118 V140 H298 V118 M200 140 V160"/>`+
  box(70,160,260,40)+label(200,185,'Nature + template parameters',{size:10,anchor:'middle'})+
  `<path d="M200 200 V218"/>`+label(200,240,'Typed result with units and direction',{size:10,anchor:'middle'}));

// Chapter 13: separate identity and separate advisory/clinical authority.
diagram('case-athlete-products.svg','SIMILAR JOURNEY, SEPARATE IDENTITY',
  box(20,54,165,130,{fill:T,color:G})+box(215,54,165,130)+
  label(102,79,'PLATFORM MODULE',{size:10,anchor:'middle',color:G})+label(298,79,'STANDALONE',{anchor:'middle'})+
  label(34,111,'Reads core users')+label(34,136,'Assigns operations')+label(34,161,'Shared facilities')+
  label(229,111,'Own onboarding')+label(229,136,'Own organisations')+label(229,161,'Own access model')+
  arrow(185,210,215,{dashed:true,color:GR})+label(200,240,'Integration later; contract not written.',{size:10,anchor:'middle'}));
diagram('case-athlete-readiness.svg','ADVISORY SIGNALS ARE NOT CLEARANCE',
  box(20,54,165,104,{fill:T,color:G})+box(215,54,165,104)+label(102,80,'AVAILABILITY',{anchor:'middle',color:G})+
  label(102,111,'Can participate?',{size:10,anchor:'middle'})+label(298,80,'READINESS',{anchor:'middle'})+
  label(298,111,'Explain the signal',{size:10,anchor:'middle'})+label(298,137,'Advice, not clearance',{size:10,anchor:'middle',color:GR})+
  box(20,187,360,44,{fill:G,color:G})+label(200,215,'Clinical decisions stay with clinicians.',{size:10,anchor:'middle',color:'#fff'}));

// Chapter 14: chosen ETL direction and explicit grants.
diagram('case-team-prep-handoff.svg','ETL DIRECTION; CONTRACT UNCONFIRMED',
  box(20,56,165,58,{fill:T,color:G})+box(215,56,165,58)+label(102,81,'STATE REPOSITORY',{size:10,anchor:'middle',color:G})+
  label(102,101,'Narrow athlete record',{size:10,anchor:'middle'})+label(298,90,'Transform by ID',{size:10,anchor:'middle'})+
  arrow(185,85,215)+`<path d="M298 114 V149" stroke="${GR}" stroke-dasharray="4 4"/>`+
  box(20,149,360,63,{dashed:true,color:GR})+label(200,175,'External games system',{anchor:'middle'})+
  label(200,197,'Proposed intake; separate product owner',{size:10,anchor:'middle',color:GR})+
  label(200,241,'Nomination and acceptance stay external.',{size:10,anchor:'middle'}));
diagram('case-team-prep-grants.svg','GRANT BEFORE CREDENTIAL',
  box(20,54,360,44,{fill:T,color:G})+label(200,81,'State feature ceiling',{anchor:'middle',color:G})+
  `<path d="M200 98 V122 M102 122 H298 M102 122 V146 M298 122 V146"/>`+
  box(20,146,165,60)+box(215,146,165,60)+label(102,171,'Federation grant',{size:10,anchor:'middle'})+
  label(298,171,'Directorate grant',{size:10,anchor:'middle'})+
  label(102,192,'Subset of ceiling',{size:10,anchor:'middle',color:GR})+label(298,192,'Subset of ceiling',{size:10,anchor:'middle',color:GR})+
  label(200,240,'Organisation name alone grants nothing.',{size:10,anchor:'middle'}));

// ---- AI product projects: illustrations ----
const wrapLines=(s,max)=>{const out=[];let cur='';for(const w of s.split(' ')){if((cur+' '+w).trim().length>max&&cur){out.push(cur);cur=w}else cur=(cur+' '+w).trim()}if(cur)out.push(cur);return out};
{
const t=(x,y,s,o={})=>`<text x="${x}" y="${y}" font-size="${o.size||11}" fill="${o.fill||INK}" stroke="none"${o.anchor?` text-anchor="${o.anchor}"`:''}${o.ls?` letter-spacing="${o.ls}"`:''}>${s}</text>`;
// card: Munafa, voice to a one-line answer
w('ill-munafa.svg',open('0 0 400 260')+
`<rect x="40" y="80" width="26" height="46" rx="13" fill="${T}" stroke="${G}"/><path d="M30 112 a23 23 0 0 0 46 0" stroke="${G}"/><line x1="53" y1="135" x2="53" y2="150" stroke="${G}"/><line x1="40" y1="150" x2="66" y2="150" stroke="${G}"/>`+
[10,26,40,22,34,16,30,12].map((h,i)=>`<line x1="${104+i*12}" y1="${103-h}" x2="${104+i*12}" y2="${103+h}" stroke="${G}" stroke-width="3"/>`).join('')+
`<path d="M214 103 H246 M238 95 L246 103 L238 111"/>`+
`<path d="M262 60 H372 a8 8 0 0 1 8 8 V122 a8 8 0 0 1 -8 8 H300 L284 148 V130 H270 a8 8 0 0 1 -8 -8 V68 a8 8 0 0 1 8 -8 Z" fill="#fff"/>`+
t(272,86,'TODAY',{size:9,fill:GR,ls:1})+`<line x1="272" y1="98" x2="360" y2="98" stroke="${G}" stroke-width="3"/><line x1="272" y1="112" x2="334" y2="112" stroke="${S}"/>`+
t(200,215,'SPEAK. GET ONE SENTENCE BACK.',{anchor:'middle',fill:G,size:10,ls:1})+`</svg>`);
// card: Savery, safe-to-spend gauge
w('ill-savery.svg',open('0 0 400 260')+
`<path d="M90 190 A110 110 0 0 1 310 190" stroke="${S}" stroke-width="16"/><path d="M90 190 A110 110 0 0 1 252 93" stroke="${G}" stroke-width="16"/>`+
`<circle cx="252" cy="93" r="9" fill="#fff" stroke="${G}" stroke-width="2.5"/>`+
t(200,172,'SAFE TO SPEND',{anchor:'middle',size:10,fill:GR,ls:1})+`<line x1="160" y1="190" x2="240" y2="190" stroke="${G}" stroke-width="4"/>`+
t(90,216,'COMMITMENTS PROTECTED',{size:9,fill:GR,ls:1})+t(310,216,'TODAY',{size:9,fill:GR,anchor:'end',ls:1})+`</svg>`);
// card: farm-to-table, tag and trail
w('ill-f2t.svg',open('0 0 400 260')+
`<path d="M40 190 q40 -30 80 0 t80 0 t80 0 t80 0" stroke="${S}" stroke-width="2"/>`+
`<path d="M60 150 q40 -26 80 0" stroke="${G}" stroke-width="2" stroke-dasharray="3 5"/>`+
`<path d="M70 150 v-34 M70 132 q-18 -4 -18 -22 q18 0 18 22 M70 126 q16 -2 18 -20 q-18 0 -18 20" stroke="${G}" stroke-width="2"/>`+
`<path d="M204 150 H292 L316 126 L292 102 H204 Z" fill="${T}" stroke="${G}"/><circle cx="296" cy="126" r="4" fill="#fff" stroke="${G}"/>`+
t(214,130,'VERIFIED',{size:10,fill:G,ls:1})+
`<rect x="132" y="168" width="112" height="22" fill="#fff"/>`+t(188,183,'25 KM AWAY',{size:10,anchor:'middle',fill:GR,ls:1})+
t(200,226,'KNOW WHERE IT CAME FROM.',{anchor:'middle',size:10,fill:G,ls:1})+`</svg>`);
// page: Munafa four-step flow
{const steps=[['1','SPEAK','Press the mic, say the day'],['2','UNDERSTAND','Transcribe, then parse'],['3','DELIVER','One-sentence summary on WhatsApp'],['4','TRACK','Running profit and trend']];
w('munafa-flow.svg',open('0 0 820 150','stroke-width="1.2"')+steps.map(([n,a,b],i)=>{const x=10+i*205;return `<rect x="${x}" y="20" width="175" height="100" fill="${i==2?T:'#fff'}" stroke="${i==2?G:INK}"/>`+t(x+14,46,n+' · '+a,{size:12,fill:G,ls:1})+t(x+14,72,b.length>26?b.slice(0,b.lastIndexOf(' ',26)):b,{size:11})+(b.length>26?t(x+14,88,b.slice(b.lastIndexOf(' ',26)+1),{size:11}):'')+(i<3?`<path d="M${x+175} 70 H${x+205} M${x+197} 63 L${x+205} 70 L${x+197} 77"/>`:'')}).join('')+`</svg>`);}
// page: Munafa opportunity solution tree
{const kids=[['O1','Profit visibility','V1',0],['O2','Procurement intelligence','V1',0],['O4','Tool fit and adoption','V1',0],['O3','Spoilage and waste','Cut from V1',1],['O5','Financial identity','Phase 2',1]];
let s=open('0 0 820 300','stroke-width="1.2"');
s+=`<rect x="170" y="14" width="480" height="58" fill="${G}" stroke="${G}"/>`+t(410,38,'DESIRED OUTCOME',{anchor:'middle',size:10,fill:'#DDE6E0',ls:1.5})+t(410,58,'Vendors reading a profit summary 5 days a week by day 30',{anchor:'middle',size:12,fill:'#fff'});
kids.forEach(([id,name,tag,out],i)=>{const x=10+i*160;const cx=x+72;
 s+=`<path d="M410 72 V96 H${cx} V128" ${out?'stroke-dasharray="4 4"':''}/>`+
 `<rect x="${x}" y="128" width="144" height="86" fill="${out?'#fff':T}" stroke="${out?GR:G}" ${out?'stroke-dasharray="4 4"':''}/>`+
 t(x+12,152,id,{size:11,fill:out?GR:G,ls:1})+wrapLines(name,16).map((ln,li)=>t(x+12,174+li*16,ln,{size:12})).join('')+
 t(x+72,242,tag.toUpperCase(),{size:10,anchor:'middle',fill:out?GR:G,ls:1.2})});
s+=t(410,284,'Scoping is deliberate: the two cut branches are named, so the next step is visible.',{anchor:'middle',size:10,fill:GR})+`</svg>`;
w('munafa-tree.svg',s);}
}

// ---- Reducing investment decision overload: illustrations ----
{
const t=(x,y,s,o={})=>`<text x="${x}" y="${y}" font-size="${o.size||11}" fill="${o.fill||INK}" stroke="none"${o.anchor?` text-anchor="${o.anchor}"`:''}${o.ls?` letter-spacing="${o.ls}"`:''}>${s}</text>`;
// card: allocation bar with an on-track marker
w('ill-invest.svg',open('0 0 400 260')+
`<rect x="50" y="96" width="300" height="44" fill="#fff"/>`+
`<rect x="50" y="96" width="150" height="44" fill="${G}" stroke="${G}"/><rect x="200" y="96" width="90" height="44" fill="${T}" stroke="${G}"/><rect x="290" y="96" width="60" height="44" fill="#fff" stroke="${G}"/>`+
t(125,123,'GROWTH',{size:10,anchor:'middle',fill:'#fff',ls:1})+t(245,123,'STABLE',{size:10,anchor:'middle',fill:G,ls:1})+t(320,123,'GOLD',{size:10,anchor:'middle',fill:G,ls:1})+
`<path d="M200 80 V96 M193 74 L200 82 L207 74" stroke="${INK}"/>`+t(200,64,'ON TRACK',{size:10,anchor:'middle',ls:1.5})+
`<path d="M50 170 H350" stroke="${S}"/>`+t(50,196,'ONE CLEAR STARTING POINT',{size:10,fill:G,ls:1})+t(50,214,'WITH THE REASON SHOWN',{size:10,fill:GR,ls:1})+`</svg>`);
// page: guided allocation steps
{const steps=[['Entry','Decide how to allocate first'],['Goal and horizon','Time, not abstract risk'],['Amount','Keep it realistic'],['Stability','Income steadiness'],['Safety check','Emergency fund first'],['Allocation','Asset classes, with reasons']];
w('ri-wizard.svg',open('0 0 820 150','stroke-width="1.2"')+steps.map(([a,b],i)=>{const x=6+i*135;const last=i===5;return `<rect x="${x}" y="24" width="120" height="96" fill="${last?T:'#fff'}" stroke="${last?G:INK}"/>`+t(x+10,46,String(i+1),{size:11,fill:G,ls:1})+t(x+10,68,a.length>14?a.slice(0,a.lastIndexOf(' ',14)):a,{size:11})+(a.length>14?t(x+10,82,a.slice(a.lastIndexOf(' ',14)+1),{size:11}):'')+t(x+10,104,b.length>17?b.slice(0,b.lastIndexOf(' ',17)):b,{size:9,fill:GR})+(b.length>17?t(x+10,114,b.slice(b.lastIndexOf(' ',17)+1),{size:9,fill:GR}):'')+(i<5?`<path d="M${x+120} 72 H${x+135}"/>`:'')}).join('')+`</svg>`);}
}

console.log(fs.readdirSync(A).join('\n'));

