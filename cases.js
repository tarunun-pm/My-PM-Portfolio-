// Editorial copy for the five missing cases. Facts come only from the named chapters.
// Numbers are restricted further by AGENTS.md section 5.
module.exports = [
  {
    file: 'case-registry.html', number: '01', name: 'Shared location registry',
    source: '../09_chapter_vms_foundation.md',
    title: 'Define a place once. Use it everywhere.',
    description: 'A shared location registry that gives operational products stable references to the same physical places.',
    lede: 'I defined the shared registry underneath booking, tournaments, ticketing and athlete management. Each product reads the same places by ID, so a court does not acquire a new identity every time a team needs it.',
    art: 'ill-venue.svg', artAlt: 'Nested places show how facilities and zones belong within the shared location hierarchy.',
    glance: ['Department administrators, facility managers and product teams', 'Places duplicated across products and spreadsheets', 'Defined the shared base and its ownership rules'],
    signals: [['Shared IDs', 'References across products'], ['Map', 'Geographic view'], ['Disable', 'Preserve history'], ['Scoped', 'Access per module']],
    firstTitle: 'The foundation comes first by dependency.',
    first: [
      ['Considered', 'The location hierarchy, common zones, map view and editing, module controls, scoped access and seat maps.'],
      ['First release', 'Create and update the hierarchy, view places on a map, control which modules are enabled at a venue, and scope access to the places a person manages.'],
      ['Cut or deferred', 'Editing from the map, polygon tools and seat maps. Lists handled the first operational loop.'],
      ['Next', 'Map-based editing and polygon tools; a visual floor-plan builder remains in backlog.'],
      ['Later', 'Capacity modelling, layout versioning, asset ownership and retention rules.'],
      ['Override', 'None recorded. The other products needed a shared place to attach their work.']
    ],
    growth: [
      ['Define the hierarchy', 'Project → cluster → venue → facility → zone. Common zones hold shared infrastructure such as parking or medical areas.'],
      ['Reuse the reference', 'Booking, tournaments, ticketing and athlete management read the registry. Their own records point to stable place IDs.'],
      ['Widen the interface', 'The map provides the geographic view. Further editing and layout work follows the same records rather than creating a second registry.']
    ],
    decisions: [
      ['Ownership', 'Geography belongs here. Booking rules do not.', 'I corrected early drafts that pulled price and capacity from the registry. Booking owns its price, capacity and availability; the registry supplies physical places, metadata and enable or disable triggers.'],
      ['History', 'Disable a place instead of destroying it.', 'Status changes preserve references and history. Making a place unavailable must reach the products that use it, with an explicit response when bookings or tickets already exist.'],
      ['Access', 'A role stops at its module boundary.', 'A venue-management role grants nothing in booking or ticketing. The same title in another product does not carry the same permissions.'],
      ['Expansion', 'A floor plan would display operational data.', 'The proposed visual builder would let an admin draw zones and a user choose a space from the drawing. It is not built. Availability and price would still come from booking.']
    ],
    researchTitle: 'Write the ownership boundary before the interface.',
    researchIntro: 'The chapter records a correction to the data model and the open impact of disabling a place. These diagrams reconstruct those decisions; they are not screenshots of a research session.',
    figures: [
      {image: 'case-registry-ownership.svg', width: 400, alt: 'The registry owns place IDs and geography; booking owns price, capacity and availability.', caption: 'Chapter-based reconstruction of the ownership boundary between the location registry and booking.'},
      {image: 'case-registry-change.svg', width: 400, alt: 'A disabled zone reaches each consuming product while its past references remain intact.', caption: 'Chapter-based reconstruction of disable propagation, including the unresolved response for tickets already sold.'}
    ],
    stands: [
      ['Today', 'The shared hierarchy and map interface are in use, and the operational products read from the registry.'],
      ['Planned link', 'Games management is an external system with another product owner. It still keeps its own venue and hotel lists; its registry link is planned.'],
      ['Open boundary', 'Availability ownership still differs across older documents. Capacity modelling and the response to disabling a zone after ticket sales need agreement.']
    ],
    differently: [
      'Publish the ownership rule before other teams write their specifications. Older drafts kept the wrong price and capacity dependency alive.',
      'Settle naming and availability ownership early. A shared registry cannot help if its consumers use the same words for different things.',
      'Bring new products onto the shared base before they create their own venue handling. The marketplace and standalone athlete product are not connected yet.'
    ]
  },
  {
    file: 'case-ticketing.html', number: '03', name: 'Ticketing',
    source: '../11_chapter_ticketing.md',
    title: 'A ticket is a promise at the gate.',
    description: 'Event ticketing from online purchase to QR entry, with clear permissions and an auditable scan record.',
    lede: 'I built event ticketing around the shortest loop that replaces paper passes: create an event, sell online, issue a QR, validate entry and report. The same core serves different events through configuration.',
    art: 'ill-ticketing.svg', artAlt: 'An event ticket separates admission details from a unique QR used for entry validation.',
    glance: ['Event organisers, entry staff, finance teams and attendees', 'Manual sales and passes without a reliable payment or entry record', 'Delivered the product and trained clients and their staff'],
    stats: [['2', 'States using the core']],
    firstTitle: 'Replace paper from purchase to entry.',
    first: [
      ['Considered', 'Event setup, ticket inventory, online sales, QR validation, reports, seat maps, promotional codes, allocations, refunds, passes and offline scanning.'],
      ['First release', 'Event setup, categories, inventory, pricing, online payment, QR generation, gate validation, reports and exports.'],
      ['Cut or deferred', 'Seat maps, reserved seating, promotional codes, transfers and offline scanning.'],
      ['Next', 'Reserved seating, discounts, bulk and corporate allocations, cancellation and refund workflows.'],
      ['Later', 'Dynamic pricing, season passes, loyalty, offline validation and a mobile scanner.']
    ],
    growth: [
      ['Keep the core', 'Sales, payment, ticket generation and gate validation stay the same across deployments.'],
      ['Configure the event', 'Each client supplies its own events, categories and scoped roles.'],
      ['Train the operators', 'Delivery included training the client and the staff who run events. A further state deployment is upcoming.']
    ],
    decisions: [
      ['Domain', 'Admission is different from reserving a venue.', 'I kept ticketing separate from booking. Similar fields such as venue, capacity and price do not make their buyers, lifecycles or rules the same.'],
      ['Entry', 'Reject reuse and keep the scan history.', 'A ticket belongs to its event. Validation considers timing and prior use; rejected scans belong in the audit record too. Simultaneous scanners must not admit the same ticket twice.'],
      ['Access', 'Permission and event scope must both agree.', 'A role describes allowed actions; event scope describes where they apply. Scanning a ticket and exporting payment data are separate permissions, rather than side effects of being able to view a page.'],
      ['Changes', 'Do not offer silent booking edits.', 'The release treats bookings as immutable until a modification and refund flow exists. Cancellation and refund remain work to close, rather than powers an administrator can assume.']
    ],
    researchTitle: 'Test the permission and failure paths.',
    researchIntro: 'I wrote down delayed payment callbacks, failed ticket generation, duplicate scans and weak connectivity before building. The chapter also identifies a gap when a sold zone becomes unavailable.',
    figures: [
      {image: 'case-ticketing-access.svg', width: 400, alt: 'Effective access is the intersection of the actions in a role and the events in scope.', caption: 'Chapter-based reconstruction of role and event scope as independent limits on access.'},
      {image: 'case-ticketing-entry.svg', width: 400, alt: 'Payment leads to a ticket and an entry check; an allow or reject result always creates a scan log.', caption: 'Chapter-based reconstruction of the purchase-to-entry loop and its audit record.'}
    ],
    stands: [
      ['Today', 'The product is deployed in two states, and each deployment has run sports events. A third state is upcoming.'],
      ['Measurement', 'Outcome metrics were not measured. The engagement covered product delivery and client and staff training.'],
      ['Open boundary', 'Event ownership needs agreement with the platform core. Offline scanning and the sold-zone disable response remain gaps; a tournament schedule link is not confirmed.']
    ],
    differently: [
      'Design cancellation and refunds earlier. Immutable bookings protected the first release, but they do not remove the need for a change path.',
      'Design the offline sync model earlier for venues with weak connectivity.',
      'Agree who owns an event with the platform team before building the event flow.'
    ]
  },
  {
    file: 'case-tournaments.html', number: '04', name: 'Competition engine',
    source: '../12_chapter_tournament_management.md',
    title: 'Model how a sport produces a result.',
    description: 'A nature-first scoring model separates measured quantities from how they compose into results.',
    lede: 'The existing tournament module runs many sports, but cannot express their units and scoring logic. I designed the next model around what a sport measures and how that becomes a result, rather than squeezing every sport into a convenient template.',
    art: 'ill-tournament.svg', artAlt: 'An elimination bracket connects participants through rounds to a final result.',
    glance: ['Tournament administrators, scorers, participants and coaches', 'A delivered competition module without unit-aware scoring logic', 'Designed the next model and its competition-data strategy'],
    stats: [['20+', 'Sports in the existing module'], ['3', 'Formats in the existing module'], ['40+', 'Sports covered by the new model']],
    firstTitle: 'Build the competition base before widening the rules.',
    first: [
      ['Considered', 'Tournament setup, formats, draws, seeding, scheduling, rosters, scoring, results, certificates, rankings, seasons and restrictions.'],
      ['First release', 'Event and tournament creation, the sport and discipline cascade, formats, draw and bracket generation, and scheduling linked to venues.'],
      ['Cut or deferred', 'The template-first scoring model was replaced. Ranking criteria, levels, seasons, divisions and restrictions wait for real tournament data.'],
      ['Next', 'Roster management, the scheduling engine, scoring and results, certificates and tournament access control.'],
      ['Later', 'Ranking and rating systems, judged sports and the analytics layer.'],
      ['Override', 'The scoring restart was a quality decision. No date-driven override is recorded.']
    ],
    growth: [
      ['Competition flow', 'Draws, scheduling, matches and results provide the base. Publishing a draw generates matches and unlocks scheduling.'],
      ['Format coverage', 'Format specifications cover groups, qualification, elimination, seeding, byes and field events with heats and leaderboards.'],
      ['Reusable sport configuration', 'The sports library supplies controlled choices. Nature, template parameters and tiebreak choices express the differences between sports.']
    ],
    decisions: [
      ['The restart', 'Nature is the root. A template sits below it.', 'The earlier design used football tiebreaker language and had no home for format legality. I discarded it. What is measured and how it composes must vary independently.'],
      ['Validity', 'Derive the constraints instead of declaring them twice.', 'The nature model determines comparison direction, participant structure, legal formats and meaningful tiebreakers. A legality matrix stops impossible combinations before a competition is configured.'],
      ['History', 'Freeze sport truth at the event.', 'A sport-library edit must not rewrite scored matches. The nature is snapshotted at creation, and a published draw cannot change underneath scheduling.'],
      ['Data quality', 'Deterministic rules come before predictions.', 'Preserve raw results, units and direction. Derive analytics within comparable cohorts. The data strategy is a plan: no model has been trained, and the required data volume does not yet exist.']
    ],
    researchTitle: 'Research the flow and the resource conflicts.',
    researchIntro: 'I worked through event setup, draws, wireframes and scheduling on a research board. Scheduling became a resource-allocation problem: use zones, check participant conflicts and allow travel buffers.',
    figures: [
      {image: 'flow-tournament.png', width: 1195, alt: 'Event setup connects organisation, tournament configuration, venues, sports entries, rosters and draws.', caption: 'The chapter’s event-setup flow puts venue selection, entries, rosters and draw creation on the same path.'},
      {image: 'case-tournaments-nature.svg', width: 400, alt: 'Measured quantity and composition define a scoring nature; its template drives a typed result.', caption: 'Chapter-based reconstruction of Scoring Nature, separating measured quantity from composition.'}
    ],
    stands: [
      ['Today', 'The existing module runs more than twenty sports across three formats. The next model is specified and has been explored through working screens; its library covers more than forty sports with unit-aware rules such as sets and halves.'],
      ['Data strategy', 'The chapter defines raw results, normalised cohorts and carefully derived indicators. Analytics precede prediction; the plan is not evidence of a trained model.'],
      ['Planned links', 'Games management is an external product owned by another person. Its results contract is not written, and the athlete-data contract also needs agreement. Tournament reservations in booking remain contested.']
    ],
    differently: [
      'Test the taxonomy with federation reviewers before locking it. Judged sports and set-play exposed gaps late.',
      'Close bracket-reset, tiebreaker and qualifier-count edge cases before build.',
      'Write the incoming athlete and outgoing results contracts earlier.',
      'Measure data quality from the first event, before discussing prediction models.'
    ]
  },
  {
    file: 'case-athlete.html', number: '05', name: 'Performance and health',
    source: '../13_chapter_athlete_management.md',
    title: 'Connect the work around an athlete. Protect what is private.',
    description: 'Athlete management from training operations to a separate centre product with role-specific workflows and private support.',
    lede: 'I took athlete management from sessions and attendance toward a separate, health-centred product for high-performance centres. The work joins daily operations with specialist support while keeping identity, access and clinical decisions explicit.',
    art: 'ill-athlete.svg', artAlt: 'Performance observations and training load share a view while private support keeps an access boundary.',
    glance: ['Centre administrators, coaches, specialists, athletes and team managers', 'Clashing sessions, untraceable attendance and sensitive information that is difficult to share safely', 'Defined the separate product, its journeys and build-level requirements'],
    stats: [['12', 'User types in the standalone product'], ['90', 'Mapped user stories']],
    firstTitle: 'Make the daily operating loop work first.',
    first: [
      ['Considered', 'Onboarding, access, profiles, programmes, attendance, dashboards, wellness, injury, tests, load, mobile apps, wearables and prediction.'],
      ['First release', 'Sign-up, profiles and registration, coach and institution management, invitation flows, programmes, sessions, attendance, a basic dashboard, scoped access and export.'],
      ['Cut or deferred', 'Deeper psychology, medical records, nutrition and sports science until the operating loop worked.'],
      ['Next', 'Wellness and readiness, injury and return to play, testing and benchmarks, load and squads. Monitoring alerts are held until their rules settle.'],
      ['Later', 'Mobile apps, analytics, wearables, deeper medical records, development plans and talent identification.'],
      ['Reversal', 'I reversed a medic-only role decision and kept medics and physiotherapists with explicit responsibilities.']
    ],
    growth: [
      ['Platform operations', 'The platform module manages academies, training groups, programmes, sessions and attendance. It consumes identities from the platform core rather than creating users.'],
      ['Separate centre product', 'High-performance centres need their own identity, onboarding, organisations and access model. The standalone product stays separate; platform integration comes later.'],
      ['Specialist journeys', 'Monitoring, injury, return to play, nutrition, psychology and sports science add their own flows. The user-story map connects the work to the athlete journey and records specification depth.']
    ],
    decisions: [
      ['Scope', 'Keep the module and the separate product distinct.', 'The platform module assigns existing people into operations. The standalone centre product owns its own onboarding and roles. Mixing the scopes would hide a dependency on identity that the separate product does not have.'],
      ['Privacy', 'Access is an input to the session model.', 'Psychology sessions stay private. Rehabilitation became a distinct session type created by medical roles, so staff can coordinate it without treating all support as the same kind of record.'],
      ['Authority', 'Record and route. Do not diagnose.', 'Clinicians own clinical lists and decisions. Availability stays separate from an explainable advisory readiness signal, and the system does not automatically clear an athlete.'],
      ['Research', 'Correct the analysis when the source is incomplete.', 'My first gap analysis used a truncated roadmap sample. I corrected it after reading the full source and kept source labels and open decisions attached to the work.']
    ],
    researchTitle: 'Design the boundary as carefully as the journey.',
    researchIntro: 'Market benchmarking shaped the monitoring order. Journey mapping connected requirements to roles and stages. The diagrams below reconstruct the chapter’s boundaries rather than claiming to be original workshop artifacts.',
    figures: [
      {image: 'case-athlete-products.svg', width: 400, alt: 'The platform module reads core identity, while the standalone product has its own onboarding; integration is later.', caption: 'Chapter-based reconstruction of the separate identity models and the planned platform integration.'},
      {image: 'case-athlete-readiness.svg', width: 400, alt: 'Availability and an advisory readiness signal remain separate; clinical clearance stays with clinicians.', caption: 'Chapter-based reconstruction of the distinction between availability, advisory signals and clinical authority.'}
    ],
    stands: [
      ['Today', 'The platform module is in its second phase, introducing assessment. The standalone product covers twelve user types, with ninety mapped user stories, requirements and acceptance tests.'],
      ['Flow testing', 'I built working screens with AI-assisted tools to test flows with stakeholders, then wrote requirements from what survived. That does not establish a measured health outcome.'],
      ['Open boundary', 'Standalone integration is for later. The athlete record, training-group naming and support-staff taxonomy need agreement; the chapter records conflicting descriptions of the platform’s booking connection.']
    ],
    differently: [
      'Define the access model before the first screen. Privacy and staff visibility changed the data model more than once.',
      'Read the complete source before writing a gap analysis, and keep a source label on every claim.',
      'Bring clinicians into the work earlier to shorten the review loop.',
      'Write the conflict list before choosing a role model, instead of discovering the distinction after merging roles.'
    ]
  },
  {
    file: 'case-team-prep.html', number: '06', name: 'Free-tier on-ramp',
    source: '../14_chapter_team_prep.md',
    title: 'Earn the upload before asking for the sale.',
    description: 'A free athlete repository gives departments useful planning tools before a proposed handoff to an external games system.',
    lede: 'I designed and built a free tool that lets a state maintain its own athlete repository and prepare trial shortlists. It solves the work before an event, with the hypothesis that useful free value can open the conversation about paid modules.',
    art: 'ill-teamprep.svg', artAlt: 'An uploaded roster becomes a shortlist before a separate, planned handoff to an external system.',
    glance: ['Department administrators, federations and scoped stakeholders', 'Athlete data rebuilt in a hurry before each event', 'Built team prep and defined its proposed external interface'],
    stats: [['>5', 'States onboarded']],
    firstTitle: 'The dashboard earns the data upload.',
    first: [
      ['Considered', 'Activation, upload, identity, duplicate flags, dashboard, claims and consent, federation access, institutions, data reuse and lineage.'],
      ['First release', 'State activation, the template and upload specification, error reports and upload logs, stable identity, conflict flags, the dashboard and athlete list, invitation, claim and consent.'],
      ['Cut or deferred', 'Grants and budget flows moved to another module to avoid building twice. Quota-limited nomination stays in the external games system.'],
      ['Next', 'Federation-scoped uploads, stakeholder access, institutions and claims, controlled reuse, verification and the shortlist handoff.'],
      ['Later', 'Source health, lineage, conflict routing, reversible identity matching, aggregates, analytics and paid-module conversion.'],
      ['Override', 'Messaging-channel registration starts earlier because of its lead time, even though invitations arrive later.']
    ],
    growth: [
      ['Give the state a useful view', 'Activation, validated upload, district views and an athlete list provide value before a connection to another system exists. Corrections arrive by re-upload.'],
      ['Build a preparation pipeline', 'Level of player, training location and shortlists help teams prepare ahead of nomination. The repository retains a wider long list than the final nominated subset.'],
      ['Replace fixed roles with grants', 'A stakeholder meeting showed that organisation names did not predict capabilities. Explicit resource and action grants replaced hardcoded assumptions.']
    ],
    decisions: [
      ['Distribution', 'Give value before a paid relationship.', 'The free repository addresses an event-driven data problem. Paid conversion is the hypothesis, not an outcome the chapter demonstrates.'],
      ['Access', 'A grant comes before a credential.', 'The master admin sets a feature ceiling; a state delegates subsets. Organisation types can pre-fill a grant, but they do not silently confer capability.'],
      ['Handoff', 'Choose ETL without claiming an agreed contract.', 'Extract, transform and load keeps the repository independent and the transform traceable. The direction is decided; field mapping and the receiving contract still need confirmation.'],
      ['Ownership', 'Prepare the long list; do not nominate it.', 'Games management is an external product with another owner. Team prep owns the repository and proposed interface. Nomination, quota enforcement and final acceptance remain with that system.']
    ],
    researchTitle: 'The boundary matters before the load exists.',
    researchIntro: 'I studied the receiving system before designing the handoff. Its late bulk intake and wide registration record made a narrow repository and explicit transform important. The receiving workflow remains outside my ownership.',
    figures: [
      {image: 'case-team-prep-handoff.svg', width: 400, alt: 'A state repository reaches a transform and proposed intake; the external games system owns nomination and acceptance.', caption: 'Chapter-based reconstruction of the chosen ETL direction, with the receiving contract explicitly unconfirmed.'},
      {image: 'case-team-prep-grants.svg', width: 400, alt: 'A state delegates a subset of its feature ceiling; an organisation name alone grants no capabilities.', caption: 'Chapter-based reconstruction of subtractive delegation and grant-before-credential ordering.'}
    ],
    stands: [
      ['Today', 'The tool is live on the company website with more than five states onboarded.'],
      ['Planned link', 'Field-level mapping with games management is not confirmed. The proposed load rules include stable source IDs, repeatable batches, reject reports and reconciliation; they are not an agreed integration.'],
      ['Measurement', 'The line between free value and paid conversion is still open. Onboarding is evidence of use, not proof of conversion.'],
      ['Open boundary', 'District-list ownership, load permissions, existing-record conflicts and consent for minors need agreement. Earlier funding work also needs to stay distinct from the later decision to move grants to another module.']
    ],
    differently: [
      'Define the free line and conversion measure before building. A useful free tool still needs a testable commercial hypothesis.',
      'Settle district-list ownership early instead of rediscovering the same data-governance problem.',
      'Test the permission model with more organisations before fixing organisation types in code.',
      'Write the external handoff contract in parallel with the repository, not after it exists.'
    ]
  }
];
