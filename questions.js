// CAPM practice items written for practice (unofficial). Correct option(s) are listed first; the page shuffles them.
// c = topic id. y: s single (default), m multiple response (n correct), o order (options listed in correct order).
window.QBANK = [
// Projects
{c:"proj",q:"Which of the following is a project rather than ongoing operations?",
o:["Building a mobile app for a new client","Processing the company payroll at the end of every month","Answering calls at the service desk","Backing up the servers every night"],
e:["Correct. It is temporary and creates a unique result.","Payroll repeats every month: operations.","The service desk is ongoing work: operations.","A nightly backup is a routine, repeating task: operations."],
k:"Project = temporary + unique result. Operations = ongoing + repetitive."},

{c:"proj",q:"A training project delivered all its courses on time. Six months later, error rates in the call center have dropped by 30%. The drop in errors is best described as which of the following?",
o:["An outcome","A deliverable","An output","A work package"],
e:["Correct. The result that the outputs made possible is an outcome.","The courses are the deliverables, not the drop in errors.","The courses are the outputs; the error drop is what they led to.","A work package is the lowest level of the WBS."],
k:"Outputs and deliverables are what the project produces. Outcomes are what changes because of them."},

// Life cycles
{c:"life",q:"Which project is the best fit for a predictive approach?",
o:["A bridge with stable requirements and strict inspections","A consumer app whose features are reshaped by weekly user feedback","A research study into unknown customer needs","A campaign adjusted every week based on results"],
e:["Correct. Stable, well-understood requirements and costly changes favor a predictive approach.","Frequent feedback points to an adaptive approach.","High uncertainty points to an adaptive approach.","Frequent change points to an adaptive approach."],
k:"Predictive fits when requirements are clear and stable and late changes are expensive."},

{c:"life",q:"A company must deliver custom hardware with long lead times together with software whose features are still being discovered. Which approach is most suitable?",
o:["Hybrid","Fully predictive","Fully adaptive","Waterfall with no reviews"],
e:["Correct. Each part uses the method that suits it, combined in one plan.","The evolving software would suffer from early baselining.","Long-lead hardware is hard to build in short iterations.","Removing reviews increases risk and is not an approach."],
k:"Mixed certainty across parts of the work often calls for a hybrid approach."},

{c:"life",q:"In a typical project life cycle, how do cost and staffing levels change over time?",
o:["Low at the start, peak during the work, drop at closing","Highest at the very start, then decreasing steadily until the end","Constant from the first day to the last","Lowest in the middle, highest at both ends"],
e:["Correct. The classic curve rises, peaks during execution, and falls.","At the start only a small team is usually involved.","Effort varies by phase.","The middle is normally the peak, not the low point."],
k:"Cost and staffing: low, then peak, then low."},

{c:"life",q:"When is stakeholders' ability to influence the project highest and the cost of changes lowest?",
o:["At the start","During execution","Just before closing","After final acceptance"],
e:["Correct. Early on, changes are cheap and influence is greatest.","The cost of changes rises as work is done.","Changes are very expensive near the end.","After acceptance, a change becomes a new piece of work."],
k:"Influence starts high and falls; the cost of change starts low and rises."},

// Process groups
{c:"pg",y:"o",q:"Put the five process groups (focus areas in PMBOK 8) in their logical order.",
o:["Initiating","Planning","Executing","Monitoring and Controlling","Closing"],
k:"Initiating, Planning, Executing, Monitoring and Controlling, Closing. In practice Monitoring and Controlling runs alongside all the others."},

{c:"pg",q:"The team is decomposing the deliverables into a work breakdown structure. Which focus area (process group) are they working in?",
o:["Planning","Initiating","Executing","Closing"],
e:["Correct. Creating the WBS is a planning activity.","Initiating defines and authorizes the project.","Executing carries out the planned work.","Closing formally finishes the project or phase."],
k:"Defining scope, WBS, schedule and budget are planning activities."},

{c:"pg",q:"A project manager compares actual progress against the baselines and raises a change request to fix a variance. Which focus area (process group) is this?",
o:["Monitoring and Controlling","Executing","Planning","Integrated change control board"],
e:["Correct. Tracking performance and starting needed changes is monitoring and controlling.","Executing performs the work; it does not compare results to baselines.","Planning creates the baselines rather than measuring against them.","A change control board is a group that reviews changes, not a process group."],
k:"Measure, compare, correct: Monitoring and Controlling."},

// Principles
{c:"prin",q:"A project manager plans a single big inspection at the end of the project to catch any defects. Which PMBOK 8 principle does this approach fail to follow?",
o:["Embed quality","Focus on value","Integrate sustainability","Adopt a holistic view"],
e:["Correct. Quality should be built in from the start, not inspected in at the end.","The issue here is when quality is built in, not value.","Nothing in the scenario concerns environmental or social effects.","The scenario is about quality timing, not system thinking."],
k:"Embed quality: prevention over inspection."},

{c:"prin",q:"While choosing a supplier, the team weighs the carbon footprint and labor practices of each bidder, not only the price. Which principle are they applying?",
o:["Integrate sustainability","Embed quality","Be an accountable leader","Build an empowered culture"],
e:["Correct. Environmental and social effects are part of the decision.","Quality is about meeting requirements, not about footprint.","The scenario is about decision criteria, not leadership behavior.","The scenario is not about team autonomy."],
k:"Sustainability: people, planet and profit across the project life."},

{c:"prin",q:"A project manager lets the developers decide how to split their work and encourages them to raise problems without fear of blame. Which principle is this?",
o:["Build an empowered culture","Adopt a holistic view of the whole system","Focus on value","Integrate sustainability"],
e:["Correct. Autonomy plus psychological safety is an empowered culture.","Holistic view is about seeing the system and its interdependencies.","Value is about outcomes and benefits.","Sustainability is about environmental and social effects."],
k:"Empowered culture: trust, safety, and decisions made by the people doing the work."},

{c:"prin",q:"Before approving a change to one module, the project manager checks how it will affect other teams, the support desk, and a related project. Which principle is guiding this?",
o:["Adopt a holistic view","Embed quality","Be an accountable leader","Integrate sustainability"],
e:["Correct. Looking at ripple effects across the system is the holistic view.","The check is about interdependencies, not about building in quality.","Accountability is about integrity and ownership, not system effects.","The scenario mentions no environmental or social effects."],
k:"Holistic view: every decision touches other parts of the system."},

// Organizations
{c:"org",q:"In which organizational structure does the project manager usually have the least authority?",
o:["Functional","Projectized","Strong matrix","Balanced matrix"],
e:["Correct. Functional managers hold the power and the budget.","In a projectized structure the project manager has the most authority.","In a strong matrix the project manager has considerable authority.","Authority is shared in a balanced matrix."],
k:"Authority grows from functional to weak, balanced, strong matrix, to projectized."},

{c:"org",q:"Your company's PMO gives you templates and lessons learned from past projects but does not check whether you use them. What type of PMO is this?",
o:["Supportive","Controlling","Directive","Strategic"],
e:["Correct. It consults and supplies, with low control.","A controlling PMO requires compliance.","A directive PMO manages projects directly.","This is not one of the three classic PMO types."],
k:"Supportive (low control), controlling (moderate), directive (high)."},

{c:"org",q:"A new national labor law limits overtime on your project. How is this law classified?",
o:["An enterprise environmental factor","An organizational process asset","A project management plan component","A lessons learned entry"],
e:["Correct. It is an external condition outside the team's control.","Process assets are the organization's own policies, templates and knowledge.","It may affect the plan, but the law itself is not part of the plan.","It is a current constraint, not a lesson from experience."],
k:"EEFs are conditions around the project; OPAs are the organization's own assets."},

// Stakeholders
{c:"stk",q:"On a power/interest grid, how should a stakeholder with high power and low interest be managed?",
o:["Keep satisfied","Manage closely","Keep informed","Monitor"],
e:["Correct. High power, low interest: keep satisfied.","Manage closely is for high power and high interest.","Keep informed is for low power and high interest.","Monitor is for low power and low interest."],
k:"Manage closely, keep satisfied, keep informed, monitor."},

{c:"stk",q:"In a RACI chart, how many people should be marked Accountable for one activity?",
o:["Exactly one","At least two","As many as needed","None at all"],
e:["Correct. One accountable person avoids confusion over who owns the result.","Two A's create confusion about who makes the final call.","Many people can be Responsible, but only one Accountable.","Every activity needs a clear owner."],
k:"RACI: many R's are fine, only one A."},

{c:"stk",q:"A newly appointed director has strong influence over your funding but is not in the stakeholder register. What should you do first?",
o:["Add and analyze the director in the register","Send the director the full project management plan to read","Wait until the director asks for an update","Ask the sponsor to manage the director"],
e:["Correct. Identify and analyze the stakeholder first, then plan engagement.","A long document without a conversation will not reveal expectations.","Waiting risks surprises from an influential person.","Stakeholder engagement is the project manager's job."],
k:"New stakeholder: identify, analyze, then plan how to engage."},

// Charter, plans, baselines
{c:"docs",q:"A project manager has been named, but department heads refuse to release staff because the project has no formal authority yet. Which document is missing?",
o:["Project charter","Project scope statement","Resource calendar","Communications plan"],
e:["Correct. The charter authorizes the project and the project manager's use of resources.","The scope statement describes the work, not authority.","Resource calendars show availability, not authority.","A communications plan does not authorize anything."],
k:"No charter, no formal authority."},

{c:"docs",y:"m",n:2,q:"Which two items are typically found in a project charter? (Choose two.)",
o:["High-level requirements","Summary milestone schedule","Detailed WBS","Full activity list","Resource calendars"],
e:["Correct. The charter states high-level requirements.","Correct. The charter includes summary milestones.","The detailed WBS is created later, during planning.","The activity list comes from schedule planning.","Resource calendars are planning documents."],
k:"The charter is high level: purpose, objectives, high-level requirements and risks, milestones, budget, sponsor, project manager."},

{c:"docs",y:"m",n:3,q:"Which three of the following are baselines in the project management plan? (Choose three.)",
o:["Scope baseline","Schedule baseline","Cost baseline","Risk register","Issue log"],
e:["Correct. Scope statement, WBS and WBS dictionary.","Correct. The approved schedule.","Correct. The approved time-phased budget.","A project document, not a baseline.","A project document, not a baseline."],
k:"Three baselines: scope, schedule, cost."},

{c:"docs",q:"Which of these is a component of the project management plan rather than a project document?",
o:["Risk management plan","Risk register","Issue log","Lessons learned register"],
e:["Correct. Subsidiary plans are part of the project management plan.","The risk register is a project document.","The issue log is a project document.","The lessons learned register is a project document."],
k:"Plans and baselines belong to the project management plan; registers and logs are project documents."},

// Communication
{c:"comm",q:"A team grows from 6 to 9 members. How many communication channels are added?",
o:["21","3","15","36"],
e:["Correct. 9×8/2 = 36 and 6×5/2 = 15, so 36 − 15 = 21.","That is the number of new people, not channels.","That is the total for 6 people.","That is the total for 9 people, not the increase."],
k:"Channels = n(n − 1) / 2."},

{c:"comm",q:"Meeting minutes are posted on the team wiki, and stakeholders read them whenever they want. Which method is this?",
o:["Pull","Push","Interactive","Informal verbal"],
e:["Correct. The audience pulls the information when needed.","Push sends information to specific recipients, such as by email.","Interactive is a live exchange, such as a meeting.","Nothing here is spoken."],
k:"Push: we send. Pull: they fetch. Interactive: we talk in real time."},

{c:"comm",q:"Stakeholders in four time zones complain that updates are inconsistent and arrive at bad times. What should the project manager review first?",
o:["The communications management plan","The stakeholder engagement assessment","The resource management plan","The quality management plan"],
e:["Correct. Audiences, channels, timing and frequency are defined there.","Engagement levels matter, but the complaint is about how updates are sent.","This plan covers people and equipment, not updates.","Quality planning does not define how updates are sent."],
k:"Communication problems start with the communications management plan."},

// Risk
{c:"risk",q:"A trigger for an identified risk has appeared. The risk register lists an owner and a planned response. What should happen next?",
o:["The risk owner carries out the planned response","The team runs a new risk identification workshop","The project manager waits to see if it occurs","The sponsor decides on a fresh response"],
e:["Correct. The trigger signals that the prepared response should be used.","The risk is already identified and has a response.","Waiting loses the chance to reduce the impact.","The response was already agreed during planning."],
k:"Trigger appears: the owner implements the planned response."},

{c:"risk",q:"Equipment could be damaged during shipping, so the project buys cargo insurance. Which strategy is this?",
o:["Transfer","Mitigate","Avoid","Accept"],
e:["Correct. Insurance shifts the financial impact to a third party.","Mitigation reduces probability or impact, such as better packaging.","Avoiding would remove the threat, such as not shipping at all.","Accepting means taking no action in advance."],
k:"Insurance, warranties and fixed-price contracts transfer risk."},

{c:"risk",q:"A supplier offers a large discount for orders placed this quarter, and the team decides to place the order now to be sure of it. Which strategy is this?",
o:["Exploit","Enhance","Share","Accept"],
e:["Correct. Exploit makes sure the opportunity happens.","Enhance raises probability or impact without a guarantee.","Share brings in a partner better able to capture it.","Accept would mean taking no special action."],
k:"Opportunities: exploit, enhance, share, escalate, accept."},

{c:"risk",q:"A problem that nobody identified during planning occurs and will cost $15,000 to fix. Which funds are normally used?",
o:["Management reserve","Contingency reserve","Unspent budget of other work packages","The seller's warranty fund"],
e:["Correct. Unknown-unknowns are covered by management reserve, with approval.","Contingency reserve is for identified risks.","Moving baseline money between packages breaks cost control.","A warranty does not cover an unplanned project problem."],
k:"Known risks: contingency reserve. Unknown risks: management reserve."},

{c:"risk",q:"A workshop has produced a list of 60 risks. What is the most efficient next step to decide which ones need attention first?",
o:["Qualitative analysis with a probability and impact matrix","A Monte Carlo simulation run separately for every one of the 60 risks","Planning detailed responses for all 60 risks","Sending the whole list to the sponsor to rank"],
e:["Correct. Qualitative analysis is the quick way to prioritize.","Quantitative analysis is effortful and used for the top risks.","Without priorities, effort is wasted on minor risks.","Prioritizing risks is the team's work."],
k:"Qualitative first, quantitative later for the most important risks."},

{c:"risk",q:"An identified risk has now actually happened. Where should it be recorded and tracked from now on?",
o:["Issue log","Assumption log","Change log","Stakeholder register"],
e:["Correct. A risk that has occurred becomes an issue.","Assumptions are things treated as true, not events that happened.","The change log tracks change requests.","The stakeholder register lists people, not problems."],
k:"Risk = might happen. Issue = is happening."},

// Quality
{c:"qual",q:"The team wants to explore possible causes of recurring defects, grouped into categories such as people, methods, and materials. Which tool fits?",
o:["Cause-and-effect diagram","Pareto chart sorted by defect count","Control chart","Gantt chart"],
e:["Correct. The fishbone groups possible causes into categories.","Pareto ranks causes by frequency; it does not explore them.","A control chart shows process stability over time.","A Gantt chart shows the schedule."],
k:"Explore causes: fishbone. Rank causes: Pareto."},

{c:"qual",q:"Which tool helps a team focus on the few causes behind most defects?",
o:["Pareto chart","Scatter diagram","Flowchart","Control chart"],
e:["Correct. It applies the 80/20 rule by sorting causes by frequency.","A scatter diagram shows a relationship between two variables.","A flowchart shows process steps.","A control chart shows stability over time."],
k:"Pareto = 80/20."},

{c:"qual",q:"A control chart shows seven measurements in a row above the mean, all inside the control limits. What should you conclude?",
o:["The process may be out of control","The process is clearly in control","The control limits should be widened","The work must stop immediately"],
e:["Correct. The rule of seven suggests a non-random cause.","Points inside the limits can still signal a problem when they form a run.","Widening the limits would only hide the problem.","Too drastic; investigate the cause first."],
k:"Rule of seven: a run of seven on one side of the mean needs investigation."},

{c:"qual",q:"Which of these is a prevention cost?",
o:["Training the team on standards","Rework of faulty components found during testing","Inspection of finished items","Handling warranty claims"],
e:["Correct. Training stops defects before they happen.","Rework is an internal failure cost.","Inspection is an appraisal cost.","Warranty work is an external failure cost."],
k:"Cost of conformance: prevention and appraisal. Cost of nonconformance: internal and external failure."},

// Leadership
{c:"lead",y:"o",q:"Put the stages of team development in the order a team usually goes through them.",
o:["Forming","Storming","Norming","Performing","Adjourning"],
k:"Tuckman: forming, storming, norming, performing, adjourning."},

{c:"lead",q:"Which conflict approach is most likely to produce a lasting solution?",
o:["Collaborate / problem solve","Smooth / accommodate the other side","Withdraw / avoid","Force / direct"],
e:["Correct. It addresses everyone's interests, so the result sticks.","Smoothing stresses agreement but leaves the real issue.","Withdrawing postpones the problem.","Forcing creates a winner and a loser; the conflict can return."],
k:"Collaboration gives the win-win result."},

{c:"lead",q:"During a tense meeting, a team member reacts angrily to feedback on their work. What should the project manager do?",
o:["Stay calm, acknowledge the feelings, talk privately later","Respond firmly in front of the whole group to make the standards clear","End the meeting and report the incident to HR","Ignore the reaction and move on with the agenda"],
e:["Correct. This is emotional intelligence in action.","Public confrontation will make it worse.","Too severe a reaction to a single moment.","Ignoring it leaves the problem unresolved."],
k:"Emotional intelligence: stay calm, acknowledge, follow up one to one."},

{c:"lead",q:"Employees say they are not unhappy with pay and office conditions, yet they still feel unmotivated. According to Herzberg, what is most likely missing?",
o:["Motivators such as recognition and growth","Better hygiene factors, such as a higher salary and a nicer office","Basic physiological needs","A stricter supervision style"],
e:["Correct. Hygiene factors prevent dissatisfaction; motivators create satisfaction.","Pay is already acceptable, so hygiene factors are covered.","That belongs to Maslow's model and is clearly already met.","Supervision is a hygiene factor and does not motivate."],
k:"Herzberg: hygiene factors stop dissatisfaction, motivators drive satisfaction."},

// Estimating
{c:"est",q:"An activity has an optimistic estimate of 4 days, a most likely estimate of 6 days, and a pessimistic estimate of 14 days. What is the beta (PERT) estimate?",
o:["7 days","6 days","8 days","24 days"],
e:["Correct. (4 + 4×6 + 14) / 6 = 42 / 6 = 7.","That is just the most likely value.","That is the simple (triangular) average: (4 + 6 + 14) / 3.","That is the sum of the three values."],
k:"Beta = (O + 4M + P) / 6; triangular = (O + M + P) / 3."},

{c:"est",q:"Early in a project, with very little detail available, the sponsor asks for a quick cost estimate. A similar project was completed last year. Which method fits best?",
o:["Analogous estimating","Bottom-up estimating","Parametric estimating","Three-point estimating"],
e:["Correct. It is quick and uses a similar past project.","Bottom-up needs a detailed WBS, which does not exist yet.","Parametric needs reliable unit rates and quantities.","Three-point needs estimates for each activity."],
k:"Little detail plus a similar past project: analogous estimating."},

{c:"est",q:"A building costs about $2,000 per square meter to construct, and the new one will be 500 square meters. Which estimating method is being used to get $1,000,000?",
o:["Parametric estimating","Analogous estimating","Bottom-up estimating","Expert judgment"],
e:["Correct. A unit rate is multiplied by a quantity.","Analogous compares to one similar project as a whole.","Bottom-up adds up detailed work package estimates.","Expert judgment relies on opinion, not a formula."],
k:"Rate × quantity = parametric."},

// Scope
{c:"scope",q:"What does the 100% rule mean for a work breakdown structure?",
o:["It covers all the project work and nothing outside it","Each work package must be finished before the next one is allowed to start","Every team member must work full time on the project","All stakeholders must approve every WBS element"],
e:["Correct. All of the work, including project management, and only that work.","The rule is not about sequence.","The rule is not about people's allocation.","The rule is not about approvals."],
k:"100% rule: the WBS contains all the work and nothing extra."},

{c:"scope",q:"A deliverable has passed the team's internal quality checks. What must happen before it is considered complete?",
o:["Formal acceptance by the customer or sponsor","Archiving it in the project repository with the other final documents","Closing the project and releasing staff","Paying the vendor's final invoice"],
e:["Correct. That is Validate Scope.","Archiving is part of closure, not acceptance.","Closure comes after all deliverables are accepted.","Payment follows contract terms after acceptance."],
k:"Internal checks (verification) differ from customer acceptance (validation)."},

{c:"scope",q:"A developer adds a feature the customer never asked for, hoping to impress them. What is this called?",
o:["Gold plating","Scope creep","Decomposition","Progressive elaboration"],
e:["Correct. Gold plating is adding extras the customer did not request.","Scope creep is uncontrolled growth, usually from outside requests.","Decomposition splits work into smaller parts.","Progressive elaboration adds detail to the plan over time."],
k:"Gold plating comes from the team; scope creep usually comes from requests."},

// Schedule
{c:"sched",q:"Use the activity list below.\nA: 4 days, no predecessor\nB: 6 days, after A\nC: 3 days, after A\nD: 2 days, after B and C\nWhat is the project duration?",
o:["12 days","9 days","15 days","6 days"],
e:["Correct. Path A-B-D = 4 + 6 + 2 = 12, the critical path.","9 days is the non-critical path A-C-D.","15 adds all activities, but B and C run in parallel.","6 days is the duration of B alone."],
k:"Project duration = the length of the longest path."},

{c:"sched",q:"In the same network (A 4, B 6, C 3 after A, D 2 after B and C), how much total float does activity C have?",
o:["3 days","0 days","2 days","6 days"],
e:["Correct. 12 − 9 = 3 days.","C is not on the critical path, so it has float.","Check the path lengths: 12 and 9.","6 is the duration of B, not the float of C."],
k:"Float = critical path length − length of the activity's longest path."},

{c:"sched",q:"The first coat of paint must dry for two days before the second coat is applied. How is this wait shown in the schedule?",
o:["Lag","Lead","Float","Milestone"],
e:["Correct. Lag delays the successor.","Lead brings the successor forward.","Float is spare time, not a required wait.","A milestone is a zero-duration event."],
k:"Lag = wait. Lead = start early."},

{c:"sched",q:"The project is behind schedule. Extra budget is available, but the team cannot accept more risk of rework. Which technique should be used?",
o:["Crashing","Fast tracking","Resource leveling","Adding lag"],
e:["Correct. Adding resources to critical activities costs money but not rework risk.","Running activities in parallel increases rework risk.","Leveling usually lengthens the schedule.","Lag lengthens the schedule."],
k:"Crashing costs money; fast tracking adds risk."},

{c:"sched",q:"Testing cannot start until coding is finished. Which type of relationship is this?",
o:["Finish-to-start","Start-to-start","Finish-to-finish","Start-to-finish"],
e:["Correct. The successor starts after the predecessor finishes.","Start-to-start links two starts.","Finish-to-finish links two finishes.","Start-to-finish is rare: a start controls a finish."],
k:"Finish-to-start is the most common relationship."},

// Cost
{c:"cost",q:"A project has a cost performance index of 1.2. What does this mean?",
o:["It gets $1.20 of value per $1 spent","It is 20% over its approved budget","It is 20% behind its planned schedule","It will finish 20% ahead of time"],
e:["Correct. CPI above 1 means under budget.","Over budget means CPI below 1.","CPI is about cost, not schedule.","CPI does not forecast the finish date."],
k:"CPI = EV / AC. Above 1 is good."},

{c:"cost",q:"Earned value is $50,000 and planned value is $60,000. What is the schedule variance?",
o:["−$10,000, behind schedule","+$10,000, ahead of schedule","−$10,000, over budget","0.83, on schedule"],
e:["Correct. SV = EV − PV = −10,000.","The sign is reversed.","SV is about schedule, not budget.","0.83 is the SPI, and it means behind schedule."],
k:"SV = EV − PV; CV = EV − AC. Negative is bad."},

{c:"cost",q:"Budget at completion is $200,000 and the CPI is 0.8. If current performance continues, what is the estimate at completion?",
o:["$250,000","$160,000","$240,000","$200,000"],
e:["Correct. EAC = BAC / CPI = 200,000 / 0.8.","That is BAC × CPI, the wrong formula.","No standard formula gives this result here.","That is the original budget."],
k:"Typical variance: EAC = BAC / CPI."},

// Change & procurement
{c:"chg",q:"The scope is well defined and the buyer wants the seller to carry most of the cost risk. Which contract type fits best?",
o:["Firm fixed price","Cost plus fixed fee","Time and materials","Cost plus incentive fee"],
e:["Correct. With a fixed price, the seller absorbs overruns.","In cost-plus contracts the buyer carries most of the risk.","T&M suits unclear scope; the buyer carries the risk.","The buyer still carries most of the risk."],
k:"Clear scope + seller risk = fixed price."},

{c:"chg",q:"You need two extra testers for about six weeks, starting next week, and the exact amount of work is unclear. Which contract type fits best?",
o:["Time and materials","Firm fixed price","Cost plus award fee","Fixed price with price adjustment"],
e:["Correct. T&M is quick to set up for staff augmentation with unclear scope.","Without clear scope, sellers will add big buffers or decline.","Too complex for a short staffing need.","Meant for long contracts with inflation risk."],
k:"Need people fast, unclear scope: time and materials."},

{c:"chg",q:"On a predictive project, a customer phones a developer and asks for a small change, and the developer makes it. What should the project manager do?",
o:["Assess the impact and run it through change control","Accept it as it is, because the customer is the one who asked for it","Remove the change at once without discussion","Update the scope baseline directly"],
e:["Correct. Every change goes through impact analysis and integrated change control.","Unapproved changes are scope creep.","Assess first; do not act blindly.","Baselines change only after approval."],
k:"Predictive projects: all changes go through integrated change control."},

// Agile mindset
{c:"agval",q:"When is an adaptive approach most appropriate?",
o:["When requirements are uncertain and feedback is needed often","When requirements are fixed and fully documented upfront","When the work repeats a project done many times before","When regulations forbid any change after approval"],
e:["Correct. Uncertainty and frequent feedback favor adaptive delivery.","That favors a predictive approach.","Repeatable work can be planned in advance.","Strict change bans fit poorly with adaptive work."],
k:"High uncertainty: adaptive."},

{c:"agval",q:"A team spends weeks perfecting a 200-page specification before showing the customer anything. Which Agile Manifesto value are they neglecting?",
o:["Working software over comprehensive documentation","Individuals and interactions over processes and tools","Responding to change over following a plan","Customer collaboration over contract negotiation"],
e:["Correct. Something working shows progress better than long documents.","The scenario is about documentation, not process or tools.","The scenario is not about a plan change.","Collaboration is related, but the core issue is documentation over working product."],
k:"Four values: individuals and interactions, working software, customer collaboration, responding to change."},

// Scrum
{c:"scrum",q:"During sprint planning, who decides how much work can be taken into the sprint?",
o:["The developers","The product owner","The Scrum Master","The sponsor"],
e:["Correct. The developers judge what they can deliver.","The product owner sets priorities, not the amount the team takes.","The Scrum Master facilitates but does not decide.","The sponsor is not part of sprint planning."],
k:"Product owner: what and in which order. Developers: how much and how."},

{c:"scrum",q:"In the middle of a sprint, a stakeholder asks for an urgent new feature. What should happen?",
o:["The product owner adds it to the product backlog","The developers add it to the current sprint so the stakeholder gets it sooner","The Scrum Master rejects it outright","The team cancels the sprint to start it"],
e:["Correct. New work goes to the product backlog for ordering.","That would put the sprint goal at risk.","Backlog decisions belong to the product owner.","Cancelling is only for a sprint goal that is no longer valid."],
k:"Change is welcome, but it goes through the backlog and the product owner."},

{c:"scrum",y:"m",n:2,q:"Which two of the following are Scrum events? (Choose two.)",
o:["Sprint review","Sprint retrospective","Phase gate review","Change control board meeting","Closing lessons learned workshop"],
e:["Correct.","Correct.","A predictive governance practice.","A predictive change control practice.","Scrum improves every sprint through retrospectives."],
k:"Scrum events: sprint, sprint planning, daily scrum, sprint review, sprint retrospective."},

{c:"scrum",q:"What is the main purpose of the daily scrum?",
o:["To inspect progress toward the sprint goal and adapt the plan","To report detailed task status for each person to the line manager","To solve every technical problem in depth","To assign tasks to each developer for the day"],
e:["Correct. It is a short planning and synchronization event for the developers.","It is not a status meeting for management.","Detailed discussions happen afterward.","Developers self-organize; tasks are not assigned from above."],
k:"Daily scrum: 15 minutes, progress toward the goal, impediments."},

{c:"scrum",q:"A story meets all its acceptance criteria, but the automated tests required by the definition of done have not been written. What is the status of the story?",
o:["Not done","Done, since the criteria are met","Done, if the product owner agrees","Partly done, so half the points count"],
e:["Correct. Done requires both the acceptance criteria and the definition of done.","Acceptance criteria are only part of done.","The definition of done is not waived case by case.","Agile teams do not count partial credit."],
k:"Done = acceptance criteria + definition of done."},

// Kanban
{c:"kan",q:"Work keeps piling up in the testing column of a Kanban board. Which practice will best expose and address this?",
o:["Setting WIP limits on the columns","Adding more columns to the board","Starting more items in development","Measuring each person's hours"],
e:["Correct. WIP limits stop new work and focus the team on the bottleneck.","More columns do not change the flow.","That makes the pile-up worse.","Hours per person do not improve flow."],
k:"Limit WIP to improve flow and reveal bottlenecks."},

{c:"kan",q:"A request arrives on Monday, work on it starts on Wednesday, and it is delivered on Friday. What is the lead time?",
o:["From Monday to Friday","From Wednesday to Friday","From Monday to Wednesday","Only Friday itself"],
e:["Correct. Lead time runs from request to delivery.","That is the cycle time.","That is the waiting time before work starts.","Lead time is a span, not a single day."],
k:"Lead time: request to delivery. Cycle time: start to finish."},

// Adaptive planning
{c:"aplan",q:"The remaining backlog is 240 story points and the team's average velocity is 30 points per two-week sprint. About how long will it take?",
o:["About 16 weeks","About 8 weeks","About 4 weeks","About 30 weeks"],
e:["Correct. 240 / 30 = 8 sprints × 2 weeks = 16 weeks.","8 is the number of sprints, not weeks.","Wrong division.","Wrong use of the numbers."],
k:"Forecast = remaining work / velocity = number of iterations."},

{c:"aplan",q:"A manager wants to rank two agile teams by comparing their velocity. What is the best response?",
o:["Velocity is team-specific and not for comparing","Agree, because velocity measures productivity","Ask both teams to use the same point scale","Compare the number of stories finished instead"],
e:["Correct. Story points are relative to each team and used for its own forecasting.","Velocity is not a productivity score.","This leads to inflated estimates.","Stories vary in size, so this comparison is also misleading."],
k:"Velocity is a planning tool for one team."},

{c:"aplan",q:"Which of the following is a well-formed user story?",
o:["As a returning customer, I want to save my card so I can pay faster","The system shall store card data in table PAY_01 with encryption","Fix the bug on the checkout page reported last week by support","Add a save button next to the card field on the payment form"],
e:["Correct. It names the user, the need, and the benefit.","A technical requirement with no user or value.","A task with no user or value.","A solution with no user need or value."],
k:"As a role, I want a goal, so that a benefit."},

{c:"aplan",q:"The sprint burndown chart stays flat for the first seven days and then drops sharply to zero on the last two days. What is the most likely interpretation?",
o:["Work is finished in large batches late in the sprint","The team is doing well, since all work got done","The sprint scope increased in the middle","The team's velocity is too low"],
e:["Correct. Big stories or late completion; the team should slice work smaller.","Work done in a rush at the end is risky.","Added scope would make the line go up.","The chart shows how work flows, not whether velocity is low."],
k:"A flat burndown that drops at the end points to large batches."},

// Business analysis
{c:"ba",q:"What is the main difference between the roles of project manager and business analyst?",
o:["The PM leads delivery; the BA defines the product's requirements","The BA manages the budget and schedule; the PM writes all the requirements","They are the same role, just named differently","The BA approves the charter; the PM executes it"],
e:["Correct. The PM focuses on the project; the BA focuses on the product and its requirements.","The roles are reversed.","They are different roles that work closely together.","The sponsor approves the charter."],
k:"PM: how to deliver. BA: what is needed and why."},

{c:"ba",q:"Which document captures the economic justification for starting a project?",
o:["Business case","Project charter","Requirements documentation","Team charter"],
e:["Correct. It shows feasibility and expected benefits.","The charter authorizes the project and refers to the business case.","Requirements describe what the product must do.","A team charter holds working agreements."],
k:"Why the project and is it worth it: the business case."},

// Elicitation
{c:"elic",q:"You need input from 200 users in several countries within a week. Which technique is most efficient?",
o:["Questionnaires","One-on-one interviews","Job shadowing","A single workshop"],
e:["Correct. Surveys reach a large, spread-out group quickly.","200 interviews take far too long.","Observation suits a few people and a specific process.","A workshop with 200 people is impractical."],
k:"Many people, far apart, little time: questionnaires."},

{c:"elic",q:"Users struggle to describe how they process orders today. Which technique will best reveal the actual process?",
o:["Observation","Questionnaire","Benchmarking","Document analysis"],
e:["Correct. Watching the work reveals what people cannot put into words.","A questionnaire depends on what people can describe.","Benchmarking compares with other organizations.","Documents may not reflect how the work is really done."],
k:"People cannot describe it: watch them do it."},

{c:"elic",q:"Sales, finance, and logistics give conflicting requirements. Which technique is best for reaching agreement quickly?",
o:["Facilitated workshop","Separate interviews","Email discussion","Online questionnaire"],
e:["Correct. It brings the functions together to reconcile differences.","Separate interviews do not resolve the conflict.","Email is slow and conflicts drag on.","Surveys collect views but do not reconcile them."],
k:"Cross-functional agreement: facilitated workshop."},

{c:"elic",q:"Users are unsure what they want from a new screen. Which technique helps them give useful feedback?",
o:["Prototyping","Document analysis","Root cause analysis","Earned value analysis"],
e:["Correct. A model gives them something concrete to react to.","There are no documents yet for a new screen.","That analyzes problems, not requirements.","That measures cost and schedule."],
k:"Unsure users: show them a prototype."},

// Requirements
{c:"req",q:"The requirement says: search results must load within 2 seconds. What type of requirement is this?",
o:["Nonfunctional","Functional","Business","Transition"],
e:["Correct. Performance is a quality the product must have.","Functional requirements describe what the product does, not how fast.","Business requirements are organizational goals.","Transition requirements are temporary, such as data migration."],
k:"Functional: what it does. Nonfunctional: how well it does it."},

{c:"req",q:"What is the main purpose of a requirements traceability matrix?",
o:["To link each requirement to its source, deliverables, and tests","To record the approved budget and the cost owner for each requirement","To assign resources to each scheduled activity","To list the risks attached to each deliverable"],
e:["Correct. It traces requirements from origin through to delivery and testing.","The budget is in the cost baseline.","Resource assignments are in the schedule.","Risks are in the risk register."],
k:"Traceability: where it came from, where it was built, how it was tested."},

{c:"req",q:"In an adaptive project, when are detailed requirements usually written?",
o:["Just before the work, during backlog refinement","All at the start, before development begins","Only after the product has been released","Only when the sponsor formally asks for them"],
e:["Correct. Detail is added just in time.","That is the predictive way.","After release is too late.","It is ongoing work for the team and product owner."],
k:"Predictive: upfront and baselined. Adaptive: just in time."},

// Prioritization
{c:"prio",q:"With a fixed release date, the team sorts features into must have, should have, could have, and won't have this time. Which technique is this?",
o:["MoSCoW","Kano model","Pareto analysis","Delphi technique"],
e:["Correct.","Kano classifies features by their effect on satisfaction.","Pareto ranks causes by frequency.","Delphi is an anonymous expert consensus method."],
k:"MoSCoW: must, should, could, won't."},

{c:"prio",q:"A stakeholder asks why a feature on the product roadmap has no detailed user stories yet. What is the best explanation?",
o:["Roadmap items are detailed in the backlog closer to the work","The roadmap is incomplete and has to be redone with full detail for every feature","The feature has quietly been cancelled","Detailed stories are written only after release"],
e:["Correct. Roadmaps stay high level; detail comes later.","Staying high level is normal for a roadmap.","Missing detail does not mean cancellation.","Stories are written before the work, not after."],
k:"Roadmap: direction over time. Backlog: detailed items."},

// Acceptance
{c:"acc",q:"Which activity confirms that the solution meets the business need from the users' point of view?",
o:["User acceptance testing","Unit testing by developers","Peer code review","Schedule review"],
e:["Correct. End users confirm it works for them.","Unit tests check pieces of code.","Code review checks internal quality.","Not related to requirements."],
k:"Is the need met? User acceptance testing and customer acceptance."},

{c:"acc",q:"What is the difference between verification and validation?",
o:["Verification checks specs; validation confirms customer needs","Verification and validation mean exactly the same thing","Validation is internal; verification is done by the customer","Verification only happens on adaptive projects"],
e:["Correct. Verification: built right. Validation: right thing built and accepted.","They are different.","It is the other way round.","Both apply to any approach."],
k:"Quality control verifies (in PMBOK 8 verified deliverables come from Monitor and Control Scope); Validate Scope validates."},

{c:"acc",y:"o",q:"Put these requirements activities in the order they usually happen.",
o:["Identify who will provide requirements","Elicit the requirements","Analyze and prioritize them","Document them and get approval","Trace them through delivery and testing"],
k:"Stakeholders, elicitation, analysis and prioritization, documentation and approval, traceability."}
];
