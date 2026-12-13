const fs=require('fs');
const caseStudies=require('./cases.js');
// Keep outputs beside the scripts even when invoked from the repository root.
process.chdir(__dirname);
const head=(title,desc)=>`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<link rel="icon" href="assets/logo-mark.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500&family=Newsreader:ital,opsz,wght@0,6..72,300;0,6..72,400;0,6..72,500;1,6..72,300;1,6..72,400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="style.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
`;
const header=cur=>`<header class="site"><div class="wrap">
  <a class="mark" href="index.html" aria-label="Tarun Uniyal, home"><img src="assets/logo-mark.png" alt="TU monogram"></a>
  <nav class="main" aria-label="Main">
    <a href="index.html"${cur=='home'?' aria-current="page"':''}>Home</a>
    <a href="portfolio.html"${cur=='portfolio'?' aria-current="page"':''}>Portfolio</a>
    <a href="about.html"${cur=='about'?' aria-current="page"':''}>About</a>
  </nav>
</div></header>
<main id="main">
`;
const band=`<div class="band"><div class="wrap">
  <img src="assets/logo-mark-light.png" alt="">
  <h2>Working on something with many moving parts? Let's talk.</h2>
  <a class="btn" href="mailto:tarununpro@gmail.com">Say hello</a>
</div></div>
`;
const foot=`</main>
<footer class="site"><div class="wrap">
  <span>Tarun Uniyal · Product manager</span>
  <span><a href="https://www.linkedin.com/in/tarun-uniyal-pm">LinkedIn</a> · <a href="mailto:tarununpro@gmail.com">Email</a></span>
</div></footer>
</body>
</html>
`;
const cards=()=>[
 ['01','Shared location registry','One place where every site, facility and zone is defined once and read by every other product.','ill-venue.svg','case-registry.html'],
 ['02','Booking','Reservations for shared physical spaces: slots, payment, subscriptions, refunds computed from policy.','ill-booking.svg','case-booking.html'],
 ['03','Ticketing','Event tickets and QR entry, one core configured for each client.','ill-ticketing.svg','case-ticketing.html'],
 ['04','Competition engine','A configuration-driven scoring and scheduling model, built so results can train models later.','ill-tournament.svg','case-tournaments.html'],
 ['05','Performance and health','From attendance tracking to a health-centred product where private data stays private by design.','ill-athlete.svg','case-athlete.html'],
 ['06','Free-tier on-ramp','A free tool that cleans a client\'s data ahead of a fixed deadline, and earns the conversation after it.','ill-teamprep.svg','case-team-prep.html'],
].map(([n,t,d,i,l])=>`<${l?`a href="${l}"`:'div'} class="card"><div class="art"><img src="assets/${i}" alt="" loading="lazy"></div><div class="no">${n}</div><h3>${t}</h3><p>${d}</p>${l?'<span class="go">Read the case study</span>':''}</${l?'a':'div'}>`).join('\n');

// ---------- HOME ----------
const home=head('Tarun Uniyal, product manager','Product manager for B2B platforms where many users, shared data and real deadlines meet.')+header('home')+`
<div class="wrap">
  <div class="hero">
    <div>
      <h1 class="display">I turn complicated systems into products <em class="g">people can run.</em></h1>
      <p class="lede">I'm Tarun Uniyal. I build B2B platforms where many kinds of users, one shared dataset and real deadlines meet. I start with the data, ship the smallest useful loop, and write down every decision along the way.</p>
      <div class="cta"><a class="primary" href="portfolio.html">See the work</a><a href="about.html">About me</a></div>
    </div>
    <figure class="portrait"><img class="photo" src="assets/tarun-portrait.jpg" alt="Tarun Uniyal seated in a garden, wearing a green kurta and sunglasses" width="1000" height="1250" fetchpriority="high"><span class="badge"><img src="assets/logo-mark-light.png" alt=""></span></figure>
  </div>

  <div class="nums" role="list">
    <div role="listitem"><div class="v">6</div><div class="l">Products taken from 0 to 1</div></div>
    <div role="listitem"><div class="v">4</div><div class="l">Government deployments</div></div>
    <div role="listitem"><div class="v">400+</div><div class="l">Locations in one shared registry</div></div>
    <div role="listitem"><div class="v">1,500+</div><div class="l">Bookable spaces configured</div></div>
  </div>

  <section aria-labelledby="how">
    <div class="sec-head"><h2 id="how">From a messy problem to a specification a team can build.</h2></div>
    <div class="steps">
      <div class="step"><figure><div class="img"><img src="assets/board-discovery.png" alt="A discovery board with user needs by role, backend needs, use cases and open questions" loading="lazy"></div></figure><h3>Discover: put the mess on one board.</h3><p>Needs by role, backend needs, use cases and open questions, side by side, so nothing lives only in my head.</p></div>
      <div class="step"><figure><div class="img"><img src="assets/flow-booking.png" alt="A booking flow drawn in three swimlanes for the end user, the venue manager and the admin" loading="lazy"></div></figure><h3>Map: draw every role together.</h3><p>The expensive bugs sit where one user's action changes what another user sees. Lanes side by side show them early.</p></div>
      <div class="step"><figure><div class="img"><img src="assets/wireframes.png" alt="Wireframes for creating a tournament, group draws and an elimination bracket" loading="lazy"></div></figure><h3>Design: screens once the flow holds.</h3><p>Wireframes follow the flow, and a written specification follows the wireframes. Engineers build from it; operators run on it.</p></div>
    </div>
    <div class="then"><h3>Then, ship.</h3><p class="lede" style="font-size:21px;margin:0">Then I ship the smallest loop that replaces the old way of working, and widen it deliberately.</p></div>
  </section>

  <section aria-labelledby="work">
    <div class="sec-head"><h2 id="work">Six products, one shared base.</h2></div>
    <div class="cards">${cards()}</div>
    <div class="cta"><a href="portfolio.html">All the work</a><a href="ai-projects.html">AI product work</a></div>
  </section>

  <section aria-labelledby="fit">
    <div class="sec-head"><h2 id="fit">Every product reads from the same registry.</h2></div>
    <div class="panel sand">
    <svg class="plan" viewBox="0 0 1000 300" role="img" aria-label="Four products connect by ID to a shared registry at the base. A fifth system owned by another team is a planned link, drawn dashed.">
      <g>
        <rect class="m" x="20" y="30" width="170" height="64"/><text x="105" y="67" text-anchor="middle">BOOKING</text>
        <rect class="m" x="212" y="30" width="170" height="64"/><text x="297" y="67" text-anchor="middle">TICKETING</text>
        <rect class="m" x="404" y="30" width="170" height="64"/><text x="489" y="67" text-anchor="middle">COMPETITIONS</text>
        <rect class="m" x="596" y="30" width="170" height="64"/><text x="681" y="67" text-anchor="middle">PERFORMANCE</text>
        <rect class="ext" x="808" y="30" width="172" height="64"/><text x="894" y="67" text-anchor="middle" class="lab">EXTERNAL SYSTEM</text>
      </g>
      <g>
        <line x1="105" y1="94" x2="105" y2="212"/><circle cx="105" cy="212" r="5"/>
        <line x1="297" y1="94" x2="297" y2="212"/><circle cx="297" cy="212" r="5"/>
        <line x1="489" y1="94" x2="489" y2="212"/><circle cx="489" cy="212" r="5"/>
        <line x1="681" y1="94" x2="681" y2="212"/><circle cx="681" cy="212" r="5"/>
        <line class="ext" x1="894" y1="94" x2="894" y2="212"/>
      </g>
      <text class="lab" x="115" y="160">reads by ID</text><text class="lab" x="904" y="160">planned</text>
      <rect class="b" x="20" y="220" width="960" height="60"/>
      <text class="on-ink" x="40" y="256">SHARED LOCATION REGISTRY</text>
      <text class="on-ink" x="960" y="256" text-anchor="end">PROJECT → CLUSTER → SITE → FACILITY → ZONE</text>
    </svg></div>
    <p class="small" style="margin-top:16px">Defined once, read everywhere. Each product owns its own data; the registry owns the places they share.</p>
  </section>

  <section aria-labelledby="prin">
    <div class="sec-head"><h2 id="prin">Three habits that travel to any product.</h2></div>
    <div class="cols3">
      <div><h3>Name the owner of every field.</h3><p style="margin-top:12px">Most cross-team bugs are two systems quietly defining the same thing. I write the owner down first.</p></div>
      <div><h3>Decide in writing.</h3><p style="margin-top:12px">Locked decisions, open questions and rejected options live in the document, with the reason attached.</p></div>
      <div><h3>Start small, widen on purpose.</h3><p style="margin-top:12px">The first release replaces the old way. Every later one is chosen on impact against effort, and a reason when the order changes.</p></div>
    </div>
  </section>

  <section aria-labelledby="pri">
    <div class="sec-head"><h2 id="pri">What I build first, and what I leave for later.</h2></div>
    <div class="panel"><img src="assets/quadrant.svg" alt="Impact against complexity grid with sixteen features placed in four quadrants: do first, phase it, fill in, park"></div>
    <div class="cta"><a href="portfolio.html#prioritise">How I prioritise</a></div>
  </section>
  <section id="tools" aria-labelledby="tools-h">
    <div class="sec-head"><h2 id="tools-h">My tools.</h2></div>
    <p class="lede" style="margin-bottom:32px">The tools I reach for, grouped by the job they do.</p>
    <div class="marquee" role="region" aria-label="Tools I use">
      <div class="marquee-track"><ul><li><img src="assets/tools/excel.svg" alt="" width="28" height="28" loading="lazy"><span>Excel</span></li><li><img src="assets/tools/sheets.svg" alt="" width="28" height="28" loading="lazy"><span>Google Sheets</span></li><li><img src="assets/tools/claude.svg" alt="" width="28" height="28" loading="lazy"><span>Claude</span></li><li><img src="assets/tools/codex.svg" alt="" width="28" height="28" loading="lazy"><span>Codex</span></li><li><img src="assets/tools/n8n.svg" alt="" width="28" height="28" loading="lazy"><span>n8n</span></li><li><img src="assets/tools/make.svg" alt="" width="28" height="28" loading="lazy"><span>Make</span></li><li><img src="assets/tools/canva.svg" alt="" width="28" height="28" loading="lazy"><span>Canva</span></li><li><img src="assets/tools/postman.svg" alt="" width="28" height="28" loading="lazy"><span>Postman</span></li><li><img src="assets/tools/python.svg" alt="" width="28" height="28" loading="lazy"><span>Python</span></li><li><img src="assets/tools/git.svg" alt="" width="28" height="28" loading="lazy"><span>Git</span></li><li><img src="assets/tools/powershell.svg" alt="" width="28" height="28" loading="lazy"><span>PowerShell</span></li><li><img src="assets/tools/mixpanel.svg" alt="" width="28" height="28" loading="lazy"><span>Mixpanel</span></li><li><img src="assets/tools/posthog.svg" alt="" width="28" height="28" loading="lazy"><span>PostHog</span></li><li><img src="assets/tools/figma.svg" alt="" width="28" height="28" loading="lazy"><span>Figma</span></li><li><img src="assets/tools/miro.svg" alt="" width="28" height="28" loading="lazy"><span>Miro</span></li><li><img src="assets/tools/analytics.svg" alt="" width="28" height="28" loading="lazy"><span>Google Analytics</span></li><li><img src="assets/tools/sql.svg" alt="" width="28" height="28" loading="lazy"><span>SQL</span></li><li><img src="assets/tools/postgresql.svg" alt="" width="28" height="28" loading="lazy"><span>PostgreSQL</span></li><li><img src="assets/tools/lovable.svg" alt="" width="28" height="28" loading="lazy"><span>Lovable</span></li><li><img src="assets/tools/base44.svg" alt="" width="28" height="28" loading="lazy"><span>Base44</span></li><li><img src="assets/tools/replit.svg" alt="" width="28" height="28" loading="lazy"><span>Replit</span></li><li><img src="assets/tools/vercel.svg" alt="" width="28" height="28" loading="lazy"><span>Vercel</span></li><li><img src="assets/tools/supabase.svg" alt="" width="28" height="28" loading="lazy"><span>Supabase</span></li></ul><ul aria-hidden="true"><li><img src="assets/tools/excel.svg" alt="" width="28" height="28" loading="lazy"><span>Excel</span></li><li><img src="assets/tools/sheets.svg" alt="" width="28" height="28" loading="lazy"><span>Google Sheets</span></li><li><img src="assets/tools/claude.svg" alt="" width="28" height="28" loading="lazy"><span>Claude</span></li><li><img src="assets/tools/codex.svg" alt="" width="28" height="28" loading="lazy"><span>Codex</span></li><li><img src="assets/tools/n8n.svg" alt="" width="28" height="28" loading="lazy"><span>n8n</span></li><li><img src="assets/tools/make.svg" alt="" width="28" height="28" loading="lazy"><span>Make</span></li><li><img src="assets/tools/canva.svg" alt="" width="28" height="28" loading="lazy"><span>Canva</span></li><li><img src="assets/tools/postman.svg" alt="" width="28" height="28" loading="lazy"><span>Postman</span></li><li><img src="assets/tools/python.svg" alt="" width="28" height="28" loading="lazy"><span>Python</span></li><li><img src="assets/tools/git.svg" alt="" width="28" height="28" loading="lazy"><span>Git</span></li><li><img src="assets/tools/powershell.svg" alt="" width="28" height="28" loading="lazy"><span>PowerShell</span></li><li><img src="assets/tools/mixpanel.svg" alt="" width="28" height="28" loading="lazy"><span>Mixpanel</span></li><li><img src="assets/tools/posthog.svg" alt="" width="28" height="28" loading="lazy"><span>PostHog</span></li><li><img src="assets/tools/figma.svg" alt="" width="28" height="28" loading="lazy"><span>Figma</span></li><li><img src="assets/tools/miro.svg" alt="" width="28" height="28" loading="lazy"><span>Miro</span></li><li><img src="assets/tools/analytics.svg" alt="" width="28" height="28" loading="lazy"><span>Google Analytics</span></li><li><img src="assets/tools/sql.svg" alt="" width="28" height="28" loading="lazy"><span>SQL</span></li><li><img src="assets/tools/postgresql.svg" alt="" width="28" height="28" loading="lazy"><span>PostgreSQL</span></li><li><img src="assets/tools/lovable.svg" alt="" width="28" height="28" loading="lazy"><span>Lovable</span></li><li><img src="assets/tools/base44.svg" alt="" width="28" height="28" loading="lazy"><span>Base44</span></li><li><img src="assets/tools/replit.svg" alt="" width="28" height="28" loading="lazy"><span>Replit</span></li><li><img src="assets/tools/vercel.svg" alt="" width="28" height="28" loading="lazy"><span>Vercel</span></li><li><img src="assets/tools/supabase.svg" alt="" width="28" height="28" loading="lazy"><span>Supabase</span></li></ul></div>
      </div>
    <button class="pause" type="button" aria-pressed="false">Pause</button>
    <ul class="rows tools-rows">
        <li><span class="k">Think and analyse</span><span><span class="chips"><span class="chip"><img src="assets/tools/excel.svg" alt="" width="28" height="28" loading="lazy">Excel</span><span class="chip"><img src="assets/tools/sheets.svg" alt="" width="28" height="28" loading="lazy">Google Sheets</span><span class="chip"><img src="assets/tools/sql.svg" alt="" width="28" height="28" loading="lazy">SQL</span><span class="chip"><img src="assets/tools/postgresql.svg" alt="" width="28" height="28" loading="lazy">PostgreSQL</span><span class="chip"><img src="assets/tools/python.svg" alt="" width="28" height="28" loading="lazy">Python</span><span class="chip"><img src="assets/tools/mixpanel.svg" alt="" width="28" height="28" loading="lazy">Mixpanel</span><span class="chip"><img src="assets/tools/posthog.svg" alt="" width="28" height="28" loading="lazy">PostHog</span><span class="chip"><img src="assets/tools/analytics.svg" alt="" width="28" height="28" loading="lazy">Google Analytics</span></span><span class="use">Sizing, funnels, cohorts and the question behind a decision.</span></span></li>
        <li><span class="k">Design and communicate</span><span><span class="chips"><span class="chip"><img src="assets/tools/figma.svg" alt="" width="28" height="28" loading="lazy">Figma</span><span class="chip"><img src="assets/tools/miro.svg" alt="" width="28" height="28" loading="lazy">Miro</span><span class="chip"><img src="assets/tools/canva.svg" alt="" width="28" height="28" loading="lazy">Canva</span></span><span class="use">Flows, wireframes, boards and the visuals that carry an idea.</span></span></li>
        <li><span class="k">Prototype with AI</span><span><span class="chips"><span class="chip"><img src="assets/tools/claude.svg" alt="" width="28" height="28" loading="lazy">Claude</span><span class="chip"><img src="assets/tools/codex.svg" alt="" width="28" height="28" loading="lazy">Codex</span><span class="chip"><img src="assets/tools/lovable.svg" alt="" width="28" height="28" loading="lazy">Lovable</span><span class="chip"><img src="assets/tools/base44.svg" alt="" width="28" height="28" loading="lazy">Base44</span><span class="chip"><img src="assets/tools/replit.svg" alt="" width="28" height="28" loading="lazy">Replit</span></span><span class="use">Working prototypes to test an idea before I write the specification.</span></span></li>
        <li><span class="k">Automate and integrate</span><span><span class="chips"><span class="chip"><img src="assets/tools/n8n.svg" alt="" width="28" height="28" loading="lazy">n8n</span><span class="chip"><img src="assets/tools/make.svg" alt="" width="28" height="28" loading="lazy">Make</span><span class="chip"><img src="assets/tools/postman.svg" alt="" width="28" height="28" loading="lazy">Postman</span></span><span class="use">Joining systems up, and checking an API before anyone builds against it.</span></span></li>
        <li><span class="k">Version, store and ship</span><span><span class="chips"><span class="chip"><img src="assets/tools/git.svg" alt="" width="28" height="28" loading="lazy">Git</span><span class="chip"><img src="assets/tools/powershell.svg" alt="" width="28" height="28" loading="lazy">PowerShell</span><span class="chip"><img src="assets/tools/vercel.svg" alt="" width="28" height="28" loading="lazy">Vercel</span><span class="chip"><img src="assets/tools/supabase.svg" alt="" width="28" height="28" loading="lazy">Supabase</span></span><span class="use">Tracking changes, scripting routine work and putting a prototype online.</span></span></li>
    </ul>
  </section>
  <script>
  (function(){var m=document.querySelector('.marquee'),b=document.querySelector('.pause');if(!m||!b)return;
  b.addEventListener('click',function(){var p=m.classList.toggle('paused');b.setAttribute('aria-pressed',p);b.textContent=p?'Play':'Pause';});})();
  </script>
</div>
`+band+foot;
fs.writeFileSync('index.html',home.replace('<link rel="stylesheet" href="style.css">','<link rel="stylesheet" href="style.css">\n<link rel="stylesheet" href="tools.css">'));

// ---------- PORTFOLIO ----------
const portfolio=head('Portfolio · Tarun Uniyal','Selected product work: what each product solved, how it was built, and how I decided what came first.')+header('portfolio')+`
<div class="wrap">
  <div class="page-head">
    <h1 class="page">Selected work.</h1>
    <p class="lede">Six products I took from a blank page, and the thinking behind them: the problem, the smallest first version, how it works, how it grew, and what I would do differently.</p>
  </div>

  <section id="work" style="padding-top:56px" aria-labelledby="w-h">
    <div class="sec-head"><h2 id="w-h">What I built, and for whom.</h2></div>
    <div class="cards">${cards()}</div>
    <p class="small" style="margin-top:16px">Each case covers the problem, the first useful release, the decisions and what I would do differently.</p>
  </section>

  <section id="prioritise" aria-labelledby="pr-h">
    <div class="sec-head"><h2 id="pr-h">How I decide what comes first.</h2></div>
    <div class="cols3" style="margin-bottom:48px">
      <div><h3>Layer 1: Impact × complexity</h3><p style="margin-top:12px">Every feature gets a place on one grid. High impact and low complexity is the first release.</p></div>
      <div><h3>Layer 2: Delivery timeline</h3><p style="margin-top:12px">The ranking becomes phases on a timeline, with dependencies and the teams I rely on.</p></div>
      <div><h3>Layer 3: Overrides, written down</h3><p style="margin-top:12px">A client requirement, a long lead time or a data gate can move the order. Each one is recorded with its reason.</p></div>
    </div>
    <div class="panel" style="margin-bottom:32px"><img src="assets/quadrant.svg" alt="Impact against complexity grid with sixteen features placed in four quadrants"></div>
    <figure><div class="panel"><img src="assets/gantt.svg" alt="A delivery plan showing foundation work, a data-load track, two client programmes in parallel and an external dependency leading to a hard date"></div>
    <figcaption><b>Plan</b><span>Two client programmes run in parallel on shared products. The external dependency is planned around, and the hard date is fixed.</span></figcaption></figure>
  </section>

  <section id="ai" aria-labelledby="ai-h">
    <div class="sec-head"><h2 id="ai-h">AI product work.</h2></div>
    <p class="lede" style="margin-bottom:32px">Four fellowship projects, each ending in something you can open: a slide deck, a prototype, a live demo or a written specification.</p>
    <div class="cards" style="grid-template-columns:repeat(2,1fr)">
      <a class="card" href="ai-projects.html#decision-overload"><div class="art"><img src="assets/ill-invest.svg" alt="" loading="lazy"></div><div class="no">Discovery case study</div><h3>Decision overload</h3><p>A guided first allocation and a health score for investors who do not know where to start.</p><span class="go">Read the project</span></a>
      <a class="card" href="ai-projects.html#munafa"><div class="art"><img src="assets/ill-munafa.svg" alt="" loading="lazy"></div><div class="no">Voice-first assistant</div><h3>Munafa</h3><p>A daily profit answer for street vendors, in under 30 seconds and with no typing.</p><span class="go">Read the project</span></a>
      <a class="card" href="ai-projects.html#savery"><div class="art"><img src="assets/ill-savery.svg" alt="" loading="lazy"></div><div class="no">AI money companion</div><h3>Savery</h3><p>One figure that tells you what is safe to spend, built from messages already on your phone.</p><span class="go">Read the project</span></a>
      <a class="card" href="ai-projects.html#farm-to-table"><div class="art"><img src="assets/ill-f2t.svg" alt="" loading="lazy"></div><div class="no">Product requirements concept</div><h3>Farm-to-table discovery</h3><p>Verified local sourcing in a food-delivery app, with trust built into the rules.</p><span class="go">Read the project</span></a>
    </div>
  </section>

  <section id="research" aria-labelledby="r-h">
    <div class="sec-head"><h2 id="r-h">The thinking before the specification.</h2></div>
    <div class="gallery">
      <figure style="margin:0"><div class="tall"><img src="assets/research-scheduling.jpg" alt="A research sheet on automatic scheduling: how it should work, deadlock prevention, what might be missing and a review of an existing tool" loading="lazy"></div>
        <figcaption><b>Fig. 1</b><span>Scheduling treated as a resource problem: zones as resources, travel buffers, deadlock prevention, and a list of what I might be missing.</span></figcaption></figure>
      <div>
        <figure><img src="assets/board-discovery.png" alt="Discovery board with needs by role, use cases and open questions" loading="lazy"><figcaption><b>Fig. 2</b><span>Discovery: needs by role, use cases and open questions on one board.</span></figcaption></figure>
        <figure><img src="assets/flow-tournament.png" alt="Event setup flow from organisation management to draws and scheduling" loading="lazy"><figcaption><b>Fig. 3</b><span>Flow: event setup from organisation to draws and scheduling.</span></figcaption></figure>
        <figure><img src="assets/wireframes.png" alt="Wireframes for tournament creation and brackets" loading="lazy"><figcaption><b>Fig. 4</b><span>Design: wireframes once the flow held.</span></figcaption></figure>
      </div>
    </div>
  </section>
</div>
`+band+foot;
fs.writeFileSync('portfolio.html',portfolio);

// ---------- CASE: BOOKING ----------
const kase=head('Booking · Portfolio · Tarun Uniyal','Case study: reservations for shared physical spaces, from paper registers to four government deployments.')+header('portfolio')+`
<div class="wrap">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="portfolio.html#work">Portfolio</a> / <span aria-current="page">02 Booking</span></nav>

  <div class="hero" style="padding-top:40px">
    <div>
      <h1 class="page" style="max-width:12em">Booking: from paper registers to four deployments.</h1>
      <p class="lede">I took reservations for shared physical spaces from nothing to a live product, then grew it from basic slots into policy-driven refunds, subscriptions and enquiries.</p>
    </div>
    <div class="panel sand"><img src="assets/ill-booking.svg" alt="A weekly slot grid with booked slots and one selected slot"></div>
  </div>

  <dl class="glance">
    <div><dt>For</dt><dd>Operators, end users, client administrators</dd></div>
    <div><dt>Problem</dt><dd>Paper, phone calls, double bookings</dd></div>
    <div><dt>My role</dt><dd>Product owner from the first version</dd></div>
  </dl>

  <div class="nums" style="border-top:0">
    <div><div class="v">160+</div><div class="l">Sites activated</div></div>
    <div><div class="v">30+</div><div class="l">Activities running</div></div>
    <div><div class="v">1,500+</div><div class="l">Zones running</div></div>
    <div><div class="v">0</div><div class="l">Platform fee at present</div></div>
  </div>

  <section aria-labelledby="mvp">
    <div class="sec-head"><h2 id="mvp">0 → 1: The smallest loop that replaces paper.</h2></div>
    <table class="t"><tbody>
      <tr><td>Considered</td><td>Slots, online payment, subscriptions, dynamic pricing, waitlists, group bookings, pay at venue, refunds and policy, payment dashboard, enterprise enquiries, slot blocking</td></tr>
      <tr class="mvp"><td>First release</td><td>Slot creation with conflict checks, search, online payment, receipt, booking history, role-based access</td></tr>
      <tr><td>Cut or deferred</td><td>Pay at venue (it broke reconciliation); waitlists; group bookings; dynamic pricing</td></tr>
      <tr><td>Next</td><td>Subscriptions alongside per-day booking; policy and refund; payment dashboard</td></tr>
      <tr><td>Later</td><td>Enterprise enquiries; slot blocking by hierarchy; alternate-slot suggestions</td></tr>
      <tr><td>Override</td><td>One client needed address and certificate verification before booking. I pulled it forward and kept it configurable.</td></tr>
    </tbody></table>
  </section>

  <section aria-labelledby="grow">
    <div class="sec-head"><h2 id="grow">1 → N: How it grew.</h2></div>
    <div class="panel"><img src="assets/ill-versions.svg" alt="Three versions on a timeline: V1 slots, payment, receipts and history; V2 subscriptions and reports; V3 multi-day slots, blocking and booking-native price"></div>
    <p style="margin-top:24px">Current clients run a hybrid of day-basis and subscription booking, with a payment gateway configured per venue. The core stays the same; the differences are configuration.</p>
  </section>

  <section aria-labelledby="dec">
    <div class="sec-head"><h2 id="dec">Four calls that shaped the product.</h2></div>
    <div class="split"><div class="eyebrow">Ownership</div><div><h3>Booking owns price and capacity.</h3><p style="margin-top:8px">A space's physical size does not decide how many people a slot sells. The shared registry owns geography only, which removes a false dependency.</p></div></div>
    <div class="split" style="margin-top:32px"><div class="eyebrow">Policy</div><div><h3>Forward-only, with a frozen snapshot.</h3><p style="margin-top:8px">Nothing at cancellation time re-reads the live policy, so a customer is never surprised by a later edit.</p></div></div>
    <div class="split" style="margin-top:32px"><div class="eyebrow">Refunds</div><div><h3>Computed, never typed.</h3><p style="margin-top:8px">Refunds run automatically by default, with admin approval as an exception gate. People decide whether, never how much.</p></div></div>
    <div class="split" style="margin-top:32px"><div class="eyebrow">Scope</div><div><h3>Enterprise booking is an enquiry channel.</h3><p style="margin-top:8px">Negotiated deals do not fit a cart. Treating them as enquiries changed nothing in the existing cart, slots or refunds.</p></div></div>
  </section>

  <section aria-labelledby="res">
    <div class="sec-head"><h2 id="res">Drawn in three lanes before it was built.</h2></div>
    <figure style="max-width:772px"><img src="assets/flow-booking.png" alt="Booking flow in three swimlanes: end user, venue manager and admin" loading="lazy">
      <figcaption><b>Fig. 1</b><span>The booking flow for the end user, the venue manager and the admin. Drawing the lanes side by side shows where one user's action changes what another sees.</span></figcaption></figure>
    <figure style="max-width:1040px"><img src="assets/board-discovery.png" alt="Discovery board with user needs, backend needs, use cases and open questions" loading="lazy">
      <figcaption><b>Fig. 2</b><span>The discovery board that came first: needs by role, use cases, and open questions kept next to the work.</span></figcaption></figure>
  </section>

  <section aria-labelledby="out">
    <div class="sec-head"><h2 id="out">What is true today.</h2></div>
    <div class="callout"><b>Status</b><span>Live in four government deployments. The platform charges no fee at present.</span></div>
    <div class="callout"><b>Watch</b><span>Refund ownership is an interim decision, because no finance module exists yet.</span></div>
  </section>

  <section aria-labelledby="diff">
    <div class="sec-head"><h2 id="diff">What I would do differently.</h2></div>
    <ol class="rows">
      <li><span class="k">01</span><span>Design the hold and atomic capacity earlier. A "locked" state was named before it was designed, and overbooking under concurrency stayed a known issue.</span></li>
      <li><span class="k">02</span><span>Bring finance in early, so refund ownership is not an interim call.</span></li>
      <li><span class="k">03</span><span>Keep documents in step with decisions. An older overview still disagrees with the current version on who owns price and capacity.</span></li>
    </ol>
    <nav class="case-nav" aria-label="More case studies"><a href="case-registry.html">← Shared location registry</a><a href="portfolio.html#work">All work</a><a href="case-ticketing.html">Ticketing →</a></nav>
  </section>
</div>
`+band+foot;
fs.writeFileSync('case-booking.html',kase);

// ---------- CASES: REGISTRY, TICKETING, TOURNAMENTS, ATHLETE, TEAM PREP ----------
// Same section sequence and shared components as the booking case above.
const escapeHTML=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sequence=[caseStudies[0],{file:'case-booking.html',name:'Booking'},...caseStudies.slice(1)];
const caseNav=study=>{
  const i=sequence.findIndex(c=>c.file===study.file),previous=sequence[i-1],next=sequence[i+1];
  return `<nav class="case-nav" aria-label="More case studies">${previous?`<a href="${previous.file}">← ${escapeHTML(previous.name)}</a>`:'<span></span>'}<a href="portfolio.html#work">All work</a>${next?`<a href="${next.file}">${escapeHTML(next.name)} →</a>`:'<span></span>'}</nav>`;
};
const sectionHead=(id,label,title)=>`<div class="sec-head"><h2 id="${id}">${escapeHTML(title)}</h2></div>`;
for(const study of caseStudies){
  const numbers=study.stats||study.signals;
  const body=`<div class="wrap case-page">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="portfolio.html#work">Portfolio</a> / <span aria-current="page">${study.number} ${escapeHTML(study.name)}</span></nav>
  <div class="hero" style="padding-top:40px">
    <div><h1 class="page">${escapeHTML(study.title)}</h1><p class="lede">${escapeHTML(study.lede)}</p></div>
    <div class="panel sand"><img src="assets/${study.art}" alt="${escapeHTML(study.artAlt)}" width="400" height="260"></div>
  </div>
  <dl class="glance">${['For','Problem','My role'].map((label,i)=>`<div><dt>${label}</dt><dd>${escapeHTML(study.glance[i])}</dd></div>`).join('')}</dl>
  <div class="nums case-numbers" style="--count:${numbers.length}" aria-label="${study.stats?'Confirmed scope':'Registry principles'}">${numbers.map(([value,label])=>`<div><div class="v">${escapeHTML(value)}</div><div class="l">${escapeHTML(label)}</div></div>`).join('')}</div>
  <section aria-labelledby="first-release">${sectionHead('first-release','0 → 1',study.firstTitle)}
    <table class="t"><caption class="sr-only">First-release scope and subsequent choices</caption><tbody>${study.first.map(([label,text])=>`<tr${label==='First release'?' class="mvp"':''}><th scope="row">${escapeHTML(label)}</th><td>${escapeHTML(text)}</td></tr>`).join('')}</tbody></table>
  </section>
  <section aria-labelledby="growth">${sectionHead('growth','1 → N','How it grew.')}
    <ul class="rows">${study.growth.map(([label,text])=>`<li><span class="k">${escapeHTML(label)}</span><span>${escapeHTML(text)}</span></li>`).join('')}</ul>
  </section>
  <section aria-labelledby="decisions">${sectionHead('decisions','Decisions','The calls that shaped the product.')}
    <div class="case-decisions">${study.decisions.map(([label,title,text])=>`<div class="split"><div class="eyebrow">${escapeHTML(label)}</div><div><h3>${escapeHTML(title)}</h3><p>${escapeHTML(text)}</p></div></div>`).join('')}</div>
  </section>
  <section aria-labelledby="research">${sectionHead('research','Research',study.researchTitle)}
    <p>${escapeHTML(study.researchIntro)}</p>
    <div class="case-figures${study.figures.some(f=>f.width>400)?' case-figures-wide':''}">${study.figures.map((figure,i)=>`<figure style="max-width:${figure.width}px"><img src="assets/${figure.image}" alt="${escapeHTML(figure.alt)}" loading="lazy"><figcaption><b>Fig. ${i+1}</b><span>${escapeHTML(figure.caption)}</span></figcaption></figure>`).join('')}</div>
  </section>
  <section aria-labelledby="outcome">${sectionHead('outcome','Where it stands','What is true today.')}
    ${study.stands.map(([label,text])=>`<div class="callout"><b>${escapeHTML(label)}</b><span>${escapeHTML(text)}</span></div>`).join('')}
  </section>
  <section aria-labelledby="reflection">${sectionHead('reflection','Looking back','What I would do differently.')}
    <ol class="rows">${study.differently.map((text,i)=>`<li><span class="k">${String(i+1).padStart(2,'0')}</span><span>${escapeHTML(text)}</span></li>`).join('')}</ol>
    ${caseNav(study)}
  </section>
</div>`;
  fs.writeFileSync(study.file,head(`${study.name} · Portfolio · Tarun Uniyal`,escapeHTML(study.description))+header('portfolio')+body+band+foot);
}

// ---------- ABOUT ----------
const about=head('About · Tarun Uniyal','A product manager who likes the part of the job most people skip: the shared data underneath.')+header('about')+`
<div class="wrap about">
  <div class="about-top">
    <div>
      <h1 class="page">Hello, I'm Tarun. I like the part of the job most people <em class="g">skip.</em></h1>
      <p class="lede" style="margin-top:24px">The shared data underneath. Who owns it, who reads it, and what happens when it is wrong.</p>
    </div>
    <figure class="portrait"><img class="photo" src="assets/tarun-portrait.jpg" alt="Tarun Uniyal seated in a garden, wearing a green kurta and sunglasses" width="1000" height="1250" fetchpriority="high"><span class="badge"><img src="assets/logo-mark-light.png" alt=""></span></figure>
  </div>

  <section aria-labelledby="story">
    <div class="split" style="border-top:1px solid var(--rule);padding-top:16px">
      <div class="eyebrow" id="story">The short story</div>
      <div>
        <p>I came into product from the measurement side. I studied biomechanics, where a result is only as good as the instrument and the method behind it. I carried that habit into software: before a screen, I want to know what is being measured, who owns it, and how we will know it is right.</p>
        <p>For the past couple of years I have built B2B platforms for government clients: many user roles, many approvals, one shared dataset and deadlines that do not move. I took six products from a blank page to the people who use them, and learned to keep a reusable core that each client can configure instead of rebuild.</p>
        <p>I now lead a small team of product managers, associates and designers, and I am building a marketplace from scratch, which keeps me close to the basics of onboarding, demand and retention.</p>
      </div>
    </div>
  </section>

  <section aria-labelledby="how2">
    <div class="split" style="border-top:1px solid var(--rule);padding-top:16px">
      <div class="eyebrow" id="how2">How I work</div>
      <ul class="rows" style="border-top:0;margin-top:-16px">
        <li><span class="k">Start with data</span><span>I draw the data before the screen. What is this field, who owns it, who may read it?</span></li>
        <li><span class="k">Decide in writing</span><span>Decisions, open questions and rejected options go in the document with their reasons.</span></li>
        <li><span class="k">Smallest useful loop</span><span>Ship what replaces the old way first. Widen it once it is trusted.</span></li>
        <li><span class="k">Label what is real</span><span>Built, specified, prototyped or being tested. Never rounder than it is.</span></li>
        <li><span class="k">Privacy as input</span><span>For sensitive data, I record and route. I design access first, features second.</span></li>
        <li><span class="k">Test the flow</span><span>I build a working screen with AI tools to test an idea with real people, then write the specification from what survived.</span></li>
      </ul>
    </div>
  </section>

  <section aria-labelledby="road">
    <div class="split" style="border-top:1px solid var(--rule);padding-top:16px">
      <div class="eyebrow" id="road">The road so far</div>
      <ol class="timeline">
        <li class="now"><div class="y">Now</div><div class="r">Associate product manager</div><div class="d">Leading a small product team on a B2B platform, and building a marketplace from scratch.</div></li>
        <li><div class="y">Mar to Jul 2026</div><div class="r">AI product management fellowship, Product Space</div><div class="d">A hands-on programme in AI-first product management. It produced a discovery case study, a voice-first assistant, an AI finance companion and a requirements concept. <a href="ai-projects.html">See the projects</a> · <a href="https://learn.theproductspace.in/verify/PSPM281067" target="_blank" rel="noopener noreferrer">View the credential</a></div></li>
        <li><div class="y">2024 to 2026</div><div class="r">Product analyst</div><div class="d">Learned the data first, which is why I keep asking about it.</div></li>
        <li><div class="y">2023</div><div class="r">Product and operations intern</div><div class="d">Saw how a product meets daily operations on the ground.</div></li>
        <li><div class="y">2022 to 2023</div><div class="r">Graphic designer</div><div class="d">Learned to care about the person looking at the screen.</div></li>
        <li><div class="y">2022</div><div class="r">Research intern, performance start-up</div><div class="d">Ran structured assessments and measured real people with real instruments.</div></li>
        <li><div class="y">2020 to 2023</div><div class="r">B.Sc. Biomechanics</div><div class="d">Where the habit of asking "how do we know?" started.</div></li>
      </ol>
    </div>
  </section>

  <section aria-labelledby="note">
    <div class="split" style="border-top:1px solid var(--rule);padding-top:16px">
      <div class="eyebrow" id="note">From my notebook</div>
      <div>
        <div class="strip">
          <div class="img"><img src="assets/board-discovery.png" alt="Discovery board" loading="lazy"></div>
          <div class="img"><img src="assets/flow-tournament.png" alt="Event setup flow" loading="lazy"></div>
          <div class="img"><img src="assets/wireframes.png" alt="Wireframes" loading="lazy"></div>
        </div>
        <p class="small" style="margin-top:12px">Boards, flows and wireframes from the products in the portfolio.</p>
      </div>
    </div>
  </section>

  <section aria-labelledby="away">
    <div class="split" style="border-top:1px solid var(--rule);padding-top:16px">
      <div class="eyebrow" id="away">Away from the desk</div>
      <ul class="rows" style="border-top:0;margin-top:-16px">
        <li><span class="k">Literature</span><span>I read widely and keep my shelf on <a href="https://www.goodreads.com/user/show/57337885-tarun-uniyal" target="_blank" rel="noopener noreferrer">Goodreads</a>.</span></li>
        <li><span class="k">Art</span><span>Graphite and charcoal drawing, and LEGO models. One teaches me that structure is a kindness. The other teaches me that what you leave out is half the picture.</span></li>
        <li><span class="k">Substack</span><span>Long-form articles I read for ideas and slow thinking.</span></li>
        <li><span class="k">Tech</span><span>I like trying new tools and building small things with them.</span></li>
        <li><span class="k">Football</span><span>A former professional football athlete. The pitch taught me what I still lean on at work: preparation, teamwork and honest feedback.</span></li>
      </ul>
    </div>
  </section>
</div>
`+band+foot;
fs.writeFileSync('about.html',about);
fs.writeFileSync('ai-projects.html',require('./ai-projects.js')({head,header,band,foot}));

// Apply site-only presentation crops consistently, without editing source images.
for(const file of ['index.html','portfolio.html','case-booking.html','about.html']){
  let page=fs.readFileSync(file,'utf8');
  page=page.replaceAll('assets/board-discovery.png','assets/research-discovery-crop.svg')
    .replaceAll('assets/flow-booking.png','assets/research-booking-crop.svg')
    .replaceAll('assets/wireframes.png','assets/research-wireframes-crop.svg')
    .replaceAll('assets/research-scheduling.jpg','assets/research-scheduling-crop.svg')
    .replace('max-width:1040px','max-width:770px')
    .replace('max-width:772px','max-width:680px');
  fs.writeFileSync(file,page);
}
console.log('built');
