/* CAPM and PMP Trainer: Agile Practice Guide practice (added Dec 2026).
   Topics follow the Agile Practice Guide chapters that the CAPM exam reference list marks
   (life cycles, agile teams and roles, backlog and iteration practices, measurement,
   Annex A3 approaches), mapped to the 2nd edition. The same chapters are used for PMP,
   because PMI lists the Agile Practice Guide as a PMP reference but gives no chapter list.
   Written in our own words for practice (unofficial). Correct option(s) first; the page shuffles them.
   Appended at the end of QBANK and PBANK so older ids stay the same.
   Each item carries r: a short pointer to the section and printed page of the
   Agile Practice Guide, 2nd edition. It is added to the reference list shown under the answer.
   Load this file after pmbok8-refs.js. */

(function(){
const APG="Agile Practice Guide, 2nd ed.: ";
const CAPM=[
/* ---------- life cycles (CAPM list: 2.1, 3, 3.1.2, 3.1.4) ---------- */
{c:"life",r:"Section 2.1 Definable Work and High-Uncertainty Work, p. 7",
 q:"Which project is the best example of high-uncertainty work rather than definable work?",
 o:["Building a first-of-its-kind mobile app for a market the company has never served","Building a second warehouse from the plans used for the first one","Assembling cars on a production line with proven procedures","Repainting the offices of a building on a fixed schedule"],
 e:["Correct. New, unclear work with lots of change and risk is high-uncertainty work, where short feedback cycles help.","Repeating a proven design is definable work.","A proven, repeatable process is the classic example of definable work.","Routine work with known steps is definable."],
 k:"Definable work has known, proven steps; high-uncertainty work is new and changes as you learn."},

{c:"life",r:"Section 3.9 Characteristics of Project Life Cycles, Table 3-2, p. 24",
 q:"Which set of characteristics describes an agile life cycle?",
 o:["Requirements are dynamic, work is repeated until it is right, and value is delivered in frequent small releases","Requirements are fixed early, each activity is done once, and the product is delivered at the end","Requirements are fixed, activities repeat until correct, and there is one final delivery","Requirements are dynamic, each activity is done once, and the product is delivered at the end"],
 e:["Correct. Agile combines changing requirements, repetition and frequent delivery so customers can give feedback.","That describes a predictive life cycle.","That describes an iterative life cycle without incremental delivery.","Dynamic requirements with a single, one-pass delivery is not any standard life cycle in the guide."],
 k:"Agile = iterative + incremental: dynamic requirements, repeated work, frequent small deliveries."},

{c:"life",r:"Section 3.9.1 Characteristics of Iterative and Incremental Life Cycles, p. 26",
 q:"A team builds a rough prototype, shows it to users, and refines it several times before anything is released. Which approach is this?",
 o:["Iterative","Incremental","Predictive","Waterfall with phase gates"],
 e:["Correct. Iterations are repeated to get feedback on work that is not finished yet.","Incremental delivery releases finished, usable pieces one at a time.","A predictive approach plans the work once and builds it once.","Phase gates are reviews between sequential phases, not repeated refinement."],
 k:"Iterative = refine through feedback; incremental = deliver finished pieces in steps."},

{c:"life",r:"Section 3.10 Selecting Life Cycles, Figure 3-7, p. 29",
 q:"On the Stacey complexity matrix, a project has unclear requirements and an unproven technology. Which approach fits best?",
 o:["An adaptive approach with short feedback cycles","A predictive approach with a detailed upfront plan","No approach, because the project should be cancelled","A predictive approach with extra management reserve"],
 e:["Correct. High uncertainty on both axes places the work in the complicated or complex zone, where adaptive approaches work well.","Detailed upfront plans suit clear requirements and known technology.","Uncertainty is a reason to choose a learning approach, not to cancel.","More reserve does not remove the need to learn as you go."],
 k:"Stacey matrix: requirements uncertainty x technical uncertainty. Higher uncertainty points to adaptive."},

{c:"life",r:"Section 3.10 Selecting Life Cycles (Cynefin framework), pp. 28-30",
 q:"In the Cynefin framework, which response pattern fits a complex situation, where cause and effect are clear only in hindsight?",
 o:["Probe, sense, respond","Sense, categorize, respond","Sense, analyze, respond","Act, sense, respond"],
 e:["Correct. In complex situations you run small safe experiments and adapt to what you learn.","That pattern fits simple (clear) situations with known best practice.","That pattern fits complicated situations where experts can analyze.","That pattern fits chaotic situations where you first act to stabilize."],
 k:"Complex: probe-sense-respond. Experiment, then adapt."},

{c:"life",r:"Section 3.10.2 Agile Suitability Filter, pp. 30-31",
 q:"What is the main purpose of an agile suitability filter?",
 o:["To score factors such as culture, trust and team size and see which approach fits","To prove to sponsors that an agile approach is always the better choice","To rank individual team members by how much agile experience they have","To replace the project charter with a short list of agile values"],
 e:["Correct. It scores the project and organization and shows whether an agile, hybrid or predictive approach fits better. It can be revisited later.","The filter can point to predictive or hybrid approaches too.","It assesses the project setting, not individual people.","It informs the choice of approach; it does not replace the charter."],
 k:"Suitability filter: score the setting, plot the result, choose agile, hybrid or predictive."},

{c:"life",r:"Section 3.10 Selecting Life Cycles (combining approaches), pp. 32-35",
 q:"A company develops a new software platform and then must train 5,000 staff across 40 sites to use it. Which combination fits best?",
 o:["Agile development of the platform, followed by a predictive rollout","Predictive development, followed by an agile rollout","Agile for both parts, with no planning for the rollout","Predictive for both parts, with all requirements fixed now"],
 e:["Correct. The product benefits from feedback, while a large, known rollout benefits from detailed planning.","The uncertain part is the product, so that is where agile helps most.","A large training rollout across many sites needs coordinated planning.","Fixing platform requirements now removes the chance to learn from users."],
 k:"Use agile where uncertainty is high and predictive where the work is known and must be coordinated."},

{c:"agval",r:"Section 3.10 Selecting Life Cycles (combining approaches), pp. 32-35",
 q:"An agile team builds a product, but one component comes from an outside vendor under a fixed contract with one integration date. How is this best described?",
 o:["A largely agile approach with a predictive component","A purely predictive approach","A largely predictive approach with an agile component","A reason to stop using agile on the project"],
 e:["Correct. Most of the work is agile; the vendor part is planned and delivered predictively.","Most of the work is still done in agile cycles.","The predictive part is the smaller one here.","Mixed approaches are common and workable."],
 k:"Approaches can be combined; name them by which part is larger."},

{c:"agval",r:"Section 3.10 Selecting Life Cycles (transition strategy), pp. 32-35",
 q:"An organization that has always used predictive methods wants to move toward agile. Which first step fits best?",
 o:["Add iterative techniques first, on a project with lower risk","Switch all projects to agile at once","Start with the most critical, highest-risk project","Remove all planning documents before starting"],
 e:["Correct. A gradual transition, starting with iterations on a lower-risk project, lets people learn safely.","A big-bang switch adds a lot of risk and resistance.","High-risk projects are a poor place to learn a new way of working.","Agile still plans; it plans differently."],
 k:"Transition gradually: iterative first, then incremental, starting with lower risk."},

/* ---------- teams and roles (CAPM list: 4.3.2, 4.3.5) ---------- */
{c:"scrum",r:"Section 4.4.2 Agile Roles, Table 4-3, pp. 50-51",
 q:"Which agile role is responsible for ordering the work in the backlog by business value?",
 o:["Product owner","Team facilitator","Team members","Project sponsor"],
 e:["Correct. The product owner ranks the work by value and works with the team daily.","The facilitator serves the team and removes impediments; the facilitator does not set priorities.","Team members decide how to do the work, not its business priority.","The sponsor funds and supports the work but does not manage the backlog day to day."],
 k:"Product owner = value and backlog order."},

{c:"scrum",r:"Section 4.4.2 Agile Roles, Table 4-3, pp. 50-51",
 q:"Which titles may be used for the agile role of team facilitator? (Choose two.)",y:"m",n:2,kd:"Choose 2",
 o:["Scrum master","Team coach","Product owner","Sponsor"],
 e:["Correct. Scrum master is one common name for the facilitator.","Correct. Team coach, team lead and project manager are other names for the same serving role.","The product owner is a separate role that owns value and priorities.","The sponsor is outside the team."],
 k:"The facilitator (servant leader) has many names: scrum master, coach, team lead, project manager."},

{c:"agval",r:"Section 4.4.1 Agile Teams, p. 49",
 q:"What team size does the Agile Practice Guide suggest for an effective agile team?",
 o:["About 3 to 9 members","About 10 to 15 members","At least 20 members","Exactly 12 members"],
 e:["Correct. Small teams keep communication simple and collaboration close.","Larger teams usually split into several smaller teams.","Teams this large struggle to coordinate.","There is no fixed number; the guide gives a range."],
 k:"Small teams: roughly 3 to 9 people."},

{c:"agval",r:"Section 4.7.1 Dedicated Team Members, p. 57",
 q:"A team member is split across three projects. What does the Agile Practice Guide say about this?",
 o:["Task switching typically costs 20% to 40% of productivity","Splitting people across projects has no real cost if they plan well","Multitasking raises throughput because people are never idle","Productivity is lost only when the person works remotely"],
 e:["Correct. Dedicated team members give the fastest throughput and more predictable delivery.","Task switching wastes time and makes delivery less predictable.","Multitasking lowers throughput.","The loss comes from switching tasks, wherever people sit."],
 k:"Dedicated people deliver faster; switching costs 20-40%."},

{c:"agval",r:"Section 4.6.1 I-Shaped and T-Shaped Skills, p. 56",
 q:"What is a T-shaped team member?",
 o:["Someone with deep skill in one area plus broad working skills","Someone with very deep skill in one specialty and no others","Someone who assigns and tracks the tasks of the whole team","Someone who moves between teams to do only testing work"],
 e:["Correct. Broad plus deep skills let people help each other and keep work flowing.","That describes an I-shaped person.","Managing tasks is not what the term means.","T-shaped people can help beyond one specialty."],
 k:"T-shaped = one deep specialty + broad helpful skills; I-shaped = deep in one area only."},

{c:"agval",r:"Section 4.4.1 Agile Teams, p. 49",
 q:"A team works in two-week iterations but does all analysis in week one, all coding in week two, and all testing in the next iteration. What is this pattern called?",
 o:["A mini-waterfall","Continuous delivery of each increment","Swarming on the highest-priority story","A healthy cross-functional working practice"],
 e:["Correct. Sequential hand-offs inside iterations delay feedback; the team should finish small items together.","Continuous delivery means releasing finished work often.","Swarming means several people working on one item together.","Cross-functional teams finish each item, not each phase."],
 k:"Avoid mini-waterfalls: finish small slices end to end."},

/* ---------- backlog and iteration practices (CAPM list: 5.2.3-5.2.8, Table 5-1) ---------- */
{c:"aplan",r:"Section 5.2.1 Backlog Prioritization, Table 5-1, pp. 64-65",
 q:"In weighted shortest job first (WSJF), what is divided by the job size?",
 o:["Cost of delay (value + time criticality + risk reduction)","The number of team members available in the iteration","The story points the team has already finished","The remaining budget for the release or project"],
 e:["Correct. WSJF = cost of delay / job size, so valuable small items rise to the top.","Team size is not part of the formula.","Completed work is not part of the formula.","Budget is not part of the formula."],
 k:"WSJF = (value + time criticality + risk reduction) / size."},

{c:"aplan",r:"Section 5.2.1 Backlog Prioritization, Table 5-1, pp. 64-65",
 q:"Which prioritization technique sorts features into basic needs, performance features and delighters, based on how customers react?",
 o:["Kano model","MoSCoW","Stack ranking","Buy a feature"],
 e:["Correct. Kano looks at how satisfaction changes when a feature is present or missing.","MoSCoW sorts items into must, should, could and won't have.","Stack ranking puts items in one strict order.","Buy a feature gives stakeholders play money to spend on items."],
 k:"Kano: basic, performance, delighters."},

{c:"aplan",r:"Section 5.2.2 Backlog Refinement, p. 66",
 q:"A team spends about four hours every week refining stories. What does the Agile Practice Guide suggest?",
 o:["Aim for about an hour a week, with stories better prepared first","Plan at least a full day each week so every story is fully detailed","Stop refining and estimate the stories during the daily meeting","Let the facilitator write and estimate all stories alone in advance"],
 e:["Correct. Long refinement often means stories arrive unclear; better preparation or a spike helps.","Refinement is meant to be light and regular.","The daily meeting is for coordination, not refinement.","Stories are refined together with the team."],
 k:"Refinement: about an hour a week; more is a warning sign."},

{c:"aplan",r:"Section 5.2.2 Backlog Refinement, p. 66",
 q:"During refinement, the team cannot estimate a story because a technical dependency is unclear. What should the team do?",
 o:["Run a short, timeboxed spike","Give the story the highest possible estimate to stay safe","Remove the story from the backlog until the dependency is gone","Estimate it anyway and correct the estimate in a later iteration"],
 e:["Correct. A spike is a small experiment that reduces uncertainty.","Inflating estimates hides the problem.","The story may still be valuable.","Guessing without information adds risk."],
 k:"Unclear? Use a timeboxed spike."},

{c:"aplan",r:"Section 5.2.3 Iteration Planning, p. 66",
 q:"Two team members will be on vacation for half of the next iteration. How should the team plan?",
 o:["Plan to the reduced capacity for that iteration","Plan the usual amount and work overtime","Skip the iteration","Ask the product owner to do their work"],
 e:["Correct. Planning to real capacity keeps the commitment realistic.","Overtime is not sustainable.","The rest of the team can still deliver value.","The product owner has a different role."],
 k:"Plan to the capacity you actually have."},

{c:"kan",r:"Section 5.2.4 Daily Coordination Meetings, p. 67",
 q:"In a flow-based daily meeting with a kanban board, how does the team usually review the work?",
 o:["It walks the board from right to left, focusing on what will move items to done","It asks each person what they did yesterday, in alphabetical order","It reviews only new items in the To Do column","It reviews the budget and the schedule baseline"],
 e:["Correct. Starting near done keeps the focus on finishing work and spotting bottlenecks.","Round-robin status questions are typical of iteration-based teams.","Finishing work matters more than starting new work.","The meeting is for coordination, not financial status."],
 k:"Flow-based stand-up: walk the board right to left."},

{c:"scrum",r:"Section 5.2.4 Daily Coordination Meetings, p. 67",
 q:"The daily meeting keeps running to 40 minutes because two people discuss a design problem in detail. What should the facilitator do?",
 o:["Park the topic for the people involved to discuss right after","Extend the meeting to 45 minutes so the topic can be finished","Cancel daily meetings until the design problem is solved","Make the design decision for them so the meeting ends on time"],
 e:["Correct. The meeting stays within about 15 minutes; problem solving happens afterwards with only the people needed.","Longer meetings waste everyone's time.","The meeting is still useful for coordination.","The team owns its technical decisions."],
 k:"Daily meeting: 15 minutes, coordination only, parking lot for problems."},

{c:"scrum",r:"Section 5.2.6 Demonstrations/Reviews, p. 68",
 q:"Who accepts or declines the stories shown at an iteration review (demo)?",
 o:["Product owner","Team facilitator","Each developer for their own story","The project management office"],
 e:["Correct. The product owner decides whether the work meets the need.","The facilitator supports the event but does not accept work.","Developers do not accept their own work.","A PMO does not accept stories in a demo."],
 k:"Product owner accepts the work at the review. Demos happen at least every two weeks or so."},

{c:"scrum",r:"Section 5.4 Troubleshooting Agile Project Challenges, Table 5-2, p. 74",
 q:"Each retrospective ends with ten improvement actions, and few of them get done. What helps most?",
 o:["Pick no more than three actions and check their results","Add more actions so that at least some of them get done","Hold retrospectives less often so the team has time to act","Assign all of the actions to the facilitator to follow up"],
 e:["Correct. A few actions that are carried out and measured beat a long list.","More actions spread effort even thinner.","Retrospectives are one of the most important agile practices.","The whole team owns improvement."],
 k:"Retrospective: few actions (up to three), carried out and checked."},

{c:"aplan",r:"Section 5.2.9 Execution Practices That Help Teams Deliver Value, p. 71",
 q:"Which practice merges every team member's work into the shared code base often and checks it with automated tests?",
 o:["Continuous integration","Backlog refinement","Iteration review","Story mapping"],
 e:["Correct. Frequent integration finds problems early.","Refinement prepares stories for upcoming work.","The review shows finished work to stakeholders.","Story mapping organizes stories into releases."],
 k:"Continuous integration: integrate and test often."},

/* ---------- Annex A3 approaches (CAPM list: A3.2, A3.4, A3.7, A3.8) ---------- */
{c:"agval",r:"Annex A3.3 Extreme Programming (XP), Table A3-2, p. 127",
 q:"Which two are primary practices of Extreme Programming (XP)? (Choose two.)",y:"m",n:2,kd:"Choose 2",
 o:["Pair programming","Test-first programming","Sprint review with stakeholders","Phase-gate reviews"],
 e:["Correct. Two people work together at one workstation.","Correct. Tests are written before the code.","Sprint review is a Scrum event.","Phase gates belong to predictive life cycles."],
 k:"XP: pair programming, test-first, continuous integration, 10-minute build, weekly and quarterly cycles."},

{c:"agval",r:"Annex A3.5 Crystal Methods, p. 130",
 q:"How does the Crystal family choose which method to use?",
 o:["By team size and how critical the project is","By the client's industry and nothing else","By the length of the iterations the team prefers","By the number of user stories in the first release"],
 e:["Correct. Larger, more critical projects use heavier methods (darker colors).","Industry alone is not the deciding factor.","Iteration length does not pick the method.","Story count does not pick the method."],
 k:"Crystal: team size and criticality decide the 'color'."},

{c:"agval",r:"Annex A3.7 Dynamic Systems Development Method (DSDM), Figure A3-5, p. 132",
 q:"In DSDM, which project element is allowed to vary while cost, quality and time are fixed?",
 o:["Functionality (scope)","Quality of the deliverables","Time (the delivery date)","Cost (the budget)"],
 e:["Correct. DSDM fixes constraints first and prioritizes scope, often with MoSCoW.","DSDM never compromises quality.","Time is fixed; DSDM aims to deliver on time.","Cost is fixed at the start."],
 k:"DSDM: fix time, cost and quality; flex scope."},

{c:"agval",y:"o",kd:"Put in order",r:"Annex A3.6 Feature-Driven Development (FDD), Figure A3-4, pp. 130-131",
 q:"Put the five FDD activities in order.",
 o:["Develop an overall model","Build a features list","Plan by feature","Design by feature","Build by feature"],
 e:["First the team models the domain.","Then it lists small, valuable features.","Next it plans which features to build when.","Each feature is designed.","Each feature is built, and the cycle repeats."],
 k:"FDD: model, list, plan, design, build."},

{c:"kan",r:"Annex A3.4 Kanban Method, Table A3-3, pp. 128-129",
 q:"Which statement about the Kanban Method is true?",
 o:["It starts with the current process and needs no timeboxes","It requires fixed two-week sprints for every team that uses it","It replaces all existing roles and titles with new agile roles","It allows unlimited work in progress so nobody is ever idle"],
 e:["Correct. Kanban starts where you are, respects current roles and pulls work continuously.","Iterations are optional in Kanban.","Kanban respects existing roles and titles.","Limiting WIP is a core property."],
 k:"Kanban: start where you are, visualize, limit WIP, manage flow."},

{c:"agval",r:"Annex A3.8.1 Scrum of Scrums, pp. 132-133",
 q:"How does a Scrum of Scrums coordinate several Scrum teams?",
 o:["Team representatives meet, often 2 or 3 times a week, about progress and blockers","All teams merge into one large daily meeting with every member present","The product owners take turns writing each other's team backlogs","Each team works alone and the teams first meet at the final release"],
 e:["Correct. Representatives coordinate work and remove cross-team impediments.","One huge meeting does not work for many teams.","Each product owner keeps their role.","Waiting until the end removes the chance to coordinate."],
 k:"Scrum of Scrums: team representatives meet to coordinate."},

/* ---------- measurement (CAPM list: 5.4.1, 5.5.2) ---------- */
{c:"kan",r:"Section 5.5 Measurements in Agile Projects, Table 5-4, p. 77",
 q:"What is the difference between lead time and cycle time?",
 o:["Lead time: request to delivery; cycle time: start of work to finish","They are two names for exactly the same measure of flow","Cycle time includes waiting before work starts; lead time does not","Lead time counts story points, while cycle time counts hours"],
 e:["Correct. Lead time is what the customer sees; cycle time is what the team controls.","They measure different spans.","It is the other way round: lead time includes the wait before work starts.","Both are time measures, not points."],
 k:"Lead time = request to delivery; cycle time = start to finish."},

{c:"agval",r:"Section 5.5 Measurements in Agile Projects (watermelon project), p. 76",
 q:"A status report shows 'green' every week, but demos show very few finished features. What is this called?",
 o:["A watermelon project","A healthy project","A spike","A burnup"],
 e:["Correct. Green on the outside, red on the inside. Measures of finished, working product show the truth.","Few finished features is a warning, not health.","A spike is a short experiment.","A burnup is a chart of completed work."],
 k:"Watermelon project: green report, red reality. Measure finished, working product."}
];

const PMP=[
{c:"x_plan",r:"Section 3.10.2 Agile Suitability Filter, pp. 30-31",
 q:"A project manager is asked whether a new initiative should be run in an agile way. The sponsor's trust in the team is high, but the work is safety-critical and the team is new to agile. What should the project manager do?",
 o:["Score the factors with a suitability filter and consider a hybrid approach","Use a fully agile approach because the sponsor trusts the team","Use a fully predictive approach because agile is risky","Let each team member pick an approach"],
 e:["Correct. Mixed results point to a hybrid approach, and the assessment can be revisited as the team gains experience.","Trust is only one factor; criticality and experience also matter.","Some factors favor agile, so ruling it out ignores the assessment.","The approach is a shared decision for the project."],
 k:"Mixed suitability results often point to a hybrid approach."},

{c:"x_plan",r:"Section 3.10 Selecting Life Cycles (combining approaches), pp. 32-35",
 q:"A team is testing a new roofing material on one building while the rest of a large construction program follows a detailed plan. How should the project manager set up delivery?",
 o:["Mostly predictive, with an agile part for the material trial","Fully agile for the whole program","Fully predictive, with the trial planned in detail now","Pause the program until the trial is finished"],
 e:["Correct. Most of the work is known; only the trial needs short experiments and feedback.","Most of the construction work is well understood and benefits from planning.","The trial's outcome is unknown, so detailed upfront planning would not hold.","The known work can go ahead."],
 k:"Use agile only where the uncertainty is."},

{c:"x_team",r:"Section 4.7.1 Dedicated Team Members, p. 57",
 q:"A functional manager assigns a key developer to the agile team at 50% and to two other projects. The team's delivery has become unpredictable. What should the project manager do first?",
 o:["Show the manager the cost of task switching and ask for a dedicated developer","Ask the developer to work evenings to keep up with all three projects","Remove the developer's stories from every iteration from now on","Escalate to the sponsor and ask for the functional manager to be replaced"],
 e:["Correct. Task switching costs 20-40% of productivity; a dedicated member gives faster, more predictable flow.","Overtime is not sustainable.","Removing work does not fix the cause.","Start by working with the manager before escalating."],
 k:"Advocate for dedicated team members; partial allocation hurts throughput."},

{c:"x_team",y:"o",kd:"Put in order",r:"Section 4.2.2 The Four Stages of Psychological Safety, pp. 40-41",
 q:"Put the four stages of psychological safety in the order a team develops them.",
 o:["Inclusion safety","Learner safety","Contributor safety","Challenger safety"],
 e:["People first feel accepted as members of the team.","Then they feel safe to ask questions and learn by trying.","Then they feel safe to contribute ideas and take part in decisions.","Finally they feel safe to challenge assumptions and suggest changes."],
 k:"Inclusion, learner, contributor, challenger."},

{c:"x_team",r:"Section 4.2.4 Common Threats to Psychological Safety, p. 41",
 q:"In retrospectives, team members stay silent. Earlier, a manager criticized a developer in front of the team for a mistake. What should the project manager do?",
 o:["Work with the manager to stop public blame and focus on solutions","Make retrospectives optional for anyone who prefers not to speak","Ask the team to submit written complaints about the manager to HR","Give the team more tasks so that there is less time to worry"],
 e:["Correct. Shaming and public blame are common threats to psychological safety.","Dropping reflection makes the problem worse.","This does not address the cause.","Pressure without reflection erodes trust."],
 k:"Public blame kills psychological safety; focus on solutions, not culprits."},

{c:"x_team",r:"Section 4.5 Lightweight RAF Model, Table 4-4, pp. 53-54",
 q:"After adopting a scaling framework, teams argue about who decides on technical standards. What lightweight tool can clarify this?",
 o:["An RAF model applied only to the activities that cause confusion","A full RACI matrix covering every activity in the program","New, detailed job descriptions for everyone on every team","A rule that the project manager decides all technical questions"],
 e:["Correct. RAF focuses on who does the work, who owns the decision and who facilitates, and is used only where clarity is missing.","Detailed RACI matrices can add overhead without solving the issue.","Rewriting job descriptions is heavy and slow.","Centralizing all decisions works against agile teams."],
 k:"RAF: responsible, accountable, facilitator. Use it only where roles are unclear."},

{c:"x_stat",r:"Section 5.5 Measurements in Agile Projects, pp. 75-79",
 q:"A director plans to rank three agile teams by their velocity. What should the project manager advise?",
 o:["Velocity is each team's own planning measure and is not comparable","Rank them, because the highest velocity means the best team","Ask all teams to use the same story-point scale and then rank them","Reward the team with the highest velocity to motivate the others"],
 e:["Correct. Using velocity as a target leads teams to inflate estimates; it is not comparable across teams.","Story points are relative to each team.","A shared scale still invites gaming.","Rewards tied to velocity create perverse incentives."],
 k:"Velocity is for the team's planning, not for comparing or judging teams."},

{c:"x_stat",r:"Section 5.5 Measurements in Agile Projects (forecasting), p. 79",
 q:"The sponsor asks an agile team for one exact delivery date. How should the project manager respond?",
 o:["Give a range with a confidence level, such as 85% by a given date","Give the earliest date the team could finish if all goes well","Refuse to forecast, because agile teams do not plan that far","Add a large buffer to the estimate and then give one date"],
 e:["Correct. Probabilistic forecasts based on flow data show both the likely date and the uncertainty.","The earliest date is unlikely and sets false expectations.","Agile teams do plan and forecast.","A single padded date still hides the uncertainty."],
 k:"Forecast with ranges and probabilities, not single points."},

{c:"x_stat",r:"Section 5.5 Measurements in Agile Projects, p. 76",
 q:"A team reports that each feature is '80% done', but nothing has been accepted for six weeks. Which measure would give a truer picture?",
 o:["The features finished and accepted by the product owner","The percentage complete that each developer reports weekly","The total hours logged by the team in the time tracker","The number of meetings and reviews held each iteration"],
 e:["Correct. Empirical measures of finished, working product show real progress.","Percent complete is a surrogate measure and often misleading.","Effort spent does not show value delivered.","Activity is not progress."],
 k:"Measure finished, accepted work, not percent complete."},

{c:"x_qual",r:"Section 3.12 Tailoring, Table 3-3, p. 36",
 q:"An agile team's escaped defects keep rising. Which practice is most likely to help?",
 o:["Test-driven development and stronger automated testing","Longer iterations","Fewer reviews with the product owner","Adding a separate testing phase at the end of the release"],
 e:["Correct. Writing tests first and automating them builds quality in.","Longer iterations delay feedback.","Less feedback lets more defects through.","A late test phase is a mini-waterfall and finds defects late."],
 k:"Poor quality: build it in with TDD and automated tests."},

{c:"x_agile",r:"Section 5.3 Scaling Agile, pp. 71-72",
 q:"Management wants to grow a single struggling agile team into five teams to finish faster. What should the project manager recommend first?",
 o:["Help the single team become stable and effective before scaling","Create the five teams now and fix problems later","Adopt the largest scaling framework available","Assign a manager to each new team to control the work"],
 e:["Correct. Scaling multiplies existing problems; a healthy team comes first.","Scaling a failing team spreads its problems.","A heavy framework does not fix team basics.","More control does not fix how the team works."],
 k:"Do not scale a team that is not working yet."},

{c:"x_agile",r:"Section 5.4 Troubleshooting Agile Project Challenges, Table 5-3, p. 72",
 q:"Six agile teams keep blocking each other because each team waits for others to finish dependent work. What should the project manager do?",
 o:["Make dependencies visible, align cadences and plan together","Ask each team to work harder so they wait less for others","Let each team set its own iteration length and plan alone","Add a detailed weekly status report for each of the teams"],
 e:["Correct. Shared visibility, aligned cadences and joint planning reduce dependency traffic jams.","Effort does not remove waiting.","Unaligned cadences make dependencies worse.","Reports alone do not resolve dependencies."],
 k:"Scaling pain: dependencies. Fix with visibility, aligned cadence, joint planning."},

{c:"x_agile",r:"Annex A3.8.3 Large Scale Scrum (LeSS), Table A3-5, p. 134",
 q:"Which two features are shared by Large Scale Scrum (LeSS) and single-team Scrum? (Choose two.)",y:"m",n:2,kd:"Choose 2",
 o:["One product backlog","One product owner","A separate backlog for each team","A different definition of done for each team"],
 e:["Correct. All LeSS teams pull from one backlog.","Correct. One product owner serves all the teams.","LeSS keeps a single backlog.","LeSS uses one definition of done for all teams."],
 k:"LeSS keeps Scrum simple: one backlog, one PO, one DoD, one sprint."},

{c:"x_agile",r:"Annex A3.7 Dynamic Systems Development Method (DSDM), p. 132",
 q:"A project has a fixed launch date and a fixed budget, and quality cannot be reduced. Which approach handles this best?",
 o:["Prioritize scope, for example with MoSCoW, as DSDM does","Extend the date if the scope grows","Lower the testing standard to save time","Add budget to deliver every requested feature"],
 e:["Correct. With time, cost and quality fixed, scope is the element to prioritize.","The date is fixed.","Quality cannot be reduced.","The budget is fixed."],
 k:"Fixed time and cost: flex scope."},

{c:"x_agile",r:"Section 5.2.4 Daily Coordination Meetings, p. 67",
 q:"The daily meeting has turned into each team member reporting status to the project manager. What should the project manager do?",
 o:["Coach the team to coordinate with each other; rotate facilitation","Ask for written status reports instead of a daily meeting","Make the meeting longer so everyone can report in detail","Cancel the meeting and check in with each person one by one"],
 e:["Correct. The meeting is for the team to coordinate, and anyone can facilitate it.","Written reports keep the same status focus.","A longer status meeting is still a status meeting.","Coordination still matters."],
 k:"Daily meeting is team coordination, not status reporting to a manager."},

{c:"x_plan",kd:"Read the table",r:"Section 5.2.1 Backlog Prioritization, Table 5-1, pp. 64-65",
 tb:[["Item","Business value","Time criticality","Risk reduction","Size"],["A","8","5","3","8"],["B","5","3","2","2"],["C","13","8","5","13"]],
 q:"Using weighted shortest job first (WSJF), which item should the team do first?",
 o:["B","A","C","All three are equal"],
 e:["Correct. B: (5+3+2)/2 = 5.","A: (8+5+3)/8 = 2.","C: (13+8+5)/13 = 2.","B scores more than twice as high as A and C."],
 k:"WSJF = cost of delay / size. Small valuable items go first."},

{c:"x_stat",y:"o",kd:"Put in order",r:"Section 5.5.6 Goal-Question-Metric (GQM), pp. 79-80",
 q:"Put the steps of the goal-question-metric (GQM) approach in order.",
 o:["State the goal","Ask the questions that show whether the goal is met","Choose metrics that answer the questions"],
 e:["Start with what you want to achieve.","Then ask what you need to know about it.","Only then pick the data that answers those questions."],
 k:"GQM: goal, then questions, then metrics."},

{c:"x_stat",r:"Section 5.5.6 Objectives and Key Results (OKRs), pp. 80-81",
 q:"A product team writes the objective 'Make onboarding easier for new customers'. Which key result fits best?",
 o:["Week-one setup completion rises from 40% to 70%","Hold four onboarding workshops for new customers","Write and publish a new onboarding manual online","Hire two more support staff for the onboarding team"],
 e:["Correct. A key result is a measurable outcome that shows progress toward the objective.","That is an activity, not an outcome.","That is an output, not an outcome.","That is an input, not an outcome."],
 k:"Key results measure outcomes, not activities."},

{c:"x_stat",y:"m",n:2,kd:"Choose 2",r:"Annex A2 DevOps (DORA metrics), Figure A2-3, p. 120",
 q:"Which two DORA metrics measure delivery quality (stability)? (Choose two.)",
 o:["Change failure rate","Time to restore service","Deployment frequency","Lead time for changes"],
 e:["Correct. It shows how often a deployment causes a failure.","Correct. It shows how quickly service comes back after a failure.","Deployment frequency measures speed.","Lead time for changes measures speed."],
 k:"DORA: speed = deployment frequency, lead time; quality = change failure rate, time to restore."},

{c:"x_stat",r:"Annex A2 DevOps (interpreting DORA metrics), p. 120",
 q:"An executive wants to use DORA metrics to name the worst-performing team each quarter. What should the project manager advise?",
 o:["Use the trends to compare each team with its own past results","Publish a quarterly ranking to motivate the weaker teams","Use only deployment frequency to keep the comparison simple","Stop collecting the metrics so that teams do not feel judged"],
 e:["Correct. DORA metrics work best for trends and improvement conversations, not for performance judgment.","Rankings invite gaming and fear.","One metric gives an unbalanced picture; speed and quality go together.","The metrics are useful when used well."],
 k:"Compare teams with themselves, not with each other."},

{c:"x_ci",r:"Section 5.4 Troubleshooting Agile Project Challenges, Table 5-2, p. 74",
 q:"Retrospectives produce long lists of ideas, but the team's way of working has not changed in months. What should the project manager suggest?",
 o:["Try up to three improvements for a set time and check results","Hold retrospectives less often so there are fewer ideas","Ask management to choose which improvements the team makes","Write all the ideas into the lessons learned register and move on"],
 e:["Correct. A few experiments that are carried out and measured lead to real change.","Less reflection slows improvement.","The team owns its improvements.","Recording ideas without acting on them changes nothing."],
 k:"Improve with a few measured experiments."},

{c:"x_agile",r:"Annex A3.4 Kanban Method, Table A3-3, pp. 128-129",
 q:"An operations team resists new roles and ceremonies, and work arrives unpredictably. Which approach is the easiest place to start?",
 o:["The Kanban Method, starting from the current process","Scrum with fixed two-week sprints and new roles","A full scaled framework for the whole department","A detailed predictive plan for each new request"],
 e:["Correct. Kanban starts where you are, respects current roles and handles unpredictable arrivals well.","New roles and fixed sprints add the change the team resists.","A scaled framework is far too heavy for one team.","Unpredictable work cannot be planned far ahead."],
 k:"Kanban: start where you are; good for unpredictable work."}
];

const qs=window.QBANK, ps=window.PBANK, R=window.PMBOK8_REFS=window.PMBOK8_REFS||{};
const q0=qs.length, p0=ps.length;
/* All items go into their own topic, "Agile Practice Guide: theory from the book"
   (apg for CAPM, x_apg for PMP). The original topic is kept in t0. */
const tag=(x,c)=>{x.t0=x.c;x.c=c;x.kd="Agile Practice Guide"+(x.kd?" · "+x.kd:"");delete x.r;return x};
CAPM.forEach((x,i)=>{R["q"+(q0+i)]=APG+x.r; qs.push(tag(x,"apg"))});
PMP.forEach((x,i)=>{R["p"+(p0+i)]=APG+x.r; ps.push(tag(x,"x_apg"))});
})();
