/* CAPM and PMP Trainer: Business Analysis for Practitioners practice (added Dec 2026).
   The CAPM exam reference list marks sections of the 1st edition of this practice guide
   (requirements and their types, needs assessment, business analysis planning, stakeholders,
   elicitation, analysis models, traceability and change, solution evaluation). The 2nd edition (2023)
   has no numbered sections, so the same topics are taken from its domains and practices:
   Business Value Assessment (Ch. 2), Business Analysis Planning (Ch. 3), Solution Refinement (Ch. 4),
   Organizational Transition and Solution Evaluation (Ch. 5) and the tools in Ch. 7.
   The Business Analysis Stewardship domain (Ch. 6) is new in the 2nd edition and is not on the
   CAPM list, so its questions are PMP only.
   Written in our own words for practice (unofficial); no text from the book is copied.
   Correct option(s) first; the page shuffles them.
   Questions are appended to QBANK and PBANK, new terms to GLOSS, so older ids stay the same.
   Each item carries r: the chapter, practice or tool and the printed page of the book.
   Load this file after capm-scope.js and before shared.js. */

(function(){
const BK="Business Analysis for Practitioners: A Practice Guide, 2nd ed. (2023): ";
const CAPM=[
/* ---------- Chapter 1: requirements and their types ---------- */
{c:"req",r:"Chapter 1, Requirement Types, pp. 3-4",
 q:"A requirement says that during the move to the new billing system, old customer records must be converted and staff must be trained. After the move, nobody needs it. What type of requirement is it?",
 o:["Transition requirement","Nonfunctional requirement","Business requirement","Stakeholder requirement"],
 e:["Correct. A transition requirement covers short-lived needs, for example converting old data or training staff, that matter only while the organization moves to the new way of working.","Nonfunctional requirements describe qualities the product keeps, such as security or availability.","Business requirements describe the high-level needs of the organization, such as goals and objectives.","Stakeholder requirements state what one person or group of stakeholders needs."],
 k:"Temporary, only to move from as-is to to-be = transition requirement."},

{c:"req",r:"Chapter 1, Requirement Types, pp. 3-4",
 q:"Which requirement is a nonfunctional requirement?",
 o:["The system must be available 99.5% of the time during business hours","The system must let a clerk create a refund for a returned item","Our goal is to cut customer complaints by 20% this year","Branch managers need a daily view of all open orders for their own branch, sorted by due date"],
 e:["Correct. Availability is a quality or condition the product must have; that makes it nonfunctional.","Creating a refund is a behavior of the product, so it is a functional requirement.","This is a business requirement: a goal of the organization.","This is a stakeholder requirement: what one group of stakeholders needs."],
 k:"Nonfunctional = qualities such as reliability, security, performance, availability, scalability."},

{c:"req",r:"Chapter 1, Requirement Types, pp. 3-4",
 q:"Solution requirements are usually split into which two groups? (Choose two.)",y:"m",n:2,kd:"Choose 2",
 o:["Functional requirements","Nonfunctional requirements","Business requirements","Transition requirements"],
 e:["Correct. Functional requirements describe what the product does.","Correct. Nonfunctional requirements describe the qualities and conditions the product must have.","Business requirements are a separate type at the level of the organization.","Transition requirements are a separate type and are temporary."],
 k:"Solution requirements = functional + nonfunctional."},

/* ---------- Chapter 2: Business Value Assessment ---------- */
{c:"ba",r:"Chapter 2, Understand the Situation, p. 13",
 q:"A manager opens a workshop with: \"We need a mobile app, so let's design screens.\" Which question should the business analyst try to answer first?",
 o:["Why does the organization need a change at all?","Which screens and functions will the first version of the app need to have?","Which vendor can build the app fastest?","How will the app be tested before release?"],
 e:["Correct. The guide asks practitioners to find the business need (the why) before the outcome (the what) and the way to deliver it (the how).","Screens are part of the solution; the need comes first.","Choosing a vendor is a how question.","Testing is also a how question."],
 k:"Start with why, then what, then how (Golden Circle)."},

{c:"ba",r:"Chapter 2, Understand the Situation, pp. 16-17",
 q:"A situation statement is usually written in three parts. Which set is correct?",
 o:["The problem, its effect, and its impact on the business","The goal of the project, the approved budget, and the agreed deadline","The sponsor, the team, and the customer","The scope, the schedule, and the cost"],
 e:["Correct. The statement names the problem or opportunity, what it causes, and what that means for the business.","Goal, budget and deadline belong to a charter or business case, not to the situation statement.","These are stakeholders, not parts of the statement.","These are project constraints."],
 k:"Situation statement: problem of … has the effect of … with the impact of …"},

{c:"ba",r:"Chapter 2, Understand the Situation, pp. 17-18",
 q:"Which techniques help a business analyst find the root cause of a problem? (Choose two.)",y:"m",n:2,kd:"Choose 2",
 o:["Five whys","Fishbone (Ishikawa) diagram","MoSCoW","Product roadmap"],
 e:["Correct. Asking why again and again leads below the symptom.","Correct. A fishbone diagram groups possible causes by category.","MoSCoW is a prioritization technique.","A roadmap shows planned releases over time."],
 k:"Root cause tools: five whys, fishbone, interrelationship diagram, SIPOC, value stream map, Pareto."},

{c:"ba",r:"Chapter 2, Understand the Situation, pp. 18-19",
 q:"Business objectives in a business case should be written so that they are easy to measure later. Which guideline is usually used?",
 o:["SMART: specific, measurable, achievable, relevant, time-bound","MoSCoW: must, should, could, won't have","INVEST: independent, negotiable, valuable, estimable, small, testable","RACI: responsible, accountable, consulted, informed"],
 e:["Correct. SMART objectives can be checked against results when the solution is evaluated.","MoSCoW ranks requirements; it does not shape objectives.","INVEST is a check for good user stories.","RACI assigns roles in a responsibility matrix."],
 k:"Objectives are SMART; that makes them traceable and measurable."},

{c:"ba",r:"Chapter 2, Find the Gaps, pp. 22-23",
 q:"To study the outside forces that affect a problem, a business analyst looks at political, economic, social, technological, legal and environmental factors. Which technique is this?",
 o:["PESTLE","CATWOE checklist","SIPOC process view","SWOT analysis"],
 e:["Correct. PESTLE groups external factors into these six areas.","CATWOE looks at customer, actor, transformation, worldview, owner and environment.","SIPOC describes a process: suppliers, inputs, process, outputs, customers.","SWOT looks at strengths, weaknesses, opportunities and threats."],
 k:"PESTLE = six groups of external factors."},

{c:"ba",r:"Chapter 2, Find the Gaps, pp. 23-24",
 q:"The business analyst compares what the organization can do today with what it must be able to do in the future state. What is this called?",
 o:["Gap analysis","Variance analysis","Earned value analysis","Make-or-buy analysis"],
 e:["Correct. Gap analysis shows the capabilities that are missing between the current and future states.","Variance analysis compares planned with actual results.","Earned value analysis measures project progress against a baseline.","Make-or-buy analysis decides whether to build or purchase."],
 k:"Gap analysis: current capabilities vs. future capabilities."},

{c:"ba",r:"Chapter 2, Define the Solution, pp. 25-27",
 q:"Five solution options were found for a problem. When should the business analyst build a full business case?",
 o:["Only for the options that look most viable after a first feasibility check","For all five options, before any of them is analyzed, so that none is overlooked","Only after the sponsor has chosen one option without analysis","After the solution is built, to justify the cost"],
 e:["Correct. Options are first screened for feasibility, risks and assumptions; the business case is built only for the most viable ones.","Building a full case for every option wastes effort.","The business case exists to inform the choice, not to follow it.","A business case justifies the investment before work starts."],
 k:"Screen the options first; write the business case for the most viable ones."},

{c:"ba",r:"Chapter 2, Define the Solution, pp. 27-28",
 q:"After a careful analysis, none of the proposed options is feasible or worth its cost. What should the business analyst recommend?",
 o:["Doing nothing for now and explaining why","The cheapest option, so that work can start","The option the sponsor likes best","All options, split across several phases"],
 e:["Correct. If no option is viable, \"do nothing\" is a valid recommendation, with the reasons.","A cheap option that does not solve the problem still wastes money.","A recommendation must follow the analysis, not preference.","Doing several weak options costs more and still does not solve the problem."],
 k:"\"Do nothing\" is a valid recommendation when no option is viable."},

{c:"ba",r:"Chapter 2, Define the Solution, p. 28",
 q:"Which statement about the business case is correct?",
 o:["It is revisited and updated as new information comes in","It is signed once and then archived until project closure","It is written by the project team after the first release","It replaces the need for a project charter"],
 e:["Correct. The guide treats the business case as a living document that is kept current.","A business case that is never revisited can no longer guide decisions.","It is written before the investment decision, not after the first release.","The charter is a separate document that authorizes the project."],
 k:"The business case is a living document."},

{c:"ba",r:"Chapter 2, Define the Solution, p. 29",
 q:"A new self-service portal is expected to reduce calls, but it will also make some long-time customers unhappy because they prefer to phone. In a business case, how is this unhappiness best described?",
 o:["A disbenefit of the option","A constraint of the project","An assumption of the business case","A transition requirement"],
 e:["Correct. A disbenefit is a negative outcome that a stakeholder sees as a loss, and it is weighed against the benefits.","A constraint limits the options; it is not an outcome.","An assumption is something believed true without proof.","A transition requirement is a temporary capability for the move to the future state."],
 k:"Disbenefit = a negative outcome of the change, weighed against benefits."},

/* ---------- Chapter 3: Business Analysis Planning ---------- */
{c:"ba",r:"Chapter 3, Understand Business Analysis Governance, pp. 36-37",
 q:"When is the best time to agree on who approves requirements and how changes to them are decided?",
 o:["During planning, before any of these decisions are needed","When the first change request to a requirement arrives and has to be decided","During user acceptance testing","After the go/no-go decision"],
 e:["Correct. Governance is set early so that decisions are not delayed or disputed later.","Waiting for the first change creates delay and conflict.","Testing is far too late to set approval rules.","By then the release decision has already been made."],
 k:"Set up governance (who decides what, and when) before decisions are needed."},

{c:"stk",r:"Chapter 3, Determine Stakeholder Engagement Approach, pp. 39-40",
 q:"After listing the stakeholders they already know, what question does the guide suggest the business analyst keep asking?",
 o:["\"Is there anyone I am missing?\"","\"Who controls the largest part of the budget for this work?\"","\"Who agrees with the sponsor?\"","\"Who can sign off fastest?\""],
 e:["Correct. Missing a stakeholder means missing requirements, so the list is checked again and again.","Budget size alone does not show who is affected.","Looking only for supporters leaves out important views.","Speed of sign-off is not a reason to include or exclude someone."],
 k:"Keep asking who is missing from the stakeholder list."},

{c:"stk",r:"Chapter 7, Onion Diagram, p. 120",
 q:"In an onion diagram, which group sits in the outermost layer?",
 o:["External stakeholders such as regulators, customers and suppliers","The team that builds the product","People directly affected by the change","Departments and sponsors that work closely with the people who are directly affected"],
 e:["Correct. The outer layer holds those outside the organization who can influence or are affected by the change.","The building team is in the innermost layer.","People directly affected are in the second layer.","Those who interact with the directly affected groups are in the third layer."],
 k:"Onion: team → directly affected → those who interact with them → external."},

{c:"ba",r:"Chapter 3, Plan Business Analysis Work, pp. 46-47",
 q:"An adaptive team does not want a heavy business analysis plan. What can it use instead to record how business analysis work will be done?",
 o:["A working agreement made with the team","No record at all, because adaptive teams do not plan","The project charter","The risk register"],
 e:["Correct. In adaptive settings, the planning decisions can be captured in a lighter working agreement.","Adaptive teams still plan; they just plan in lighter ways.","The charter authorizes the project; it does not describe how analysis is done.","The risk register lists risks, not the approach to analysis."],
 k:"Adaptive: a working agreement can hold the business analysis plan decisions."},

/* ---------- Chapter 4: Solution Refinement ---------- */
{c:"elic",r:"Chapter 4, Elicit Solution Information, p. 52",
 q:"Why does the guide prefer the word elicitation to \"gathering\" requirements?",
 o:["Requirements are drawn out through collaboration and repeated rounds, not picked up ready-made","\"Gathering\" is a word that is used only in predictive projects with fixed scope","Elicitation means requirements are copied from earlier projects","Elicitation is done once, at the start of the project"],
 e:["Correct. Requirements rarely exist ready to collect; they are discovered with stakeholders, often over several iterations.","The word choice is about how the work is done, not about the life cycle.","Reuse can help, but that is not what elicitation means.","Elicitation is iterative and continues as the solution is refined."],
 k:"Elicitation is iterative and collaborative, not gathering."},

{c:"elic",y:"o",kd:"Put in order",r:"Chapter 4, Elicit Solution Information, pp. 54-55",
 q:"Put the stages of an elicitation session in order.",
 o:["Introduction","Body","Close","Follow-up"],
 k:"Introduction, body, close, then follow-up."},

{c:"elic",r:"Chapter 4, Elicit Solution Information, p. 54",
 q:"\"Is there anything else I should have asked you?\" This question can be used in almost any interview. What type of question is it?",
 o:["Context-free question","Contextual question","Closed-ended question","Leading question that suggests the expected answer"],
 e:["Correct. A context-free question fits any situation and is often used as a lead-in.","A contextual question is about the specific problem or solution at hand.","A closed-ended question expects a short answer such as yes, no or a value.","A leading question pushes the person toward a certain answer."],
 k:"Context-free questions work in any situation; contextual ones are about the subject at hand."},

{c:"elic",r:"Chapter 4, Elicit Solution Information, pp. 56-57",
 q:"The business analyst watches a claims clerk work and makes notes, but asks questions only after the clerk has finished. What is the main advantage of this kind of observation?",
 o:["It interrupts the work as little as possible","It gives the most information in the shortest time","The clerk cannot change how they work while being watched","The analyst learns the job by doing it"],
 e:["Correct. Passive observation keeps the workflow undisturbed; questions come later.","Active observation, with questions during the work, collects more information at once.","A known drawback is that people may work differently while watched.","Doing the job yourself is participatory observation."],
 k:"Passive: watch, ask later; least interruption."},

{c:"elic",r:"Chapter 4, Elicit Solution Information, pp. 57-58",
 q:"The team builds a working version of a screen that will keep growing into the final product with each review. What kind of prototype is it?",
 o:["Evolutionary prototype","Throwaway prototype","Low-fidelity paper sketch","Storyboard"],
 e:["Correct. An evolutionary prototype is the real product at an early stage; each round adds or changes functions.","A throwaway prototype is discarded once the design is confirmed.","A paper sketch is low fidelity and is not built on.","A storyboard shows a sequence of screens but is not working software."],
 k:"Evolutionary = becomes the product; throwaway = discarded after confirming."},

{c:"elic",r:"Chapter 4, Elicit Solution Information, p. 56",
 q:"Which is a known drawback of focus groups?",
 o:["Some members may follow the views of others in the group","They cannot be used for new products","They always need a working prototype for the group to react to before the session starts","They give only numerical data"],
 e:["Correct. Group pressure can lead people to agree instead of giving their own view.","Focus groups are often used for new products.","A prototype is not required.","Focus groups give mostly qualitative data."],
 k:"Focus group risk: group pressure."},

{c:"elic",r:"Chapter 4, Elicit Solution Information, pp. 58-59",
 q:"Which sign suggests that elicitation on a topic may be complete enough?",
 o:["Stakeholders keep repeating information already heard","The number of elicitation meetings planned in the business analysis plan has been reached","The sponsor asks to start development","The requirements document has reached a set length"],
 e:["Correct. When sessions bring no new information and sources agree, elicitation is likely done for that topic.","A meeting count does not show that the information is complete.","Pressure to start is not evidence of completeness.","Document length says nothing about coverage."],
 k:"Elicitation is done when no new information comes and sources confirm each other."},

{c:"req",r:"Chapter 4, Analyze Solution Information, p. 64",
 q:"Which models are data models? (Choose two.)",y:"m",n:2,kd:"Choose 2",
 o:["Entity relationship diagram","Data dictionary","Decision table","Wireframe"],
 e:["Correct. An ERD shows business data objects and how they relate.","Correct. A data dictionary describes the data fields and their attributes.","A decision table is a rule model.","A wireframe is an interface model."],
 k:"Data models: ERD, data dictionary, data flow diagram."},

{c:"req",r:"Chapter 4, Analyze Solution Information, p. 64",
 q:"A business analyst needs to show which combinations of conditions lead to which discount for a customer. Which model fits best?",
 o:["Decision table","Context diagram","Process flow","Organizational chart"],
 e:["Correct. Decision tables and decision trees are rule models that link conditions to outcomes.","A context diagram shows the scope and the outside systems.","A process flow shows steps in order, not condition combinations.","An organizational chart shows reporting lines."],
 k:"Rules → decision table or decision tree."},

{c:"req",r:"Chapter 4, Package Solution Information, pp. 73-74",
 q:"A stakeholder asks to change a business rule. Which tool helps the business analyst see which other requirements, designs and tests will be affected?",
 o:["Requirements traceability matrix","Stakeholder register","Product roadmap","Burndown chart"],
 e:["Correct. Traceability links let the analyst do impact analysis before a change is approved.","The stakeholder register lists people, not links between requirements.","A roadmap shows planned releases.","A burndown chart shows remaining work."],
 k:"RTM supports impact analysis, scope control and coverage checks."},

{c:"req",r:"Chapter 4, Package Solution Information, pp. 73-74",
 q:"What should decide how much detail the team traces between requirements and other items?",
 o:["Factors such as regulation, project size and risk","The same full level for every project","Whatever the testing tool can store","Only the personal preference of the business analyst who maintains the traceability matrix"],
 e:["Correct. The level of tracing is tailored: regulated, large or risky work usually needs more.","Full tracing everywhere costs effort that small projects may not need.","The tool supports tracing; it does not decide the need.","Tracing is agreed with stakeholders, based on the situation."],
 k:"Tailor the level of tracing to the situation."},

{c:"prio",r:"Chapter 4, Package Solution Information, p. 75",
 q:"In an adaptive project, who has the final say on the order of items in the product backlog?",
 o:["The product owner","The business analyst","The development team","The project sponsor"],
 e:["Correct. The product owner orders the backlog; the business analyst helps prepare and refine items.","The business analyst supports refinement but does not own the order.","The team estimates and pulls work but does not set the order.","The sponsor funds the work but does not order the backlog."],
 k:"Product owner owns the backlog order."},

{c:"prio",r:"Chapter 7, MoSCoW, pp. 118-119",
 q:"In MoSCoW prioritization, what does a \"won't have\" item mean?",
 o:["It will not be included now, even if it may be important later","It is a defect that must be fixed first","It is a feature the team has already built","It is a requirement the sponsor has rejected for good and that will never be discussed again"],
 e:["Correct. The team should agree whether \"won't have\" means not at this time or not at all.","Defects are not a MoSCoW category.","Built features are not prioritized again.","It may come back later; the meaning should be agreed."],
 k:"Won't have = not in this release (agree whether ever)."},

{c:"prio",r:"Chapter 7, Story Mapping, pp. 129-130",
 q:"On a story map, what is the walking skeleton?",
 o:["The smallest end-to-end set of stories that makes the product work for the user","The row of user activities and epics across the top of the map, in narrative order","The stories that will be done in the final release","The team members assigned to each activity"],
 e:["Correct. The walking skeleton sits under the backbone and is often treated as the minimum viable product.","The epics and activities across the top form the backbone.","Later releases sit lower on the map.","A story map does not show assignments."],
 k:"Backbone on top; walking skeleton (MVP) right under it."},

/* ---------- Chapter 5: Organizational Transition and Solution Evaluation ---------- */
{c:"acc",r:"Chapter 5, Enable Organizational Transition, pp. 82-83",
 q:"A bank moves all branches from the old system to the new one on a single weekend. Which statement about this strategy is correct?",
 o:["It is a massive cutover and usually carries more business risk","It is a timeboxed coexistence with a set end date","It is a segmented cutover by region","It is a permanent coexistence of both systems"],
 e:["Correct. Switching everything at once is a massive cutover, which usually carries more risk than phased ways.","Timeboxed coexistence runs both systems for a while.","A segmented cutover moves one part at a time.","Permanent coexistence keeps both systems for good."],
 k:"Massive one-time cutover = highest business risk."},

{c:"acc",r:"Chapter 5, Enable Organizational Transition, p. 79",
 q:"How often should readiness assessments be done before a release?",
 o:["Repeatedly, as the release gets closer","Only once, on release day","Only after the release, as lessons learned","Never in adaptive projects"],
 e:["Correct. Readiness is checked iteratively so that gaps can be treated in time.","One check on release day leaves no time to fix gaps.","After release it is too late to prepare.","Adaptive projects also check readiness, often for each release."],
 k:"Readiness assessments are repeated."},

{c:"acc",r:"Chapter 5, Facilitate Go/No-Go Decision, p. 89",
 q:"When does sign-off on a release usually happen in adaptive and in predictive approaches?",
 o:["Adaptive: at the end of each iteration or release; predictive: at the end","Adaptive: never; predictive: at the start","Both: only at the start of the project","Adaptive: only by the sponsor at the end; predictive: only by the team after each phase"],
 e:["Correct. Adaptive work gets frequent sign-offs; predictive work usually has one at the end.","Adaptive work still needs approval.","Sign-off approves delivered work, so it does not come only at the start.","Roles are not split this way."],
 k:"Sign-off: each iteration (adaptive) vs. at the end (predictive)."},

{c:"acc",r:"Chapter 5, Evaluate Solution Performance, p. 90",
 q:"Three months after go-live, the solution is delivering less value than the business case promised. Which is a common reason the guide names?",
 o:["Users have built workarounds and are not using the solution as designed","The business case was a living document","The team used a traceability matrix","The go/no-go meeting included operations staff"],
 e:["Correct. Workarounds, resistance, technical issues and business practices can all keep value from being realized.","A living business case is good practice.","Traceability helps; it does not reduce value.","Including operations staff is good practice."],
 k:"Missed value: technical issues, business practices, resistance, workarounds."},

{c:"acc",r:"Chapter 5, Evaluate Solution Performance, p. 90",
 q:"Solution measures show the solution is doing better than expected. How should this variance be treated?",
 o:["As an opportunity to learn from and possibly build on","As a defect that must be corrected","As something to ignore, because only shortfalls matter","As a sign that the metrics were wrong and must be dropped"],
 e:["Correct. Doing better than planned is analyzed too; it may show a chance to gain more value.","Better results are not a defect.","Positive variances also carry information.","Metrics are reviewed, but good results are not proof they are wrong."],
 k:"Outperforming is analyzed as an opportunity."}
];

const PMP=[
{c:"x_bap",r:"Chapter 2, Understand the Situation, pp. 14-17",
 q:"Two weeks into a project, the sponsor and the operations director describe the problem very differently. No situation statement was written. What should the project manager do first?",
 o:["Work with the business analyst to agree on a situation statement with both","Choose the sponsor's view, since the sponsor funds the project and approved the business case","Ask the team to build a prototype so the two can react to it","Escalate the disagreement to the steering committee"],
 e:["Correct. A shared statement of the problem, its effect and its impact aligns stakeholders before solutions are built.","Ignoring the operations view risks solving the wrong problem.","A prototype shows a solution; the problem itself is not yet agreed.","Escalation comes after the team has tried to align them."],
 k:"Agree on the problem (situation statement) before the solution."},

{c:"x_bap",r:"Chapter 2, Define the Solution, pp. 25-28",
 q:"A steering committee must choose between three viable options that differ in cost, risk, time and strategic fit. What approach helps the business analyst present a recommendation?",
 o:["Rank the options with a weighted, multicriteria comparison agreed with stakeholders","Recommend the option with the lowest cost","Present all three and let the committee decide with no analysis","Recommend the option that the team finds most interesting"],
 e:["Correct. Weighted ranking or multicriteria decision analysis makes the trade-offs clear and the choice defensible.","Lowest cost ignores risk, time and value.","The committee expects analysis to support its choice.","Team interest is not a business criterion."],
 k:"Several viable options → weighted ranking / MCDA."},

{c:"x_bap",r:"Chapter 7, Real Options, p. 124",
 q:"The team does not yet know which payment provider will win a regulatory approval next quarter. Choosing now would lock it in. What does real options thinking suggest?",
 o:["Keep viable options open and decide at the last responsible moment, gathering information meanwhile","Choose a provider now so that work can begin","Cancel the payment feature entirely until the market and the regulations have become stable","Ask each team member to vote today"],
 e:["Correct. Real options defers commitment until it is needed, while learning more about each option.","An early choice locks in risk that could be avoided.","Cancelling throws away value that may be needed.","A vote today still commits too early."],
 k:"Real options: know the deadline, keep options open, commit when you must."},

{c:"x_bap",r:"Chapter 3, Understand Business Analysis Governance, pp. 36-37",
 q:"Halfway through a project, nobody knows who can approve changes to requirements, so change requests pile up. What would have prevented this?",
 o:["Agreeing early on governance: who decides, how, and when","Adding a second business analyst","Freezing all requirements at the start","Letting the development team approve its own changes to requirements as they come up"],
 e:["Correct. Clear governance, often captured in a RAM, lets changes be decided without delay.","More analysts do not create decision rights.","A freeze stops learning and does not define who decides.","Changes may affect others who must be part of the decision."],
 k:"Governance decided up front avoids blocked decisions."},

{c:"x_bap",r:"Chapter 3, Plan Business Analysis Work, pp. 47-48",
 q:"A business analyst and a project manager each plan their own work. Why should they plan together?",
 o:["So that analysis activities fit into the project plan and are not duplicated or missed","Because the project manager must approve each requirement","Because the business analyst owns the project schedule","Because planning together removes the need for a business analysis plan"],
 e:["Correct. Coordinated plans avoid gaps and overlap and help both deliver value.","Requirement approval follows the agreed governance.","The project manager owns the schedule.","The analysis plan is still needed, but it is aligned with the project plan."],
 k:"BA plan and project plan are aligned through collaboration."},

{c:"x_bap",r:"Chapter 4, Elicit Solution Information, pp. 55-56",
 q:"In workshops, a few senior people talk while quieter staff say little. What can the facilitator use so that everyone's ideas are heard?",
 o:["Brainwriting, where people first write ideas on their own and share them anonymously","A longer open discussion with the same group","A structured interview with the most senior person only","A decision made by the sponsor"],
 e:["Correct. Writing first, then sharing without names, protects quieter voices.","More open talk tends to repeat the same pattern.","Interviewing only the senior person loses other views.","A sponsor decision skips elicitation."],
 k:"Brainwriting helps quieter participants contribute."},

{c:"x_bap",r:"Chapter 4, Elicit Solution Information, pp. 55-56",
 q:"Stakeholders cannot agree which of 20 features matter most. The facilitator gives each a limited budget of play money to spend on features. Which technique is this?",
 o:["Buy-a-feature","Product box","Fishbowl","Five whys"],
 e:["Correct. Buy-a-feature is a collaborative game that forces trade-offs with a limited budget.","Product box asks people to design a box that sells the product.","Fishbowl lets an inner group talk while others listen.","Five whys finds root causes."],
 k:"Buy-a-feature: limited money, real trade-offs."},

{c:"x_bap",r:"Chapter 4, Elicit Solution Information, pp. 59-60",
 q:"Elicitation sessions keep producing different answers from the same department. What should the business analyst do?",
 o:["Confirm the information with a second, independent source before treating it as final","Accept the most recent answer","Stop eliciting and let the team decide","Record all answers as separate requirements"],
 e:["Correct. Checking against another source shows which answer holds.","The latest answer is not necessarily correct.","The team needs agreed requirements, not guesses.","Conflicting answers create conflicting requirements."],
 k:"Validate with independent sources when answers conflict."},

{c:"x_bap",r:"Chapter 4, Package Solution Information, pp. 71-73",
 q:"An organization uses a predictive approach and must keep formal records for auditors. How should the solution information most likely be packaged?",
 o:["In formal documents such as a business requirements document, kept under change control","Only as sticky notes on a physical board that the team photographs at the end of each week","Only in conversations, with no written record","In a product backlog with no acceptance criteria"],
 e:["Correct. Regulated, predictive work usually needs formal, controlled documents.","Sticky notes do not meet audit needs.","Auditors need written evidence.","Backlog items without criteria do not show what was agreed."],
 k:"Packaging is tailored: formal documents where audits need them."},

{c:"x_bap",r:"Chapter 5, Facilitate Go/No-Go Decision, p. 78",
 q:"The launch date is announced, much money has been spent, and leaders want to release even though readiness checks show serious gaps. What risk is this?",
 o:["\"Go fever\": pushing to launch because of what was already spent","Scope creep","Gold plating","Analysis paralysis"],
 e:["Correct. Commitment to a course already paid for can hide real risks; a structured go/no-go decision guards against it.","Scope creep is uncontrolled growth of scope.","Gold plating adds extras nobody asked for.","Analysis paralysis delays decisions by over-analysis."],
 k:"Go fever: sunk cost pressure to launch."},

{c:"x_bap",r:"Chapter 5, Facilitate Go/No-Go Decision, pp. 86-88",
 q:"At the go/no-go meeting, one region is ready but two others are not. Which outcomes can the meeting choose? (Choose two.)",y:"m",n:2,kd:"Choose 2",
 o:["Release only the ready segment","Delay the release until the gaps are closed","Release to all regions and fix issues later without telling users","Skip the decision and let each region decide alone"],
 e:["Correct. A partial release of a ready segment is a valid outcome.","Correct. Delay is also a valid outcome.","Releasing knowingly unready parts without a plan is not one of the outcomes.","The decision is made in a structured way, not left to each region."],
 k:"Go/no-go outcomes: release all, release a segment, delay, or not approve."},

{c:"x_bap",r:"Chapter 5, Enable Organizational Transition, pp. 82-83",
 q:"A new reporting system must run beside the old one until the end of the fiscal year, when all users switch. Which transition strategy is this?",
 o:["Timeboxed coexistence","Permanent coexistence","Massive one-time cutover","Segmented cutover"],
 e:["Correct. Both systems run in parallel until a set cutover date.","Permanent coexistence keeps both systems with no end date.","A massive cutover switches everything at once.","A segmented cutover moves parts one at a time."],
 k:"Parallel until a fixed date = timeboxed coexistence."},

{c:"x_bap",r:"Chapter 7, Readiness Assessment, p. 123",
 q:"The software is installed and tested, but staff have not been trained and the help desk has no release notes. Which areas of readiness are not met? (Choose two.)",y:"m",n:2,kd:"Choose 2",
 o:["People readiness","Transition and production support readiness","Production environment readiness","Data readiness"],
 e:["Correct. Untrained staff means people are not ready.","Correct. A help desk without release notes cannot support users.","The environment is installed and tested.","Nothing in the case says data is not ready."],
 k:"Readiness: people, data, production environment, support, culture."},

{c:"x_bap",r:"Chapter 7, Force Field Analysis, p. 115",
 q:"A change has strong opposition from two departments. The project manager wants to see whether support is enough to go ahead and where to focus effort. Which technique fits?",
 o:["Force field analysis","Pareto chart","Monte Carlo simulation","Critical path method"],
 e:["Correct. It lists driving and restraining forces, weighs them, and leads to an action plan.","A Pareto chart ranks causes by frequency.","Monte Carlo simulates schedule or cost outcomes.","Critical path finds the longest path through the schedule."],
 k:"Force field: driving vs. restraining forces, then an action plan."},

{c:"x_bap",r:"Chapter 7, Product Tree, p. 122",
 q:"In a product tree workshop, where should the highest priority features be placed?",
 o:["Low on the tree, close to the trunk","At the tips of the outer branches","On the ground as seeds","In the roots"],
 e:["Correct. Items near the trunk are done first; outer items come later or are pruned.","Outer branches hold later items.","Seeds on the ground stand for items that were deprioritized.","Roots stand for the infrastructure that holds the product up."],
 k:"Product tree: close to the trunk = high priority."},

{c:"x_bap",r:"Chapter 6, Promote Business Analysis Effectiveness, pp. 94-95",
 q:"A team wants to know whether its business analysis work is actually helping. What does the guide suggest?",
 o:["Track a few measures of business analysis performance and act on what they show","Assume that the work helps as long as all requirements are signed off on time by the sponsor","Measure only the number of documents produced","Wait for the post-project audit"],
 e:["Correct. Measures such as stakeholder satisfaction or rework show whether analysis adds value; they can be formal or informal.","Sign-off does not show value.","Document count says nothing about value.","Waiting until the end misses chances to improve."],
 k:"Measure business analysis effectiveness and keep improving."},

{c:"x_bap",r:"Chapter 6, Lead Business Analysis Work with Integrity, pp. 99-100",
 q:"An option is the cheapest but would cause serious harm to the environment. A business analyst who leads with integrity should:",
 o:["Raise the harm openly and not recommend the option","Recommend it, since cost is the main criterion","Recommend it but leave the impact out of the business case","Let the sponsor discover the impact later"],
 e:["Correct. As an environmental steward, the analyst is transparent about harm and does not recommend a harmful solution.","Cost is not the only criterion.","Hiding the impact breaks transparency.","Withholding known impacts is not acting with integrity."],
 k:"Integrity: be open about environmental, social, cultural and financial impacts."},

{c:"x_bap",r:"Chapter 1, Embrace a Business Analysis Mindset, pp. 6-7",
 q:"Stakeholders arrive with a solution already chosen before the problem is understood. Which part of the business analysis mindset applies?",
 o:["Sticking to the need before solutioning","Tailoring","Exploring your inner business analyst","Being a detective about data sources"],
 e:["Correct. The mindset asks for agreement on the need before solutions are considered.","Tailoring adapts the approach to the context.","This trait is about using business analysis skills with confidence.","Investigation helps, but the key point is to agree on the need first."],
 k:"Agree on the need before choosing a solution."},

{c:"x_bap",r:"Chapter 6, Enhance Business Analysis Capability, pp. 97-98",
 q:"How can a business analyst build business analysis capability in the organization during everyday work?",
 o:["Explain the tools being used and invite others to try leading parts of sessions","Keep the techniques to themselves to stay valuable","Wait until a formal training budget is approved and then send people to an external course","Ask stakeholders not to take part in modeling"],
 e:["Correct. Sharing tools and letting others practice spreads the skills.","Hiding techniques blocks capability.","Capability can grow without a formal budget.","Joint modeling is one of the best ways to learn."],
 k:"Share tools, invite others to practice, make BA easy to use."},

{c:"x_bap",r:"Chapter 5, Evaluate Solution Performance, pp. 89-91",
 q:"The team proposes measuring 25 metrics after go-live. Collecting some of them would cost more than the decisions they inform. What should the project manager do?",
 o:["Keep the metrics tied to the business case objectives whose value is worth the cost of measuring","Measure all 25 metrics to be safe, because more data always gives better decisions about value","Drop measurement, since the solution is live","Let each department choose its own metrics freely"],
 e:["Correct. Measurement has a cost, so metrics are chosen for the value of the information they give.","Measuring everything wastes effort.","Without measures, value cannot be confirmed.","Uncoordinated metrics cannot be compared to the business case."],
 k:"Measure what matters to the business case; measuring costs money."}
];

const TERMS=[
["Golden Circle","A way of thinking that starts with why (the business need), then what (the outcome), then how (the way to deliver it).","Chapter 2, Understand the Situation, p. 13"],
["Interrelationship diagram","A root cause tool that shows how problems and causes affect each other, to find the main drivers.","Chapter 2, Understand the Situation, p. 18"],
["SIPOC","A high-level process view: suppliers, inputs, process, outputs and customers.","Chapter 2, Understand the Situation, p. 18"],
["CATWOE","An analysis checklist: customer, actor, transformation, worldview, owner and environment.","Chapter 2, Find the Gaps, p. 23"],
["Capability table","A model that links a problem, its root causes and today's capabilities with the new capabilities or features needed for the future state.","Chapter 2, Find the Gaps, pp. 23-24; Chapter 7, Capability Table, p. 110"],
["Disbenefit","A negative outcome of a change that some stakeholders see as a loss; it is weighed against the benefits in the business case.","Chapter 2, Define the Solution, p. 29"],
["Solution approach","A high-level description of the steps and considerations needed to deliver an option and move the business to the future state; worked out with the team for each option.","Chapter 2, Define the Solution, p. 27"],
["Value delivery office (VDO)","One of the governance roles, next to the PMO and the change control board, that the business analyst works with on rules and required processes.","Chapter 3, Understand Business Analysis Governance, p. 36"],
["Business analysis center of excellence","A group that sets standards and builds business analysis practice in an organization.","Chapter 3, Understand Business Analysis Governance, p. 36"],
["Proxy product owner","A person, often a business analyst, who stands in for the product owner in day-to-day work with the team.","Chapter 4, Elicit Solution Information, p. 52"],
["Contextual question","An elicitation question about the specific problem or proposed solution.","Chapter 4, Elicit Solution Information, p. 54"],
["Context-free question","An elicitation question that can be asked in any situation; often used as a lead-in.","Chapter 4, Elicit Solution Information, p. 54"],
["Passive observation","Watching work without interrupting it; questions are asked afterwards.","Chapter 4, Elicit Solution Information, p. 57"],
["Active observation","Watching work while asking questions during it; more information at once, but the work is interrupted.","Chapter 4, Elicit Solution Information, p. 57"],
["Participatory observation","Learning a job by doing parts of it alongside the people who do it.","Chapter 4, Elicit Solution Information, p. 57"],
["Throwaway prototype","A high-fidelity model that is discarded once the design is confirmed.","Chapter 4, Elicit Solution Information, p. 58"],
["Evolutionary prototype","A prototype that is the real product at an early stage and grows with each review into the final solution.","Chapter 4, Elicit Solution Information, p. 58"],
["Fishbowl","A collaborative game named in the guide: a small group talks in the middle while the others listen, then people swap places.","Chapter 4, Elicit Solution Information, p. 55"],
["Buy-a-feature","A collaborative game where stakeholders spend a limited budget on features, which shows real priorities.","Chapter 4, Elicit Solution Information, p. 55; Chapter 7, Buy-a-Feature, p. 109"],
["Brainwriting","A form of brainstorming where people write ideas on their own first, and the ideas are shared anonymously.","Chapter 7, Brainwriting, p. 107"],
["Wireframe","A simple visual layout of a screen or page, without design details, used to agree on content and structure.","Chapter 7, Wireframe, p. 133"],
["Segmented cutover","A transition in parts, such as by region or product line, starting with the highest priority segments.","Chapter 5, Enable Organizational Transition, pp. 82-83"],
["Timeboxed coexistence","Old and new solutions run side by side, each under its own rules, until a final cutover on a set date.","Chapter 5, Enable Organizational Transition, p. 83"],
["Permanent coexistence","Old and new solutions both stay in use with no end date; new business goes to the new solution.","Chapter 5, Enable Organizational Transition, p. 83"],
["Go fever","Pressure to launch because so much time and money has been spent, even when risks or gaps remain.","Chapter 5, Facilitate Go/No-Go Decision, p. 78"],
["Product tree","A collaborative picture of a product: roots and trunk for infrastructure, branches for main functions, leaves for new features; high priority items sit near the trunk.","Chapter 7, Product Tree, p. 122"],
["Walking skeleton","On a story map, the smallest end-to-end set of stories that makes the product usable; often treated as the minimum viable product.","Chapter 7, Story Mapping, p. 130"],
["Story map backbone","The row of user activities and epics across the top of a story map, in the order the user does them.","Chapter 7, Story Mapping, pp. 129-130"],
["Business analysis stewardship","Making sure business analysis work brings value and is done ethically, with care for stakeholders, the organization and the environment.","Chapter 6, Introduction, p. 93"],
["Business analysis mindset","The way of thinking behind all business analysis work: think holistically, stick to the need before the solution, tailor, investigate like a detective, and use one's own business analysis skills with confidence.","Chapter 1, Embrace a Business Analysis Mindset, pp. 6-7"]
];
/* PMP-only terms: stewardship and mindset are not on the CAPM list (see header). */
const PMP_ONLY_TERMS=["Business analysis stewardship","Business analysis mindset"];

/* Book references for formulas that this guide also covers (added to the existing reference). */
const FREF={
 f19:"Chapter 2, Define the Solution (weighted ranking of options), pp. 27-28"
};

const qs=window.QBANK, ps=window.PBANK, gl=window.GLOSS, R=window.PMBOK8_REFS=window.PMBOK8_REFS||{};
const q0=qs.length, p0=ps.length, t0=gl.length;
/* All questions go into their own topic, "Business Analysis for Practitioners: theory from the book"
   (bap for CAPM, x_bap for PMP). The original topic is kept in t0. */
const tag=(x,c)=>{x.t0=x.c;x.c=c;x.kd="Business Analysis for Practitioners"+(x.kd?" · "+x.kd:"");delete x.r;return x};
CAPM.forEach((x,i)=>{R["q"+(q0+i)]=BK+x.r; qs.push(tag(x,"bap"))});
PMP.forEach((x,i)=>{R["p"+(p0+i)]=BK+x.r; ps.push(tag(x,"x_bap"))});
const po=window.PMP_ONLY=window.PMP_ONLY||{q:[],t:[]};
TERMS.forEach(([n,d,r],i)=>{R["t"+(t0+i)]=BK+r; gl.push(["bap",n,d]); if(PMP_ONLY_TERMS.includes(n)) po.t.push(t0+i)});
Object.keys(FREF).forEach(id=>{const b=BK+FREF[id]; R[id]=R[id]?R[id]+" · "+b:b});
})();
