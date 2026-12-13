// AI product work: three fellowship projects. Facts come only from:
//   portfolio/Munafa_Pitch_Deck.pptx.pdf, portfolio/Zomato_F2T_TarunC28.docx,
//   https://theproductspace.in/projects/1785260006364 (Savery project page).
// Market figures are estimates quoted in the source documents; targets are proposed, not measured.
const ext = (href, label) => `<a href="${href}" target="_blank" rel="noopener noreferrer">${label}</a>`;

module.exports = ({ head, header, band, foot }) => head('AI product work · Tarun Uniyal',
  'Four projects from an AI product management fellowship: a discovery case study on investing, a voice-first profit assistant, an AI finance companion and a farm-to-table discovery concept.') + header('portfolio') + `
<div class="wrap">
  <div class="crumbs"><a href="portfolio.html">Portfolio</a> / AI product work</div>

  <div class="page-head" style="padding-top:40px">
    <h1 class="page" style="max-width:12em">AI product work.</h1>
    <p class="lede">Four projects from an AI product management fellowship with Product Space. A discovery case study on investing, a voice-first assistant for street vendors, an AI companion for personal money, and a discovery concept for a food-delivery app. Each starts from a user problem, makes its scope choices explicit, and ends in something you can open.</p>
    <p class="small">Fellowship projects: a discovery case study, a pitch and prototype, a live demo, and a written specification. They are not shipped products, and the market figures quoted are estimates from the source documents.</p>
  </div>

  <section id="decision-overload" aria-labelledby="ri-h">
    <div class="sec-head"><h2 id="ri-h">Decision overload: helping a first-time investor decide where to start.</h2></div>
    <dl class="glance" style="margin-top:0">
      <div><dt>For</dt><dd>Retail investors, from a first-time saver to a goal-driven planner</dd></div>
      <div><dt>Problem</dt><dd>Too many options and hard-to-read information delay decisions or produce weak portfolios</dd></div>
      <div><dt>My part</dt><dd>Discovery end to end: users, jobs, opportunities, priorities, solution and metrics</dd></div>
    </dl>

    <div class="split" style="margin-top:48px"><h3>The problem</h3><div>
      <p><b>Retail investors struggle to allocate across asset classes when they face too many options and hard-to-interpret information. They delay, or build poorly constructed portfolios.</b></p>
      <p>The bottlenecks I found were consistent: too many options, a flood of metrics such as returns, volatility and ratings, risk and return that are hard to weigh against each other, no clear place to start, and little confidence in the choice once made.</p>
    </div></div>

    <div class="split" style="margin-top:32px"><h3>Two people</h3><div>
      <p>The first is a 22-year-old beginner with some savings who browses plenty of options, acts on none, and keeps asking where to start. The second is a 38-year-old with stable income and long-term goals, such as a child's education or a home, who already invests and reviews often but cannot tell whether his allocation is right.</p>
      <p>They share one job: <i>when I have money to invest and many options, I want a clear way to decide how to allocate it, so I can act with confidence and avoid costly mistakes.</i> The emotional jobs matter as much as the functional ones: less fear of losing money, a sense of control, and not looking uninformed.</p>
    </div></div>

    <div class="split" style="margin-top:32px"><h3>Three opportunities, one root</h3><div>
      <p>Under decision overload I found three branches, each with its own answer. Fear of losing the starting capital needs a safe starting point, so a guided allocation with safe defaults. Low confidence needs validation, so a portfolio health score with on-track feedback. Overwhelm needs a simpler path, so step-by-step flow, plain language and short videos.</p>
      <p>I ranked them on impact against effort. Plain language, safe defaults, on-track feedback and a step-by-step flow were high impact for low effort. The guided allocation, the health score and the videos took more work but unlocked the core bottlenecks, so they became the three priorities.</p>
    </div></div>

    <div class="split" style="margin-top:32px"><h3>The solution</h3><div>
      <p><b>A guided allocation.</b> Instead of browsing products, a user decides how to allocate first. The flow anchors on time horizon, because people understand "when do I need this" better than abstract risk tolerance. It asks about income stability, because risk capacity depends more on steadiness than on perception. It checks for an emergency fund before recommending anything. The output is an allocation across asset classes, not products, with reasons, to earn trust.</p>
    </div></div>
    <figure style="margin-top:24px"><div class="panel"><img src="assets/ri-wizard.svg" alt="Six steps of the guided allocation: entry, goal and horizon, amount, income stability, emergency-fund check, allocation with reasons"></div>
      <figcaption><b>Fig. 1</b><span>The guided allocation, from entry to an explained allocation.</span></figcaption></figure>

    <div class="cols3" style="margin-top:32px">
      <div><h3>A health score you can act on</h3><p style="margin-top:12px">Starting is half the problem. The score sits inside the portfolio view and breaks down into diversification, goal alignment and risk suitability. It ends in actions, telling the user what to change.</p></div>
      <div><h3>Learning at the moment of decision</h3><p style="margin-top:12px">Short videos of 20 to 30 seconds appear inside the allocation flow, risk selection and portfolio insights. They answer "What is equity?" and "Why this allocation?" without jargon.</p></div>
      <div><h3>How I would measure it</h3><p style="margin-top:12px">Wizard completion and first-time investor conversion; average investment and multi-asset adoption; monthly active investors and repeat investment; churn and holding duration; and the share of users who follow the guidance.</p></div>
    </div>

    <div class="cta">${ext('https://pitch.com/v/tarunun_c28_discovery-xrzexf', 'Open the case study slides')}</div>
  </section>

  <section id="munafa" aria-labelledby="munafa-h">
    <div class="sec-head"><h2 id="munafa-h">Munafa: a profit answer for street vendors, in under 30 seconds a day.</h2></div>
    <dl class="glance" style="margin-top:0">
      <div><dt>For</dt><dd>Street vendors and micro-retailers in India, estimated at 10 million in the pitch</dd></div>
      <div><dt>Problem</dt><dd>Cash in hand is mistaken for profit, and every tool needs typing</dd></div>
      <div><dt>My part</dt><dd>Research, product definition, prototype and pitch</dd></div>
    </dl>

    <div class="split" style="margin-top:48px"><h3>The problem</h3><div>
      <p><b>Can an AI-native assistant tell a vendor if they made money today, without bookkeeping skills, typing, or more than 30 seconds of effort?</b></p>
      <p>I traced it with five whys. Vendors do not track sales because tracking is too hard. Every tool needs typing or English menus. The tools were built for people who sit at a counter. Vendors were seen as too small to serve. Nobody had built a zero-effort tool that is voice-first, in their language, and answers the profit question.</p>
    </div></div>

    <div class="split" style="margin-top:32px"><h3>What the research said</h3><div>
      <p>I read hundreds of low-rated reviews of the leading ledger apps. Four patterns repeated: not one review praised the app for showing daily profit, trust collapsed when free features turned into paid tiers without notice, aggressive loan-offer calls destroyed the relationship, and the apps failed at the busiest hours.</p>
      <p>That turned two business choices into product decisions: a permanent free tier, and no resale of an individual vendor's data.</p>
    </div></div>

    <div class="split" style="margin-top:32px"><h3>Scope, on purpose</h3><div>
      <p>I mapped four vendor segments by smartphone comfort and business complexity, and chose two for the first version: a multi-item vendor who tried and abandoned other tools, and a digital-native vendor who already takes UPI.</p>
      <p>The opportunity tree names what is in and what is out. Profit visibility, procurement intelligence and tool fit are built. Spoilage tracking is cut because it would break the 30-second limit. Financial identity, which opens access to credit, waits for the data the first version creates.</p>
    </div></div>

    <figure style="margin-top:32px"><div class="panel"><img src="assets/munafa-tree.svg" alt="An opportunity solution tree: one desired outcome with five branches, three built in the first version, one cut, one deferred to phase two"></div>
      <figcaption><b>Fig. 1</b><span>The opportunity solution tree. Dashed branches are named and deliberately left out of the first version.</span></figcaption></figure>

    <div class="split"><h3>How it works</h3><div>
      <p>A vendor presses a mic and speaks in Hindi or Hinglish. Speech is transcribed, then parsed against an item master and a supplier registry that I built first, before any voice processing. An automated job computes profit each evening and sends a one-sentence summary to WhatsApp. Profit is sales minus purchases, on a cash basis, a deliberate choice for version one.</p>
    </div></div>
    <figure style="margin-top:24px"><div class="panel"><img src="assets/munafa-flow.svg" alt="Four steps: speak, understand, deliver, track"></div>
      <figcaption><b>Fig. 2</b><span>The core loop. It ships as a web app plus WhatsApp, so there is nothing to install.</span></figcaption></figure>

    <div class="cols3" style="margin-top:32px">
      <div><h3>North Star</h3><p style="margin-top:12px">The share of active vendors who read a profit summary five days a week by day 30. It measures habit, completion and retention in one number.</p></div>
      <div><h3>Input metrics</h3><p style="margin-top:12px">Voice log completion, time to first summary, day-7 retention, summary listen rate and referrals, instrumented from day one.</p></div>
      <div><h3>Business model</h3><p style="margin-top:12px">Free daily utility first. Credit and supplier connections later, once there is history. Aggregated, anonymised data last, and only through institutions.</p></div>
    </div>

    <div class="cta">${ext('https://docs.google.com/presentation/d/13ic0I5G-kUoyP21CBpUFZzutF_JmF3eX/edit?usp=sharing', 'Open the pitch deck')}${ext('https://aimunafa.netlify.app/', 'Open the prototype')}${ext('https://www.loom.com/share/4c93fbbc42524342910cf362c49fb31a', 'Watch the walkthrough')}</div>
  </section>

  <section id="savery" aria-labelledby="savery-h">
    <div class="sec-head"><h2 id="savery-h">Savery: a number you can act on, in the moment.</h2></div>
    <div class="gallery" style="grid-template-columns:1fr 1.3fr">
      <div>
        <p class="lede" style="font-size:20px">An AI-native money companion for earning individuals whose spending is spread across bank accounts, cards, UPI apps and cash.</p>
        <p>Most expense trackers ask for effort and then show a chart a month later. Savery goes the other way: it reads transaction messages on the device to remove the typing, uses a language model to add context, protects fixed commitments, and replaces a static monthly budget with one dynamic figure, what is safe to spend now.</p>
        <p>I designed it as a co-pilot for the moment of spending, not a record of the past.</p>
        <div class="cta">${ext('http://saveryapp.netlify.app/', 'Try the product')}${ext('https://theproductspace.in/projects/1785260006364', 'Project page')}</div>
      </div>
      <figure style="margin:0"><img src="assets/savery-render.jpg" alt="Concept render of Savery: a phone showing a financial health score and an intent breakdown, a dashboard and an insight card" loading="lazy" style="border:1px solid var(--rule)">
        <figcaption><b>Fig. 3</b><span>Concept render from the project page.</span></figcaption></figure>
    </div>
  </section>

  <section id="farm-to-table" aria-labelledby="f2t-h">
    <div class="sec-head"><h2 id="f2t-h">Farm-to-table discovery for a food-delivery app.</h2></div>
    <p class="small">An independent product requirements concept written for the fellowship. It is not affiliated with the platform it studies.</p>

    <div class="split"><h3>The problem</h3><div>
      <p><b>How might a food-delivery platform let restaurants show dishes made with locally sourced ingredients, and let urban users find and prefer them, inside today's discovery and ordering flow?</b></p>
      <p>Today the claim lives in vague descriptions and signage. There is no structured tag, nothing to filter on, no way to verify it, and no reason for a restaurant to document it. That leaves users sceptical and the best sourcing invisible.</p>
    </div></div>

    <div class="split" style="margin-top:32px"><h3>Who first</h3><div>
      <p>I compared three personas: a health-conscious professional, a sustainability-minded foodie and a busy parent. I chose the foodie as the anchor. They already look for this signal, so the product only has to make an existing habit visible. They also share what they find, which gives early feedback and word of mouth. The other two follow once discovery and trust work.</p>
    </div></div>

    <div class="split" style="margin-top:32px"><h3>Making trust a rule</h3><div>
      <p>A badge only works if it can be lost. A restaurant earns "Farm-to-Table Verified" by meeting at least three of five criteria: sourcing at least half its ingredients within 100 km, direct partnerships with three or more registered farms, harvest within 48 hours of service, public documentation of its farms, and a seasonal menu. Claims are reviewed with proof, and the badge is removed if they cannot be sustained.</p>
    </div></div>

    <figure style="margin-top:32px"><div class="panel"><a href="assets/f2t-flow.png" target="_blank" rel="noopener" aria-label="Open the user flow at full size"><img src="assets/f2t-flow.png" alt="User flow from discovery through the farm-to-table filter, a farm source card, cart, impact summary, save and share" loading="lazy"></a></div>
      <figcaption><b>Fig. 4</b><span>The user flow from discovery to a saved, shareable order. Three entry points lead to the same filtered list.</span></figcaption></figure>

    <div class="phones" style="margin-top:32px">
      <figure><img src="assets/f2t-explore.png" alt="Concept screen: farms near you, a verified tag and a farmer story" loading="lazy"><figcaption><b>Fig. 5</b><span>Discover</span></figcaption></figure>
      <figure><img src="assets/f2t-cart.png" alt="Concept screen: cart with a farm-to-table impact summary" loading="lazy"><figcaption><b>Fig. 6</b><span>Order</span></figcaption></figure>
      <figure><img src="assets/f2t-impact.png" alt="Concept screen: personal impact report with farms supported and food miles saved" loading="lazy"><figcaption><b>Fig. 7</b><span>Return</span></figcaption></figure>
    </div>
    <p class="small">Concept mock-ups for the specification. Illustrative content, not a real restaurant's data.</p>

    <h3 style="margin:40px 0 16px">What I specified</h3>
    <ol class="rows">
      <li><span class="k">User stories</span><span>Ten, from filtering by "Locally Sourced" and a home-feed carousel, to a farm source card behind each badge, saved restaurants, one-tap reorder, sharing, and a personal impact summary.</span></li>
      <li><span class="k">Requirements</span><span>Technical, design, functional and non-functional, including a structured sourcing record, a restaurant dashboard to submit proof, and a filter that responds in under 500 ms.</span></li>
      <li><span class="k">Edge cases</span><span>Ten written down, such as missing farm data, partial local sourcing with a 50, 75 or 90 percent threshold, offline carts, and a farm record deleted after an order.</span></li>
    </ol>

    <h3 style="margin:40px 0 16px">How I would know it worked</h3>
    <table class="t"><tbody>
      <tr><td>Orders with a farm-to-table dish</td><td>2% to 8%, weekly</td></tr>
      <tr><td>Order value, tagged against untagged</td><td>about 8% higher</td></tr>
      <tr><td>30-day repeat rate, tagged restaurants</td><td>25% to 35%</td></tr>
      <tr><td>Users who apply the filter</td><td>10% to 20%, weekly</td></tr>
    </tbody></table>
    <p class="small" style="margin-top:12px">Baselines and targets are proposed assumptions for a concept, not measured results.</p>
    <div class="cta">${ext('https://docs.google.com/document/d/1e8J0vjmAnRHfO1P5TJ6b95R-lSXcJ9UVJCzIead3vpY/edit?usp=sharing', 'Read the full requirements document')}</div>
  </section>

  <div class="cta" style="margin-top:56px"><a href="portfolio.html">← Back to the portfolio</a></div>
</div>
` + band + foot;
