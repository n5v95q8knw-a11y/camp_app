/* CAPM and PMP Trainer: PMI Guide to Business Analysis practice (added Dec 2026).
   Topics follow the sections of The PMI Guide to Business Analysis (2017) that the CAPM exam
   reference list marks: needs assessment and business case (4.1-4.6), stakeholder engagement (5),
   elicitation (6.2-6.3), analysis (7), traceability and monitoring (8), solution evaluation (9)
   and creative thinking (X3.1.1). The same sections are used for PMP scenarios.
   Written in our own words for practice (unofficial); no text from the book is copied.
   Correct option(s) first; the page shuffles them.
   Questions are appended to QBANK and PBANK, new terms to GLOSS, so older ids stay the same.
   Each item carries r: a pointer to the section and printed page of the book, shown under the answer.
   Load this file after practice-agile.js and before shared.js. */

(function(){
const BA="PMI Guide to Business Analysis (2017): ";
const CAPM=[
/* ---------- needs assessment, valuation, roadmap, business case (Ch. 4) ---------- */
{c:"ba",r:"Section 4.1.2.2 Competitive Analysis, p. 60",
 q:"Before defining a new product, a business analyst studies what rival companies offer and where they are strong or weak. Which technique is this?",
 o:["Competitive analysis","Benchmarking against best practice","Root cause analysis","Job analysis"],
 e:["Correct. Competitive analysis looks outward at the market and at rivals' strengths and weaknesses; it is part of market analysis.","Benchmarking compares your own practices or results with a standard or a best performer, not rivals' offers as a whole.","Root cause analysis looks for the reason behind a problem or variance.","Job analysis looks at the skills a role needs."],
 k:"Competitive analysis = rivals' strengths and weaknesses in the external market."},

{c:"ba",r:"Section 4.4.2.2 Cost-Benefit Analysis, p. 88",
 q:"When is a cost-benefit analysis usually done, and where do its results go?",
 o:["Before the project starts; the results support the business case","During closing; the results go into the final project report and lessons","During execution; the results go into the change log","After go-live; the results replace the benefits plan"],
 e:["Correct. It compares options' benefits with their costs before initiation, and the result shows in the business case why the chosen option is the most viable.","Closing is too late to choose an option.","The change log records changes, not option comparisons.","After go-live you compare actual with expected value; that is solution evaluation."],
 k:"Cost-benefit analysis is done early and feeds the business case."},

{c:"ba",r:"Section 4.4.2.4 Feature Injection, pp. 88-89",
 q:"What is the correct order of the steps in feature injection?",
 o:["Find the business value, add features that deliver it, then find examples","Add features, find examples of their use, then find the business value","Find examples, find the business value, then add matching features","Add features, find the business value, then find examples of use"],
 e:["Correct. Feature injection starts from the value wanted, adds only the features that deliver it, and uses examples to make them concrete.","Starting with features is the opposite of the idea.","Examples come last, to check and detail the features.","Value has to come first so that only useful features are added."],
 k:"Feature injection: value first, then features, then examples."},

{c:"ba",r:"Section 4.4.2.6 Real Options, p. 89",
 q:"What does the real options technique mainly help a product team decide?",
 o:["When to decide, waiting as long as it is still useful","Which option has the highest net present value","How the work should be split among team members","Which vendor offers the lowest price for the solution"],
 e:["Correct. Real options is about timing: keep options open and decide at the last useful moment, because options expire.","NPV is a valuation technique, not real options.","Work allocation is a team planning matter.","Vendor price is part of a vendor assessment."],
 k:"Real options answers WHEN to decide, not HOW."},

{c:"ba",r:"Section 4.4.2.7 Valuation Techniques, p. 90",
 q:"Which statement about valuation techniques is correct?",
 o:["A longer payback period usually means a riskier investment","A lower internal rate of return makes an option more attractive","A lower net present value makes an option more attractive","ROI is the cost of an option divided by its net benefits"],
 e:["Correct. The longer it takes to get the money back, the more can go wrong.","A higher IRR is better.","A higher NPV is better.","ROI is the other way round: net benefits divided by cost."],
 k:"NPV and IRR: higher is better. Payback: shorter is safer. ROI = net benefits ÷ cost."},

{c:"ba",r:"Section 4.4.2.7 Valuation Techniques (return on investment), p. 90",
 q:"A solution costs $200,000 and is expected to bring $260,000 in benefits. What is its return on investment (ROI)?",
 o:["30%","130%","23%","60%"],
 e:["Correct. Net benefits are 260,000 − 200,000 = 60,000, and 60,000 ÷ 200,000 = 0.30, or 30%.","130% is the benefit-to-cost ratio (1.3), not ROI.","23% divides net benefits by total benefits instead of cost.","60% would need net benefits of $120,000."],
 k:"ROI = (benefits − cost) ÷ cost."},

{c:"ba",r:"Section 4.4.2.8 Weighted Ranking, Table 4-8, p. 90",
 kd:"Calculation",
 q:"Criteria weights are 0.5 (value), 0.3 (cost) and 0.2 (risk). Option A is rated 3, 2, 1; option B is rated 2, 3, 3 (scale 0-3). Which option ranks higher?",
 o:["Option B, with a score of 2.5 against 2.3","Option A, with a score of 2.3 against 2.0","Option A, because it has the top rating for value","They tie, because both ratings add up to 6 or more"],
 e:["Correct. A: 0.5×3 + 0.3×2 + 0.2×1 = 2.3. B: 0.5×2 + 0.3×3 + 0.2×3 = 2.5.","Option B scores 2.5, not 2.0.","One high rating does not decide; each rating is multiplied by its weight.","Unweighted sums ignore the weights."],
 k:"Weighted ranking: multiply each rating by its weight and add up."},

{c:"prio",r:"Section 4.5 Facilitate Product Roadmap Development, p. 94",
 q:"A product roadmap will be shown to external customers. How should release dates appear on it?",
 o:["As ranges, such as a quarter, rather than exact days","As exact days, so customers can plan around them","Not at all, because roadmaps never contain dates of any kind","Only for releases that the team has already finished and shipped"],
 e:["Correct. Dates far ahead are uncertain, so ranges avoid promises the team may not keep.","Exact dates create commitments that are likely to slip.","Roadmaps usually show timelines.","A roadmap is about the future, not only finished work."],
 k:"Roadmaps for outsiders: use date ranges."},

{c:"prio",r:"Section 4.5.2 Tools and Techniques (feature model), p. 95; Section 8.2.2.1, p. 260",
 q:"Which model shows all the features of a solution arranged as a tree, from big features down to smaller ones?",
 o:["Feature model","Story map","Context diagram","Ecosystem map"],
 e:["Correct. A feature model arranges features in a hierarchy; it is one of the scope models.","A story map orders user stories by user activity and release.","A context diagram shows the solution's direct interfaces.","An ecosystem map shows systems and how they relate."],
 k:"Feature model = feature tree."},

{c:"ba",r:"Section 4.6 Assemble Business Case, pp. 97-99",
 q:"Which part of a business case describes how and when the expected benefits will be measured after delivery?",
 o:["The evaluation, linked to benefits realization","The situation statement describing the problem","The analysis of the current situation","The recommendation with ranked options"],
 e:["Correct. The evaluation part says how the benefits will be measured, which ties to the benefits realization plan.","The situation statement sets out the problem or opportunity.","The analysis looks at causes, needs and possible options.","The recommendation ranks the alternatives."],
 k:"Business case: problem, analysis, recommendation, evaluation."},

{c:"ba",r:"Section 4.6 Assemble Business Case, p. 98",
 q:"A new law forces the company to change how it stores customer data by next year. What is true about the business case?",
 o:["A full business case may not be needed; the mandate can lead to a charter","A full business case is always needed before any project of any kind can start","The project must wait until benefits are proven in a pilot","The business case should only be written after the project ends"],
 e:["Correct. Mandated work does not always need a full business case, because the organization must do it anyway.","Not every project needs a full business case.","A legal deadline does not wait for a pilot.","A business case is written before the investment decision."],
 k:"Mandates may skip a full business case."},

/* ---------- stakeholder engagement (Ch. 5) ---------- */
{c:"stk",r:"Section 5.2.2 Tools and Techniques (persona), pp. 117-118",
 q:"What is the difference between a persona and a stakeholder?",
 o:["A persona is invented and stands for a user group; a stakeholder is real","A persona is a real user; a stakeholder is an invented group","A persona is the sponsor's view of users; a stakeholder is the team's view","There is no difference; both words mean the same thing"],
 e:["Correct. A persona is a fictional character built to represent a class of users.","It is the other way round.","Neither term is about the sponsor's or team's view.","They are different: one is fictional, one is real."],
 k:"Persona = fictional user; stakeholder = real person."},

{c:"stk",r:"Section 5.2.2 Tools and Techniques (stakeholder matrix), pp. 119-120",
 q:"On a stakeholder matrix, a group has low influence but the solution affects it a lot. How should this group be treated?",
 o:["As a key source of requirements, perhaps via a respected representative","As a group to monitor only, because it has little influence over decisions","As champions to keep informed with open communication","As the group that needs the least effort from the team"],
 e:["Correct. People strongly affected by the solution know what they need; someone with influence may represent them.","Monitoring only fits low influence and low impact.","Champions are high-influence, low-impact stakeholders.","Ignoring them risks a solution that does not work for them."],
 k:"Low influence + high impact = critical source of requirements."},

{c:"stk",r:"Section 5.2.2 Tools and Techniques (RACI), p. 118",
 q:"On a RACI chart, which letter marks the person who gives the final approval for a deliverable?",
 o:["A","R","C","I"],
 e:["Correct. A is accountable: the person who signs off.","R is responsible: the person who does the work.","C is consulted: asked for input before the work is done.","I is informed: told about the result."],
 k:"RACI: A = final approval."},

{c:"stk",r:"Section 5.2.2.4 Stakeholder Maps (onion diagram), p. 121",
 q:"Which stakeholder map shows stakeholders in rings, from those closest to the solution in the middle to the wider organization and outside world?",
 o:["Onion diagram","Stakeholder matrix","Org chart","RACI chart"],
 e:["Correct. The onion diagram shows how close each stakeholder group is to the solution.","A stakeholder matrix plots influence against impact.","An org chart shows reporting lines.","A RACI chart shows roles in activities."],
 k:"Onion diagram = rings around the solution."},

{c:"est",r:"Section 5.4.2 Tools and Techniques (estimation: Delphi), pp. 132-133",
 q:"Experts give their estimates anonymously, see a summary, and estimate again until the numbers come close. What is this technique?",
 o:["Delphi","Affinity estimation","Rolling wave planning","Variance analysis"],
 e:["Correct. Delphi uses anonymous rounds to reach agreement without pressure from strong voices.","Affinity estimation groups items of similar size.","Rolling wave planning details near-term work and keeps later work high level.","Variance analysis compares actual results with a baseline."],
 k:"Delphi = anonymous rounds until agreement."},

{c:"acc",r:"Section 5.5.3.1 Readiness Assessment, p. 141",
 q:"What does a transition readiness assessment look at?",
 o:["Whether the organization is able and willing to change","Whether the solution passes all of its unit tests","Whether the project is still within its cost baseline","Whether every requirement is linked to a test case"],
 e:["Correct. It checks the organization's ability and interest to make the change; gaps it finds become risks.","Unit tests check the build, not the organization.","Cost status is a project control matter.","Test coverage is a traceability matter."],
 k:"Readiness assessment: able + willing to change; gaps = risks."},

{c:"acc",r:"Section 5.5.2 Tools and Techniques (user story) and 5.5.3.2 Transition Plan, pp. 140-141",
 q:"On an adaptive project, how are transition requirements, such as training and data migration, usually handled?",
 o:["Written as user stories and kept in the product backlog","Kept in a separate plan that only the operations team is allowed to see","Left out until the last iteration is finished","Handled by the vendor without any team involvement"],
 e:["Correct. Transition needs can be written as stories and prioritized with the rest of the work.","Hiding them separately makes them easy to forget.","Leaving them to the end risks a failed handover.","The team still owns the transition requirements."],
 k:"Adaptive: transition requirements are backlog items too."},

/* ---------- elicitation (Ch. 6) ---------- */
{c:"elic",r:"Section 6.2.3.1 Elicitation Preparation Materials, p. 163",
 q:"Before a requirements workshop, the business analyst sends participants an agenda, ground rules and a draft model. What are these?",
 o:["Elicitation preparation materials","Confirmed elicitation results","Approved requirements baseline","Requirements traceability matrix"],
 e:["Correct. Preparation materials help the session meet its goals and use people's time well.","Results come out of the session, not before it.","Nothing has been approved yet.","A traceability matrix links requirements to their sources and deliverables."],
 k:"Prepare for elicitation: agenda, ground rules, models, sent in advance."},

{c:"elic",r:"Section 6.3.2.7 Observation, p. 168; Section 9.1.2.2, p. 283",
 q:"Interviews say a process works fine, yet results are poor. Which technique is most likely to show the workarounds people use without thinking about them?",
 o:["Observation of people doing their work","A questionnaire sent to all users","A focus group with managers","Document analysis of the written procedures"],
 e:["Correct. Watching people in their own workplace shows steps they no longer mention, though they may act differently when watched.","A questionnaire repeats what people think they do.","Managers may not know the workarounds.","Procedures show how work should be done, not how it is done."],
 k:"Observation reveals hidden workarounds."},

{c:"elic",r:"Section 6.3.2.2 Collaborative Games (speedboat), p. 166",
 q:"In a collaborative game, participants write on anchors attached to a drawn boat. What do the anchors stand for?",
 o:["Things about the current product that hold users back","Features that users would like added in the next release","Stakeholders who must approve the requirements","Risks that the project team has already closed"],
 e:["Correct. In the speedboat game the anchors are problems that slow the product down.","Wanted features are the focus of the product box game.","Approvers are not part of the game.","Closed risks are not collected this way."],
 k:"Speedboat: anchors = product problems."},

{c:"elic",r:"Section 6.3.2.2 Collaborative Games (product box), p. 166",
 q:"Teams decorate a plain box as if they were selling the product in a shop. What is this game used to find out?",
 o:["Which features matter most to customers","How data moves between the connected systems","Who approves each deliverable","How long each feature will take"],
 e:["Correct. The product box game makes people pick the features worth putting on the box.","Data movement is shown by a data flow diagram.","Approvals are shown by a RACI chart.","Effort is found by estimation."],
 k:"Product box: what sells the product."},

/* ---------- analysis and models (Ch. 7) ---------- */
{c:"req",r:"Section 7.2.2.1 Context Diagram, p. 186; 7.2.2.5 Ecosystem Map, p. 190",
 q:"How does a context diagram differ from an ecosystem map?",
 o:["A context diagram shows only direct interfaces; an ecosystem map shows all related systems","A context diagram shows all related systems; an ecosystem map shows only direct links","A context diagram shows data fields in detail; an ecosystem map shows all screen layouts","A context diagram shows people only; an ecosystem map shows money flows"],
 e:["Correct. The context diagram is about the solution's direct system and human interfaces; the ecosystem map shows the wider set of systems and how they connect.","It is the other way round.","Fields belong in a data dictionary or interface table; screens in wireframes.","Neither model is limited to people or money."],
 k:"Context = direct interfaces; ecosystem = the wider system landscape."},

{c:"req",r:"Section 7.2.2.17 System Interface Table, p. 205",
 q:"The team needs to record the fields, frequency, volume and validation rules for data sent to one external system. Which model fits?",
 o:["A system interface table","A use case diagram","An organizational chart","A goal and objectives model"],
 e:["Correct. A system interface table covers one interface in detail and is usually made after the ecosystem map and context diagram.","A use case diagram shows in-scope use cases.","An org chart shows reporting lines.","A goal model links objectives to features."],
 k:"One interface, full detail = system interface table."},

{c:"req",r:"Section 7.2.2.15 State Table and State Diagram, p. 203",
 q:"An order can be new, paid, shipped or cancelled, and only some changes between these are allowed. Which model shows this best?",
 o:["A state diagram","An entity relationship diagram","A report table","A feature model"],
 e:["Correct. State tables and diagrams show an object's valid states and the allowed moves between them.","An ERD shows data objects and their relationships.","A report table describes one report.","A feature model shows features in a tree."],
 k:"States and allowed transitions = state table/diagram."},

{c:"req",r:"Section 7.2.2.4 Decision Tree and Decision Table, p. 189",
 q:"A discount depends on several conditions, such as customer type, order size and season, in many combinations. Which kind of model helps most?",
 o:["A decision table or tree","A swimlane process flow","A system context diagram","A stakeholder onion diagram"],
 e:["Correct. These rule models show each combination of conditions and the outcome it leads to.","A process flow shows steps, not rule combinations.","A context diagram shows interfaces.","An onion diagram shows stakeholders."],
 k:"Many conditions → decision table/tree."},

{c:"req",r:"Section 7.3.2 Tools and Techniques (use case), p. 214",
 q:"Besides the normal flow, what does a written use case usually include?",
 o:["Alternative flows and exception flows","A cost estimate for each step","The names of the developers who build it","The release date of each feature"],
 e:["Correct. A use case describes the main path to the goal plus other paths and error cases, with preconditions and postconditions.","Costs are not part of a use case.","Developer names are not part of it.","Release dates belong to a roadmap or release plan."],
 k:"Use case = normal flow + alternatives + exceptions."},

{c:"req",r:"Section 7.3.2.7 Story Slicing, p. 214",
 q:"A user story is too big for one iteration. What is the best way to split it?",
 o:["Into thin slices that each deliver value, such as one user type","Into technical layers: the database first, then the logic, then the screens","Into analysis, design and testing tasks for different people","Into one story per developer so that everyone stays busy"],
 e:["Correct. Story slicing splits by interface, persona, functionality, data or rules, and each slice is prioritized by value.","Layer splits deliver nothing usable until all layers are done.","Phase splits are tasks, not stories.","Splitting by people does not keep value in each piece."],
 k:"Slice stories so that each slice has value."},

{c:"acc",r:"Section 7.5 Verify Requirements, p. 221; 7.6 Validate Requirements, p. 225",
 q:"What is the difference between verifying and validating requirements?",
 o:["Verifying checks requirements are well written; validating checks they meet business goals","Verifying checks they meet business goals; validating checks that they are well written","Verifying is done only by the customer; validating is done only by the testers on the team","There is no difference; both terms mean approval by the sponsor"],
 e:["Correct. Verification is about quality (clear, testable, consistent); validation is about fit to goals and objectives.","It is the other way round.","Who does them is not the difference.","They are different checks, and both come before approval."],
 k:"Verify = quality; validate = right for the business."},

{c:"acc",r:"Section 7.5.2.2 Peer Reviews, p. 224",
 q:"Which kind of peer review is the most formal, using defined roles and a checklist?",
 o:["Inspection","Peer desk check","Walkthrough","Informal chat"],
 e:["Correct. An inspection is the most formal review.","A desk check by one colleague is the least formal.","In a walkthrough the author leads others through the work; it is less formal than an inspection.","A chat is not a structured review."],
 k:"Formality: desk check < walkthrough < inspection."},

{c:"prio",r:"Section 4.3.2.9 Purpose Alignment Model, p. 81; Section 7.7.2.5, p. 234",
 q:"In the purpose alignment model, a feature is mission critical but does not set the company apart from rivals. Which category is it, and what does that suggest?",
 o:["Parity: do it as well as others, without over-investing","Differentiating: invest heavily to stay ahead","Partner: find another company to provide it","Who cares: drop it or spend as little on it as you possibly can"],
 e:["Correct. Parity features must work but do not win customers, so match the market.","Differentiating features are both critical and set you apart.","Partner features set you apart but are not critical.","Who cares features are neither critical nor differentiating."],
 k:"Purpose alignment: differentiating, parity, partner, who cares."},

{c:"prio",r:"Section 7.7.2.5 Prioritization Schemes (buy a feature), pp. 234-235",
 q:"Stakeholders get play money and spend it on the features they want most. Which prioritization scheme is this?",
 o:["Buy a feature","MoSCoW sorting","Timeboxing","Delphi rounds"],
 e:["Correct. Buy a feature makes people choose, because the money runs out.","MoSCoW sorts items into must, should, could and won't.","Timeboxing limits work to a fixed time.","Delphi builds consensus with anonymous rounds."],
 k:"Buy a feature = spend pretend money."},

{c:"req",r:"Section 7.7.2 Tools and Techniques (traceability matrix), p. 236; Section 8.2.2.5, p. 261",
 q:"While tracing requirements, the business analyst finds one that cannot be linked to any business objective. What does this most likely mean?",
 o:["It may be out of scope and should be questioned","It is the most important requirement in the list","It must be built first to reduce risk","It can be approved without any discussion"],
 e:["Correct. A requirement that serves no objective may be gold plating or out of scope.","No link to objectives means its value is unclear.","Building it first would spend effort on something unproven.","It needs discussion, not automatic approval."],
 k:"No trace to an objective → likely out of scope."},

/* ---------- traceability and monitoring (Ch. 8) ---------- */
{c:"chg",r:"Section 8.3.2.6 Force Field Analysis, p. 266",
 q:"A team lists forces for a change on one side and forces against it on the other, gives each a weight and adds them up. What is this technique?",
 o:["Force field analysis","SWOT analysis of options","Change impact analysis","Pareto (80/20) analysis"],
 e:["Correct. Force field analysis shows whether there is enough support to pursue a change.","SWOT looks at strengths, weaknesses, opportunities and threats.","Impact analysis looks at what a change will affect.","Pareto finds the few causes behind most problems."],
 k:"Force field = weighted forces for and against a change."},

{c:"chg",r:"Section 8.4.2.4 Impact Analysis, p. 273",
 q:"A stakeholder asks to change an approved requirement. What should the business analyst do before the change is decided?",
 o:["Run an impact analysis on risks, work, schedule and cost","Make the change at once to keep the stakeholder happy and engaged","Reject it, because approved requirements cannot change","Wait until after release to look at the request"],
 e:["Correct. Impact analysis shows what the change affects so that decision makers can choose well.","Changing without analysis risks scope creep.","Approved requirements can change through the proper process.","Waiting can make the change more costly."],
 k:"Change request → impact analysis → decision."},

{c:"chg",r:"Section 8.4.2.1 Backlog Management, p. 273",
 q:"On an adaptive project, how is a new requirement from a stakeholder usually handled?",
 o:["Added to the backlog and ranked with the other items","Built in the current iteration straight away","Sent to a change control board for approval","Saved in a separate list until the next project or phase begins"],
 e:["Correct. In adaptive work, backlog management is the way changes are handled.","Changing the current iteration disrupts the team's commitment.","A change control board is typical of predictive projects.","Good ideas do not need to wait for a new project."],
 k:"Adaptive change control = backlog management."},

/* ---------- solution evaluation (Ch. 9) ---------- */
{c:"acc",r:"Section 9.1.2.3 Product Portfolio Matrix, pp. 283-284",
 q:"On a product portfolio (growth-share) matrix, a product holds a large share of a market that is barely growing. How is it usually seen?",
 o:["As a dependable source of income","As the product with the most growth potential","As a product to drop at once","As a product that has no market share"],
 e:["Correct. High share in a slow market brings steady income.","Growth potential is in growing markets.","A steady earner is not dropped without reason.","Its market share is high."],
 k:"High share + low growth = steady income."},

{c:"acc",r:"Section 9.4.3.1 Release Decision, p. 298",
 q:"Which decisions can come out of obtaining solution acceptance for release?",
 o:["Release fully, release partly, delay, or stop the release","Only release fully or cancel the whole project","Only release, because the acceptance tests have already passed","Only delay, until every defect has been fixed"],
 e:["Correct. The release decision can allow all or part of the solution, delay it, or prevent it.","Partial release and delay are also options.","Passing tests does not remove the need for a decision.","Some defects may be accepted for release."],
 k:"Release decision: full, partial, delay, prevent."},

{c:"ba",r:"Section X3.1.1 Creative Thinking, p. 368",
 q:"Which description best fits creative thinking as a business analysis skill?",
 o:["Exploring many different solutions within the constraints","Choosing the first workable solution to save time","Following the existing process exactly as written","Collecting requirements only from the project sponsor and nobody else"],
 e:["Correct. Creative thinking uses divergent thinking while still respecting constraints.","Stopping at the first idea limits the result.","Following the process exactly leaves no room for new ideas.","One source limits the ideas."],
 k:"Creative thinking = divergent thinking within constraints."}
];

const PMP=[
{c:"x_fin",r:"Section 4.5 Facilitate Product Roadmap Development, p. 94",
 q:"A sales director wants the product roadmap to promise an exact release day to a major external customer. The team works in short iterations. What should the project manager do?",
 o:["Share a date range and explain that scope may change as the team learns","Promise the exact day and add overtime later if it is needed","Remove all dates from the roadmap to avoid the problem","Let the sales director pick the date without asking the delivery team first"],
 e:["Correct. Ranges keep the customer informed without a promise the team may break.","An exact promise far ahead is likely to be missed.","Customers still need a sense of timing.","Dates set without the team are not realistic."],
 k:"External roadmap: ranges, not exact days."},

{c:"x_fin",r:"Section 4.4.2.7 Valuation Techniques, p. 90",
 q:"Two options both have a positive NPV. Option A has a higher NPV but pays back in 4 years; option B pays back in 18 months. The CFO's main worry is an unstable market. What should the project manager point out?",
 o:["Option B returns the money sooner, which lowers the risk the CFO fears","Option A is always the right choice because its NPV is higher","Payback period does not matter when NPV is above zero","Neither option should be chosen until the market becomes stable again"],
 e:["Correct. A shorter payback means less exposure in an unstable market; the choice is the sponsor's, but the trade-off must be clear.","NPV is not the only criterion; risk matters too.","A longer payback means more risk.","Waiting may lose the opportunity; the data already supports a decision."],
 k:"Longer payback = more risk; show the trade-off."},

{c:"x_fin",r:"Section 4.6 Assemble Business Case (living document), p. 99",
 q:"Halfway through a project, the main supplier raises prices so that costs go up by 40%. What should the project manager do with the business case?",
 o:["Review it with the sponsor to confirm the project is still worth it","Leave it as it is, because it was approved at the start","Rewrite it so that the old figures still look correct","Stop the project at once without telling the sponsor or the steering group"],
 e:["Correct. The business case is a living document; a big cost change means checking that the investment is still justified.","An approved business case can become outdated.","Hiding the change would mislead decision makers.","The sponsor decides whether to continue."],
 k:"Business case: revisit when key assumptions change."},

{c:"x_stk",r:"Section 5.2.2 Tools and Techniques (stakeholder matrix), pp. 119-120",
 q:"Call center agents will use the new system all day, but they were not invited to the requirements workshops because they have little influence. What should the project manager do?",
 o:["Involve them directly or through a trusted representative","Keep them out, because only high-influence stakeholders matter","Send them the finished system and collect complaints later","Ask their manager to decide their requirements alone"],
 e:["Correct. People strongly affected by the solution are a key source of requirements.","Leaving out heavy users risks a solution that fails in use.","Late feedback is costly to act on.","A manager may not know how the work is really done."],
 k:"High impact, low influence: still a key source of requirements."},

{c:"x_plan",r:"Section 4.4.2.6 Real Options, p. 89",
 q:"The team is pushed to choose a database vendor now, but the database is not needed until the third release and the options are still changing. What does the real options idea suggest?",
 o:["Keep the options open and decide at the last moment that is still useful","Choose the vendor today so that the decision is out of the way for good","Let the cheapest vendor win so that the cost is fixed","Build support for every vendor so that no choice is needed"],
 e:["Correct. Real options delays a decision until the most information is available, but before the option expires.","Deciding too early locks in a choice with poor information.","Price alone ignores fit and risk.","Supporting every vendor wastes effort."],
 k:"Real options: decide as late as is useful."},

{c:"x_close",r:"Section 5.5.3.1 Readiness Assessment and 5.5.3.2 Transition Plan, p. 141",
 q:"A readiness assessment shows that the operations team does not yet have the skills to support the new system. What should the project manager do?",
 o:["Treat the gap as a risk and add training to the transition plan","Go live as planned and let operations learn on the job","Move support to the project team permanently","Delay the project until a new, fully trained operations team is hired"],
 e:["Correct. Gaps found in readiness become risks, and the transition plan holds the steps to close them.","Going live without support skills risks outages.","The project team leaves at the end; operations must own support.","Hiring a new team is extreme when training can close the gap."],
 k:"Readiness gaps → risks → actions in the transition plan."},

{c:"x_agile",r:"Section 8.3.2.3 Definition of Ready, p. 265",
 q:"The product owner wants the team to start a story that has no acceptance criteria and open questions about its rules. The team has an agreed definition of ready. What should happen?",
 o:["Refine the story with the product owner until it is ready","Start the story now and work out the details during coding","Reject the story and remove it from the product backlog","Ask the project sponsor to approve the story as it stands"],
 e:["Correct. The definition of ready is the team's agreement on what a story needs before work starts.","Starting unclear work leads to rework.","The story may be valuable; it just needs refinement.","The sponsor's approval does not make the story clear."],
 k:"Not ready → refine first."},

{c:"x_chg",r:"Section 8.4.2.2 Change Control Tools and 8.4.2.4 Impact Analysis, p. 273",
 q:"On a predictive project, a senior stakeholder asks the project manager to add a feature to the approved scope. What should the project manager do first?",
 o:["Log the change request and analyze its impact","Add the feature at once because the stakeholder is senior","Refuse the request because scope is already approved","Ask the team to build it quietly using reserve time"],
 e:["Correct. Impact analysis comes first, then the decision goes through change control.","Seniority does not skip change control.","Approved scope can change through the process.","Hidden work is scope creep."],
 k:"Predictive change: log → impact analysis → decision."},

{c:"x_chg",r:"Section 8.3.2.6 Force Field Analysis, p. 266",
 q:"A force field analysis shows that the forces against a proposed change clearly outweigh the forces for it, and the team cannot reduce them. What is the best course?",
 o:["Do not pursue the change for now and explain why to the stakeholders","Go ahead with the change and hope support grows later","Remove the negative forces from the chart","Ask a different team to repeat the analysis until the result turns positive"],
 e:["Correct. When opposing forces cannot be influenced enough, the change should be avoided.","Pushing a change without support usually fails.","Hiding facts does not change them.","Repeating until the answer changes is biased."],
 k:"Opposition too strong and cannot be influenced → avoid the change."},

{c:"x_close",r:"Section 9.1 Evaluate Solution Performance, pp. 280-285",
 q:"Six months after go-live, the solution delivers much less value than the business case expected. What should be done?",
 o:["Compare expected and actual value and find the root cause","Close the matter, because the project has already ended","Start a new project to replace the solution right away","Change the business case so that it matches the results"],
 e:["Correct. Evaluating solution performance compares actual with expected business value and looks for the reasons.","Value is the point of the investment; it is still worth checking.","Replacing it without knowing the cause may repeat the problem.","Changing the target hides the shortfall."],
 k:"Low value after go-live → compare, find root cause, recommend."},

{c:"x_close",r:"Section 9.3 Evaluate Acceptance Results and Address Defects, pp. 290-293",
 q:"Acceptance testing finds several defects shortly before release. Some are minor. What should the project manager do?",
 o:["Prioritize the defects and let stakeholders decide which block the release","Fix every defect, however small, before allowing any release of the solution at all","Release now and tell no one about the known defects","Ask the testers to quietly lower the acceptance criteria"],
 e:["Correct. Defects are prioritized by severity and impact; stakeholders decide which ones block the release.","Fixing every minor defect first may not be worth the delay.","Hiding defects breaks trust and can harm users.","Lowering criteria quietly hides the problem."],
 k:"Prioritize defects; stakeholders decide the release."},

{c:"x_close",r:"Section 9.4.3.1 Release Decision, p. 298",
 q:"Most of the solution is ready, but one module still has a serious problem. The business needs the rest urgently. What can the release decision be?",
 o:["Release the ready parts and hold back the faulty module","Release everything, because most of it is ready","Hold back everything until the module is fixed","Let the development team decide alone without the stakeholders"],
 e:["Correct. A release decision can allow a partial release.","Releasing a seriously faulty module can harm the business.","Holding back everything delays value the business needs.","Release decisions involve the stakeholders who accept the solution."],
 k:"Partial release is a valid decision."},

{c:"x_scope",r:"Section 8.2.2.5 Traceability Matrix, p. 261",
 q:"A stakeholder insists on a report that cannot be linked to any objective in the business case. What should the project manager do?",
 o:["Ask which objective it supports; if none, treat it as out of scope","Add it, because stakeholders know what they need","Build it in spare time without telling the sponsor","Remove the stakeholder from all future requirements sessions"],
 e:["Correct. Traceability shows whether a requirement adds value; one with no link is likely out of scope.","Adding it without a link to value invites gold plating.","Hidden work is scope creep.","Excluding the stakeholder harms engagement."],
 k:"No trace to an objective → question it."},

{c:"x_agile",r:"Section 7.7.2.5 Prioritization Schemes (WSJF), p. 235",
 kd:"Calculation",
 q:"Feature X: business value 8, time criticality 5, risk reduction 3, size 4. Feature Y: 5, 3, 2, size 2. Using weighted shortest job first (WSJF), which goes first?",
 o:["Feature Y, with WSJF 5 against 4","Feature X, with WSJF 4 against 5","Feature X, because its value score is higher","Feature Y, because it has the lowest risk"],
 e:["Correct. X: (8+5+3) ÷ 4 = 4. Y: (5+3+2) ÷ 2 = 5. The higher WSJF goes first.","X scores 4, which is lower than Y's 5.","WSJF divides by size; a high value alone does not decide.","Risk is only one part of the cost of delay."],
 k:"WSJF = (value + time criticality + risk reduction) ÷ size; highest first."},

{c:"x_stk",r:"Section 5.2.2 Tools and Techniques (persona), pp. 117-118",
 q:"The team designs for 'the average user', but the system serves new trainees and expert planners with very different needs. What would help?",
 o:["Create personas for each user group and design with them in mind","Ask the sponsor to describe the average user in much more detail","Design only for the expert planners, who use it most","Wait for complaints after release and then adjust"],
 e:["Correct. Personas make the needs of each user class visible to the team.","An average user hides real differences.","Ignoring trainees risks poor adoption.","Late fixes cost more."],
 k:"Different user groups → personas."},

{c:"x_scope",r:"Section 6.3.2.6 Interviews, p. 168; Section 9.1.2.2, p. 283",
 q:"In workshops, staff give safe answers in front of their managers, and real problems are not coming out. What should the project manager try?",
 o:["Hold private interviews where people can speak freely","Hold more workshops with the same group of people","Ask the managers to answer on behalf of their staff","Stop collecting requirements from the staff entirely"],
 e:["Correct. The privacy of a one-to-one interview can bring out issues people will not raise in a group.","More of the same group gets the same answers.","Managers may not see the problems staff face.","Staff are a key source of information."],
 k:"Group pressure → private interviews."},

{c:"x_vis",r:"Section 4.5.2.3 Product Visioning, p. 95",
 q:"Team members describe the product's purpose in very different ways and keep arguing about features. What would help most?",
 o:["A product visioning session to agree on a vision statement","A longer and more detailed list of requirements","A new software tool for tracking the requirements","A rule that only the sponsor may suggest new features from now on"],
 e:["Correct. Product visioning gives everyone a shared, high-level direction to judge features against.","More detail does not fix a missing shared purpose.","A tool does not create agreement.","Silencing the team loses ideas and buy-in."],
 k:"No shared purpose → product visioning."},

{c:"x_res",r:"Section 4.3.2.9 Purpose Alignment Model, p. 81",
 q:"Payroll is mission critical for a retailer but gives it no edge over rivals. Using the purpose alignment model, what is the sensible approach?",
 o:["Use a proven standard solution, as good as others' (parity)","Invest heavily in a unique payroll system so the company stands out","Stop running payroll in-house, because it adds no edge","Let each store build and run its own payroll tool"],
 e:["Correct. Parity features must work well, but over-investing in them adds no market value.","Heavy investment fits differentiating features.","Payroll is critical; it cannot be dropped.","Many local tools add cost and risk."],
 k:"Critical but not differentiating = parity."},

{c:"x_agile",r:"Section 7.3.2.7 Story Slicing, p. 214",
 q:"A story to 'let customers pay online' is too big for one iteration. Which split keeps value in each piece?",
 o:["First card payments for returning customers, then other payment types","First the database tables, then all the screens, then all the tests at the end","First all the design, then all the code","First the developer tasks, then the tester tasks"],
 e:["Correct. Each slice is a small, working piece that users can value.","Layer splits deliver nothing usable until the end.","Phase splits are tasks, not stories.","Role splits are tasks, not stories."],
 k:"Slice by value, not by layer or role."},

{c:"x_qual",r:"Section 7.5 Verify Requirements, p. 221; 7.6 Validate Requirements, p. 225",
 q:"Peer reviews confirm that the requirements are clear, consistent and testable. The sponsor has not yet confirmed that they meet the business objectives. What is still missing?",
 o:["Validation that they meet the business goals","Verification of the requirements' quality","A peer desk check by another analyst","A walkthrough of the requirements led by the author"],
 e:["Correct. The quality check (verification) is done; the fit to goals (validation) is not.","Verification is what the reviews already did.","A desk check is another quality review.","A walkthrough is also a quality review."],
 k:"Verified ≠ validated."},

{c:"x_close",r:"Section 5.5.2 Tools and Techniques (prioritization schemes), p. 140",
 q:"A company has 40 branches and cannot switch all of them to the new system at once. What is a good transition approach?",
 o:["Move the branches in priority order, in stages","Switch all 40 branches on the same weekend","Let each branch decide whether to switch","Run the old system forever alongside the new one"],
 e:["Correct. Prioritizing lets the transition happen in manageable segments.","A big-bang switch at that scale is high risk.","Leaving it to branches can leave the old system running for years.","Running two systems forever doubles the cost."],
 k:"Large transition → segments in priority order."},

{c:"x_scope",r:"Section 7.7.2.5 Prioritization Schemes (buy a feature, multivoting), pp. 234-235",
 q:"Many stakeholders argue that all their features are top priority. Which technique makes them face real trade-offs?",
 o:["Buy a feature, where each person has a limited budget of play money","Let each stakeholder mark all of their own features as must have, then build them","Rank features by the seniority of whoever asked for them","Build all the features and see which ones are used"],
 e:["Correct. A limited budget forces people to choose what matters most.","If everything is a must, nothing is prioritized.","Seniority is not value.","Building everything wastes effort."],
 k:"Limited budget forces trade-offs."}
];

/* New glossary terms from the book (topic gba). Written in our own words. */
const TERMS=[
["Competitive analysis","Study of the market and of rival companies' strengths and weaknesses; part of market analysis.","Section 4.1.2.2, p. 60"],
["Situation statement","A neutral description of the problem or opportunity, its effect on the organization and its impact.","Section 4.1.3.2, p. 62"],
["Cost-benefit analysis","A financial comparison of an option's benefits with its costs, usually done before the project starts; its results support the business case.","Section 4.4.2.2, p. 88"],
["Feature injection","A way to choose features in three steps: find the business value, add only the features that deliver it, then find examples that make them concrete.","Section 4.4.2.4, pp. 88-89"],
["Real options","A technique for deciding when to decide: keep options open and make a decision at the last moment that is still useful, before the option expires.","Section 4.4.2.6, p. 89"],
["Valuation techniques","Financial methods used to judge an investment, such as NPV, IRR, payback period and ROI.","Section 4.4.2.7, p. 90"],
["Weighted ranking","A prioritization method: each criterion gets a weight, each option gets a rating for each criterion, and the weighted ratings are added up.","Section 4.4.2.8, p. 90"],
["Feature model","A scope model that shows all the features of a solution as a tree, from large features down to smaller ones.","Section 8.2.2.1, p. 260"],
["Product visioning","A technique to agree on the high-level direction of a product or release, for example with a short vision statement.","Section 4.5.2.3, p. 95"],
["Product box","A collaborative game where teams design a box for the product, to find out which features matter most to customers.","Section 6.3.2.2, p. 166"],
["Speedboat","A collaborative game where participants write the problems of the current product on anchors that slow a drawn boat.","Section 6.3.2.2, p. 166"],
["Spider web","A collaborative game that maps how the product relates to other products, to find hidden links and competitive aspects.","Section 6.3.2.2, p. 166"],
["Product stakeholder","In business analysis, anyone who affects or is affected by the product or solution, not only by the project.","Section 5.1, p. 111"],
["Job analysis","A technique to find the duties, skills and competencies that a role needs; useful for transition and training.","Section 5.2.2.1, p. 117"],
["Stakeholder matrix","A grid that plots stakeholders by their level of influence and the impact the solution has on them, to plan how to engage each group.","Section 5.2.2.4, pp. 119-120"],
["Onion diagram","A stakeholder map drawn as rings: those closest to the solution in the middle, then the wider organization, then the outside world.","Section 5.2.2.4, p. 121"],
["Transition readiness assessment","A check of whether the organization is able and willing to move to the future state; the gaps it finds become risks.","Section 5.5.3.1, p. 141"],
["Elicitation preparation materials","Items prepared before an elicitation session, such as an agenda, ground rules or draft models, so the session meets its goals.","Section 6.2.3.1, p. 163"],
["Data flow diagram","A data model that shows how data moves between external entities, processes and data stores.","Section 7.2.2.3, p. 188"],
["Decision table and decision tree","Rule models that show combinations of conditions and the outcome each combination leads to.","Section 7.2.2.4, p. 189"],
["Entity relationship diagram (ERD)","A data model of the main business data objects and their relationships, including how many of one can link to another.","Section 7.2.2.6, p. 191"],
["Event list","A scope model that lists the outside events that make the solution do something.","Section 7.2.2.7, p. 192"],
["Goal model","A scope model that links business goals and objectives to the features meant to achieve them.","Section 7.2.2.9, p. 194"],
["Display-action-response model","An interface model that describes, for each screen element, what is shown, what the user can do and how the system responds.","Section 7.2.2.13, p. 199"],
["Report table","An interface model that describes the detailed requirements of one report.","Section 7.2.2.14, p. 201"],
["State table and state diagram","Data models of the states an object can be in and which moves between those states are allowed.","Section 7.2.2.15, p. 203"],
["System interface table","An interface model with the detailed requirements of one system interface: fields, frequency, volume and validation rules.","Section 7.2.2.17, p. 205"],
["Use case diagram","A scope model that shows the use cases in scope for a solution and the actors who take part in them.","Section 7.2.2.18, p. 206"],
["User interface flow","An interface model that shows the main screens of a solution and how a user moves between them.","Section 7.2.2.19, p. 207"],
["Business rules catalog","A table that lists business rules with their attributes, such as source and type.","Section 7.3.2.1, p. 212"],
["Story elaboration","Adding detail to a user story through conversations with stakeholders until it is ready to be built; also called backlog refinement.","Section 7.3.2.6, p. 214"],
["Story slicing","Splitting an epic or a large user story into smaller stories, each of which still delivers value.","Section 7.3.2.7, p. 214"],
["Peer desk check","The least formal peer review: one colleague reads the work and gives comments.","Section 7.5.2.2, p. 224"],
["Walkthrough","A peer review in which the author leads reviewers through the work to find problems and agree on fixes.","Section 7.5.2.2, p. 224"],
["Purpose alignment model","A grid that sorts features by how critical they are and how much they set the company apart: differentiating, parity, partner, who cares.","Section 4.3.2.9, p. 81"],
["Multivoting","A prioritization method where each person gets a few votes, such as dots, to spread over the options.","Section 7.7.2.5, pp. 234-235"],
["Weighted shortest job first (WSJF)","A prioritization method: cost of delay (business value + time criticality + risk reduction) divided by job size; the highest score goes first.","Section 7.7.2.5, p. 235"],
["Traceability and monitoring approach","The plan for how requirements will be traced and how changes to them will be managed.","Section 8.1.3.1, p. 256"],
["Force field analysis","A decision technique that weighs the forces for and against a change to see whether there is enough support to pursue it.","Section 8.3.2.6, p. 266"],
["Approved requirements","Requirements that are both verified (of good quality) and validated (meet business needs), and agreed by the right stakeholders.","Section 8.3.3.1, p. 268"],
["Product portfolio matrix","A grid of market growth against market share used to judge how products perform; also called a growth-share matrix.","Section 9.1.2.3, pp. 283-284"],
["Assessment of business value","A comparison of the business value expected from a solution with the value actually realized.","Section 9.1.3.1, p. 285"],
["Solution evaluation approach","The plan for how and at what points the solution is evaluated, and which metrics are used.","Section 9.2.3.1, p. 289"],
["Release decision","The decision to put the whole solution or only part of it into production, to delay it, or to stop it.","Section 9.4.3.1, p. 298"],
["Creative thinking","Solving problems by exploring many different solutions within known constraints to reach a better result.","Section X3.1.1, p. 368"]
];

/* Book references for formulas that the guide also covers (added to the existing reference). */
const FREF={
 f19:"Section 4.4.2.8 Weighted Ranking, p. 90",
 f36:"Section 4.4.2.7 Valuation Techniques (net present value), p. 90",
 f37:"Section 4.4.2.7 Valuation Techniques, p. 90",
 f38:"Section 4.4.2.7 Valuation Techniques, p. 90",
 f39:"Section 4.4.2.7 Valuation Techniques, p. 90",
 f40:"Section 4.4.2.2 Cost-Benefit Analysis, p. 88",
 f41:"Section 4.4.2.7 Valuation Techniques, p. 90",
 f44:"Section 7.7.2.5 Prioritization Schemes (WSJF), p. 235"
};

const qs=window.QBANK, ps=window.PBANK, gl=window.GLOSS, R=window.PMBOK8_REFS=window.PMBOK8_REFS||{};
const q0=qs.length, p0=ps.length, t0=gl.length;
/* All questions go into their own topic, "PMI Guide to Business Analysis: theory from the book"
   (gba for CAPM, x_gba for PMP). The original topic is kept in t0. */
const tag=(x,c)=>{x.t0=x.c;x.c=c;x.kd="PMI Guide to Business Analysis"+(x.kd?" · "+x.kd:"");delete x.r;return x};
CAPM.forEach((x,i)=>{R["q"+(q0+i)]=BA+x.r; qs.push(tag(x,"gba"))});
PMP.forEach((x,i)=>{R["p"+(p0+i)]=BA+x.r; ps.push(tag(x,"x_gba"))});
TERMS.forEach(([n,d,r],i)=>{R["t"+(t0+i)]=BA+r; gl.push(["gba",n,d])});
/* f36 and f40 had no PMBOK 8 source; f44's note was about WSJF missing from PMBOK 8. */
const ADD={f36:1,f40:1,f44:1};
Object.keys(FREF).forEach(id=>{const b=BA+FREF[id];
 R[id]=ADD[id]||!R[id]?b+(id==="f44"&&R[id]?" · PMBOK 8: Guide, Glossary: Prioritization matrix, p. 270":""):R[id]+" · "+b});
})();
