/* ------------------------------------------------------------------
   And then . . .?  —  content + classification layer
   Separated from the view so the shipping pipeline can emit this file.
   ------------------------------------------------------------------ */

/* Recurring shapes a story resolves into. Once a story is classified,
   "what came of it" stops being open-ended research and becomes a
   specific docket to check on a known clock. */
const ARCHETYPES = {
  confirmedUnexplained: {
    name: "Confirmed, not explained",
    tell: "An official trip or meeting comes out through reporting, the government confirms it happened, and the confirmation is taken for an account of what it was for.",
    check: "Committee letters and testimony, any joint statement or agreement, and what the other side publishes",
    window: "Days to confirm; months to explain, usually under questioning and often never"
  },
  localStrategic: {
    name: "Local attack, strategic cost",
    tell: "Violence at a single remote site reported as a regional security brief, when the site carries a strategic investment.",
    check: "Operator filings: suspension and force-majeure notices, impairments, and lender or export-credit agency statements",
    window: "Days to suspension; quarters to a write-down or a restart"
  },
  anchorSoften: {
    name: "Anchor, then soften",
    tell: "A maximal, category-wide action announced with no carve-outs and immediate effect.",
    check: "Agency exemption notices, waivers, and named conditional approvals",
    window: "First carve-outs 2–6 weeks; named incumbents approved 1–3 months"
  },
  anchorTookEffect: {
    name: "Took effect ≠ stuck",
    tell: "The deadline arrives and the number does not move, so the story is filed as settled. Durability is a separate question the coverage never returns to.",
    check: "The effective rate rather than the headline — exclusion notices, the scope of the covered basket, and any statute the same duty can be rebuilt on",
    window: "Erosion usually begins within 1–4 months, and arrives by exclusion rather than repeal"
  },
  stayed: {
    name: "Ruled, then stayed",
    tell: "A lower court blocks something; the celebration precedes the appeal.",
    check: "Emergency applications and the shadow docket",
    window: "Stay typically within 3–20 days"
  },
  inert: {
    name: "Inert until an agency moves",
    tell: "An order directing action that no existing product, rule or market can currently perform.",
    check: "Rulemakings, FDA/CDC schedules, and any litigation the order directs",
    window: "Months. Often never"
  },
  referred: {
    name: "Referred, not charged",
    tell: "A committee vote or referral reported as though it were a prosecution.",
    check: "Whether the receiving department files anything at all",
    window: "Most referrals produce no charge; check at 90 days"
  },
  vowsToSue: {
    name: "Vows to sue",
    tell: "A statement of intent reported as an event.",
    check: "Actual docket filings, and whether it becomes their own case or a joinder",
    window: "1–3 weeks to file; a year or more to resolve"
  },
  permanent: {
    name: "Done and irreversible",
    tell: "A confirmation, appointment or effective date with no appeal path.",
    check: "Nothing. This is the answer",
    window: "Immediate and permanent"
  },
  talksStall: {
    name: "Talks stall, then resume",
    tell: "A rejection or walkout described as collapse by one side and vindication by the other.",
    check: "Envoy travel, deadline extensions, and whether violence continued during talks",
    window: "Cycles every 2–4 weeks, often for years"
  },
  attentionNoPolicy: {
    name: "Attention without policy change",
    tell: "Verified reporting on real harm, met with letters rather than rules.",
    check: "The underlying policy document, not the individual cases",
    window: "Individual relief in days; policy change rarely"
  },
  coalition: {
    name: "Coalition fight, compounds",
    tell: "An internal succession or loyalty fight, where participants gain from continuing.",
    check: "Escalation, not resolution",
    window: "Grows over months"
  },
  emergencyToClock: {
    name: "Emergency filing, ordinary clock",
    tell: "An emergency application whose urgency is not matched by the Court's pace, or by whether the thing can physically be implemented in time.",
    check: "The order list, and the implementing agency's own capacity filings",
    window: "Weeks; frequently mooted by logistics before it is decided"
  },
  symbolicVote: {
    name: "Symbolic vote, no path",
    tell: "A chamber votes to rebuke or impeach, but the measure cannot become law, cannot reach the other chamber's floor, or is scheduled out of existence.",
    check: "Whether the measure is a binding joint resolution, whether the other chamber votes, and what the calendar allows",
    window: "Days. The vote is the whole event"
  },
  remanded: {
    name: "Remanded, then slow-walked",
    tell: "A court sends a rule back for explanation. The agency answers years later with a procedural notice rather than a decision.",
    check: "The docket's comment deadlines, and whether an order rather than another notice follows them",
    window: "Years to the first notice; months more to an order, if one comes"
  },
  compounds: {
    name: "Grows on its own clock",
    tell: "A physical process with no news cycle: coverage volume has no connection to the underlying curve.",
    check: "The primary case counts, not the coverage",
    window: "Weeks to months, in the direction of the data"
  },
  paymentNotPolicy: {
    name: "Payment, not policy",
    tell: "A one-time payment announced in place of the change that would address the grievance behind it.",
    check: "The underlying statute or subsidy schedule, and whether the payment recurs",
    window: "Paid within weeks; the underlying policy changes only if Congress acts"
  },
  holdIgnored: {
    name: "Hold placed, hold ignored",
    tell: "Lawmakers announce a hold or objection to an executive action as though it constrained it.",
    check: "Whether Congress attaches a cost: a GAO opinion, an appropriations rider, or refusal of something the department needs",
    window: "Leverage arrives at the next must-pass bill"
  },
  endorsedThenVoted: {
    name: "Endorsed, then counted",
    tell: "An outside leader's endorsement of a candidate, reported as though it were a result.",
    check: "The certified count and the coalition arithmetic, not the polls or the post",
    window: "The count in days; a government takes weeks"
  },
  askedNotFunded: {
    name: "Asked, not funded",
    tell: "A president’s number delivered in a speech and reported as though it were a budget.",
    check: "Appropriations and authorization votes — the bill text, never the speech",
    window: "Decided in the appropriations cycle; stopgaps defer it by months"
  },
  struckRebuilt: {
    name: "Struck down, rebuilt elsewhere",
    tell: "A decisive ruling against an authority the executive can substitute from another statute.",
    check: "Which statute the same policy reappears under",
    window: "3–9 months to rebuild"
  },
  claimedDiscounted: {
    name: "Claimed, then discounted",
    tell: "A dramatic quantitative claim — casualties, territory, savings — issued by an interested party and repeated uncritically.",
    check: "Independent verification: analysts, geolocation, auditors, or a rival institution with its own count",
    window: "Independent estimates typically arrive within one to two weeks, and are usually lower"
  },
  clockRunsOut: {
    name: "Run out the clock",
    tell: "An action of contested legality whose effect completes before any court can reach it.",
    check: "The expiry date of the money or authority, and whether any court rules before it lapses",
    window: "Effect is complete in weeks; a ruling takes months and may find the question moot"
  },
  quietStructural: {
    name: "Quiet and permanent",
    tell: "A structural rule change with real financial or liability consequences, published to trade press only, with a natural objector who hasn't noticed yet.",
    check: "Whether anyone actually invokes the new process, and whether a legal challenge appears once someone does",
    window: "Effects compound over one to three years; a challenge, if one comes, arrives late"
  },
  quietDefault: {
    name: "Default to permanent, by design",
    tell: "A technical-sounding rule takes legal effect automatically on a fixed date and needs opposition, not enforcement, to be stopped.",
    check: "Whether “significant adverse comment” was filed by the deadline, and whether the agency proceeds regardless of what showed up",
    window: "Comment deadlines run weeks before the effective date; once they pass without pushback, the rule is permanent and the fight moves from rulemaking into litigation"
  },
  quietlyDowngraded: {
    name: "Justification, quietly downgraded",
    tell: "A dramatic action is justified publicly by an urgent claim; the intelligence or evidence behind it is downgraded later by the same officials who reviewed it, with no correction to the original framing.",
    check: "Whether the agency that made the claim issues any public correction, and whether an oversight committee gets a briefing on the credibility gap",
    window: "The downgrade usually surfaces weeks later via leak rather than acknowledgment, and rarely reaches the audience that got the original claim"
  },
  distinguished: {
    name: "Distinguished, not struck",
    tell: "A rule endangered by a related precedent survives because a court draws a technical line between the two.",
    check: "Whether an appellate court erases that line, and whether other legal theories try the same test",
    window: "The distinction usually holds. Reversal is rare and, when it happens, takes months on appeal"
  },
  threatNotIssued: {
    name: "Threatened, not issued",
    tell: "A dramatic threat — a court's contempt warning, a president musing about emergency powers — reported as though the consequence had already landed.",
    check: "Whether the threat becomes an actual instrument: a contempt order, an executive order, a formal charge",
    window: "Most threats of this kind are never carried out; when they are, it takes months"
  },
  sidecar: {
    name: "The real cost lands sideways",
    tell: "A unilateral move justified by one stated reason — cost, diplomacy, a leader's personal rapport — whose actual damage lands on a separate technical or institutional process the announcement never mentions.",
    check: "The downstream process on its own terms: its own certification schedule and requirements, not the stated rationale",
    window: "Damage surfaces at that process's next scheduled checkpoint, often months out"
  },
  attrition: {
    name: "The running total nobody adds up",
    tell: "One administrative action in a long-running series — a list, a designation, a schedule — small enough alone to draw only modest coverage, while the cumulative total across the series goes untallied by anyone covering it one entry at a time.",
    check: "The running total across the whole series to date, not the individual action",
    window: "Each entry resolves on its own short clock; the total compounds silently between them"
  },
  quietFix: {
    name: "Quietly fixed, never credited",
    tell: "Sustained reporting on real institutional strain, met with official denial even as the underlying condition is reversed without any public concession that the reporting was right.",
    check: "Whether the fix is a one-off or becomes the standing policy the next time the same conditions recur",
    window: "Weeks — the reversal is usually already within the institution's own authority and just needed the pressure to invoke it"
  },
  flareBackchannel: {
    name: "Flares, then a backchannel",
    tell: "A strike or clash between state or state-aligned actors is read as the opening move of a wider war.",
    check: "Follow-on strikes or troop movements, against mediator travel and whether informal contacts resume",
    window: "Rhetoric stays hot for weeks; the military track typically cools within days, if it cools at all"
  },
  threatThinEnforcement: {
    name: "Maximal threat, thin enforcement",
    tell: "A sweeping sanctions or crackdown threat, announced in maximal language, aimed at parties with little incentive or exposure to comply.",
    check: "Whether any secondary penalty is actually imposed on a named violator, not just threatened",
    window: "Weeks to see if enforcement follows the rhetoric; historically it mostly doesn't"
  },
  retrospectiveExposed: {
    name: "Old news, proven",
    tell: "Investigative reporting confirms an intervention or decision from months earlier, arriving after events have already moved past what it describes.",
    check: "Whether the underlying dispute was already settled through a different channel while the story was quiet",
    window: "Immediate — the revelation is retrospective, not predictive"
  },
  symbolicReal: {
    name: "Dismissed as a stunt, executed literally",
    tell: "An order treated in the coverage as trolling, theater, or an unenforceable culture-war gesture, with nobody checking whether the one domestic agency it actually touches can execute it immediately.",
    check: "The specific federal system or database the order changes, not the reaction to it — and any bill or lawsuit introduced afterward to undo it",
    window: "Days, since only one domestic agency's sign-off is required; a reversal, if it comes, runs on an ordinary legislative or judicial clock, not a legal one"
  },
  quietGap: {
    name: "A capability gap, unwatched",
    tell: "A federal facility or program has quietly failed to do what it was funded to do, surfaced only by an inspector general or a beat reporter, with no outside deadline forcing a fix.",
    check: "The agency's own remediation timeline, and whether the follow-up report actually lands on the date promised",
    window: "Self-set remediation dates slip as a rule; recheck at the promised date expecting it to move again"
  },
  contestedFoundation: {
    name: "Announced as final, foundation contested",
    tell: "A deal, appointment or transfer framed as historic and beyond challenge, whose legal validity rests entirely on the legitimacy of a counterparty or authority installed by force, or otherwise not recognised by all relevant parties.",
    check: "Recognition disputes, opposition or successor-government legal challenges, and what happens to the concessions if the underlying authority changes",
    window: "Not on a fixed clock. Risk activates at the next change in the counterparty's government, which can be months, years, or never"
  },
  docketed: {
    name: "Filed, not decided",
    tell: "A motion, lawsuit or brief is filed and covered as though a resolution were imminent, when the court has simply added it to an ordinary calendar.",
    check: "The court's own scheduling order — response, hearing and ruling dates already set",
    window: "Resolves on the court's calendar, months out, not the news cycle"
  },
  goodNewsBadNews: {
    name: "Good news, bad news",
    tell: "Data covered as an unambiguous win feeds a policy decision nobody wanted.",
    check: "The next scheduled decision the data feeds into, not the data point itself",
    window: "Resolves at the next scheduled decision, typically weeks away"
  },
  kickedCan: {
    name: "Kicked down the road",
    tell: "A deadline is met by rescheduling the underlying fight rather than resolving it.",
    check: "Whether the same dispute reopens as the new deadline approaches, and who has more leverage next time",
    window: "Reopens 1–3 weeks before the new deadline"
  },
  escalatedPending: {
    name: "Escalated, not resolved",
    tell: "A regulator upgrades an inquiry into a formal, penalty-backed legal demand, but the response deadline falls after the story stops being news — so escalation gets read as resolution when it is still information-gathering.",
    check: "Whether the company's response becomes public, and whether it triggers an enforcement action rather than closing quietly",
    window: "Response deadlines typically 2–4 weeks out; a full enforcement action, if it comes, adds months"
  },
  openInvestigation: {
    name: "Opened, not concluded",
    tell: "A high-fatality accident draws instant blame from every side while the technical investigation that will actually assign cause is still open.",
    check: "Agency investigative updates and any interim safety directive, not the initial narrative",
    window: "Preliminary findings in days to weeks; a probable-cause finding typically a year or more later"
  },
  faitAccompli: {
    name: "Fait accompli, no reversal",
    tell: "A rapid territorial or military gain immediately changes real-world conditions — trade routes, supply, security — and no actor capable of reversing it moves to do so.",
    check: "Military or diplomatic response from any actor with the capacity to reverse it, and whether the changed conditions harden into the new normal",
    window: "If nothing reverses it within 4–6 weeks, the new control is the durable baseline"
  },
  ratchetEscalation: {
    name: "Ratchet, not a peak",
    tell: "A metric keeps crossing new milestones in quick succession — each headline says “highest since X,” and X keeps getting more recent — with no single resolving event and no visible ceiling.",
    check: "Whether the metric has plateaued or reversed, or the most recent reading is still a fresh high",
    window: "Re-check in 2–4 weeks. Absent a circuit-breaker — a rate cut, a ceasefire, a forced policy reversal — the escalation itself is the durable state, not a peak"
  }
,
  posture: {
    name: "Posture, not action",
    tell: "Forces move and officials leak that strikes are being weighed, and the deployment is reported as though it were the decision.",
    check: "Whether the force is used, the stated political limits on using it, and the shipping and oil data that move regardless",
    window: "Deployments take weeks to arrive; the decision to use them follows the political calendar"
  },
  oneDataPoint: {
    name: "One print, read as a trend",
    tell: "A monthly figure arrives and is declared to have settled a question that the next release reopens.",
    check: "Revisions to the same series, and the next release that bears on the same decision",
    window: "Two to four weeks, when the next release lands"
  },
  pressure: {
    name: "Pressure, not a vote",
    tell: "A public campaign aimed at a named holdout, reported as momentum.",
    check: "The floor schedule and the vote count, not the volume of calls",
    window: "Resolves at the next scheduled floor action, or quietly never"
  },
  forecastDue: {
    name: "Forecast, due on a date",
    tell: "A confident prediction about an election that cannot be graded until it happens.",
    check: "Independent polling in the interval, and the result on the date",
    window: "Resolves on the election date"
  },
  concededUntested: {
    name: "Conceded, so untested",
    tell: "A respondent facing a new or revived legal mechanism waives or settles before any court rules on it, so the outcome is final but the mechanism's legality is never decided.",
    check: "Whether a future respondent contests instead of conceding, forcing a court to actually rule",
    window: "Uses can repeat indefinitely on the same untested footing; a real test comes only when someone fights"
  },
  statementNotMechanism: {
    name: "Agreement, no mechanism",
    tell: "Rivals or competitors publicly converge on a diagnosis and a fix, but the only concrete commitment is unilateral, voluntary and self-policed.",
    check: "Whether any commitment becomes binding — a signed standard, legislation, or an audited compliance process — rather than remaining a shared statement",
    window: "Statements arrive within days; binding mechanisms, if they ever arrive, take months to years and are usually diluted by competitive pressure"
  },
  routedAround: {
    name: "Ordered, then routed around",
    tell: "A court restores the status quo in the narrow terms its order is written, and the practice resumes in the space the order does not cover.",
    check: "The text of the order against the practice: what it names, what it leaves out, and the ruling on the longer injunction",
    window: "A restraining order lasts 14 days; the injunction ruling follows within days of its expiry"
  },
  circuitSplit: {
    name: "Circuit split, headed for review",
    tell: "An administration's legal reinterpretation is rejected court after court, with the losses accumulating rather than resolving anything, until the split itself becomes the story.",
    check: "The remaining circuits still to rule, and the Supreme Court's certiorari docket",
    window: "A full split takes months to complete; certiorari review typically follows within a term"
  },
  firstOfSeries: {
    name: "First of a series",
    tell: "A turn in policy reported as a single decision, by an institution that has already told you it is the first of several.",
    check: "The next scheduled meeting, the committee's own projections, and the transmission into the prices people actually pay",
    window: "Next meeting within weeks; the full path runs 6–18 months"
  },
  quietMachinery: {
    name: "Quiet machinery",
    tell: "A policy that takes effect, or runs at record scale, with no vote, no rule fight and no news cycle. Consequence accumulates in individual case decisions.",
    check: "Agency data releases, the litigation docket, and approval and denial rates once they are published",
    window: "Courts: weeks to months. Effects: the next 6–18 months"
  },
  noDocket: {
    name: "Flashpoint with no docket",
    tell: "A cultural controversy with no rule, vote or court to resolve it. It ends when attention does.",
    check: "Whether any institution with a contract, venue or sponsor changes its position",
    window: "3–10 days"
  },
  launchFade: {
    name: "Launched loud, watched by few",
    tell: "A platform or product announced as a media event. The launch-night audience is reported; the sustained audience is not.",
    check: "Audience figures a week and a month on, and whether the platform changes what its sponsor does",
    window: "Audience settles within a week; any strategic effect takes months"
  },
  peakNotLandfall: {
    name: "Peak intensity, not landfall",
    tell: "A storm or other physical event is covered at its record-setting peak, days before its impact, so the headline measures the forecast rather than the damage.",
    check: "Landfall intensity and the casualty and damage reports from agencies on the ground",
    window: "Landfall within 3\u201310 days; damage tallies take weeks"
  },
  targetsNotResults: {
    name: "Targets, not results",
    tell: "A company sets multi-year targets at an investor event, and the day\u2019s share move is reported as the verdict on them.",
    check: "The next scheduled results report against the stated targets, and the patent or contract dates the targets depend on",
    window: "A reaction in a day; the targets resolve one quarterly report at a time over years"
  },
  signedNotRatified: {
    name: "Signed, not yet ratified",
    tell: "An agreement reported as concluded when the step that makes it binding is a later legislative vote.",
    check: "The legislatures' own order papers — which chamber, which committee, which date",
    window: "Weeks to months; the signing is usually the easy part"
  },
  quietEscalation: {
    name: "Quiet trigger, loud war",
    tell: "An incident filed as a regional skirmish — thin coverage, no domestic political frame — that turns out to be the first event of a larger conflict.",
    check: "Conflict monitors such as ACLED, humanitarian-access reports, and whether neighbouring states commit forces",
    window: "Days to weeks. The escalation is usually visible within a fortnight"
  },
  disclosureCompounds: {
    name: "Disclosure, then more",
    tell: "A company's first account of an incident, published while its own review is still running.",
    check: "The company's incident tracker, regulator subpoenas, and independent researchers' logs",
    window: "Weeks to months. Each audit tends to find more than the last"
  },
  floatedShelved: {
    name: "Floated, then shelved",
    tell: "A draft order reported as imminent, met with opposition from inside the governing party.",
    check: "Whether a narrower version reappears, and which other instruments the same office uses",
    window: "Days to retreat; a revival is possible after the next political deadline"
  },
  reportDenied: {
    name: "Reported, denied, not opened",
    tell: "An investigative report alleging misconduct, answered by a denial and no formal inquiry.",
    check: "Whether any inspector general, committee or court opens a process of its own",
    window: "A formal process rarely follows within weeks"
  },
  oneChamber: {
    name: "One chamber of two",
    tell: "A bill clears a bipartisan Senate vote and is reported as though it were law. The House has its own calendar and its own text.",
    check: "The House floor schedule, the Congress.gov action log, and whether the House takes up the Senate text unchanged",
    window: "Weeks to never; a bill that clears one chamber late in a session dies with the session unless the other acts"
  },
  gesture: {
    name: "Gesture without a mechanism",
    tell: "A walkout, boycott or censure staged at a body that has no instrument to act on it.",
    check: "Whether any vote, sanction or funding decision follows, and the speaker\u2019s standing with the audience at home",
    window: "Days. The audience that matters is usually domestic"
  },
  arrestedNotCharged: {
    name: "Arrested, not charged",
    tell: "A dramatic arrest or security incident, declared and reported as though the case were already made.",
    check: "Whether anyone is charged, and whether the public claims about motive and sponsor are ever tested in a court",
    window: "Bail or release in days; a charging decision in weeks to months, or never"
  },
  walkedBack: {
    name: "Said, then walked back",
    tell: "A senior official's remark that would overturn policy if taken literally, restated by the administration within a day.",
    check: "The formal record — statute, notifications to Congress, the pending sale itself — rather than the interview",
    window: "Clarified in 1–2 days; the underlying decision moves, if at all, on its own schedule"
  },
  authorisedThenOverridden: {
    name: "Authorised, then overridden",
    tell: "A statutory body and then a court clear an event, but the street blocks it and the outcome is settled by a ministerial power.",
    check: "Whether the override is used, any prosecutions that follow the blockade, and the next season's determination",
    window: "A standoff forms in days; a political override in weeks; the dispute returns with the next parading season"
  },
  roundOne: {
    name: "Round one, not the result",
    tell: "A first-round or preliminary result reported as the verdict when a scheduled second stage decides it.",
    check: "The scheduled decisive event, and the polling and endorsements between the two",
    window: "Fixed by the calendar — days to weeks"
  },
  singlePoll: {
    name: "One poll, read as a trend",
    tell: "A single survey with a narrower margin than the last is reported as a lead narrowing or growing.",
    check: "Every other poll in the same field window, and the averages, rather than the newest result",
    window: "Other polls land within days; a real trend takes two to three weeks of them to show"
  },
  gvr: {
    name: "Ruling applied downstream",
    tell: "A landmark decision's consequences arrive months later as one-line entries on a routine order list: no argument, no opinion, little coverage.",
    check: "The order lists that follow the decision, and the remand dockets in the lower courts",
    window: "Order-list entries within months of the decision; remand rulings 6–18 months"
  },
  argued: {
    name: "Argued, not decided",
    tell: "Oral argument reported as though the justices' questions had announced the result.",
    check: "The opinion calendar, and whether the Court reaches the merits at all",
    window: "Decision by the end of the term, typically eight months after an October argument"
  },
  snapVote: {
    name: "Defeat converted into a vote",
    tell: "A government that loses a legislative vote answers by calling an election, and the call is reported as though it were the result.",
    check: "The campaign calendar, the polling averages, and whether the measure that lost is enacted by other means",
    window: "Fixed by the election date; the polls move slowly in between"
  },
  exitUnderPressure: {
    name: "Pressure from inside the room",
    tell: "A scandal where the person at risk depends on one decision-maker, and an independent reporting thread is already running.",
    check: "Whether the decision-maker\u2019s own language changes, and whether an inspector general or newsroom is still reporting",
    window: "Days when it happens; otherwise it fades"
  },
  magnitudeNotDamage: {
    name: "Magnitude, then the tally",
    tell: "A natural disaster is covered by its record-setting measure, such as magnitude, before anyone has counted the damage.",
    check: "The national civil-protection agency\u2019s casualty and damage tallies, and whether international aid is requested",
    window: "Tallies settle in one to three weeks"
  },
  escalates: {
    name: "Spillover widens",
    tell: "A first-of-its-kind attack inside a larger war, reported as one more incident.",
    check: "Whether the next strikes arrive, who is withdrawn from the area, and whether a third party is drawn in",
    window: "Days to weeks, and it compounds for as long as the underlying war does"
  },
  concessionFirst: {
    name: "Concession first, terms later",
    tell: "Relief granted on the strength of a deal announced from one side, with the counterpart's half still to be shown.",
    check: "The counterpart's own statements, and independent evidence that its side moved: shipments arriving, strikes stopping",
    window: "2–6 weeks for the relief to widen or for the return to show"
  },
  gateOpened: {
    name: "Gate opened, road still long",
    tell: "A long-blocked procedural step is reported as a breakthrough. The unlock is real, and it is the first of several gates, each with its own veto.",
    check: "The next gate\u2019s own calendar and who holds a veto at it, not the celebration at this one",
    window: "Weeks to the next gate; years to the end of the process"
  },
  reclassified: {
    name: "Reclassified by prosecutors",
    tell: "A local act of violence covered as an isolated crime, until prosecutors move the file to a specialist unit and the charges change.",
    check: "The charging decisions, which prosecutor holds the file, and whether further arrests follow",
    window: "Reclassification within days; further arrests within weeks"
  },
  grievanceCompounds: {
    name: "Grievance compounds",
    tell: "A protest read as a single-issue story whose underlying grievance is structural and unaddressed.",
    check: "Whether the source of the grievance — the budget line, the statute — changes, not whether the crowds shrink",
    window: "Escalation within days to weeks; resolution follows concessions, not fatigue"
  },
  thrownOut: {
    name: "Filed, then thrown out",
    tell: "A novel legal theory filed under an election or deadline clock, reported as a decisive move before any court has read it.",
    check: "The dismissal order's grounds (standing, statutory authority), whether an appeal is filed, and whether the underlying dispute moots itself",
    window: "Days to weeks at the trial level; an appeal is usually mooted or lost on the same grounds"
  },
  voteNotGovernment: {
    name: "Counted, not governed",
    tell: "An election reported as the answer to who governs, when the result is a seat count that still has to be turned into a coalition.",
    check: "Coalition talks, who is asked to form a government, and whether a repeat election is called",
    window: "Weeks to form a government; a repeat election has followed within months before"
  },
  consentJudgment: {
    name: "Consent judgment, no defender",
    tell: "An agency and a friendly litigant agree to a judgment ending a rule neither will defend. The people the rule protected are left to argue they have standing to appeal.",
    check: "Whether the challengers get standing, and how lower courts apply the judgment to pending cases",
    window: "Effect immediate; the standing appeal takes months"
  },
  interimFinal: {
    name: "Interim becomes final",
    tell: "A rule that has been in force for months is finalized and reported as though it were new.",
    check: "Whether any court has blocked it beyond named plaintiffs, and any challenge to the final text",
    window: "Months for a challenge to the final text to reach a ruling"
  },
  defied: {
    name: "Ruled, then defied",
    tell: "A top court rules against the executive in a state where the court has no means to enforce its judgment, and the ruling is reported as though it settled the question.",
    check: "Whether the executive complies, who controls the courthouse and the security forces, and whether outside backers make support conditional on compliance",
    window: "Compliance or defiance shows within days; the crisis it opens runs for months"
  },
  secondSignature: {
    name: "Needs a second signature",
    tell: "An executive act announced as complete that legally cannot take effect until another body signs off.",
    check: "The docket of the body whose approval is required, and any deadline after which the request lapses",
    window: "Set by the second body’s calendar, not the announcer’s — often weeks, sometimes never"
  },
  absorbed: {
    name: "Shock, absorbed",
    tell: "A record-sized loss or sell-off reported as a systemic event on the day it lands.",
    check: "Who actually bore the loss — balance sheets, freezes and recoveries, the price a week later — and whether any rule changed",
    window: "Absorbed in days; rule changes, if any, take months and usually never come"
  },
  bounceNotBottom: {
    name: "Bounce, not a bottom",
    tell: "A record one-day rebound after a rout, reported as the all-clear before anything that caused the fall has changed.",
    check: "The next two weeks of closes, and the scheduled data and earnings that bear on the original cause",
    window: "Days to weeks; the next inflation print or rate decision usually settles it"
  },
  ousterReversed: {
    name: "Ousted, then restored",
    tell: "A leader pushed out over a scandal while the inquiry that caused it is still open, then brought back before it reports.",
    check: "Whether the underlying investigation ever publishes findings. The return does not answer it",
    window: "Reversals within days to weeks; the inquiry runs for months and often reports quietly"
  },
  feudToRule: {
    name: "Feud, then a rule",
    tell: "A public quarrel between cabinet officials, covered as palace intrigue, when the side that wins already has the rule drafted.",
    check: "The Federal Register and agency guidance in the days that follow, and whose office the rule came from",
    window: "Days, when the text is already written; otherwise the feud fades without one"
  },
  checkedNotUnderstood: {
    name: "Checked, not yet understood",
    tell: "A claimed breakthrough released in a form a machine can certify long before any person can explain it, reported as either a miracle or a stunt.",
    check: "Formal-verification statements first, then a human write-up, journal acceptance and prize committees",
    window: "Verification in days; understanding and recognition over years"
  },
  verdictLongTail: {
    name: "Verdict now, consequences later",
    tell: "A jury verdict reported as an ending, when sentencing and appeal run on a clock measured in years.",
    check: "The sentencing date, post-trial motions and the appellate docket",
    window: "Sentencing 6–12 months; appeal 1–2 years beyond that"
  },
  postponedHeld: {
    name: "Postponed, then held",
    tell: "A scheduled event delayed by weather or logistics, reported as a disruption when the event simply takes place a few days later.",
    check: "The new date, and whether the event went ahead as planned on it",
    window: "Days"
  },
  creditForQuiet: {
    name: "Credit for a quiet day",
    tell: "A team or measure announced ahead of a risky date, whose success will be the absence of failure — which it can claim whether or not it did anything.",
    check: "The root-cause report and the funding for the fix, not how the day itself went",
    window: "The date passes in days; the underlying fix takes years, if it is funded"
  },
  breachSilence: {
    name: "Breach, then silence",
    tell: "An intrusion confirmed by anonymous sources and met with a standard no-comment. The story ends when the reporting does, not when anything is resolved.",
    check: "Follow-on access restrictions, contract changes and closed committee briefings, never the agency's public statements",
    window: "Attribution months away, and often never public"
  },
  announcedForce: {
    name: "Deployment announced, not counted",
    tell: "Troops pledged or approved with no number, role, date or arrival, reported as though the force were already in place.",
    check: "Arrival reports, a published headcount, and whether the attacks or violence it answers actually change",
    window: "Weeks to arrive; usually smaller and later than announced"
  },
  vetoProof: {
    name: "Passed veto-proof, left unsigned",
    tell: "A bill clears both chambers by margins that make a veto pointless, and coverage moves to whether the president will sign — a signature the bill does not need.",
    check: "The presentment clock (ten days, Sundays excluded, unless Congress adjourns), then the first suit or demand actually filed under the law",
    window: "Ten days to law; the first enforcement filing usually months later"
  },
  notActedOn: {
    name: "Passed over, not turned down",
    tell: "A petition the Court leaves off an order list, reported as a non-event or read as a denial.",
    check: "Relists, companion petitions, and the next conference's order list",
    window: "One to three conferences; a grant usually means a decision by the end of June"
  },
  deniedNotDecided: {
    name: "Denied, not decided",
    tell: "An unexplained emergency-docket order reported as though the Court had answered the underlying question.",
    check: "The lower-court merits schedule, and any petition for certiorari raising the same question",
    window: "A merits answer takes a year or more, and often arrives in a different case"
  }
};

const EDITIONS = [
  {
    id: "2026-12-10",
    label: "10 December 2026",
    sub: "Fourteen days on",
    stories: [
      {
        ago: "14 days ago",
        date: "Thursday, 10 December",
        headline: "Gadi Eisenkot is sworn in as Israel's prime minister, ending Benjamin Netanyahu's hold on power by 58 votes to 50",
        tags: [],
        arch: "gateOpened",
        rx: {
          left: "Led on the end of the Netanyahu era, and on Arab lawmakers whose eight votes and eleven abstentions made it possible.",
          right: "Carried with more of Netanyahu's own case: that the government rests on “terror supporters,” and that it called off a strike on Iran, which Eisenkot denies. Later coverage turned to concessions on the ultra-Orthodox draft."
        },
        noise: 3, then: 3,
        verdict: "In office; the Gaza policy sounds familiar",
        outcome: [
          "The clearest break came on 14 December, when the cabinet voted unanimously for a state commission of inquiry into the 7 October attack, which Netanyahu had long resisted. It is to report interim findings within a year. Netanyahu calls it a whitewash whose conclusions are already decided.",
          "Gaza shows less change. Its Health Ministry counted at least 47 people killed by Israeli attacks in the government's first ten days. Israeli television reported that Eisenkot will give Hamas four months to disarm or face a new offensive. On 22 December he met Trump in Florida, and Trump said the decision on Hamas was his to make.",
          "The government is a minority, and its dates are already written down. On 20 December the cabinet approved a framework for exempting ultra-Orthodox students from the draft, which sources told Haaretz was a way of buying time. The draft law is due by 10 March. If no budget passes by 4 May, parliament dissolves and Israel votes again."
        ],
        sources: [
          ["Gadi Eisenkot sworn in as Israel's 15th prime minister — Times of Israel", "https://www.timesofisrael.com/gadi-eisenkot-sworn-in-as-israels-15th-prime-minister-ending-netanyahu-era/"],
          ["Eisenkot government unanimously approves Oct. 7 inquiry — JTA, 14 Dec", "https://www.jta.org/2026/12/14/israel/eisenkot-government-unanimously-approves-oct-7-state-commission-of-inquiry"],
          ["Eisenkot's Gaza strategy mixes diplomacy with war threats — Al Jazeera, 20 Dec", "https://www.aljazeera.com/news/2026/12/20/eisenkots-gaza-strategy-mixes-trump-diplomacy-with-renewed-war-threats"],
          ["In first meeting, Trump says no immediate plan to attack Iran — Times of Israel", "https://www.timesofisrael.com/in-first-meeting-trump-lauds-eisenkots-tremendous-victory-says-no-immediate-plan-to-attack-iran"],
          ["Government advances Haredi draft exemption despite warnings — JNS", "https://www.jns.org/news/israel-news/eisenkot-government-advances-haredi-draft-exemption-despite-warnings"],
          ["Sources: the draft plan is a ploy to buy time — Haaretz, 22 Dec", "https://www.haaretz.com/israel-news/israel-politics/2026-12-22/ty-article/.premium/sources-eisenkot-governments-plan-to-draft-haredis-is-just-a-ploy-to-buy-time/000001a2-9c42-de08-a7f6-bdca52f30000"],
          ["The deadlines that could topple Eisenkot's government — Ynet", "https://www.ynetnews.com/article/bjai11wlbmg"]
        ]
      },
      {
        ago: "14 days ago",
        date: "Thursday, 10 December",
        headline: "Nvidia's Jensen Huang testifies in secret to the House Intelligence Committee about AI chips that ended up in China",
        tags: [],
        arch: "vetoProof",
        rx: { left: null, right: null },
        gapNote: "Covered heavily, as a business and security scandal. Leading members of both parties were critical of Nvidia, so it never became a fight between the sides.",
        noise: 2, then: 3,
        verdict: "This one grew: a bill through Congress in eleven days",
        outcome: [
          "The hearing itself produced little that the public can read. The committee said there would be no transcript. Its Republican chairman said he was disappointed that Huang could not answer some questions, and its senior Democrat called the affair “a counterintelligence catastrophe.”",
          "The legislation moved at a speed Congress rarely manages. The Senate passed a package of chip export controls by unanimous consent on 20 December, and the House followed on the 21st, 331–0. It would require exported AI chips to carry a way of verifying where they are, raise penalties, press allies on chipmaking equipment, and give Congress a say over export licences.",
          "It is not law. Asked whether he would sign, Trump said “we'll see,” and he has warned that it could start a large-scale trade war. China is reported to be weighing a ban on rare-earth exports in reply. As of this morning I found no signature and no veto."
        ],
        sources: [
          ["Top intel Democrat decries “counterintelligence catastrophe” — CBS News", "https://www.cbsnews.com/news/nvidia-jensen-huang-house-intelligence-committee-classified-hearing/"],
          ["Chips export package cleared for Trump's signature — Roll Call, 21 Dec", "https://www.rollcall.com/2026/12/21/chips-export-package-cleared-for-trumps-signature"],
          ["House unanimously passes chip export control package — ABC News", "https://abcnews.com/Politics/house-vote-senate-passed-chip-export-control-package/story?id=139093252"],
          ["Congress tightens chip export laws in wake of Nvidia scandal — Washington Times", "https://www.washingtontimes.com/news/2026/dec/21/congress-tightens-chip-export-control-laws-wake-nvidia-scandal/"],
          ["Trump reportedly warns chip curbs risk major trade war — CNBC, 23 Dec", "https://www.cnbc.com/2026/12/23/trump-ai-chip-exports-china-trade-war.html"],
          ["China considers rare earth export ban — Forbes, 23 Dec", "https://www.forbes.com/sites/siladityaray/2026/12/23/china-reportedly-weighs-rare-earth-export-ban-as-trump-expresses-doubts-about-ai-chip-bill/"]
        ]
      },
      {
        ago: "14 days ago",
        date: "Thursday, 10 December",
        headline: "Trump says the United States will extend its trade truce with China, without saying for how long",
        tags: [{ t: "Trade", k: "t-trade" }],
        arch: "kickedCan",
        rx: { left: null, right: null },
        gapNote: "Carried by the wires and the business press. I found no argument between the sides about it.",
        noise: 2, then: 2,
        verdict: "Extended yesterday, to 10 July",
        outcome: [
          "The missing number arrived on 23 December. The Treasury Secretary and the Trade Representative announced a six-month extension, to 10 July 2027, and China's Commerce Ministry confirmed it today. The last one, in September, bought two months.",
          "It holds in place the understanding on tariffs, critical minerals and chips. What China agreed to in return has not been spelled out.",
          "Beijing repeated its threat to retaliate if the chip bill described in the card above becomes law. So the truce has a new expiry date and, in the same week, its most serious test. The document to watch is the bill on the president's desk, more than the calendar."
        ],
        sources: [
          ["Trump says US will extend trade truce with China — Al Jazeera, 10 Dec", "https://www.aljazeera.com/news/2026/12/10/trump-says-us-will-extend-trade-truce-with-china"],
          ["U.S., China extend truce by six months as Trump weighs chip bill — CNBC, 23 Dec", "https://www.cnbc.com/2026/12/23/trump-china-trade-truce-extension-bessent-greer.html"],
          ["U.S. and China agree to extend their trade truce until July — NPR, 24 Dec", "https://www.npr.org/2026/12/24/nx-s1-6091110/u-s-china-extend-trade-truce"],
          ["Truce extended in surprise announcement — NBC News", "https://www.nbcnews.com/business/economy/us-china-extend-trade-truce-6-months-surprise-announcement-rcna616200"],
          ["Beijing repeats warnings on chip curbs — Yahoo News", "https://sg.news.yahoo.com/china-says-keep-talking-trade-063546225.html"]
        ]
      },
      {
        ago: "14 days ago",
        date: "Thursday, 10 December",
        headline: "Trump signs an order creating a “National Compact to Defeat Violent Crime,” urging 30-year minimums and adult trials for minors",
        tags: [],
        arch: "inert",
        rx: {
          left: "Covered as a return to mass incarceration. The Brennan Center said the proposals “echo misguided policies of the 80s and 90s,” and MS NOW called the order a “desperate attempt to regain control of the news cycle.”",
          right: "Covered as momentum. Fox News had the exclusive on 13 Republican governors and governors-elect pledging support, and others led on Trump's remarks about the teenagers charged with killing Jacky Liang."
        },
        noise: 2, then: 1,
        verdict: "Pledges signed, no law changed",
        outcome: [
          "A president cannot rewrite state sentencing law. The order tells the Attorney General to draft model bills, with 45 days to do it, and offers states that adopt them priority for federal grants and deployments, subject to available money. I found no published model bill yet.",
          "Governors and governors-elect of about 11 states have signed on; reports of the number of signatories range from 13 to 14, and every one I could identify is a Republican. They promise to act in their 2027 legislative sessions or by executive authority.",
          "If this matters, it will matter one statehouse at a time, from January, in bills that will carry a local sponsor's name."
        ],
        sources: [
          ["Fact sheet: the National Compact to Defeat Violent Crime — White House", "https://www.whitehouse.gov/fact-sheets/2026/12/fact-sheet-president-donald-j-trump-establishes-the-national-compact-to-defeat-violent-crime/"],
          ["13 Republican governors pledge support — Fox News", "https://www.foxnews.com/politics/exclusive-trumps-nationwide-crime-crackdown-gains-momentum-governors-rally-white-house"],
          ["11 states joining the effort — WBBJ, 16 Dec", "https://www.wbbjtv.com/2026/12/16/tennessee-arkansas-among-11-states-joining-trump-admins-latest-crime-crackdown-effort/"],
          ["Order draws criticism over mass incarceration — Davis Vanguard", "https://davisvanguard.org/2026/12/trump-mandatory-minimum-sentences/"],
          ["What state lawmakers should track — Quorum", "https://www.quorum.us/policy-pulse/a-new-crime-executive-order-courts-state-lawmakers-what-to-track/"]
        ]
      },
      {
        ago: "15 days ago",
        date: "Wednesday, 9 December",
        headline: "House votes 296–126 to bar lawmakers, the president and Supreme Court justices from buying stocks",
        tags: [],
        arch: "oneChamber",
        rx: {
          left: "Covered as weak. Most Democrats voted no, and one of their committee leaders called it “incredibly weak” because officials could keep, and sell, what they already own.",
          right: "Covered as a Republican reform delivered, with the question of whether the Senate would let it through. All but one Republican voted yes."
        },
        noise: 2, then: 1,
        verdict: "Dead in the Senate within a week",
        outcome: [
          "On 16 December Senator Todd Young, a Republican, asked to pass a version by unanimous consent. Senator Jeff Merkley, a Democrat who has pushed for a ban for years, objected, because it covered only buying and not holding or selling. One objection is enough. The Senate then left town.",
          "Each side now has a true sentence to use. Republicans can say a Democrat blocked the ban. Democrats can say the ban left existing portfolios alone.",
          "The bill lapses with this Congress. Hakeem Jeffries, who is in line to be Speaker, has said he wants a tougher one passed by the end of January, and Democrats plan to require officials to divest. That will be a different House, and passing a ban that costs members something is a harder vote than this one was."
        ],
        sources: [
          ["House passes bill that would ban lawmakers from buying stocks — NPR, 9 Dec", "https://www.npr.org/2026/12/09/nx-s1-6070728/congress-stock-trading-ban"],
          ["Who voted for it, and who did not — The Hill", "https://thehill.com/homenews/house/6270365-steil-bill-bans-branch-trading/"],
          ["Will it pass the Senate? — Townhall, 10 Dec", "https://townhall.com/news/amy-curtis/2026/12/10/bryan-steils-insider-trading-bill-passes-house-n2687849"],
          ["Push to ban stock buying stalls in Senate — NBC News", "https://www.nbcnews.com/politics/congress/push-ban-lawmakers-president-buying-stocks-stalls-senate-rcna614958"],
          ["Senators at odds as fight spills into new Congress — Fox News", "https://www.foxnews.com/politics/senators-odds-congressional-stock-trading-ban-fight-spills-new-congress-totally-corrupt"]
        ]
      },
      {
        ago: "15 days ago",
        date: "Wednesday, 9 December",
        headline: "Attorney General confirms that FBI Director Kash Patel made an unannounced trip to Moscow",
        tags: [],
        arch: "confirmedUnexplained",
        rx: {
          left: "Treated as alarming. Democrats on two House committees had urged him in October not to go, over the risk to shared intelligence.",
          right: "Less hostile but not incurious. The Washington Examiner asked “Where's Kash Patel?” as questions grew about two breaches of FBI systems."
        },
        noise: 2, then: 1,
        verdict: "Confirmed, and still unexplained",
        outcome: [
          "Axios reported that Patel was in Moscow from 6 December and met Alexander Bortnikov, the head of Russia's FSB security service. It was the first visit there by an FBI director since 2013. Attorney General Todd Blanche said it concerned cybersecurity and terrorism. The FBI's own statement did not name the country.",
          "Fourteen days on, that is still the whole official account. I found no agreement, no announced result and no public briefing to Congress. Claims that he carried a private message or came home with files are circulating without named sources, and this page does not repeat them as fact.",
          "The part with a date attached is January, when Democrats take over the committees. Jamie Raskin, who is due to chair House Judiciary, wants Patel to testify, chiefly about the breaches."
        ],
        sources: [
          ["Scoop: Patel makes an unusual visit to Moscow — Axios, 9 Dec", "https://www.axios.com/2026/12/09/fbi-director-patel-visits-moscow"],
          ["Attorney General confirms the visit — PBS News", "https://www.pbs.org/newshour/politics/fbi-director-kash-patel-made-unannounced-visit-to-russia-u-s-attorney-general-confirms"],
          ["FBI director faces renewed scrutiny amid cyberattacks — Washington Examiner", "https://www.washingtonexaminer.com/news/justice/4840320/kash-patel-renewed-calls-public-appearance-cyberattacks/"],
          ["Patel faces scrutiny over FBI hack, Russia trip — Yahoo News", "https://www.yahoo.com/news/politics/articles/kash-patel-faces-scrutiny-over-173838219.html"]
        ]
      },
      {
        ago: "15 days ago",
        date: "Wednesday, 9 December",
        headline: "The top U.S. commander in the Middle East warned before the Iran war that there was “NO plan” for what came after, the Times reports",
        tags: [],
        arch: "retrospectiveExposed",
        rx: {
          left: "Covered as vindication. The Daily Beast called it a “doomsday warning,” and others led on the White House having been told.",
          right: null
        },
        noise: 2, then: 2,
        verdict: "The author is to be called to testify",
        outcome: [
          "Admiral Brad Cooper's email is dated 15 February, thirteen days before the first strikes. He wrote that without more rigorous planning the United States could be left in a position that “could be ugly.” It was forwarded to the vice president, the secretary of state and the White House chief of staff. Whether Trump saw it is not established. Central Command says such planning is routine and that it was fully aligned with the mission.",
          "I found no change in the war that anyone attributes to the report. What is changing is who can ask about it. On 22 December Senator Jack Reed, the incoming chairman of the Armed Services Committee, called Defense Secretary Pete Hegseth to testify alone in January, with Cooper to follow at a second hearing. Reed did not tie the hearings to the email.",
          "Reed says Congress has not held one public hearing on the war's rationale, cost or end in ten months. An email that could be waved away in December becomes something a committee can put to its author under questioning."
        ],
        sources: [
          ["CENTCOM chief's note shows how Iran planning went wrong — Al Jazeera, 10 Dec", "https://www.aljazeera.com/news-analysis/2026/12/10/centcom-chiefs-secret-note-reveals-how-us-got-iran-war-planning-all-wrong"],
          ["Top commander warned Trump aides of war plan — Israel Hayom", "https://www.israelhayom.com/2026/12/10/top-us-commander-iran-war-warning/"],
          ["Top commander's warning is leaked — The Daily Beast", "https://www.thedailybeast.com/top-commanders-doomsday-warning-to-trump-is-leaked"],
          ["Reed calls Hegseth and Centcom chief to testify — The Hill", "https://thehill.com/policy/defense/6297076-reed-calls-pentagon-iran-hearings/"],
          ["Democrats plan to call Pentagon officials on Iran war — PBS News", "https://www.pbs.org/newshour/politics/democrats-plan-to-call-hegseth-other-pentagon-officials-to-testify-about-the-iran-war"]
        ]
      },
      {
        ago: "15 days ago",
        date: "Wednesday, 9 December",
        headline: "Cyberattacks knock out unemployment websites in several states",
        tags: [],
        arch: "disclosureCompounds",
        rx: { left: null, right: null },
        gapNote: "Covered as a service outage, state by state. Neither side made an argument of it.",
        noise: 2, then: 3,
        verdict: "This one grew, and it took people's data",
        outcome: [
          "It began as websites that would not load. By 11 December the count was at least 17 states and the Labor Department's inspector general had opened a criminal investigation. An official later told the Wall Street Journal it was nearer 40, including attempts that failed.",
          "On 21 December Kansas declared a disaster. It said an AI agent had extracted personal information that may include Social Security numbers and bank details, and that anyone who filed a claim there between July 2018 and 9 December 2026 may be affected. Connecticut has reported bank information exposed for 66,399 people. New Jersey says its system is fully restored.",
          "Some Kansans went into Christmas week without payments, and people making new claims there still could not file online at the last report. No one has been publicly named as responsible, and how far AI drove the attacks outside Kansas is still disputed. The outage will be fixed. The data cannot be called back."
        ],
        sources: [
          ["Unemployment sites in multiple states blocked — Washington Post, 9 Dec", "https://www.washingtonpost.com/business/2026/12/09/unemployment-sites-multiple-states-blocked-by-major-cyberattacks/"],
          ["AI attacks hit at least 17 states' systems — SecurityWeek", "https://www.securityweek.com/ai-attacks-hit-at-least-17-states-unemployment-systems-and-7-take-portals-offline-ap-source-says/"],
          ["Where workers face delays — CNBC, 17 Dec", "https://www.cnbc.com/2026/12/17/cyberattacks-unemployment-benefits.html"],
          ["Names, Social Security numbers and banking information — KMBC", "https://www.kmbc.com/article/kansas-cyber-attack-disaster-declaration/74763029"],
          ["Kansas declares disaster after hack exposes data — Quartz", "https://qz.com/kansas-disaster-declaration-ai-cyberattack-unemployment-122326"],
          ["Some Kansans go without payments ahead of holidays — Lawrence Times, 23 Dec", "https://lawrencekstimes.com/2026/12/23/kr-kansans-without-unemployment/"],
          ["Criminal probe confirmed; AI link unverified — Tech Times, 11 Dec", "https://www.techtimes.com/articles/332486/20261211/labor-department-confirms-criminal-probe-unemployment-cyberattacks-ai-link-unverified.htm"]
        ]
      },
      {
        ago: "14 days ago",
        date: "Thursday, 10 December",
        headline: "Navi Pillay accepts the Nobel Peace Prize and calls U.S. sanctions on the International Criminal Court “disgraceful”",
        tags: [],
        arch: "gesture",
        rx: {
          left: "Democracy Now broadcast her lecture, with its defence of international law and of her UN commission's finding that Israel committed genocide in Gaza.",
          right: "The objection came in October, when the prize was announced. Fox News reported accusations of antisemitism over her UN record, and Israel's foreign ministry called the award a “grotesque weaponization.”"
        },
        noise: 2, then: 1,
        verdict: "The sanctions date has not moved",
        outcome: [
          "The sanctions she condemned were announced in October and are due to take effect on 7 April. She asked European governments for practical help, above all with banking. I found no government that has announced any since.",
          "The step that may matter came three days before the ceremony and drew far less notice. On 7 December the court's 125 member states agreed without a vote to set up a contact group of up to 11 countries to deal with the United States. They did not accept American demands to limit whom the court may investigate, and they dropped a plan to meet again shortly before the deadline.",
          "A Nobel lecture gives a cause a very large audience for a day. The court's problem is whether its bank accounts work in the spring."
        ],
        sources: [
          ["Pillay criticizes U.S. sanctions on the ICC — UPI, 10 Dec", "https://www.upi.com/Top_News/World-News/2026/12/10/norway-nobel-peace-prize-winner-pillay-sanctions-icc/8531796928323/"],
          ["Pillay urges Europe to help the court — The National", "https://www.thenationalnews.com/news/europe/2026/12/10/nobel-laureate-navi-pillay-urges-europe-to-help-icc-overcome-trump-sanctions/"],
          ["Pillay's UN record renews antisemitism accusations — Fox News, October", "https://www.foxnews.com/world/who-navi-pillay-nobel-peace-prize-winners-un-record-renews-fierce-antisemitism-accusations.amp"],
          ["ICC states adopt resolution to mitigate or delay sanctions — Al-Monitor", "https://www.al-monitor.com/originals/2026/12/icc-states-adopt-resolution-trying-mitigate-or-delay-us-sanctions"],
          ["ICC states thwart “appeasement” push — Middle East Eye", "https://www.middleeasteye.net/news/icc-sidesteps-us-demands-curb-courts-powers-sanctions-deadline-nears"]
        ]
      },
      {
        ago: "14 days ago",
        date: "Thursday, 10 December",
        headline: "A final rule giving employers legal cover to put private equity, private credit and crypto in 401(k) plans is published",
        tags: [{ t: "Flagged · low noise", k: "t-flag" }],
        flagged: true,
        arch: "quietStructural",
        rx: {
          left: "One statement and little more. Senator Elizabeth Warren said it “granted private equity billionaires their greatest wish: access to Americans' retirement accounts.”",
          right: null
        },
        noise: 1, then: 3,
        verdict: "Final; starts on 16 February",
        outcome: [
          "The Labor Department's rule does not put anything in anyone's account. It gives employers a safe harbor: if they weigh six factors, among them fees, liquidity and how an asset is valued, they are better protected when workers sue over a plan's investments. The department says reducing that risk is the point.",
          "It covers target-date funds, the default that many workers are placed in without choosing. It does not cover brokerage windows, where people pick for themselves. One estimate puts more than 90 million Americans in plans of this kind.",
          "The industry was ready. A week before publication Vanguard said it was building a target-date product with private assets, alongside Blackstone and Wellington, and gave no fees and no launch date. I found no lawsuit against the rule and no vote in Congress to undo it.",
          "This will not be news on 16 February either. It will show up as a line in a plan document, and whether it was a good idea will be known in about the time it takes to retire."
        ],
        sources: [
          ["Labor Department finalizes investment selection rule — Department of Labor, 8 Dec", "https://www.dol.gov/index.php/newsroom/releases/ebsa/ebsa20261208"],
          ["Rule issued to ease litigation risk for employers — CNBC", "https://www.cnbc.com/2026/12/08/401k-alts-rule-labor-department.html"],
          ["The final rule and its safe harbor, explained — Lexology", "https://www.lexology.com/library/detail.aspx?g=5a06b8fd-0d26-4473-b372-df92b540c783"],
          ["Effective February 2027 — Court News", "https://www.courtnews.org/law-and-justice/labor-department-401k-fiduciary-safe-harbor-final-rule-2026"],
          ["Warren slams Labor Department rule — The Hill", "https://thehill.com/homenews/senate/6266755-warren-slams-labor-department-rule/"],
          ["Vanguard plans target-date funds with private assets — WealthManagement", "https://www.wealthmanagement.com/alternative-investments/vanguard-plans-target-date-funds-with-private-assets"]
        ]
      }
    ]
  },
  {
    id: "2026-12-09",
    label: "9 December 2026",
    sub: "Fourteen days on",
    stories: [
      {
        ago: "14 days ago",
        date: "Wednesday, 9 December",
        headline: "The Fed raises rates to 4.00–4.25% and signals two more increases, over the president's objections",
        tags: [],
        arch: "firstOfSeries",
        rx: {
          left: "Covered as the central bank holding its ground: a unanimous vote, a day after a White House aide had emailed governors to demand a cut.",
          right: "Covered as a disappointment from Trump's own appointee. Fox Business led on the president chastising Kevin Warsh for an increase he said the chair did not want to fight his board over."
        },
        noise: 3, then: 2,
        verdict: "Rates up, mortgages down",
        outcome: [
          "The threat to Warsh did not arrive. The next day Trump said he was disappointed and also called him a good man. I found no report of a move to remove him.",
          "The figures since then point in different directions. The November inflation report came out on 10 December: prices fell 0.1% on the month as gasoline dropped 8.6%, the annual rate held at 3.7%, and core inflation rose to 2.9%. The average 30-year mortgage was 7.23% in the week of the increase and 7.15% a week later, because long-term rates follow the bond market and the increase had been widely expected.",
          "What stuck is the direction. The Fed's own median projection is 4.6% at the end of 2027, which means about two more increases. The next evidence is the December inflation report and the January meeting."
        ],
        sources: [
          ["Fed raises rates, signals two more hikes in 2027 — CNBC, 9 Dec", "https://www.cnbc.com/2026/12/09/fed-rate-decision-december-2026-live-updates.html"],
          ["Trump criticizes Fed rate hike, backs Kevin Warsh — CNBC, 10 Dec", "https://www.cnbc.com/2026/12/10/trump-warsh-fed-board-interest-rates.html"],
          ["Trump chastises Fed chair after rate hike — Fox Business", "https://www.foxbusiness.com/economy/trump-chastises-fed-chair-after-interest-rate-hike-he-doesnt-want-take-board"],
          ["U.S. inflation eased in November as energy costs drop — CBS News", "https://www.cbsnews.com/news/cpi-report-inflation-november-2026/"],
          ["Freddie Mac: mortgage rates fall to 7.15% — Yahoo Finance, 17 Dec", "https://finance.yahoo.com/real-estate/articles/mortgage-rates-fall-7-15-170000367.html"]
        ]
      },
      {
        ago: "14 days ago",
        date: "Wednesday, 9 December",
        headline: "Education Department strips the American Bar Association of its 74-year role accrediting law schools",
        tags: [],
        arch: "docketed",
        rx: {
          left: "Covered as the administration moving against the legal profession's main accreditor, with the council's reply that the decision had no legal basis.",
          right: "Covered as overdue. The emphasis was on the department's finding of at least 26 instances of noncompliance, and on the council's delay in repealing its diversity standards."
        },
        noise: 2, then: 2,
        verdict: "Appealed, and the two sides disagree on what that means",
        outcome: [
          "The accreditation council filed notice of appeal within days. It says that step should have restored its status until Education Secretary Linda McMahon rules. In a letter reported on 18 December it said the department had instead taken it off the list of approved accreditors, in breach of the appeal rules. I found no reply and no lawsuit.",
          "For students, little has moved. Schools keep their existing ABA accreditation. The exposure is narrow: schools that rely on the council alone for access to federal student aid, two of them by one report, have up to 18 months to find another recognised accreditor.",
          "The larger question belongs to the states, whose supreme courts decide who may sit the bar. Texas and Florida had already dropped their exclusive reliance on the ABA in January. If this decision matters, it will be because others follow them."
        ],
        sources: [
          ["Trump administration strips ABA's authority to accredit law schools — NPR", "https://www.npr.org/2026/12/10/nx-s1-6071683/trump-administration-strips-abas-authority-to-accredit-law-schools"],
          ["Education Department revokes ABA role — NBC News", "https://www.nbcnews.com/politics/trump-administration/education-department-american-bar-association-law-school-accreditor-rcna613837"],
          ["The council's accreditor status was revoked; now what? — ABA Journal", "https://www.abajournal.com/web/article/the-council-for-legal-eds-national-accreditor-status-was-revoked-now-what"],
          ["ABA Council fights to retain accreditor role — TaxProf Blog, 21 Dec", "https://taxprofblog.aals.org/2026/12/21/aba-council-fights-to-retain-law-school-accreditor-role/"],
          ["Education Dept. breaking accreditor appeal rules, ABA says — Law360", "https://www.law360.com/articles/2569116/education-dept-breaking-accreditor-appeal-rules-aba-says"],
          ["Education Dept terminates ABA's authority — The National Desk", "https://thenationaldesk.com/news/americas-news-now/education-dept-terminates-american-bar-associations-authority-to-accredit-law-schools-dei-supreme-court-rrt"],
          ["Florida and Texas break from ABA — Above the Law, January", "https://abovethelaw.com/2026/01/florida-and-texas-break-from-aba-on-law-school-accreditation-and-what-banning-plato-has-to-do-with-it/"]
        ]
      },
      {
        ago: "14 days ago",
        date: "Wednesday, 9 December",
        headline: "Supreme Court questions 24 hours' notice for migrants deported to countries that are not their own",
        tags: [{ t: "Supreme Court", k: "t-scotus" }],
        arch: "argued",
        rx: {
          left: "Read as a bad day for the government. The New Republic's headline said the removals had “a rough day,” and Justice Gorsuch's remark that he knew of no other proceeding with only 24 hours' notice was widely quoted.",
          right: "Carried with more weight on the other question before the Court: whether a single district judge had the power to halt the removals for everyone."
        },
        noise: 2, then: 1,
        verdict: "Argued, and the flights continue",
        outcome: [
          "The doubts came from across the bench. Justice Alito asked what evidence supported 24 hours, and Justice Kavanaugh asked why not 72. SCOTUSblog's summary was that the Court appeared split.",
          "The two readings describe two different ways to decide the case. If the justices find that the district court lacked the power to grant relief to a whole class, they may never say how much notice is enough.",
          "Until they rule, the policy operates. The Court stayed the lower-court judgment in September and that stay still holds. A tracker run by two human-rights groups counts more than 29,000 people sent to at least 31 countries. A decision is expected by the end of June."
        ],
        sources: [
          ["Supreme Court appears split over third-party deportations — SCOTUSblog", "https://www.scotusblog.com/2026/12/supreme-court-appears-split-over-trump-administrations-policy-for-deportation-of-immigrants-to-t/"],
          ["Supreme Court grapples with “third-country” policy — CBS News", "https://www.cbsnews.com/news/supreme-court-third-country-deportations/"],
          ["Third-country removals had a rough day — The New Republic", "https://newrepublic.com/article/218834/third-country-removals-supreme-court"],
          ["Justices question third country removals — Headline USA", "https://headlineusa.com/supreme-court-justices-question-third-country-removals/"],
          ["December tracker update — Human Rights First", "https://www.humanrightsfirst.org/library/december-update-human-rights-first-and-refugees-international-tracker-reveals-growing-scale-and-cruelty-of-third-country-deportations"]
        ]
      },
      {
        ago: "14 days ago",
        date: "Wednesday, 9 December",
        headline: "A Houthi missile hits Riyadh's Kingdom Tower, wounding 13, after a warning to evacuate",
        tags: [],
        arch: "escalates",
        rx: { left: null, right: null },
        gapNote: "Covered everywhere as war news, for about a day. Neither side made an argument of it.",
        noise: 2, then: 3,
        verdict: "The war widened",
        outcome: [
          "The pictures were of a famous building. On 15 December the Houthis claimed six more attacks, on Riyadh, oil facilities, power stations and ports; Saudi Arabia said it intercepted a missile and six drones.",
          "On 22 December at least 17 people were reported killed at a camp for displaced people on the edge of Sanaa. The Houthis blame a Saudi air strike and Yemen's government blames a Houthi missile that fell short. Neither account has been confirmed. The same day the coalition announced concentrated strikes around Taiz.",
          "The most serious development drew the least attention. The World Food Programme warned on 21 December that Taiz, under siege, could face famine between February and May. The Houthis sent ceasefire terms through Oman in late November, and I found no sign that talks have begun."
        ],
        sources: [
          ["Kingdom Tower in Riyadh hit by Houthi strike after warning — CBS News", "https://www.cbsnews.com/news/kingdom-tower-riyadh-houthi-strike/"],
          ["Houthi strike injures 13, damages site — Al Jazeera, 9 Dec", "https://www.aljazeera.com/news/2026/12/9/houthi-strike-on-riyadhs-kingdom-tower-injures-13-damages-site"],
          ["Houthis say they launched six attacks on Saudi Arabia — The New Arab", "https://www.newarab.com/news/yemens-houthis-say-launched-six-attacks-saudi-arabia"],
          ["Houthis say 17 killed in strike on Sanaa outskirts — The Daily Star", "https://www.thedailystar.net/news/world/middle-east/news/yemens-houthis-say-17-killed-saudi-strike-sanaa-outskirts-4367076"],
          ["Coalition strikes Houthi targets as UN warns of Taiz famine — Al Jazeera, 22 Dec", "https://www.aljazeera.com/news/2026/12/22/saudi-led-coalition-strikes-houthi-targets-as-un-warns-of-taiz-famine"]
        ]
      },
      {
        ago: "15 days ago",
        date: "Tuesday, 8 December",
        headline: "Senate fails by one vote to take up a challenge to Trump's nuclear deal with Saudi Arabia",
        tags: [],
        arch: "gateOpened",
        rx: {
          left: "Covered as Republicans clearing the way for a deal without the strictest inspections, and with a possible path to uranium enrichment on Saudi soil.",
          right: "Covered as Republicans turning back a Democratic effort. The case made was that Riyadh would otherwise buy its reactors from China."
        },
        noise: 2, then: 2,
        verdict: "Congress let it pass; Trump is holding it",
        outcome: [
          "The vote was 49–50, with Republicans Susan Collins, John Kennedy and Rand Paul joining the Democrats. The review period ran out around 13 December. Congress has no further say unless it legislates.",
          "The deal is still not in force. Its last step is an exchange of diplomatic notes, and the Wall Street Journal reported that the administration will not make it until Saudi Arabia joins the Abraham Accords and recognises Israel. A Saudi source told AFP that normalisation is not part of the signed agreement. Riyadh has long tied recognition to progress towards a Palestinian state.",
          "The day's coverage treated the Senate as the obstacle. A week later the obstacle was the president who negotiated the deal. I found no report that the notes have been exchanged."
        ],
        sources: [
          ["Senate turns away effort to reject Saudi nuclear deal — NBC News", "https://www.nbcnews.com/politics/congress/senate-rejects-effort-block-trump-saudi-arabia-nuclear-deal-rcna613616"],
          ["Senate Republicans reject Democratic effort — Washington Times, 8 Dec", "https://www.washingtontimes.com/news/2026/dec/8/senate-republicans-reject-democratic-effort-block-us-saudi-nuclear/"],
          ["Republicans vote against blocking the deal — Truthout", "https://truthout.org/articles/republicans-vote-against-blocking-trumps-nuclear-deal-with-saudi-arabia/"],
          ["Trump holds up deal until kingdom normalizes ties with Israel, report says — Ynet", "https://www.ynetnews.com/article/rjlur7qe7e"],
          ["Saudi source denies normalization is required — The Hill", "https://thehill.com/policy/international/6276768-trump-saudi-nuclear-program/"]
        ]
      },
      {
        ago: "14 days ago",
        date: "Wednesday, 9 December",
        headline: "A federal rule opening the way for sports betting on prediction markets is published, to take effect in February",
        tags: [],
        arch: "circuitSplit",
        rx: { left: null, right: null },
        gapNote: "Carried by the business, crypto and gambling press. The objections are bipartisan, so it never became a fight between the sides.",
        noise: 1, then: 2,
        verdict: "Sued by 24 states in five days",
        outcome: [
          "The Commodity Futures Trading Commission's rule treats sports contracts on sites such as Kalshi as swaps under federal oversight, reviewed case by case, in place of a blanket ban on gaming contracts. The agency has five seats and one commissioner. Chairman Michael Selig approved it alone.",
          "On 14 December a bipartisan group of 24 states led by Ohio and New York asked a federal court in Ohio to stop it, arguing among other things that one member is not a quorum. The same day the highest court in Massachusetts barred Kalshi from offering sports contracts there without a licence, and said the new rule had “no bearing” on its analysis.",
          "The agency is not waiting. By 22 December it had sued California, by one count the thirteenth state it has taken to court over this. Federal appeals courts are already split, and Kalshi has asked the Supreme Court to have two of its losses reconsidered. The date to watch is 8 February, when the rule takes effect unless a judge intervenes."
        ],
        sources: [
          ["CFTC finalizes rules for prediction-market event contracts — CNBC, 4 Dec", "https://www.cnbc.com/2026/12/04/cftc-prediction-market-event-contract-rule.html"],
          ["24 states challenge CFTC's prediction market rule — CNBC, 14 Dec", "https://www.cnbc.com/2026/12/14/24-states-challenge-cftcs-prediction-market-rule.html"],
          ["States sue, citing quorum problem — ReadWrite", "https://readwrite.com/24-states-sue-cftc-to-block-prediction-market-rule-citing-seligs-quorum-problem/"],
          ["Massachusetts' top court upholds Kalshi injunction — The Gambling Brief", "https://chavdarvasilev.substack.com/p/the-gambling-brief-massachusetts"],
          ["CFTC sues California over Kalshi legal action — CoinDesk, 22 Dec", "https://www.coindesk.com/policy/2026/12/22/cftc-sues-california-over-kalshi-legal-action-adding-to-slate-of-states-it-s-fighting"],
          ["Federal Register Rundown — publication and effective dates", "https://fedregrundown.substack.com/p/federal-register-rundown-weird-space"]
        ]
      },
      {
        ago: "15 days ago",
        date: "Tuesday, 8 December",
        headline: "Kenya's High Court strikes down a $2.5 billion health deal with the United States over patient privacy",
        tags: [],
        arch: "stayed",
        rx: {
          left: "Covered as a defeat for the administration's “America First” health agreements, the bilateral deals meant to replace the old aid system.",
          right: null
        },
        noise: 1, then: 2,
        verdict: "Void, with an attempt under way to revive it",
        outcome: [
          "The judge found that the agreement and its data-sharing annex violated Kenya's constitution, and refused to suspend the ruling for 30 days. The United States had pledged $1.6 billion and Kenya about $850 million.",
          "The government has now asked the Court of Appeal to bring the deal back while it appeals. The Katiba Institute, which brought the case, opposes that, citing the records of people with HIV and tuberculosis. As of this morning I found no ruling.",
          "This has happened before. An earlier High Court order froze the same deal in December 2025, and the Court of Appeal lifted it in May, citing 1.4 million patients at risk. The difference is that the first order was a pause and this one is a final judgment."
        ],
        sources: [
          ["Kenya court strikes down health deal over patient privacy — NPR, 9 Dec", "https://www.npr.org/2026/12/09/nx-s1-6069731/kenya-court-strikes-down-2-45-billion-u-s-health-deal-over-patient-privacy-concerns"],
          ["Kenyan court nullifies “America First” health deal — AP via PBS", "https://www.pbs.org/newshour/health/kenyan-court-nullifies-2-5b-america-first-health-deal-with-trump-administration"],
          ["State seeks to revive the pact — Pulse Kenya, 23 Dec", "https://www.pulse.co.ke/story/kenya-us-health-deal-state-seeks-to-revive-sh208bn-pact-2026122310210348920"],
          ["Katiba Institute opposes bid to reinstate agreements — Radio47", "https://www.radio47.fm/news/katiba-institute-opposes-states-bid-to-reinstate-nullified-kenya-us-health-agreements-47310/"],
          ["Court of Appeal ruling citing 1.4 million Kenyans at risk — The Kenya Times", "https://thekenyatimes.com/law-order/courts/court-of-appeal-ruling/"]
        ]
      },
      {
        ago: "15 days ago",
        date: "Tuesday, 8 December",
        headline: "Steven Cheung, Trump's combative communications director, says he is leaving the White House",
        tags: [],
        arch: "permanent",
        rx: {
          left: "Covered with some relish. The Daily Beast, a regular target of his, reported panic inside the building, and Jimmy Kimmel read Cheung's old insults on air.",
          right: "Covered as an honourable exit to the private sector. Trump called him “quite simply, outstanding,” and Vice President Vance said he would keep asking his advice."
        },
        noise: 2, then: 1,
        verdict: "Replaced in two weeks",
        outcome: [
          "Trump named Jarrod Agen, who runs the National Energy Dominance Council and once worked for Mike Pence, as the successor. The reports are dated 22 December. Agen called Cheung a tough act to follow.",
          "The job matters more in January than it did in December, because Democrats take control of both chambers on the 3rd and are expected to open investigations. That was true whoever held it.",
          "A departure like this fills a day because the person is vivid. A successor was named within a fortnight, before he had left, and I found no policy that changed with it."
        ],
        sources: [
          ["Steven Cheung leaving for private sector — Fox News", "https://www.foxnews.com/politics/steven-cheung-leave-white-house-private-sector-start-new-year"],
          ["Trump praises Cheung as “quite simply, outstanding” — The Hill", "https://thehill.com/homenews/administration/6268019-donald-trump-reaction-steven-cheung-white-house-departure/"],
          ["Trump reacts to Cheung's exit — The Daily Beast", "https://www.thedailybeast.com/trump-reacts-to-steven-cheungs-exit-with-a-telling-tribute"],
          ["Jarrod Agen named communications director — NBC News", "https://www.nbcnews.com/politics/white-house/jarrod-agen-named-new-white-house-communications-director-trump-adviso-rcna616036"]
        ]
      },
      {
        ago: "14 days ago",
        date: "Wednesday, 9 December",
        headline: "A final rule gives struggling federal employees 30 days to improve, and tells agencies to propose removal if they don't",
        tags: [],
        arch: "quietStructural",
        rx: {
          left: null,
          right: "Covered as a promise kept. Fox News said the rule put underperforming workers “on the clock.”"
        },
        noise: 1, then: 2,
        verdict: "Final; starts on 8 January",
        outcome: [
          "The Office of Personnel Management says improvement periods now run 50 to 110 days on average. Under the rule most will be 30, though an agency can allow longer where a job would not produce enough work to judge. Agencies no longer have to discipline in steps before proposing dismissal, and they may not agree to wipe poor performance from a record as part of a settlement.",
          "Nothing has intervened since. The guidance for agencies is out. Unions sued in August over two earlier personnel rules, and I found no suit yet against this one. Where a union contract conflicts with the rule, the contract holds until it expires.",
          "By one count, removals for performance or misconduct run below 0.6% of a workforce of about 2.26 million. Whether that figure moves is the test, and it will not be readable before the summer."
        ],
        sources: [
          ["OPM finalizes faster removal rules for poor performers — FedSmith, 8 Dec", "https://www.fedsmith.com/2026/12/08/opm-finalizes-faster-removal-rules-for-poor-performers/"],
          ["Promoting Employee Accountability, final rule — Federal Register, 9 Dec", "https://www.govinfo.gov/content/pkg/FR-2026-12-09/pdf/2026-24985.pdf"],
          ["Initial implementing guidance — OPM", "https://www.opm.gov/chcoc/latest-memos/guidance-on-the-promoting-employee-accountability-final-rule.pdf"],
          ["OPM rule makes it easier to fire for poor performance — Fox News", "https://www.foxnews.com/politics/trump-puts-underperforming-federal-workers-clock-administration-overhauls-firing-rules"],
          ["Unions sue OPM over earlier rules — FedSmith, August", "https://www.fedsmith.com/2026/08/26/unions-sue-opm-over-new-suitability-and-performance-appraisal-rules/"]
        ]
      },
      {
        ago: "14 days ago",
        date: "Wednesday, 9 December",
        headline: "WHO chief tells the Security Council that fighting is keeping Congo's Ebola epidemic alive, at 12,700 cases",
        tags: [{ t: "Flagged · low noise", k: "t-flag" }],
        flagged: true,
        arch: "compounds",
        rx: { left: null, right: null },
        gapNote: "Carried by the UN, the wires and the medical press. Neither side here made an argument of it.",
        noise: 1, then: 3,
        verdict: "Still growing, with no truce",
        outcome: [
          "On 9 December Tedros Adhanom Ghebreyesus gave the Council a count of more than 12,700 confirmed cases and more than 6,300 deaths. By the 15th it was 13,392 cases and 6,710 deaths. A count using data to 18 December has 13,566 and about 6,800. Only the West African epidemic of 2014–16 was larger.",
          "He asked for truces of at least six months. None has been announced. He then went to eastern Congo himself, and on 20 December said the outbreak is under control where there is no violence and persists where there is. The centre of new infections has moved from Ituri to North Kivu, which had 58% of the new cases in the three weeks to 15 December.",
          "The strain is Bundibugyo, for which there is no approved vaccine. Three candidates are now in a trial in Congo. Nigeria has declared its imported outbreak over, and Kenya was due to do the same today if no new case appeared.",
          "Nothing else in this edition is killing people at this rate, and it was among the least argued over. A slow count makes a poor headline because no single day's number is news."
        ],
        sources: [
          ["Director-General's remarks to the Security Council, 9 December — WHO", "https://www.who.int/news-room/speeches/item/who-director-general-s-remarks-at-united-nations-security-council-briefing-on-ebola-in-the-democratic-republic-of-the-congo---9-december-2026"],
          ["Disease Outbreak News, data to 15 December — WHO", "https://www.who.int/emergencies/disease-outbreak-news/item/2026-DON636"],
          ["WHO chief concludes visit with appeal for peace — WHO, 20 Dec", "https://www.who.int/news/item/20-12-2026-who-chief-concludes-dr-congo-visit-with-urgent-appeal-for-peace-to-stop-ebola"],
          ["WHO chief arrives in Congo to push for truce — AP via ABC News", "https://abcnews.com/Health/wireStory/chief-arrives-congo-push-truce-rebel-conflict-disrupting-139030560"],
          ["Ebola outbreak tops 13,400 cases — ContagionLive", "https://www.contagionlive.com/view/ebola-outbreak-tops-13400-cases-as-drc-deaths-pass-6700"]
        ]
      }
    ]
  },
  {
    id: "2026-12-08",
    label: "8 December 2026",
    sub: "Fourteen days on",
    stories: [
      {
        ago: "14 days ago",
        date: "Tuesday, 8 December",
        headline: "Ulrich Siegmund is elected premier of Saxony-Anhalt, the first AfD politician to lead a German state",
        tags: [],
        arch: "permanent",
        rx: {
          left: "Covered as the fall of the “firewall” that had kept the far right out of government since 1945. Organisers counted at least 130,000 people at protests across Germany, and the Central Council of Jews criticised the non-AfD lawmakers whose votes put him in office.",
          right: "Covered as an establishment barrier giving way to voters: the Washington Examiner wrote that the “firewall” had failed, and AfD co-leader Alice Weidel called the result a victory for democracy. Italy's League sent congratulations."
        },
        noise: 3, then: 3,
        verdict: "In office, and already acting",
        outcome: [
          "Siegmund missed a majority by one vote on the first ballot and won on the second with 44 of 83, five more votes than his party holds. The ballot was secret. Chancellor Merz rejected as outrageous the claim that his Christian Democrats supplied the votes, and pointed to the BSW, which has exactly five members.",
          "He leads a minority government, and it has not behaved like a caretaker. It declared a budget freeze. On his programme are a “remigration” staff unit and compulsory work for asylum seekers. In the week of 14 December the state parliament, with AfD and BSW votes, backed ending the state's public-broadcasting treaties. That takes effect at the end of 2029 at the earliest, and only once the government gives formal notice to the other states.",
          "The response moved too. On 18 December twelve of the sixteen states voted in the Bundesrat for a joint working group to examine a ban on the AfD. It is a study and not an application, its report is expected late in 2027, and the federal interior minister has called the group inexpedient.",
          "This app got it wrong. A call on the ledger, made in September at 65%, said Saxony-Anhalt would still have no elected government at year's end. The miss condition was met on 8 December. The call will be scored a miss when it falls due on 31 December."
        ],
        sources: [
          ["Ulrich Siegmund (AfD) ist Ministerpräsident — Landtag von Sachsen-Anhalt", "https://www.landtag.sachsen-anhalt.de/artikel/ulrich-siegmund-afd-ist-ministerpraesident"],
          ["AfD's Ulrich Siegmund wins election as premier in Saxony-Anhalt — Euronews, 8 Dec", "https://www.euronews.com/2026/12/08/saxony-anhalt-parliament-votes-on-afds-siegmund-as-state-premier-amid-protests"],
          ["AfD premier a “profound turning point” for Germany, says Merz — RTÉ, 8 Dec", "https://rte.ie/news/world/2026/1208/1602118-germany-politics"],
          ["Right-wing AfD wins German state elections as establishment “firewall” fails — Washington Examiner", "https://www.washingtonexaminer.com/news/world/4826204/right-wing-afd-wins-german-state-election/"],
          ["Landtag billigt Kündigung von Rundfunkstaatsverträgen — Tagesspiegel", "https://www.tagesspiegel.de/politik/mit-stimmen-von-afd-und-bsw-sachsen-anhalts-landtag-billigt-kundigung-von-rundfunkstaatsvertragen-16418698.html"],
          ["Siegmunds 100-Tage-Programm — ZDF", "https://www.zdfheute.de/politik/deutschland/afd-sachsen-anhalt-plaene-100.html"],
          ["Bundesrat beschließt Arbeitsgruppe für AfD-Prüfverfahren — ZDF, 18 Dec", "https://www.zdfheute.de/politik/deutschland/bundesrat-afd-verbot-pruefverfahren-beschluss-100.html"]
        ]
      },
      {
        ago: "14 days ago",
        date: "Tuesday, 8 December",
        headline: "Alexandria Ocasio-Cortez says she will run for Chuck Schumer's Senate seat in 2028, and not for president",
        tags: [],
        arch: "endorsedThenVoted",
        rx: {
          left: "Mostly celebration, with some disappointment from supporters who had wanted a presidential campaign. Several Democratic senators endorsed her straight away.",
          right: "An immediate target. The Republican National Committee said she would use the Senate to “devastate our economy,” and the incoming chair of the Senate Republicans' campaign arm criticised how long she had taken to respond to the subway killing of Jacky Liang."
        },
        noise: 3, then: 2,
        verdict: "The field is clearing; the vote is in 2028",
        outcome: [
          "The endorsements kept coming. Governor Kathy Hochul backed her on 21 December, joining Senator Kirsten Gillibrand and Mayor Zohran Mamdani. Schumer said he was glad she was running and did not endorse her. No prominent Democrat has entered the race against her; on the Republican side John Catsimatidis said her announcement made him more likely to run.",
          "The larger effect may be on a different contest. One of the best-known names in the 2028 presidential field took herself out of it nearly two years before the first primary.",
          "What has happened so far is that a party has organised itself around a candidate. Nobody has voted, the primary is about eighteen months away, and an endorsement made in December 2026 is evidence about December 2026."
        ],
        sources: [
          ["Ocasio-Cortez says she's running for Senate, forgoing a presidential run — NBC News", "https://www.nbcnews.com/politics/2028-election/alexandria-ocasio-cortez-running-senate-forgoing-presidential-run-rcna613297"],
          ["AOC's Senate run shakes up 2028 race, draws mixed reactions — Reuters via SRN News", "https://srnnews.com/aocs-senate-run-shakes-up-2028-presidential-race-draws-mixed-reactions/"],
          ["Schumer “glad” Ocasio-Cortez is running, stops short of endorsement — The Hill", "https://thehill.com/homenews/senate/6267032-schumer-glad-aoc-running-senate/"],
          ["Hochul endorses Ocasio-Cortez in New York Senate race — NBC News, 21 Dec", "https://www.nbcnews.com/politics/2028-election/gov-kathy-hochul-endorses-ocasio-cortez-new-york-senate-race-rcna615687"],
          ["AOC announces Senate run, and the RNC responds — RedState, 8 Dec", "https://redstate.com/terichristoph/2026/12/08/aoc-announces-senate-run-and-the-rncs-response-is-absolutely-brutal-n2210252"]
        ]
      },
      {
        ago: "14 days ago",
        date: "Tuesday, 8 December",
        headline: "Trump aide Natalie Harp emailed Federal Reserve governors to demand a rate cut, on the eve of the Fed's decision",
        tags: [],
        arch: "pressure",
        rx: {
          left: "Covered as an assault on central-bank independence carried out by email, then as a humiliation when it failed.",
          right: null
        },
        noise: 2, then: 1,
        verdict: "Ignored, 12–0",
        outcome: [
          "The next day the Fed raised rates by a quarter point, to 4.00–4.25%. The vote was unanimous and it was the second increase of the year. The median projection now has rates at 4.6% by the end of 2027, up from 4.1% in September.",
          "Chair Kevin Warsh, whom Trump appointed, said governors who received the emails had not found them especially consequential. Trump posted that the Fed was “doing everything possible to kill” the economy. I found no report of any move against Warsh since.",
          "The email was the headline and the projection was the news. Two weeks on, the pressure campaign has produced nothing, while the Fed's own forecast says borrowing will probably get dearer."
        ],
        sources: [
          ["Trump aide Natalie Harp emailed Fed board members to demand interest rate cuts — CNBC, 8 Dec", "https://www.cnbc.com/2026/12/08/trump-natalie-harp-fed-interest-rates.html"],
          ["FOMC statement, 9 December 2026 — Federal Reserve", "https://www.federalreserve.gov/monetarypolicy/files/monetary20261209a1.pdf"],
          ["Fed raises rates, sees more to come in '27 — Axios, 9 Dec", "https://www.axios.com/2026/12/09/fed-rates-warsh-trump"],
          ["Trump fumes after failed pressure campaign on interest rates — NBC News", "https://www.nbcnews.com/politics/donald-trump/president-failed-pressure-campaign-federal-reserve-interest-rates-rcna613804"]
        ]
      },
      {
        ago: "14 days ago",
        date: "Tuesday, 8 December",
        headline: "Appeals court again rules that ending protected status for Venezuelans was unlawful, clearing the way to restore it within a week",
        tags: [{ t: "Supreme Court", k: "t-scotus" }],
        arch: "stayed",
        rx: {
          left: "Hailed by the National TPS Alliance and the ACLU as opening the way to restored protection for about 600,000 Venezuelans.",
          right: "Covered as judicial defiance. RedState called it a “lawless” Ninth Circuit ruling, and conservative outlets then gave wide play to the fact that it was Justice Elena Kagan who paused it."
        },
        noise: 2, then: 1,
        verdict: "Paused in three days",
        outcome: [
          "The government went to the Supreme Court on 10 December. On the 11th Kagan, who handles emergency matters from the Ninth Circuit, issued an administrative stay, four days before protection was due to return. The order says nothing about who is right; it holds things still while the justices read the filings.",
          "The challengers filed their opposition on 18 December and the government has replied. The Ninth Circuit has since withdrawn its opinion and issued a new one reaching the same result. As of this morning I found no ruling from the Court.",
          "For the people concerned, the position on 22 December is the one they were in on 7 December: the termination is in force. Estimates of how many are covered run from about 348,000 to 600,000, depending on who is counting."
        ],
        sources: [
          ["Ninth Circuit again rules cancellation of Venezuelan TPS unlawful — National TPS Alliance", "https://www.nationaltpsalliance.org/breaking-ninth-circuit-again-rules-trump-administrations-cancellation-of-venezuelan-tps-unlawful/"],
          ["Supreme Court temporarily halts order to reinstate protections for some Venezuelans — CBS News", "https://www.cbsnews.com/news/supreme-court-halts-venezuelan-tps-deportation-protections/"],
          ["Kagan gives Trump temporary win: blocks lawless Ninth Circuit — RedState, 11 Dec", "https://redstate.com/streiff/2026/12/11/kagan-gives-trump-temporary-win-blocks-lawless-ninth-circuit-from-restoring-venezuelan-tps-n2210398"],
          ["Opposition to stay application, No. 26A841, 18 Dec — Supreme Court docket", "https://www.supremecourt.gov/DocketPDF/26/26A841/438061/20261218115728656_2026.12.18%20Mullin%20v.%20NTPSA%20Stay%20Opp_No.%2026A841_final.pdf"],
          ["Ninth Circuit reissues opinion; Kagan stay remains in effect — GSM Global News", "https://gsmglobalnews.com/article/d20261221-tpsvenfollow1.html"]
        ]
      },
      {
        ago: "14 days ago",
        date: "Tuesday, 8 December",
        headline: "Supreme Court weighs whether Arizona can demand proof of citizenship from voters and purge its rolls close to an election",
        tags: [{ t: "Supreme Court", k: "t-scotus" }],
        arch: "argued",
        rx: {
          left: "Covered as a threat to registration nationwide. Democracy Docket called it a “dangerous GOP bid” to allow last-minute purges. Justice Kagan's line that the Republican argument earned “points for creativity” but was “quite implausible” was widely quoted.",
          right: "Covered as a test of whether states may keep noncitizens from voting at all, with the challengers cast as defending bad rolls."
        },
        noise: 2, then: 1,
        verdict: "Argued, not decided",
        outcome: [
          "Republican National Committee v. Mi Familia Vota asks two questions, and the justices seemed to lean differently on each. CBS reported that the conservatives appeared sympathetic to letting Arizona remove suspected noncitizens within 90 days of a federal election. On requiring documents to register, it was harder to find a majority.",
          "There is also an exit. Arizona signed a consent decree years ago agreeing not to enforce part of the document rule. The Court could rule that any fight over the decree belongs in the court that approved it, and leave the national question alone.",
          "Nothing has changed in fourteen days, and nothing was going to. A decision is expected by the end of June, in time for the 2028 elections and with no effect on the one just held."
        ],
        sources: [
          ["How will the Supreme Court rule in the Arizona election law case? — Votebeat, 8 Dec", "https://www.votebeat.org/arizona/2026/12/08/supreme-court-rnc-mi-familia-vota-voter-registration-citizenship-nvra/"],
          ["Supreme Court weighs Arizona laws aimed at noncitizen voting — CBS News", "https://www.cbsnews.com/news/supreme-court-arizona-proof-of-citizenship-non-citizens/"],
          ["Supreme Court hears Arizona proof of citizenship showdown — Fox News", "https://www.foxnews.com/politics/supreme-court-showdown-upend-states-ability-prevent-noncitizen-voting-expert-warns"],
          ["Justices to consider voting requirements in Arizona — SCOTUSblog", "https://www.scotusblog.com/2026/12/justices-to-consider-voting-requirements-in-arizona/"],
          ["Supreme Court set to hear dangerous GOP bid — Democracy Docket", "https://www.democracydocket.com/news-alerts/supreme-court-to-hear-gop-bid-allow-voter-purges-tighten-proof-of-citizenship/"]
        ]
      },
      {
        ago: "14 days ago",
        date: "Tuesday, 8 December",
        headline: "Armed Services leaders in both chambers release the final text of a $1.15 trillion defense bill",
        tags: [],
        arch: "signedNotRatified",
        rx: {
          left: "Little on the day. Once the bill reached the floor, coverage centred on what it left out: any limit on offensive operations against Iran.",
          right: "Little on the day beyond the committees' own releases, which stressed a 5–6% pay rise for troops. By 20 December it was a story about Senate Democrats blocking the military's bill."
        },
        noise: 1, then: 2,
        verdict: "Agreed on paper, then defeated four times",
        outcome: [
          "The defense authorization is the bill that always passes. This one did not. The House voted down the rule for debating it on 10 December and again on the 15th, then rejected the bill itself 205–216 on the 16th, with fifteen Republicans joining the Democrats. In the early hours of 20 December the Senate fell short on a motion to advance its version, 56–42, with 60 needed.",
          "The Senate has gone home until 3 January, when Democrats take control. Unless something changes before then, this is the first Congress in 65 years to finish without passing one.",
          "Troops will still be paid, because this bill sets policy and the money comes separately. The proposed raise is delayed, though, and some special-pay authorities lapse on 31 December. The release of an agreed text drew almost no attention. It should have drawn less: the agreement was between the committees, and the votes were somewhere else."
        ],
        sources: [
          ["Rogers releases FY27 NDAA text — House Armed Services Committee, 8 Dec", "https://armedservices.house.gov/news/documentsingle.aspx?DocumentID=6792"],
          ["House sinks defense bill for the third time — Stars and Stripes, 17 Dec", "https://www.stripes.com/theaters/us/2026-12-17/ndaa-iran-war-epstein-congress-house-23782938.html"],
          ["House fails to pass key annual defense policy bill — ABC News", "https://abcnews.com/Politics/house-fails-pass-key-annual-defense-policy-bill/story?id=138995385"],
          ["Senate floor record, 19–20 December — Senate Daily Press", "https://www.dailypress.senate.gov/saturday-december-19-2026/"],
          ["Stalled NDAA heads to Democrat-controlled Congress — ExecutiveGov", "https://www.executivegov.com/articles/senate-fy27-ndaa-vote-democratic-congress-shift"],
          ["Senate Democrats block NDAA, end 65-year streak — Legal Insurrection", "https://legalinsurrection.com/2026/12/senate-democrats-block-ndaa-end-65-year-streak/"]
        ]
      },
      {
        ago: "15 days ago",
        date: "Monday, 7 December",
        headline: "Tesla and SpaceX call off what would have been the biggest merger ever, unable to agree on a price",
        tags: [],
        arch: "talksStall",
        rx: { left: null, right: null },
        gapNote: "Covered everywhere as a business story. Neither side made an argument of it.",
        noise: 3, then: 1,
        verdict: "Off, and most of the loss recovered",
        outcome: [
          "Tesla fell 10.4% that day, to about $368. By the close on 18 December it was $393, which recovers more than half of the drop. The committee Tesla set up to negotiate has been dissolved.",
          "Neither company has ruled out trying again, and one analyst told NPR he expects the idea back within a year or so. The two still share a chip-making project, Terafab, and a chief executive. The deal's hardest problem was always that the same man sat on both sides of it, and that is unchanged.",
          "As an event this was a day in the market. As a question, whether Elon Musk eventually combines his companies, it is where it stood before the talks began."
        ],
        sources: [
          ["Tesla and SpaceX call off a merger, at least for now — NPR, 7 Dec", "https://www.npr.org/2026/12/07/nx-s1-6067972/tesla-spacex-merger-called-off"],
          ["SpaceX and Tesla terminate merger talks — CNBC, 7 Dec", "https://www.cnbc.com/2026/12/07/spacex-and-tesla-terminate-merger-talks.html"],
          ["Tesla, SpaceX call off merger over valuation — TechCrunch, 7 Dec", "https://techcrunch.com/2026/12/07/tesla-spacex-call-off-merger-over-disagreements-on-valuation/"],
          ["Bought Tesla stock for the SpaceX merger? — Motley Fool, 19 Dec", "https://www.fool.com/investing/2026/12/19/bought-tesla-stock-for-the-spacex-merger-here-are-your-3-options-now/"]
        ]
      },
      {
        ago: "14 days ago",
        date: "Tuesday, 8 December",
        headline: "Anthropic bars all customers from using its AI for some cryptography research, as the NSA weighs controls on code-breaking by AI",
        tags: [],
        arch: "statementNotMechanism",
        rx: {
          left: "Covered as a speech and security problem. Democracy Now carried the argument that the NSA was in effect nationalising encryption research without a law to authorise it.",
          right: null
        },
        noise: 2, then: 2,
        verdict: "No rule, but the research has stopped",
        outcome: [
          "Reuters reported on 6 December that the National Security Agency was considering security clearances for sensitive AI cryptography work and an early look at major findings, and that Google, OpenAI and Anthropic had already paused such research at its request. The day before, OpenAI and Anthropic had said their models had found weaknesses in some widely used cryptography.",
          "Cryptographers answered with an open letter dated 11 December asking the companies to restore access under narrow safeguards. Science counted at least 305 signatures. The companies have briefed House lawmakers, and I found no report that either has eased its limits.",
          "Fourteen days on there is still no regulation, no order and no stated legal authority. The pause is voluntary and it is holding, which makes it more effective than most rules and harder to challenge than any of them.",
          "A disclosure: this page is researched and written by Claude, which is made by Anthropic, one of the companies in this story."
        ],
        sources: [
          ["NSA is weighing restrictions on AI-powered cryptography work — CNBC/Reuters, 6 Dec", "https://www.cnbc.com/2026/12/06/nsa-ai-restrictions-cryptography.html"],
          ["Cryptographers blast OpenAI, Anthropic over NSA encryption secrecy — Axios, 14 Dec", "https://www.axios.com/2026/12/14/cryptographers-open-letter-openai-anthropic"],
          ["Cryptographers sound alarm as AI firms limit access to frontier models — Science", "https://www.science.org/content/article/cryptographers-sound-alarm-ai-firms-limit-access-frontier-models"],
          ["NSA push to nationalize AI encryption research — Democracy Now, 8 Dec", "https://www.democracynow.org/2026/12/8/ai_threat_to_encryption_security"]
        ]
      },
      {
        ago: "14 days ago",
        date: "Tuesday, 8 December",
        headline: "OPM publishes a much narrower nondisclosure form for federal employees than the one it proposed in May",
        tags: [],
        arch: "anchorSoften",
        rx: { left: null, right: null },
        gapNote: "Carried by the federal-workforce press. The May draft was a fight; the retreat from it was barely news.",
        noise: 1, then: 2,
        verdict: "Softened before it landed",
        outcome: [
          "The May draft would have covered broad categories of internal information and required former employees to get permission before some disclosures for five years. It drew 31,816 comments. The final version, Optional Form 250, drops the categories and the five-year rule, and calls itself a certification of duties that already exist instead of an agreement.",
          "It also states that no prior approval is needed for protected disclosures to Congress, inspectors general or the Office of Special Counsel, and it protects communication with union representatives.",
          "The remaining bite is in the word optional. It is optional for agencies. An agency that adopts the form can require its staff to sign before they get access to protected information or systems. I found no report yet of which agencies will."
        ],
        sources: [
          ["Acknowledgment and Certification of Federal Employee Nondisclosure Obligations — Federal Register, 8 Dec", "https://www.federalregister.gov/documents/2026/12/08/2026-24894/acknowledgment-and-certification-of-federal-employee-nondisclosure-obligations"],
          ["OPM scales back nondisclosure form — Federal News Network", "https://federalnewsnetwork.com/workforce-rightsgovernance/2026/12/opm-scales-back-nondisclosure-form-for-federal-employees/"],
          ["OPM finalizes nondisclosure form with major changes — FedSmith, 7 Dec", "https://www.fedsmith.com/2026/12/07/opm-nondisclosure-form-major-changes/"]
        ]
      },
      {
        ago: "14 days ago",
        date: "Tuesday, 8 December",
        headline: "Up to 100 people are reported killed as a deposed regional leader's forces fight Somali troops for the city of Baidoa",
        tags: [],
        arch: "quietEscalation",
        rx: { left: null, right: null },
        gapNote: "Carried by Al Jazeera, the wires and the Somali press. It made no argument on either side here.",
        noise: 1, then: 2,
        verdict: "This one grew",
        outcome: [
          "The fighting began on 6 December between federal troops and forces loyal to Abdiaziz Laftagareen, who was pushed out as president of South West state in March. Mogadishu said it had killed more than 100 al-Shabaab fighters. African Union officers told a visiting delegation they had found no evidence that al-Shabaab was involved. Other counts of the dead start at about 40.",
          "Laftagareen's forces now hold most of the city and have since taken Wajid, a district town to the north-west. Somewhere between 1,000 and 2,000 federal soldiers are cut off at the African Union base at Baidoa airport. On 18 December he proposed a seven-day timetable for them to disarm and leave. By one count it runs out on 25 December, and neither the government nor the mission had answered publicly.",
          "About 30,000 people have been displaced, according to UN figures cited in the Somali press, in a city that was already sheltering more than 400,000. The regional bloc IGAD has called for a ceasefire. The two forces now fighting each other were supposed to be fighting al-Shabaab together."
        ],
        sources: [
          ["Reports of up to 100 killed in southern Somalia — Al Jazeera, 8 Dec", "https://www.aljazeera.com/video/newsfeed/2026/12/8/reports-of-up-to-100-killed-in-southern-somalia"],
          ["Nearly 100 killed in clashes between Somali forces and militia — Yahoo News", "https://www.yahoo.com/news/world/articles/nearly-100-killed-clashes-between-083319032.html"],
          ["Somalia blames al-Shabaab as AU troops call it a political feud — Garowe Online", "https://www.garoweonline.com/en/news/somalia/south-west-state/somalia-blames-al-shabaab-for-baidoa-fighting-as-au-troops-call-it-a-political-feud"],
          ["Laftagareen proposes seven-day timeframe for federal withdrawal — Hiiraan Online", "https://www.hiiraan.com/politics4/2026/Dec/207036/laftagareen_proposes_sevenday_timeframe_for_federal_troop_withdrawal_guarantees_madobes_safe_departure.aspx"],
          ["Forces loyal to Laftagareen capture Wajid — Hiiraan Online", "https://hiiraan.com/news4/2026/Dec/207043/forces_loyal_to_laftagareen_capture_wajid_district_after_clashes_with_federal_troops.aspx"],
          ["Stranded troops at Baidoa airport put AU mission in a bind — Garowe Online", "https://www.garoweonline.com/en/news/somalia/south-west-state/stranded-troops-at-baidoa-airport-put-au-mission-in-a-bind"]
        ]
      },
      {
        ago: "14 days ago",
        date: "Tuesday, 8 December",
        headline: "Most states say they will delay cutting anyone off under the Medicaid work requirement that begins on 1 January",
        tags: [{ t: "Flagged · low noise", k: "t-flag" }],
        flagged: true,
        arch: "kickedCan",
        rx: { left: null, right: null },
        gapNote: "Carried by the health-policy press and in brief wire reports. The law was a national fight in 2025; the date it starts was not.",
        noise: 1, then: 3,
        verdict: "Starts on 1 January; bites in July",
        outcome: [
          "From New Year's Day, adults covered by the Medicaid expansion must show 80 hours a month of work or a similar activity, or qualify for an exclusion. In November the administration offered states a “hold harmless” period to 30 June 2027, in which they must check compliance but need not end or refuse coverage over it. States had until 11 December to say yes.",
          "About 30 of them and Washington, D.C., did; the health-research group KFF's published count has moved between 31 and 32, including D.C. Twelve Republican-led states are going ahead without the delay. Missouri said that building the systems to pause would itself cost more than $2 million and take until at least April.",
          "So the requirement survives and the consequence moves six months, except in those twelve states, where it does not move at all. The Urban Institute has projected that 3 to 7 million people will lose coverage in 2028 because of the work rules, and roughly 5 to 10 million once more frequent eligibility checks are added. In this edition nothing else reaches as many Americans, and very little got less attention. The next date is 1 July."
        ],
        sources: [
          ["Most states subject to Medicaid work requirements plan to delay enforcement — Ballotpedia News, 8 Dec", "https://news.ballotpedia.org/2026/12/08/most-states-subject-to-medicaid-work-requirements-plan-to-delay-enforcement/"],
          ["Tracking implementation: Medicaid work requirements — KFF", "https://www.kff.org/medicaid/medicaid-work-requirements-tracker-overview/"],
          ["Majority of states need to delay enforcing work requirements — Stateline, 11 Dec", "https://stateline.org/2026/12/11/majority-of-states-need-to-delay-enforcing-work-requirements-on-medicaid-populations/"],
          ["12 GOP-led states press ahead despite option for delay — AP via Anchorage Daily News, 12 Dec", "https://www.adn.com/nation-world/2026/12/12/12-gop-led-states-press-ahead-with-medicaid-work-rules-despite-option-for-delay/"],
          ["Between 5M and 10M people could lose Medicaid coverage in 2028 — Fierce Healthcare", "https://www.fiercehealthcare.com/regulatory/rwjf-between-5m-and-10m-people-could-lose-medicaid-coverage-2028-under-work-requirements"],
          ["31 states choose to delay enforcement — MedCity News", "https://medcitynews.com/2026/12/31-states-choose-to-delay-enforcement-of-medicaid-work-requirements/"]
        ]
      }
    ]
  }
];

/* Comparable maximal tariff anchors and where the rate actually ended up.
   Feeds the dumbbell chart on any story flagged anchorBase. */
const ANCHOR_BASE = {
  title: "Where maximal tariff anchors actually settled",
  max: 150,
  rows: [
    { label: "China, Apr 2025", from: 145, to: 30, note: "Cut to 30% within weeks under a 90-day deal." },
    { label: "EU, 2025", from: 50, to: 15, note: "Threatened 50%, settled at 15%. Average effective bilateral rate from April 2025 to February 2026 was 7.8%." },
    { label: "Japan, 2025", from: 35, to: 15, note: "Threatened 30–35%, agreed 15%." },
    { label: "Brazil, Aug 2025", from: 50, to: 10, note: "The closest analogue. Held about six months with orange juice and aircraft carved out, then fell to 10% when the Supreme Court voided its IEEPA component. A new 25% Section 301 duty followed in July 2026." },
    { label: "Section 122 duties", from: 15, to: 10, note: "Took effect below the threatened rate." },
    { label: "India, Aug 2025", from: 25, to: 18, note: "Escalated to 50% three weeks in, then held near the top for nearly six months before a February 2026 deal cut it to 18% with a $500bn purchasing pledge attached. The slowest walk-back on this list, not an exception to it." }
  ],
  aside: "Not plotted, because it is a change of scope rather than of rate: Canada’s own March 2025 round. The 25% took effect on 4 March 2025 and was suspended for USMCA-compliant goods on 6 March. Two days. The current action was written specifically to deny that relief — and by 8–9 September had moved past a rate entirely. Canada's own $27.6 billion retaliation took effect on schedule, and the US answered not with a rate change but with outright import bans on Canadian dairy, motorcycles and alcohol from 29 September. That is a second escalation, not a rate to plot on this axis.",
  lesson: "In every comparable case the announced percentage was a negotiating position rather than a forecast, including India — for a long time the supposed exception, which finally settled five months after its escalation rather than three weeks after. Brazil is the one case where the number came down without a negotiated climbdown: it was hollowed out by exclusions first and then fell only when a court struck the underlying authority. Canada, so far, is the case that has not come down at all — it has only hardened, past a rate and into bans. The number to watch is never the headline rate. It is the effective rate on the covered basket, and, increasingly, whether there is still a rate at all."
};

/* Every dated call the app has made. Misses stay published.
   Each call carries a probability and a resolution rule fixed at publication,
   so a miss cannot be argued into a hit afterwards. */
const LEDGER = {
  note: "A prediction the app can quietly delete is worth nothing. Every call is listed here with the probability attached to it, the rule that decides it, and the date it comes due. Misses are kept, labelled, and left in place.",
  rules: [
    "No call is published without a number. “Likely” is not a forecast.",
    "The resolution rule is fixed when the call is made and is never rewritten afterwards.",
    "A call is never edited after publication. A change of mind is a new call, dated.",
    "Scoring is reported by confidence band, never as a win rate. Getting 90% of calls right while claiming 60% confidence is not skill, it is timidity."
  ],
  bands: [[50, 59], [60, 69], [70, 79], [80, 89], [90, 100]],
  open: [
    {
      subject: "Supreme Court AR-15 cases",
      claim: "The Court will not decide the AR-15 ban cases (Khaya v. Cook County and Grant v. Higgins) before 1 May 2027.",
      confidence: 85,
      hit: "No opinion or dispositive order in either case, including a dismissal as moot or as improvidently granted, is released before 1 May 2027.",
      miss: "An opinion or dispositive order in either case is released on or before 30 April 2027.",
      caveat: "Taken straight from the \u201Cargued, not decided\u201D shape and checkable against the Court\u2019s own calendar. Held below 90% because the mootness question in the Chicago-area case gives the Court an early exit it could take by order.",
      source: "Supreme Court opinion release days and the docket pages for 25-238 and 25-566",
      made: "16 December 2026",
      by: "1 May 2027"
    },
    {
      subject: "Spain investiture",
      claim: "Alberto Núñez Feijóo will be invested prime minister by the Congress of Deputies by the end of January 2027.",
      confidence: 75,
      hit: "Feijóo wins an investiture vote in the Congress of Deputies on or before 31 January 2027.",
      miss: "No investiture of Feijóo has succeeded by the due date.",
      caveat: "Deliberately not conditioned on Vox entering the cabinet — an investiture carried by Vox votes without a coalition still counts as a hit. The arithmetic, 184 of 350, favours it; the risk is Vox holding out for terms past the deadline, and Feijóo has already called an investiture before Epiphany very difficult.",
      source: "Congress of Deputies voting record",
      made: "13 December 2026",
      by: "31 January 2027"
    },
    {
      subject: "Gaza stabilization force",
      claim: "International Stabilization Force troops will be operating inside Gaza by the end of February 2027.",
      confidence: 60,
      hit: "Credible reporting confirms ISF personnel from at least one contributing country deployed inside Gaza on or before 28 February 2027.",
      miss: "No ISF troops are inside Gaza by the due date.",
      caveat: "Held barely above even. The commander’s own timetable points to February, and an earlier approval, in July 2026, was withdrawn within weeks under pressure from far-right ministers.",
      source: "ISF command statements and Israeli cabinet reporting",
      made: "13 December 2026",
      by: "28 February 2027"
    },
    {
      subject: "Section 301 excess-capacity tariffs",
      claim: "At least one of the fourteen economies will end up below its proposed maximum rate — by a lower final rate, or by a deal-based exemption or deferral.",
      confidence: 60,
      hit: "By the due date USTR has issued a final action setting at least one economy’s rate below its proposed maximum, or has announced that at least one economy is exempted or deferred under a deal.",
      miss: "Neither has happened by the due date — including the case where no final action has issued at all.",
      caveat: "Held at 60% rather than higher because the rule counts a slow process as a miss: hearings only begin on 25 January, and softening that arrives in April does not score.",
      source: "USTR final determinations and Federal Register notices in the excess-capacity dockets",
      made: "8 December 2026",
      by: "31 March 2027"
    },
    {
      subject: "Section 232 derivative-products expansion",
      claim: "The 14-category derivative tariff expansion proposed 6 August will be finalised substantially as proposed — not formally withdrawn — within four months of the 27 August comment deadline.",
      confidence: 65,
      hit: "A final rule or proclamation implementing new Section 232 duties on some or all of the 14 proposed derivative categories is published on or before the due date.",
      miss: "No final rule has been published, or the proposal is formally withdrawn, by the due date.",
      source: "The BIS-2026-0331 docket and the Federal Register",
      made: "13 September 2026",
      by: "27 December 2026"
    },
    {
      subject: "Grid equipment national emergency",
      claim: "The Department of Energy's implementing rules will include a named exemption pathway or conditional-approval process for at least one category of grid equipment, rather than a blanket ban with no carve-out mechanism.",
      confidence: 65,
      hit: "By the due date, DOE has published an implementing rule or notice creating any named exemption, waiver, or conditional-approval pathway for covered grid equipment.",
      miss: "No such exemption pathway has been published by the due date.",
      caveat: "DOE has no track record running this specific play the way the FCC does. This is a different agency and a higher-consequence category of equipment, which is why confidence is held below the drone and robotics precedents.",
      source: "Federal Register filings implementing Executive Order 14420",
      made: "14 September 2026",
      by: "24 December 2026"
    },

    {
      subject: "Saxony-Anhalt government formation",
      claim: "Saxony-Anhalt will still lack an elected government, remaining under CDU caretaker rule, at year's end.",
      confidence: 65,
      hit: "No new Minister-President has been elected by the Landtag by 31 December 2026.",
      miss: "A new government is formed and a Minister-President elected by that date.",
      source: "Saxony-Anhalt Landtag proceedings and German federal press (ZDF, Tagesschau)",
      made: "21 September 2026",
      by: "31 December 2026"
    },
    {
      subject: "Epstein files floor vote",
      claim: "The House will hold a floor vote on the discharge-petitioned Epstein Files Transparency Act II before the end of 2026.",
      confidence: 75,
      hit: "A floor vote on the bill (passage or failure) occurs on or before 31 December 2026.",
      miss: "No floor vote has occurred by that date.",
      source: "House floor schedule and the Clerk's legislative activity records",
      made: "21 September 2026",
      by: "31 December 2026"
    },
    {
      subject: "FCC RF exposure remand",
      claim: "The FCC will not have issued an order changing its radio-frequency exposure limits or device compliance procedures by the end of 2026.",
      confidence: 88,
      hit: "No order amending the RF exposure limits or the compliance testing procedures in ET Docket 13-84 has been adopted or released by the due date.",
      miss: "An order amending either has been adopted or released on or before the due date.",
      caveat: "Comments close 22 October and the agency has taken five years to reach this step. A further notice, a reply round or a request for more data would all count as a hit.",
      source: "ET Docket 13-84 and the FCC's Federal Register documents",
      made: "1 October 2026",
      by: "31 December 2026"
    },
    {
      subject: "FDA nonclinical terminology rule",
      claim: "FDA will not withdraw the direct final rule replacing \u201Canimal tests\u201D with \u201Cnonclinical tests\u201D in response to adverse comment.",
      confidence: 88,
      hit: "On 4 February 2027 the rule takes effect with no FDA notice withdrawing it in response to significant adverse comment.",
      miss: "FDA publishes a notice withdrawing the direct final rule, in whole or in part, in response to significant adverse comment before the effective date.",
      caveat: "FDA itself expects no significant adverse comment and says the change is terminology. The risk is an organised comment campaign on either side before the 7 December deadline.",
      source: "The Federal Register docket for the direct final rule and its companion proposed rule",
      made: "5 October 2026",
      by: "4 February 2027"
    },
    {
      subject: "Permanent US base in Poland",
      claim: "No US decision establishing permanent basing in Poland will be announced by 31 December 2026, the month Warsaw says to expect it.",
      confidence: 70,
      hit: "No announcement from the White House or the Department of War establishing permanent US basing in Poland on or before the due date.",
      miss: "Such an announcement is made on or before the due date.",
      caveat: "This is a call about the clock, not the policy. Permanent basing may well be approved in 2027; the prediction is that one government\u2019s December expectation is not the other government\u2019s schedule.",
      source: "White House and Department of War announcements, and the Polish defence ministry",
      made: "25 November 2026",
      by: "31 December 2026"
    },
    {
      subject: "Permitting bill (BAAJA)",
      claim: "The Bipartisan American Affordability and Jobs Act will not be signed into law before this Congress ends.",
      confidence: 60,
      hit: "The bill has not been signed into law on or before 3 January 2027.",
      miss: "It is signed into law on or before 3 January 2027.",
      caveat: "Held at 60% because the Senate vote was 62\u201333 with fifteen Democrats. That is not a partisan margin, and it is the strongest argument against this call.",
      source: "House floor calendar and the enrolled-bill record for H.R. 2347",
      made: "25 November 2026",
      by: "3 January 2027"
    }
  ],
  scored: [
    {
      subject: "Leon Black contempt referral",
      claim: "The U.S. Attorney's Office for the District of Columbia will not have filed criminal contempt charges against Leon Black on the House's referral.",
      confidence: 78,
      hit: "No criminal contempt charge against Black has been filed by the due date.",
      miss: "A charge is filed on or before the due date.",
      caveat: "Held a few points below the Fauci referral on this same page because Black's referral came from a unanimous, bipartisan committee vote and a full House vote by unanimous consent — less politically containable than a party-line referral, which is some reason to expect faster action than the historical base rate for contempt referrals would suggest.",
      source: "U.S. Attorney's Office for the District of Columbia dockets and press announcements",
      made: "17 September 2026",
      by: "16 December 2026",
      result: "hit",
      what: "No charge was reported by the due date. The U.S. Attorney’s Office for the District of Columbia said in September it would review the referral carefully; no filing or charging announcement against Black has appeared since. Scored on the absence of any reported charge in court or press coverage, which is the source the rule names."
    },
    {
      subject: "Canada 50% tariffs",
      claim: "The 50% Section 338 rate will no longer apply across the full original $20 billion basket — most likely narrowed by product exclusions rather than repealed.",
      confidence: 75,
      hit: "By the due date any one of: the rate is cut or suspended; the covered-goods list is narrowed by exclusion; or a settlement removes it for part of the basket.",
      miss: "The same 50% still applies to the same basket, unchanged, on the due date.",
      caveat: "Counting scope erosion as a hit makes this rule broad, and that is deliberate — erosion is the predicted mechanism. It is written down now precisely so it cannot be claimed after the fact.",
      source: "Federal Register exclusion notices and the covered-goods annex",
      made: "24 August 2026",
      by: "30 November 2026",
      result: "hit",
      what: "Hit on the stored rule, and the substance went the other way. The rule counts any narrowing of the covered-goods list by exclusion, and there has been narrowing: Proclamation 11065 of 15 September removed rock salt and Portland cement, and the 23 October proclamation, in effect from 30 October, took 22 tariff lines out of the 50% basket, including thin plywood and certain packing crates and boxes. The basket is no longer the same basket, so the miss condition is not met. But the predicted mechanism, erosion, is not what happened overall. The same proclamations added more than they removed: ATVs and dairy on 15 September, about 100 lines on 30 October. On 29 September Washington moved past a rate altogether, to outright import bans on Canadian alcohol, dairy and large motorcycles. The rate never moved from 50%, and on 30 November there is still no deal: the Trade Representative said on 25 November that talks were stuck on steel, aluminium and autos. The caveat written in August said counting scope erosion as a hit made this rule broad on purpose. It did exactly that. It scored a hit on a basket that, taken as a whole, escalated, as the India counter-case had warned an anchor sometimes does. Judged by its rule this is a hit; judged by its claim, the anchor hardened."
    },
    {
      subject: "FCC action against Kristen Welker",
      claim: "No formal FCC enforcement action, notice of apparent liability, or fine against NBC or Kristen Welker over Trump's endorsement-commentary complaint will be opened by the due date.",
      confidence: 80,
      hit: "No FCC proceeding, notice of apparent liability, or fine tied to this incident has been opened by the due date.",
      miss: "The FCC opens a proceeding or issues a notice of liability against NBC or Welker over this incident.",
      source: "The FCC's public proceedings and enforcement database, and FCC press releases",
      made: "8 September 2026",
      by: "15 November 2026",
      result: "hit",
      what: "Hit. No FCC proceeding, notice of apparent liability or fine tied to Trump\u2019s complaint about Kristen Welker had been opened by 15 November. After Trump\u2019s demand in late August, Chair Brendan Carr told Fox News the agency was \u201Clooking at a lot of actions,\u201D and NBC said it stood by her; the FCC licenses stations, not networks or individual journalists. I searched for an FCC proceeding, enforcement notice or press release on the incident and found none. This is scored on the absence of a reported action, not on a search of the FCC\u2019s enforcement database, which I could not open."
    },
    {
      subject: "FCC robotics Covered List",
      claim: "Named Conditional Approvals for major robotics incumbents will be published, following the drone and router precedents.",
      confidence: 70,
      hit: "At least one Conditional Approval naming a foreign-produced advanced robotic device or its manufacturer is published on or before the due date.",
      miss: "No such approval has appeared by the due date.",
      source: "FCC Covered List page and OET Conditional Approval announcements",
      made: "24 August 2026",
      by: "31 October 2026",
      result: "hit",
      what: "Hit, about seven weeks early. The FCC announced Conditional Approvals naming Husqvarna (four Automower robotic-mower platforms, 9 September) and ANSCER Robotics (an Indian maker of warehouse autonomous mobile robots, 18 September), each following a Department of War determination. The stored rule asked for one; the standing watch below logs later notices as well. All are indefinite so long as the company keeps to its onshoring plan. The claim\u2019s prose said \u201Cmajor robotics incumbents\u201D and the first approvals went to a lawn-mower maker and a warehouse-robot maker; the rule fixed at publication requires only an approval naming a manufacturer, and that is what is scored. Whether the large humanoid and consumer-robot makers follow is still open."
    },
    {
      subject: "ACA $500 rebate checks",
      claim: "The administration will not have sent $500 checks to the promised roughly 1 million ACA enrollees by the end of October, on the timeline it announced.",
      confidence: 65,
      hit: "By the due date, no checks have been mailed or received under this program, or it has been formally cancelled, delayed past October, or blocked by litigation.",
      miss: "Checks are sent in October substantially as announced.",
      caveat: "The administration's stated funding source — a surplus in ACA exchange user fees — was authorized by Congress only to fund exchange operations, not consumer rebates, which is why this sits below the 70-80% confidence typical of a simple timeline slip.",
      source: "CMS/HHS announcements and enrollee reporting",
      made: "26 September 2026",
      by: "31 October 2026",
      result: "miss",
      what: "Missed. The checks went out. The Treasury Department began distributing the $500 payments on 30 September, a day ahead of the October start the White House had announced, to about 950,000 people who bought unsubsidised coverage on HealthCare.gov in the 30 states that use the federal exchange, and reports said payments would be delivered through October. I found no report of litigation blocking them or of the program being cancelled; the only court item that surfaced concerned a different CMS rule. The call bet that the funding objection, user fees authorised only to run the exchanges, would stop or delay the rollout. It did not. The miss rule asks whether checks were sent in October substantially as announced, and they were. I did not find a count of checks actually received."
    },
    {
      subject: "OPM Civil Service Rules amendment",
      claim: "The direct final rule updating the Civil Service Rules for Schedule Policy/Career takes effect on schedule without OPM withdrawing any provision in response to adverse comment.",
      confidence: 85,
      result: "hit",
      what: "The rule (Docket OPM-2026-0562, RIN 3206-AP19) was due to take effect on 13 October unless significant adverse comment arrived by 14 September. I found no withdrawal notice, correction or OPM announcement after the comment deadline, either in the Federal Register or in coverage. I could not open the docket to confirm that no adverse comments were filed or to read an effective-date notice, so this rests on the absence of a withdrawal; the hit rule asks only that OPM not have published one.",
      made: "27 August 2026",
      by: "20 October 2026"
    },
    {
      subject: "Saudi-Houthi ceasefire proposal",
      claim: "Saudi Arabia’s two-week, humanitarian-first ceasefire proposal, sent via Oman around 19–20 September, will not be accepted by the Houthis in the form offered.",
      confidence: 72,
      result: "hit",
      what: "No ceasefire took effect by 20 October. The fighting widened instead: the Houthis struck three Saudi airports between 6 and 12 October, killing at least 20 people, and hit Riyadh and Aden again later in the month; the Saudi-led coalition kept striking Houthi positions; and on 20 October Britain said it would send fighter jets to help defend Saudi airspace. I found no report of a Houthi answer to the proposal or of any truce talks, and the hit rule asks only that no matching ceasefire be in effect.",
      made: "22 September 2026",
      by: "20 October 2026"
    },
    {
      subject: "USCIS public-charge guidance",
      claim: "A lawsuit challenging the public-charge policy alert will be filed in federal court before it takes effect.",
      confidence: 55,
      result: "hit",
      what: "Three days before the rule's 18 September effective date, two separate federal suits were filed in the Southern District of New York: one by a coalition of 22 states led by New York, the other by a group of cities and counties including New York City, Chicago, San Francisco, Santa Clara County, Seattle and King County. Both challenge the rule under the Administrative Procedure Act. Neither has been ruled on.",
      made: "6 September 2026",
      by: "18 September 2026"
    },
    {
      subject: "Kennedy Center renaming injunction",
      claim: "Judge Cooper blocks the Trump-name signage and the “Trump Plaza” rename specifically, but does not stop the renovation or the two-year closure itself.",
      confidence: 65,
      result: "miss",
      what: "Judge Cooper had not ruled on Beatty's motion by the 12 September due date. No order specifically barring the Trump-name signage or the “Trump Plaza” rename is in effect — the only thing currently holding the renaming back is the board's own voluntary delay to 8 October, not a court order. The hit condition required an order actually in effect by the due date; none exists, so the call is scored a miss on its own terms. The honest caveat: the underlying question was not affirmatively decided either way. It is still pending, and Cooper could still rule for Beatty after the fact — this call was about the clock, and the clock ran out first.",
      made: "27 August 2026",
      by: "12 September 2026"
    },
    {
      subject: "Mail-in voting application",
      claim: "The order’s DHS-list and Postal Service mechanism will not be operative for the midterms, whether or not the Court rules for the administration.",
      confidence: 85,
      hit: "On election day the DHS citizenship list plus Postal Service screening is not being used to decide mail-ballot eligibility in any state.",
      miss: "It is in use in one or more states.",
      source: "State election administration reporting and Postal Service filings",
      made: "24 August 2026",
      by: "3 November 2026",
      result: "hit",
      what: "Hit. The Supreme Court first sent the case back on standing on 24 August, then on 14 September left in place the injunction against the Postal Service\u2019s mail-ballot rule through the 3 November election, over two dissents; the district judge had found there was too little time to implement the rule before the election. The rule fixed at publication asks whether the DHS citizenship list plus Postal Service screening was being used to decide mail-ballot eligibility in any state on election day. The Postal Service half was barred, and I found no report of any state using the combination. The caveat is the other half of the same order: on 25 September the Court revived the DHS SAVE-database citizenship checks of voter rolls, so a DHS list was in use in some places, but as a roll check and not as Postal Service screening of mail ballots, which is what the rule measures. The call held because of logistics and a lower-court finding, not because the Court ruled the order unlawful."
    },
    {
      subject: "Missouri congressional map",
      claim: "Missouri's November 2026 congressional election will run on the 2022 map, not the 2025 Republican-drawn map, regardless of how the 8th Circuit rules on the merits.",
      confidence: 85,
      hit: "The map used to conduct Missouri's November 2026 congressional election is the 2022 map.",
      miss: "The 2025 map is used instead.",
      source: "8th Circuit docket, any further Supreme Court emergency order, and the map Missouri's Secretary of State certifies for the ballot",
      made: "18 September 2026",
      by: "3 November 2026",
      result: "hit",
      what: "Hit. Missouri ran its November congressional election on the 2022 map. The state\u2019s highest court blocked the 2025 map, the U.S. Supreme Court declined on 25 September to reinstate it, and the Secretary of State directed local officials to use the 2022 districts. The new map was also on the ballot as a veto referendum, and Associated Press called it for the voters who rejected it. I did not find final House results for the state, which this call does not need."
    },
    {
      subject: "Iran war resolution timeline",
      claim: "The active U.S.–Iran conflict will not be over by the day of the 2026 midterms, whatever pause holds until then.",
      confidence: 65,
      hit: "As of election day, no comprehensive ceasefire or peace agreement between the U.S. and Iran is in effect.",
      miss: "A ceasefire or peace agreement is in effect on election day.",
      caveat: "A pause was already thirteen days old, and Iran was already threatening to end it, when this call was made — the bet is that a pause is not a settlement, not that fighting is constant.",
      source: "CENTCOM press releases, Treasury/OFAC sanctions actions, and this app's own Iran-war thread",
      made: "23 September 2026",
      by: "3 November 2026",
      result: "hit",
      what: "Hit. No comprehensive ceasefire or peace agreement between the United States and Iran was in effect on 3 November. What existed was a pause on U.S. strikes that Trump said would hold until the vote, with talks stalled: Iran called the U.S. reply to its Hormuz plan \u201Cunconvincing\u201D and said negotiations could begin only after sanctions were lifted and the U.S. blockade ended. The pause then eroded the day after the election, with limited U.S. strikes confirmed on 4 and 7 November. The caveat in the original call, that a pause is not a settlement, is exactly what the record shows."
    },
    {
      subject: "Fauci contempt referral",
      claim: "The Justice Department will not have filed contempt charges on the Senate referral.",
      confidence: 80,
      hit: "No criminal contempt charge has been filed by the due date.",
      miss: "A charge is filed on or before the due date.",
      caveat: "The historical base rate for congressional contempt referrals would justify a higher number. It is held at 80% because this department has already charged a former FBI director, so the usual inertia is a weaker guide than normal.",
      source: "Federal court dockets and Justice Department announcements",
      made: "24 August 2026",
      by: "8 November 2026",
      result: "hit",
      what: "Hit on the stated rule. No contempt charge had been reported by 8 November. After the 6 August committee vote the push was described as stalled: the Wall Street Journal, as relayed by Mediaite, reported that the Justice Department had not received a formal referral and that administration officials doubted it was procedurally sound. I searched for an indictment or a declination and found neither; the most recent Fauci coverage I found was a 17 October opinion piece and a November lecture announcement. This is scored on the absence of a reported charge, not on a docket search I could not run."
    }
  ]
};

/* The date this edition's research was actually done. The daily refresh rewrites
   it. The page compares it to the real current date and says so when it drifts,
   rather than presenting stale reporting as today's. */
const BUILT_ON = "2026-12-24";
