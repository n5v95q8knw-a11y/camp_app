/* PMBOK Guide 8th edition alignment and extra metric practice (added after the PMBOK 8 audit).
   Written in our own words for practice (unofficial). Correct option(s) first; the page shuffles them.
   Adds: glossary terms for the seven performance domains and AI, CAPM items on domains,
   PMP items on governance, AI use, and reading charts, tables and numbers. */

/* ---------- Glossary (shared by CAPM and PMP) ---------- */
window.GLOSS.push(
["prin","Governance performance domain","The PMBOK 8 domain about how the project is directed and overseen: decision rights, approvals, integrated plans, change control, quality assurance and lessons learned."],
["prin","Scope performance domain","The PMBOK 8 domain about what the project delivers: eliciting requirements, defining and structuring the scope, validating deliverables and controlling changes to them."],
["prin","Schedule performance domain","The PMBOK 8 domain about when the work happens: planning the schedule approach, sequencing and estimating work, building the schedule and keeping it on track."],
["prin","Finance performance domain","The PMBOK 8 domain about money: estimating costs, setting the budget and reserves, and monitoring financial performance against the value the project should return. Earlier editions called this area cost."],
["prin","Stakeholders performance domain","The PMBOK 8 domain about the people and groups affected by the project: identifying and analyzing them, planning their engagement and communication, and checking that it works."],
["prin","Resources performance domain","The PMBOK 8 domain about the team and physical resources: planning what is needed, sourcing and acquiring it, developing the team and managing resource use."],
["prin","Risk performance domain","The PMBOK 8 domain about uncertainty: planning risk management, identifying and assessing threats and opportunities, carrying out responses and monitoring them."],
["prin","AI in project management","Using artificial intelligence tools to help with work such as drafting documents, forecasting or analyzing data. People stay accountable for checking the output, protecting data and making the decisions."]
);

/* ---------- CAPM items: PMBOK 8 principles & domains ---------- */
window.QBANK.push(
{c:"prin",y:"m",n:3,q:"Which three are performance domains in the PMBOK Guide 8th edition? (Choose three.)",
o:["Governance","Finance","Resources","Uncertainty","Delivery","Measurement"],
e:["Correct. Governance is one of the seven domains.","Correct. Finance is one of the seven domains.","Correct. Resources is one of the seven domains.","Uncertainty was a domain name in the 7th edition; PMBOK 8 uses Risk.","Delivery was a 7th edition domain name.","Measurement was a 7th edition domain name."],
k:"PMBOK 8 domains: Governance, Scope, Schedule, Finance, Stakeholders, Resources, Risk."},

{c:"prin",kd:"Which domain?",q:"A project manager sets up a change control board and agrees who may approve changes of each size. Which PMBOK 8 performance domain does this work sit in?",
o:["Governance","Scope","Risk","Stakeholders"],
e:["Correct. Decision rights and change approval are governance.","Scope covers what is delivered, not who approves changes.","Risk covers uncertainty and responses.","Stakeholders covers engagement, not approval rules."],
k:"Governance: decision rights, oversight and change control."},

{c:"prin",kd:"Which domain?",q:"The team adds up the work package estimates, sets aside contingency and management reserves, and tracks CPI each month. Which PMBOK 8 performance domain is this?",
o:["Finance","Resources","Governance","Schedule"],
e:["Correct. Budgets, reserves and cost performance belong to Finance, which earlier editions called cost.","Resources covers people, equipment and materials, not the budget.","Governance sets who approves, but the budget work itself is Finance.","Schedule covers timing, not money."],
k:"PMBOK 8 uses the name Finance for the cost area."},

{c:"prin",kd:"Which domain?",q:"A project manager checks the team's skills, arranges training for two new members and fixes an engineer's over-allocation. Which performance domain is most involved?",
o:["Resources","Stakeholders","Schedule","Governance"],
e:["Correct. Developing and managing the team is resource work.","Stakeholders covers people affected by the project, not team development.","The over-allocation touches the schedule, but the work described is about resources.","Governance is about oversight and decisions."],
k:"Resources: plan, acquire, develop and manage the team and physical resources."},

{c:"prin",kd:"Which domain?",q:"For a new transit line, the team lists everyone affected, rates their current and desired engagement, and plans how to involve the residents' group. Which domain is this?",
o:["Stakeholders","Scope","Risk","Governance"],
e:["Correct. Identifying, analyzing and engaging stakeholders is this domain.","Scope is about the deliverables.","Opposition may be a risk, but the activity described is stakeholder engagement.","Governance is about decision rights and oversight, not engagement."],
k:"Stakeholders: identify, analyze, engage and monitor."},

{c:"prin",kd:"True or false",q:"True or false: in the PMBOK Guide 8th edition, the five groupings from initiating to closing are called focus areas.",
o:["True","False"],
e:["Correct. PMBOK 8 calls them focus areas; older editions called them process groups.","They are called focus areas in PMBOK 8."],
k:"Focus areas = the former process groups."},

{c:"prin",kd:"Concept",q:"How do the PMBOK 8 principles relate to the performance domains?",
o:["Principles guide how people act in every domain","Each principle belongs to exactly one domain","Domains replace the principles on predictive projects","Principles apply only to the Governance domain"],
e:["Correct. Principles are general guides for behavior; domains are the areas of work where they are applied.","There is no one-to-one mapping.","Both apply on every kind of project.","Principles apply across all domains."],
k:"Principles guide behavior; domains are areas of work."},

{c:"prin",kd:"Concept",q:"A team starts using an AI assistant to draft status reports and risk lists. According to current PMBOK guidance, what must stay with people?",
o:["Checking the output and owning the decisions","Nothing, since the tool is approved by the PMO","Only the formatting of reports","Choosing the colors of dashboards"],
e:["Correct. People stay accountable for checking AI output and for the decisions based on it.","An approved tool still needs people to check its output.","Formatting is the least important part.","This misses the point of accountability."],
k:"AI can help, but people stay accountable."},

{c:"prin",kd:"Which domain?",q:"Requirements are elicited in workshops, the work is broken down into a WBS, and the customer formally accepts each deliverable. Which performance domain covers all of this?",
o:["Scope","Schedule","Stakeholders","Finance"],
e:["Correct. Eliciting requirements, structuring the work and validating deliverables is scope work.","The schedule uses the WBS but does not create it.","Stakeholders take part, but the work is about scope.","No money is discussed."],
k:"Scope: requirements, WBS, validation, scope control."}
);

/* ---------- PMP items ---------- */
window.PBANK = (window.PBANK||[]).concat([

{c:"x_risk",kd:"Read the chart",q:"The risk burndown chart shows the total expected value of open threats at each month end. What is the best reading of month 5?",
fig:{t:"bar",x:["M1","M2","M3","M4","M5","M6"],s:[{n:"Open threat exposure ($k)",v:[180,150,120,95,140,110],lab:1}],yl:"$ thousands",step:50},
o:["New or larger threats appeared, so the team should review the register and responses","The risk responses stopped working completely in month 5, so all of them should be replaced","The chart is wrong, because exposure can only go down over time","The contingency reserve was spent in month 5"],
e:["Correct. A rise means exposure grew, usually from new risks or higher ratings; review them and their responses.","One rise does not show that all responses failed.","Exposure can rise when new risks are found.","Reserve use is not what this chart shows."],
k:"A risk burndown should fall over time; a rise calls for a review."},

{c:"x_fin",kd:"Calculation",q:"Use the decision table. Each option has a base cost and a chance of extra cost. What is the expected cost of the cheaper option, in dollars?",
tb:[["Option","Base cost ($)","Chance of extra cost","Extra cost ($)"],["Build in house","300,000","30%","100,000"],["Buy from vendor","340,000","10%","50,000"]],
y:"n",a:330000,tol:0,pre:"$",
x:"Build: 300,000 + 0.3 × 100,000 = 330,000. Buy: 340,000 + 0.1 × 50,000 = 345,000. The cheaper expected cost is 330,000.",
k:"Expected cost = base cost + probability × extra cost; pick the lower one."},

{c:"x_stat",kd:"Calculation",q:"BAC is $400,000, EV is $150,000 and AC is $200,000. What cost performance (TCPI) must the remaining work reach to finish within the original budget?",
y:"n",a:1.25,tol:0.01,
x:"TCPI = (BAC − EV) / (BAC − AC) = (400,000 − 150,000) / (400,000 − 200,000) = 250,000 / 200,000 = 1.25.",
k:"TCPI above 1 means the rest of the work must be done more efficiently than planned."},

{c:"x_stat",kd:"What next?",q:"After four months the CPI has stayed near 0.75, and the TCPI needed to meet the original budget is now 1.25. What should the project manager do?",
o:["Show the sponsor a realistic EAC and ask whether to change the budget or scope","Keep reporting the original budget, since the TCPI can still be reached with effort","Ask the team to work unpaid overtime to raise the CPI","Wait one more month before saying anything, in case the numbers improve"],
e:["Correct. A jump from 0.75 to 1.25 is unlikely, so the sponsor needs an honest forecast and a decision.","Reaching 1.25 after months at 0.75 is not realistic.","Unpaid overtime is not an acceptable fix and hides the problem.","Waiting delays a decision the sponsor needs now."],
k:"When the TCPI is far above the CPI, the budget is probably not reachable: escalate with a new EAC."},

{c:"x_sch",kd:"Calculation",q:"An activity has an optimistic estimate of 10 days, a most likely estimate of 16 days and a pessimistic estimate of 28 days. Using PERT, what is the upper end of the range with about 95% confidence, in days?",
y:"n",a:23,tol:0,u:"days",
x:"E = (10 + 4 × 16 + 28) / 6 = 102 / 6 = 17 days. σ = (28 − 10) / 6 = 3 days. 95% ≈ E ± 2σ = 11 to 23 days, so the upper end is 23.",
k:"About 95% of outcomes fall within ±2σ of the PERT estimate."},

{c:"x_agile",kd:"Read the chart",q:"The chart shows the team's velocity over six sprints. The product owner wants a firm release date based on the average. What is the best response?",
fig:{t:"bar",x:["S1","S2","S3","S4","S5","S6"],s:[{n:"Velocity (points)",v:[42,18,40,22,45,20],lab:1}],yl:"Story points",step:10},
o:["Give a date range instead, and look into the swings with the team","Use the average of 31 points, since an average always smooths out the swings","Use the best sprint, 45 points, to keep the date ambitious","Ask the team to commit to 40 points in every sprint from now on, so that the date can be fixed"],
e:["Correct. Velocity alternates between about 20 and 43, so a forecast should be a range, and the cause needs a look.","The average hides a pattern that makes any single date unreliable.","The best sprint gives an over-optimistic date.","Setting a target velocity invites inflated estimates."],
k:"Unstable velocity gives unreliable forecasts; give a range and look for the cause."},

{c:"x_agile",kd:"Read the chart",q:"The chart shows work in progress (WIP) and average lead time for a Kanban team over five weeks. What should the team do?",
fig:{t:"line",x:["W1","W2","W3","W4","W5"],s:[{n:"WIP (items)",v:[8,11,14,18,22],lab:1},{n:"Lead time (days)",v:[5,6,8,11,14],lab:1}],yl:"Items / days",step:5},
o:["Set WIP limits and finish items before starting new ones","Add more columns to the board so that each item moves through the stages faster","Start more items each week to keep everyone busy","Stop measuring lead time, since it keeps changing"],
e:["Correct. Lead time grows with WIP (Little's Law); limiting WIP brings it down.","More columns do not reduce the amount of work in progress.","Starting more work raises WIP and lead time further.","The measure shows a real problem and should be kept."],
k:"More WIP with the same throughput means longer lead time."},

{c:"x_qual",kd:"Calculation",q:"Use the cost of quality table. What is the total cost of nonconformance, in dollars?",
tb:[["Item","Cost ($)"],["Training","20,000"],["Testing","35,000"],["Inspection","15,000"],["Rework","50,000"],["Warranty claims","40,000"]],
y:"n",a:90000,tol:0,pre:"$",
x:"Nonconformance = internal failure (rework 50,000) + external failure (warranty claims 40,000) = 90,000. Training, testing and inspection are costs of conformance.",
k:"Conformance: prevention and appraisal. Nonconformance: internal and external failure."},

{c:"x_scope",kd:"Read the chart",q:"The project delivered a new self-service portal. The chart compares the planned and actual monthly savings after launch. What should the project manager recommend?",
fig:{t:"line",x:["M1","M2","M3","M4","M5","M6"],s:[{n:"Planned savings ($k)",v:[10,20,30,40,50,60],lab:1},{n:"Actual savings ($k)",v:[8,14,18,21,23,24],d:1,lab:1}],yl:"$ thousands",step:20},
o:["Report the gap to the benefits owner and look for its causes","Close the project quickly, because the portal was delivered on time and within scope","Change the planned figures so they match the actual results","Ignore the gap until the end of the year, when the organization normally reviews all benefits"],
e:["Correct. Actual benefits are falling further behind plan; the owner needs to know and the causes need to be found.","Delivery on time does not mean the value is being realized.","Changing the plan hides the problem.","Waiting lets the gap grow."],
k:"Track benefits after delivery and act on gaps."},

{c:"x_fin",kd:"Calculation",q:"BAC is $600,000 and the cumulative CPI is 0.8. Assuming cost performance continues, what is the variance at completion (VAC)? Enter a negative number for an overrun.",
y:"n",a:-150000,tol:0,pre:"$",
x:"EAC = BAC / CPI = 600,000 / 0.8 = 750,000. VAC = BAC − EAC = 600,000 − 750,000 = −150,000.",
k:"VAC = BAC − EAC; negative means a forecast overrun."},

{c:"x_gov",q:"A new program follows the PMBOK Guide 8th edition. Two months in, nobody knows who may approve a scope change worth $50,000, and changes wait for weeks. What should the project manager set up first?",
o:["Decision rights with approval limits and an escalation path","A larger change log template with more fields","A weekly meeting where the whole team votes on every change","A rule that no changes are allowed until the end of the program"],
e:["Correct. Clear decision rights and thresholds are the core of the Governance domain and unblock changes.","A bigger template does not say who decides.","Voting by the whole team is not a governance structure for approvals.","Banning changes ignores real needs."],
k:"Governance: who decides what, up to which limit, and where it escalates."},

{c:"x_cmp",q:"A team member wants to paste customer contracts into a public AI chatbot to summarize them for the project. What should the project manager do first?",
o:["Check the company's AI and data policies first","Allow it, because the summaries save time and the tool is free to use","Ask the team member to use a personal account instead","Forbid all AI tools on the project for good"],
e:["Correct. Contracts may hold confidential data, so company policy and data rules come first.","Saving time does not outweigh confidentiality rules.","A personal account does not fix the data risk.","A blanket ban ignores approved, safe uses."],
k:"Before using AI tools, check data protection and organizational policy."},

{c:"x_team",kd:"What next?",q:"A developer uses an AI tool to estimate all sprint tasks and presents its numbers to the team as final. What should the project manager encourage?",
o:["Have the team review the AI estimates before committing","Use the AI numbers as they are, since the tool is faster than the team","Replace team estimation with the AI tool for the rest of the project","Ask the product owner to choose between the AI numbers and the team's own numbers"],
e:["Correct. AI output can help, but the people doing the work own the estimates and the commitment.","Speed does not make the numbers right.","This removes team ownership of estimates.","The product owner does not estimate the work."],
k:"AI can support estimation; the team stays accountable for it."},

{c:"x_plan",q:"A small internal project of six weeks must follow a PMO template that lists 25 documents. Most of them would never be read. What should the project manager do?",
o:["Agree with the PMO which documents to keep","Produce all 25 documents, since the PMO template is mandatory for every project","Skip the template quietly and tell no one","Ask the sponsor to cancel the PMO's standards"],
e:["Correct. Tailoring the approach to the project, with the PMO's agreement, keeps governance and saves effort.","Producing unread documents wastes effort without adding value.","Ignoring the PMO breaks governance.","The sponsor is not the right person to remove PMO standards."],
k:"Tailor processes and documents to the project, in agreement with governance."},

{c:"x_stat",kd:"Read the table",q:"The table shows two releases of the same product. Which statement is best supported by the data?",
tb:[["Release","Points delivered","Defects found by users"],["R1","120","6"],["R2","180","27"]],
o:["Quality fell as output rose, so it needs attention","R2 is clearly the better release, because 50% more points were delivered","R1 was a waste, because fewer points were delivered","Defects do not matter if velocity goes up"],
e:["Correct. Defects per point went from 0.05 to 0.15, so faster delivery came with lower quality.","More points with many more defects is not clearly better.","R1 delivered fewer points but with far fewer defects.","Defects found by users reduce value."],
k:"Read output and quality metrics together."}

]);
