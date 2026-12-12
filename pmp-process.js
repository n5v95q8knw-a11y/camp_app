/* PMP practice items: Process domain (41% of the exam). Written for practice (unofficial).
   Correct option(s) first, the page shuffles them. Same fields as the CAPM bank. */
window.PBANK = (window.PBANK||[]).concat([

/* ===================== Development approach & integrated planning ===================== */
{c:"x_plan",q:"A utility company plans a project to replace 40 km of underground cable under strict permits, and to build a customer outage map whose features are still unclear. Which development approach is most suitable?",
o:["Hybrid: predictive for the cable work and adaptive for the outage map","Fully predictive for both parts, with a detailed design of the map approved before work starts","Fully adaptive for both parts","Predictive for the outage map and adaptive for the cable work"],
e:["Correct. Each part uses the approach that fits its certainty and constraints.","Baselining unclear map features early would cause rework.","Permitted construction with fixed designs suits a plan-driven approach.","This reverses the fit of each approach."],
k:"Recommend the approach per part of the work: certainty and cost of change drive the choice."},

{c:"x_plan",kd:"First step",q:"The project manager has just received a signed charter for a complex program of work. What should be done first when developing the project management plan?",
o:["Assess the project's needs and complexity to decide the approach","Create the detailed schedule for the whole project","Ask the team to start the first deliverable while planning continues","Copy the plan from the last similar project without changes, since it worked well and saves planning time"],
e:["Correct. Tailoring starts with understanding the project's needs and complexity.","Detailed scheduling comes after the approach is chosen.","Starting work before the approach is clear risks rework.","Earlier plans can help, but they must be tailored."],
k:"Assess needs, complexity and magnitude before choosing the approach and building the plan."},

{c:"x_plan",q:"Which statement best describes an integrated project management plan?",
o:["It combines all subsidiary plans and baselines so that they work together","It is the schedule with costs added to each task","It is a list of all project documents, who owns them and where each one is stored","It is approved once and never changed"],
e:["Correct. Integration means the parts work together and are maintained together.","Schedule and cost are only parts of the plan.","A document register is not the plan.","The plan is maintained through change control."],
k:"The integrated plan links scope, schedule, cost, quality, risk and the other plans."},

{c:"x_plan",kd:"Best response",q:"While reviewing the consolidated plans of three related projects, the project manager finds that two of them need the same test lab in the same month. What should the project manager do?",
o:["Raise the dependency with the other project managers before baselines are set","Book the lab first so that this project is protected, and let the other project manager find another slot","Assume the PMO will sort out the clash later","Remove the lab testing from the plan"],
e:["Correct. Assessing consolidated plans is meant to find such dependencies and gaps early.","Grabbing the resource harms the other project and the organization.","Assuming someone else will fix it lets the conflict grow.","Removing testing would hurt quality."],
k:"Check consolidated plans for dependencies, gaps and continued business value."},

{c:"x_plan",q:"The sponsor asks the project manager to include sustainability information, such as energy use of the new data center, in the project plan. How should the project manager treat this?",
o:["As a critical information requirement for planning and reporting","As optional detail to add only if time allows","As a matter for the operations team to handle after handover, once the data center is running","As outside the project's scope by definition"],
e:["Correct. The outline names sustainability as a possible critical information requirement.","Treating it as optional ignores the sponsor's need.","Design choices during the project determine energy use.","It can be part of scope and requirements."],
k:"Identify critical information requirements, such as sustainability, during planning."},

{c:"x_plan",kd:"Situation",q:"A team must estimate effort for a new type of work with no historical data. Experts disagree strongly. Which technique helps reach a more reliable estimate?",
o:["Wideband Delphi, with anonymous estimate rounds","Analogous estimating from an unrelated project","Asking the most senior expert to decide","Using the sponsor's target date and working backwards to the effort that would fit it"],
e:["Correct. Anonymous rounds reduce the influence of seniority and converge on a better estimate.","An unrelated analogy is not reliable.","One senior opinion ignores others' knowledge.","A target date is a constraint, not an estimate."],
k:"Delphi reduces bias and dominant voices when estimating with experts."},

{c:"x_plan",q:"A project manager plans to collect data on defect rates, cycle time and customer feedback during the project. What is the main purpose?",
o:["To make informed decisions based on evidence rather than opinion","To meet the PMO's reporting template and its monthly deadline for project data","To judge individual team members","To prove the project was successful at closure"],
e:["Correct. Collecting and analyzing data supports better decisions.","Reporting is a use, but not the main purpose.","Using team metrics to judge individuals harms trust.","Data is for steering, not only for proving success."],
k:"Collect and analyze data to make informed project decisions."},

{c:"x_plan",kd:"What next?",q:"Halfway through the project, the market changes and two planned deliverables may no longer bring value. What should the project manager do?",
o:["Check with the sponsor that the remaining work still supports the business case","Continue as planned, since the baseline was approved by the sponsor and the steering committee","Cancel the two deliverables immediately","Wait for the closing phase to assess value"],
e:["Correct. Plans must be checked for continued business value.","An approved baseline can and should change if value changes.","Cancelling needs analysis and change control.","Waiting may waste money on work without value."],
k:"Maintain the plan and keep checking that it still delivers business value."},

{c:"x_plan",y:"m",n:2,kd:"Choose 2",q:"Which two factors point toward an adaptive approach?",
o:["Requirements are expected to change as users try early versions","The product can be delivered in small, usable increments","Strict regulations require full design approval before work starts","The cost of changing the product after it is built is very high","The team has never worked together and the customer is unavailable"],
e:["Correct. Changing requirements favor short feedback cycles.","Correct. Incremental delivery is a core condition for agile.","Full upfront approval favors predictive.","High change cost favors predictive.","An unavailable customer makes agile harder."],
k:"Adaptive fits high uncertainty, frequent feedback and incremental delivery."},

{c:"x_plan",q:"A project manager wants to deliver an ERP system to five countries. The team proposes going live in one pilot country first, then rolling out to the others. What is this decision part of?",
o:["The project execution strategy","The scope baseline","The risk register","The stakeholder register"],
e:["Correct. How and in what order the work will be delivered is the execution strategy.","Scope defines what is delivered, not the rollout order.","A pilot may reduce risk, but the decision is a strategy choice.","The stakeholder register lists stakeholders."],
k:"Execution strategy: how the work will be done and delivered, such as phased rollout or outsourcing."},

{c:"x_plan",kd:"Concept",q:"Which statement about tailoring is correct?",
o:["Tailoring adapts processes and artifacts to fit the project","Tailoring means skipping processes the team does not like","Tailoring is only allowed on agile projects","Tailoring is done once by the PMO, and the same tailored method is then used for all projects"],
e:["Correct. Tailoring fits the way of working to the specific project.","Tailoring is deliberate adaptation, not avoidance.","Predictive and hybrid projects are tailored too.","Each project should be tailored to its own context."],
k:"Tailor the approach to the project's needs, size, risk and culture."},

{c:"x_plan",q:"A new project is similar to one completed last year. Which source should the project manager use first when estimating?",
o:["Historical data and lessons learned from the previous project","The sponsor's preferred budget","A new set of expert interviews, started from scratch so that the estimates are fresh","An industry average from the internet"],
e:["Correct. Historical data from similar work is a strong basis for estimates.","A preferred budget is a constraint, not an estimate.","Interviews help, but ignoring available history wastes effort.","Generic averages are less relevant than own history."],
k:"Use benchmarks and historical data from the organization's process assets."},

{c:"x_plan",kd:"True or false",q:"True or false? In a hybrid project, it is acceptable for the overall project management plan to include both a predictive schedule for some work and a product backlog for other work.",
o:["True","False"],
e:["Correct. A hybrid plan combines artifacts from both approaches.","Hybrid planning mixes predictive and adaptive artifacts by design."],
k:"Hybrid plans combine predictive and adaptive artifacts in one integrated plan."},

{c:"x_plan",q:"A team estimates that work packages will need 1,200 hours of senior engineer time. The two senior engineers have 600 hours each available, but one is booked on another project for half of that time. What is the best next step?",
o:["Raise the 300-hour gap now and plan options to close it","Assume the engineers will work overtime to cover the gap, since it is only a few weeks","Lower the estimate to fit the available hours","Start the work and resolve the gap later"],
e:["Correct. Estimates must be matched with real availability; the 300-hour gap needs a plan.","Planned overtime is unsustainable and hides the problem.","Changing the estimate to fit capacity is not honest estimating.","Delaying the issue increases its impact."],
k:"Estimate work effort and resource requirements, then reconcile them with availability."},

/* ===================== Agile & hybrid delivery practices ===================== */
{c:"x_agile",q:"In the middle of a sprint, the sponsor asks the team to add an urgent feature. The sprint goal would be at risk. What should happen?",
o:["The product owner decides with the sponsor; normally it goes to the next sprint","The team adds the feature right away and drops other sprint work without discussing it with anyone","The project manager tells the sponsor that sprints cannot change under any condition","The team works overtime to fit the feature in"],
e:["Correct. The product owner manages priorities and protects the sprint goal.","Silently changing the sprint undermines the team's commitment.","In extreme cases a sprint can be cancelled by the product owner.","Overtime is not a sustainable answer."],
k:"Protect the sprint goal; new work normally goes through the product owner to the backlog."},

{c:"x_agile",kd:"Read the chart",q:"The cumulative flow diagram shows the number of items in each state over 6 weeks. What does it most likely indicate?",
fig:{t:"line",x:["W1","W2","W3","W4","W5","W6"],s:[{n:"Done",v:[4,8,11,13,14,15]},{n:"Testing (cumulative)",v:[8,15,24,33,42,51]},{n:"In progress (cumulative)",v:[14,22,31,40,49,58]}],yl:"Items",step:10},
o:["A bottleneck in testing: work keeps entering testing faster than it is finished","The team is finishing work faster each week as it gains experience with the product","Too few items are being started","The backlog is running out of work"],
e:["Correct. The widening gap between Testing and Done shows work piling up in testing.","Done is growing more slowly each week, not faster.","Items are still being started at a steady rate.","Work keeps entering the flow, so the backlog is not empty."],
k:"In a CFD, a band that keeps widening shows a bottleneck in that state."},

{c:"x_agile",q:"A hybrid project uses a predictive schedule for hardware and two-week sprints for software. The software team cannot test without hardware prototypes, which are late. What should the project manager do?",
o:["Make the dependency visible and adjust both plans together","Tell the software team to wait until the prototypes arrive","Ask the hardware team to skip some quality checks so that the prototypes can be delivered faster","Move all software work to the end of the project"],
e:["Correct. Hybrid projects need active coordination of dependencies between approaches.","Waiting wastes team capacity; other work or simulators may be possible.","Skipping quality checks creates bigger problems.","Pushing all software to the end removes the benefit of iterations."],
k:"Coordinate dependencies between predictive and adaptive parts of a hybrid project."},

{c:"x_agile",kd:"Concept",q:"What is the main purpose of a sprint retrospective?",
o:["For the team to inspect how it works and agree improvements","To show the completed work to stakeholders and collect their feedback on the product","To plan the work of the next sprint","To report progress to the steering committee"],
e:["Correct. The retrospective focuses on the team's process and collaboration.","That is the sprint review.","That is sprint planning.","Reporting is not the purpose of the retrospective."],
k:"Retrospective: inspect and adapt how the team works."},

{c:"x_agile",q:"An agile team's velocity has been 32, 30 and 34 points in the last three sprints. The product owner asks if 40 points can be committed in the next sprint to meet a date. What is the best response?",
o:["Plan around observed velocity and discuss scope options","Agree to 40 points to keep the product owner happy","Increase story point values so the number reaches 40","Plan 40 points and add overtime for the team to make it work, then review after the date"],
e:["Correct. Velocity is a planning aid; meet dates by prioritizing scope.","Overcommitting leads to missed goals and lower quality.","Inflating points changes the number without more work done.","Overtime is not a sustainable planning tool."],
k:"Use velocity honestly; adjust scope, not the numbers."},

{c:"x_agile",y:"m",n:2,kd:"Choose 2",q:"Which two practices help several agile teams deliver one product together?",
o:["A shared product backlog with one product owner or a clear product owner group","Regular joint planning and integration of work across teams","Each team defining its own definition of done independently","Each team releasing on its own schedule with no coordination","Measuring and comparing each team's velocity publicly"],
e:["Correct. One backlog keeps priorities aligned.","Correct. Joint planning and integration reduce dependency problems.","Different definitions of done make integration risky.","Uncoordinated releases break the product.","Velocity is team-specific and should not be compared."],
k:"Scaling: shared backlog, shared definition of done, joint planning and frequent integration."},

{c:"x_agile",kd:"Best response",q:"The daily stand-up regularly lasts 40 minutes because people solve problems during it. What should the project manager suggest?",
o:["Keep it to coordination and hold follow-ups right after","Cancel the stand-up and use a chat channel","Make the stand-up weekly instead of daily","Let it continue as it is, since solving problems together with the whole team is valuable"],
e:["Correct. The stand-up is short; detailed discussion happens after it with only those needed.","Removing the stand-up loses daily coordination.","Weekly meetings lose the daily rhythm.","Long stand-ups waste the time of people not involved."],
k:"Timebox the stand-up; take detailed discussions offline."},

{c:"x_agile",q:"A team is new to agile and moving from a predictive culture. Stakeholders still expect a full requirements document before any work begins. What should the project manager do?",
o:["Explain the approach, agree a light vision and roadmap, and show early value","Write the full requirements document first to satisfy stakeholders, and only then start working in sprints","Start sprints without telling stakeholders about the change","Return to a predictive approach to avoid conflict"],
e:["Correct. Educate, agree what upfront work is useful, and build trust through delivery.","A full upfront document defeats the purpose of the adaptive approach.","Hiding the approach damages trust.","The approach should fit the work, not avoid discussion."],
k:"Support the transition to agile through education, light upfront planning and visible early value."},

{c:"x_agile",kd:"Which term?",q:"The whole team stops picking up new stories and works together on one blocked story until it is finished. What is this practice called?",
o:["Swarming","Pair programming","Timeboxing","Backlog refinement"],
e:["Correct. Several or all members focus on one item to finish it.","Pair programming involves two people at one workstation.","Timeboxing limits the time for an activity.","Refinement prepares future backlog items."],
k:"Swarming finishes work faster and reduces work in progress."},

{c:"x_agile",q:"A Kanban team's WIP limit for the review column is 3. Three items are already in review, and a developer has finished a new item. What should the developer do?",
o:["Help review the items already in review","Move the item into review anyway, since it is ready","Start another new item from the backlog","Ask the project manager to raise the WIP limit to 4 so that the finished item can move on"],
e:["Correct. WIP limits make the team swarm on the constraint.","Breaking the limit hides the bottleneck.","Starting more work increases work in progress.","Raising the limit should follow analysis, not a single event."],
k:"Respect WIP limits: stop starting, start finishing."},

{c:"x_agile",kd:"Concept",q:"Which statement about story points is correct?",
o:["They are a relative, team-specific measure of size","They convert directly into hours of work","They can be used to compare productivity between teams working on the same product","They are assigned by the product owner"],
e:["Correct. Points are relative and team-specific.","Points are not hours.","Points differ between teams and should not be compared.","The developers estimate points."],
k:"Story points are relative, team-specific estimates."},

{c:"x_agile",q:"A product owner is rarely available, and the team often waits days for answers. What should the project manager do?",
o:["Discuss the impact with the product owner and agree availability or a delegate","Have the team make the product decisions on its own whenever the product owner cannot be reached","Ask the sponsor to replace the product owner immediately","Accept the delays as part of agile work"],
e:["Correct. Address the impediment directly and agree a workable solution.","The team may guess wrong about value without the product owner.","Replacement is a last resort after discussion.","Waiting for answers is waste that should be removed."],
k:"An unavailable product owner is a major impediment; address it directly."},

{c:"x_agile",kd:"True or false",q:"True or false? In a hybrid project, a release planned with a backlog can still be reported against milestone dates in the overall schedule.",
o:["True","False"],
e:["Correct. Hybrid reporting often links iterations to milestones.","Milestones and iterations can coexist in hybrid reporting."],
k:"Hybrid projects connect iteration plans to higher-level milestones."},

{c:"x_agile",q:"A team spends most of each sprint fixing defects from earlier sprints, and new feature work keeps slipping. What is the best long-term action?",
o:["Strengthen the definition of done and automate testing","Stop fixing defects until the features are finished","Add a separate testing phase at the end of the release to catch all the defects in one place","Ask testers to work longer hours"],
e:["Correct. Building quality in prevents the defect backlog from growing.","Ignoring defects increases technical debt.","A late testing phase returns to old problems and delays feedback.","Longer hours do not fix the root cause."],
k:"Quality is built in each sprint through a strong definition of done."},

{c:"x_agile",kd:"What next?",q:"At sprint planning, the team cannot estimate a story because nobody understands the new payment API it depends on. What should the team do?",
o:["Plan a timeboxed spike, then estimate the story","Estimate the story at the maximum points to be safe","Remove the story from the backlog","Start the story now and estimate it at the end of the sprint, once the team understands the API"],
e:["Correct. A spike reduces uncertainty so that the story can be estimated.","A padded guess hides the uncertainty.","The story may still be valuable.","Estimates after the work do not help planning."],
k:"Use spikes to reduce technical uncertainty before committing."},

/* ===================== Scope, requirements & value delivery ===================== */
{c:"x_scope",q:"Stakeholders cannot agree on what is in scope for the first phase. The charter is approved. What should the project manager do?",
o:["Facilitate a workshop to agree what is in and out of scope","Define the scope personally and send it to stakeholders for information, to save meeting time","Start the work and let scope emerge","Ask the sponsor to decide the scope alone"],
e:["Correct. Scope needs stakeholder agreement, best reached together.","Scope written without agreement leads to disputes later.","Letting scope emerge without agreement invites scope creep, even on agile projects.","The sponsor approves, but stakeholders should take part in defining scope."],
k:"Define scope and obtain stakeholder agreement on it."},

{c:"x_scope",kd:"Best response",q:"A team member adds an extra report the customer never asked for, believing it will delight them. What is the best response from the project manager?",
o:["Explain that this is gold plating and channel ideas through the product owner","Praise the initiative in front of the team and encourage more extras like it on other deliverables","Remove the report quietly after delivery","Charge the customer for the report"],
e:["Correct. Gold plating adds cost and risk without agreement.","Encouraging extras increases risk and undermines scope control.","Hiding it does not address the behavior.","Charging for something not requested is not appropriate."],
k:"Gold plating means adding unrequested features; avoid it and channel ideas properly."},

{c:"x_scope",q:"The team has identified 12 features. The product owner wants to deliver value as early as possible. What is the best approach?",
o:["Rank by value and effort and release the most valuable set first","Build the features in the order they were requested","Build the easiest features first to show quick progress and build confidence with the sponsor","Deliver all 12 features at once at the end"],
e:["Correct. Value-based prioritization and incremental delivery bring benefits early.","Request order says nothing about value.","Easy does not mean valuable.","A single late release delays all value."],
k:"Prioritize by value and stakeholder feedback; deliver incrementally."},

{c:"x_scope",kd:"Concept",q:"What is the main purpose of a measurement system for benefits?",
o:["To check whether the expected business value is delivered","To measure how many hours each person worked","To track the number of change requests raised and approved during each phase","To calculate the project manager's bonus"],
e:["Correct. Benefits tracking links outputs to the business value promised.","Hours worked measure effort, not benefits.","Change counts are a process measure.","It is not about individual pay."],
k:"Verify that a measurement system is in place to track benefits."},

{c:"x_scope",y:"m",n:2,kd:"Choose 2",q:"Which two actions help ensure value-based delivery on a hybrid project?",
o:["Identify the value components with key stakeholders early","Examine the business value regularly as conditions change","Fix the scope at the start and avoid any changes","Measure success only by on-time delivery of all features","Let each developer choose which features to build first"],
e:["Correct. Knowing what value means is the starting point.","Correct. Value must be reassessed during the project.","Fixed scope can block value when needs change.","On time does not guarantee value.","Priorities should follow value and the product owner, not personal choice."],
k:"Identify value early, prioritize by it, and keep examining it."},

{c:"x_scope",q:"While decomposing the scope of a predictive project, the team reaches a level where each element can be estimated, assigned and tracked. What is this level called?",
o:["Work package","Control account","Epic","Activity list"],
e:["Correct. The work package is the lowest level of the WBS.","A control account groups work packages for management control.","An epic is an agile backlog item.","Activities are derived from work packages for scheduling."],
k:"Break down scope until work packages can be estimated and managed."},

{c:"x_scope",kd:"What next?",q:"The customer has formally accepted the deliverables from phase one. What is this an outcome of?",
o:["Validate Scope","Manage Quality Assurance","Monitor and Control Scope","Close Project or Phase"],
e:["Correct. Validate Scope gains formal acceptance of deliverables.","Manage Quality Assurance makes sure processes are followed well; it does not give acceptance.","Monitor and Control Scope tracks scope and verifies deliverables before validation.","Closing comes after acceptance."],
k:"Verified deliverables come from Monitor and Control Scope; Validate Scope gets customer acceptance."},

{c:"x_scope",q:"An agile team has delivered a minimum viable product, and users are giving mixed feedback. What should the team do next?",
o:["Use the feedback to decide whether to continue, pivot or stop","Continue with the original backlog regardless of feedback","Wait for a full year of usage data before changing anything, so that the decision is well supported","Ask the sponsor to rate the product instead of users"],
e:["Correct. An MVP exists to learn and adjust.","Ignoring feedback misses the point of an MVP.","Waiting too long wastes the learning opportunity.","Users are the key source of feedback on value."],
k:"Use MVPs and increments to learn and adapt to what users value."},

{c:"x_scope",kd:"Which is NOT",q:"Which of these is NOT a good way to evaluate delivery options that demonstrate value?",
o:["Choosing the option with the most features regardless of use","Running a pilot with a small user group","Releasing a feature behind a toggle to measure its use","Comparing options against agreed success metrics"],
e:["Correct, this is not good. More features do not mean more value.","Pilots show real value in a safe way.","Toggles allow controlled measurement of value.","Success metrics give a fair comparison."],
k:"Evaluate delivery options by the value they actually show."},

{c:"x_scope",q:"A requirements traceability matrix shows that two delivered features cannot be traced to any business objective. What does this most likely indicate?",
o:["Possible scope creep or gold plating","A strong project that has delivered extra value beyond what the customer asked for","A missing stakeholder register","An error in the cost baseline"],
e:["Correct. Untraced features may lack a business reason.","Features without a link to objectives may not add value.","The stakeholder register is unrelated to traceability.","The cost baseline does not show traceability."],
k:"Traceability links requirements to objectives and helps spot unneeded scope."},

{c:"x_scope",kd:"Read the chart",q:"The burnup chart shows completed work and total scope in story points over 6 sprints. What best explains why the release date looks at risk?",
fig:{t:"line",x:["S1","S2","S3","S4","S5","S6"],s:[{n:"Total scope",v:[200,215,235,250,270,290],lab:1},{n:"Completed",v:[30,62,95,128,160,192],lab:1}],yl:"Story points",step:50},
o:["Total scope keeps growing almost as fast as completed work","The team's velocity is falling each sprint, so less work is completed than before","The team has completed no work in the last two sprints","The scope was reduced in sprint 4"],
e:["Correct. Completed work grows about 32 points a sprint, but scope grows about 18 points a sprint, so the gap closes slowly.","Completed work rises by about 32 points every sprint, so velocity is steady.","Completed points rise every sprint.","The total scope line keeps rising."],
k:"A burnup chart shows scope changes separately from progress."},

{c:"x_scope",kd:"True or false",q:"True or false? On an agile project, scope can change, but the product goal and agreed priorities still guide which changes are accepted.",
o:["True","False"],
e:["Correct. Change is welcome when it supports value and the product goal.","Agile does not mean accepting every change without thought."],
k:"Agile scope is flexible but guided by the product goal and value."},

/* ===================== Resources & procurement ===================== */
{c:"x_res",q:"A project needs a specialized drilling contractor. The scope is well defined and unlikely to change. Which contract type is usually best for the buyer?",
o:["Firm fixed price","Time and materials","Cost plus fixed fee","Cost plus award fee"],
e:["Correct. Clear, stable scope lets the seller price the work and carry the cost risk.","T&M suits unclear or small scope.","Cost-plus puts cost risk on the buyer.","Cost-plus award fee is for complex work where performance is hard to define."],
k:"Clear scope: fixed price. Unclear scope: cost-reimbursable or T&M."},

{c:"x_res",kd:"Best response",q:"A supplier delivers equipment that meets the specifications but arrives two weeks late, breaking a contract clause. The project can absorb the delay. What should the project manager do?",
o:["Record the breach and follow the contract's terms","Ignore it, since the project can absorb the delay","Terminate the contract immediately","Withhold all payment until the supplier apologizes in writing and promises to deliver on time"],
e:["Correct. Manage the contract as written and keep the relationship productive.","Ignoring breaches weakens the contract and sets a precedent.","Termination is excessive for a delay the project can absorb.","Withholding payment beyond the contract terms can create a dispute."],
k:"Manage suppliers and contracts according to the agreement; document and address issues."},

{c:"x_res",q:"Before a negotiation with a key vendor, the project manager identifies that another vendor could provide the same service at a slightly higher cost. What is this alternative called?",
o:["BATNA","Point of total assumption","Make-or-buy analysis","Source selection criteria"],
e:["Correct. The best alternative to a negotiated agreement sets the walk-away point.","PTA is a fixed-price incentive contract calculation.","Make-or-buy decides whether to build in-house or buy.","Selection criteria are used to rate proposals."],
k:"Know your BATNA before negotiating; it defines when to walk away."},

{c:"x_res",kd:"Read the chart",q:"The resource histogram shows the number of electricians needed each week. Only 6 electricians are available. What should the project manager consider first?",
fig:{t:"bar",x:["W1","W2","W3","W4","W5","W6","W7","W8"],s:[{n:"Electricians needed",v:[3,4,6,9,8,5,4,2],lab:1}],yl:"Electricians",step:2},
o:["Resource leveling or smoothing within float","Hiring 9 electricians for the whole project so that the peak is always covered","Ignoring the peak, since it lasts only two weeks","Reducing the scope of the electrical work"],
e:["Correct. First try to rearrange work within float to fit available resources.","Hiring for the peak leaves people idle most of the time.","The peak exceeds capacity and will cause delays if ignored.","Scope reduction is a last resort, not a first step."],
k:"Use leveling or smoothing to match resource demand to availability."},

{c:"x_res",q:"A vendor's performance has dropped over three months: delivery times are slipping and quality is falling. What should the project manager do first?",
o:["Review performance with the vendor and agree corrective actions","Start looking for a new vendor quietly, without telling the current one about the concerns","Withhold payments until performance improves","Accept the decline, since switching vendors is costly"],
e:["Correct. Evaluate vendor performance against the contract and act together on it.","Secret replacement damages the relationship and may breach terms.","Withholding payments outside the contract can lead to disputes.","Accepting a decline risks the project."],
k:"Evaluate vendor performance regularly and address shortfalls through the contract."},

{c:"x_res",y:"m",n:2,kd:"Choose 2",q:"Which two items are typical parts of a procurement management plan?",
o:["The types of contracts to be used","How sellers will be evaluated and selected","The team's sprint velocity","The detailed design of each work package","The list of stakeholders' personal preferences"],
e:["Correct.","Correct.","Velocity is a team metric, not procurement.","Design details are not part of the procurement plan.","Preferences belong to stakeholder records."],
k:"The procurement plan covers contract types, selection, timing, roles and risks."},

{c:"x_res",kd:"Situation",q:"The project needs a mobile app, and the scope is still evolving through user research. The buyer wants to keep control over priorities. Which contract approach is most suitable?",
o:["Time and materials, or fixed-price increments with a flexible backlog","A single firm fixed price contract for the complete app, signed before the user research starts","Cost plus incentive fee with a fixed final scope","Fixed price with economic price adjustment"],
e:["Correct. Evolving scope needs a contract that allows changes in priority.","A full fixed price needs well-defined scope.","CPIF with fixed scope ignores the evolving requirements.","FP-EPA addresses inflation, not evolving scope."],
k:"Choose contracts that fit the scope's certainty; agile work suits flexible contract structures."},

{c:"x_res",q:"A fixed-price incentive fee contract has a target cost of $200,000, target fee of $20,000, ceiling price of $250,000 and a buyer/seller share of 70/30. What is the point of total assumption (PTA)?",y:"n",a:242857,tol:5,pre:"$",kd:"Calculation",
x:"PTA = (Ceiling price − Target price) / Buyer's share + Target cost = (250,000 − 220,000) / 0.7 + 200,000 = 42,857 + 200,000 = 242,857.",
k:"Above the PTA the seller carries all extra cost."},

{c:"x_res",kd:"What next?",q:"A key team member has become available two weeks earlier than planned. The schedule has an activity on the critical path that this member could start now. What should the project manager do?",
o:["Check whether starting early helps, then update the plan","Keep the original start date, since the plan is baselined","Assign the member to non-project work until the planned start date, as the baseline says","Ask the member to start without updating the plan"],
e:["Correct. Optimize resource use when opportunities appear, through the proper plan updates.","A baseline does not stop the team from taking an opportunity.","Wasting the opportunity may lose time.","Unplanned changes cause confusion."],
k:"Manage and optimize resource needs and availability as conditions change."},

{c:"x_res",kd:"Which is NOT",q:"Which of these is NOT a good negotiation practice for a project manager?",
o:["Hiding the project's real constraints until the vendor commits","Preparing a clear view of needs and limits","Knowing the walk-away point before starting","Looking for options that meet both parties' interests"],
e:["Correct, this is not good practice. It damages trust and may break ethics rules.","Preparation is essential.","A walk-away point protects the project.","Interest-based options lead to better agreements."],
k:"Negotiate honestly, with preparation, a walk-away point and interest-based options."},

{c:"x_res",q:"Before signing a large contract, the project manager wants to confirm that the agreement will meet the project's objectives. What should be checked?",
o:["That the statement of work and acceptance criteria match the project's needs","That the vendor offered the lowest price of all bidders in the selection process","That the vendor's sales team is responsive","That the contract is as short as possible"],
e:["Correct. The agreement must support the project's objectives.","Lowest price does not guarantee fit.","Responsiveness helps, but it is not the key check.","Length is not a measure of quality."],
k:"Verify that the procurement agreement supports the project's objectives."},

{c:"x_res",kd:"True or false",q:"True or false? Under a cost-reimbursable contract, most of the cost risk is carried by the seller.",
o:["False","True"],
e:["Correct. The buyer carries most of the cost risk because it pays the actual costs.","The seller carries most cost risk under a fixed-price contract, not cost-reimbursable."],
k:"Fixed price: seller carries cost risk. Cost-reimbursable: buyer carries it."},

{c:"x_res",q:"Two projects need the same crane in the same week. Both project managers report to the same PMO. What is the best way to resolve this?",
o:["Discuss with the other project manager and escalate to the PMO if needed","Book the crane first and inform the other project manager afterwards, since the booking is already made","Ask the crane supplier to decide","Delay the project's activity without analysis"],
e:["Correct. Coordinate with other projects first and use governance if needed.","First come, first served ignores organizational priorities.","The supplier does not know the organization's priorities.","A delay without analysis may hit the critical path."],
k:"Coordinate shared resources across projects and escalate through governance when needed."},

{c:"x_res",kd:"Concept",q:"What is the main purpose of a resource calendar?",
o:["To show when each resource is available","To list all resources, their rates and their costs for each phase of the project","To show the critical path","To record team members' performance"],
e:["Correct. It shows availability, including holidays and other commitments.","Costs are in cost estimates.","The critical path is in the schedule network.","Performance is in team assessments."],
k:"Resource calendars show when people and equipment are available."},

/* ===================== Finance, reserves & business case ===================== */
{c:"x_fin",q:"A risk with a 25% chance of costing $80,000 and another with a 10% chance of costing $50,000 are in the risk register. Based on expected monetary value, how much contingency reserve should cover these two risks?",y:"n",a:25000,tol:0,pre:"$",kd:"Calculation",
x:"EMV = 0.25 × 80,000 + 0.10 × 50,000 = 20,000 + 5,000 = 25,000.",
k:"Contingency reserve for known risks can be sized from their combined EMV."},

{c:"x_fin",kd:"Best response",q:"An identified risk has occurred, and the planned response will cost $15,000. The contingency reserve has $40,000 left. What should the project manager do?",
o:["Use the contingency reserve as the risk plan sets out","Ask the sponsor for a change request to use the management reserve, since the money is for a risk","Take the money from another work package's budget","Delay the response until the next budget cycle"],
e:["Correct. The contingency reserve exists for identified risks and is managed by the project manager within the plan.","Management reserve is for unknown risks and needs management approval.","Moving budget between work packages hides the true cost of the risk.","Delaying the response increases the impact."],
k:"Contingency reserve: known risks, within the cost baseline. Management reserve: unknown risks, outside it."},

{c:"x_fin",q:"A completely unexpected event, never identified as a risk, requires $60,000 of extra work. What is the correct source of funds?",
o:["The management reserve, with the organization's approval","The contingency reserve, released at the project manager's own discretion without approval","The budget of activities that are under budget","The project manager's personal approval limit"],
e:["Correct. Unknown-unknowns are covered by management reserve, which needs approval.","Contingency is for identified risks.","Moving budget hides the real cause and may cause other overruns.","Using the management reserve needs organizational approval."],
k:"Management reserve covers unknown-unknowns and is released through governance."},

{c:"x_fin",kd:"Read the chart",q:"The chart shows cumulative planned value (PV), earned value (EV) and actual cost (AC) for the first 6 months, in thousands of dollars. What is the situation at month 6?",
fig:{t:"line",x:["M1","M2","M3","M4","M5","M6"],s:[{n:"PV",v:[20,50,90,140,190,240],lab:1},{n:"EV",v:[18,45,80,120,160,200],lab:1},{n:"AC",v:[20,52,92,140,185,230],lab:1}],yl:"$ thousands",step:50},
o:["Behind schedule and over budget","Ahead of schedule and under budget","Behind schedule but under budget","On schedule and over budget"],
e:["Correct. EV 200 is below PV 240 (SPI about 0.83) and below AC 230 (CPI about 0.87).","EV is below both PV and AC.","AC is higher than EV, so the project is over budget.","EV is below PV, so the project is behind schedule."],
k:"EV below PV: behind schedule. EV below AC: over budget."},

{c:"x_fin",q:"A project has CPI 0.86 for the last four reports, and the trend is getting worse. The sponsor asks for the likely final cost. What should the project manager do?",
o:["Forecast the EAC from current performance and propose actions","Report the original budget, since it was approved and the trend may still improve later","Wait until CPI reaches 0.80 before raising it","Report only the cost variance to date"],
e:["Correct. Anticipate finance challenges with a realistic forecast and a plan.","The original budget no longer reflects reality.","Waiting makes recovery harder.","Variance to date does not answer the question about the final cost."],
k:"Monitor financial variations, forecast honestly and work with governance on actions."},

{c:"x_fin",kd:"Which term?",q:"The finance department wants to know how much money the project will spend each month for the next year so that funds are available. What should the project manager provide?",
o:["A spend plan or cash flow forecast","The project charter","The risk register","The WBS dictionary"],
e:["Correct. It shows when money will be needed.","The charter authorizes the project.","The risk register lists risks.","The WBS dictionary describes work packages."],
k:"Plan spend tracking throughout the life cycle so funding matches need."},

{c:"x_fin",q:"The total of all work package estimates is $900,000. The contingency reserve is $90,000 and the management reserve is $60,000. What is the cost baseline?",y:"n",a:990000,tol:0,pre:"$",kd:"Calculation",
x:"Cost baseline = work package estimates + contingency reserve = 900,000 + 90,000 = 990,000. The management reserve is not part of the baseline.",
k:"Cost baseline excludes management reserve; project budget includes it."},

{c:"x_fin",kd:"Best response",q:"Midway through a 2-year project, the funding for the next year is cut by 15% due to a company-wide cost review. What should the project manager do first?",
o:["Analyze the impact and present options to the sponsor","Continue spending at the planned rate and hope that more money becomes available later in the year","Cut 15% from every work package equally","Stop the project immediately"],
e:["Correct. Analyze and give decision makers clear options.","Ignoring the cut leads to an overrun later.","Equal cuts may damage critical work while sparing less important parts.","Stopping is a governance decision, not the first step."],
k:"When funding changes, analyze the impact and give governance clear options."},

{c:"x_fin",y:"m",n:2,kd:"Choose 2",q:"Which two items are part of planning financial reporting for a project?",
o:["Which financial measures will be reported, such as CPI and forecast at completion","Who receives the reports and how often","Each team member's salary","The vendor's internal profit margin","The colour of the dashboard"],
e:["Correct.","Correct.","Salaries are private HR data, not a reporting element.","A vendor's margin is usually not known or reported.","Presentation details are minor compared to content and audience."],
k:"Plan financial reporting: which measures, for whom, how often."},

{c:"x_fin",q:"Two projects compete for funding. Project A has an NPV of $120,000 over 5 years. Project B has an NPV of $95,000 over 3 years. Based on NPV alone, which should be chosen?",
o:["Project A, because it has the higher NPV","Project B, because it is shorter","Project B, because its NPV per year is higher","Either, because NPV cannot compare projects of different length"],
e:["Correct. NPV already accounts for time; choose the higher NPV.","The duration is already reflected in NPV.","Dividing NPV by years double-counts time.","NPV is designed to compare such options."],
k:"Choose the higher NPV; the project length is already included in the calculation."},

{c:"x_fin",kd:"Which is NOT",q:"Which of these is NOT a good reason to release part of the contingency reserve back to the organization?",
o:["The project manager wants the project to look under budget","The risks it covered have passed and can no longer occur","A reserve analysis shows more contingency than the remaining risks need","A risk response turned out cheaper than planned and its risk is closed"],
e:["Correct, this is not a good reason. Reserves should match risk, not appearance.","A sound reason: the risk exposure has gone.","A sound reason: reserves should match remaining risk.","A sound reason: the risk is closed."],
k:"Manage reserves with reserve analysis: release them when the risk they cover is gone."},

{c:"x_fin",q:"A project's TCPI to meet the original budget is 1.35. What does this tell the project manager?",
o:["The remaining work must be done 35% more efficiently than planned","The project is 35% under budget and has room to absorb future overruns","The project will finish 35% early","The project has a 35% chance of success"],
e:["Correct. A TCPI well above 1 means the budget can only be met with much better performance.","TCPI does not show current savings.","TCPI is about cost efficiency, not schedule.","TCPI is not a probability."],
k:"TCPI above 1.1 usually means the budget target needs to be reviewed."},

{c:"x_fin",kd:"Concept",q:"Which statement about sunk cost is correct?",
o:["Money already spent should not affect the decision","Sunk cost should be added to the remaining cost when deciding whether the project is still worth it","Sunk cost is another name for contingency reserve","Sunk cost is recovered at project closure"],
e:["Correct. Decisions should look at future costs and benefits only.","Adding past spend leads to throwing good money after bad.","Contingency is a future allowance.","Sunk cost cannot be recovered."],
k:"Ignore sunk cost when deciding the future of a project."},

/* ===================== Quality & cost of quality ===================== */
{c:"x_qual",q:"A project manager proposes spending $20,000 on design reviews and test automation to avoid expensive warranty repairs later. What type of cost is this?",
o:["Cost of conformance (prevention and appraisal)","Cost of nonconformance (failure)","Management reserve","Sunk cost"],
e:["Correct. Spending to prevent and find defects is the cost of conformance.","Failure costs are the repairs and warranty claims themselves.","This is planned quality spend, not a reserve.","It is a future planned expense."],
k:"Spending on prevention usually reduces the more expensive cost of failure."},

{c:"x_qual",kd:"Read the chart",q:"The control chart shows the average daily splice loss in decibels for 10 days. The upper control limit is 0.30 dB and the mean is 0.20 dB. What should the project manager conclude?",
fig:{t:"line",x:["D1","D2","D3","D4","D5","D6","D7","D8","D9","D10"],s:[{n:"Splice loss",v:[0.18,0.21,0.22,0.23,0.24,0.25,0.26,0.27,0.28,0.29],lab:1},{n:"Upper control limit",v:[0.3,0.3,0.3,0.3,0.3,0.3,0.3,0.3,0.3,0.3],d:1},{n:"Mean",v:[0.2,0.2,0.2,0.2,0.2,0.2,0.2,0.2,0.2,0.2],d:1}],yl:"dB",min:0.1,max:0.35,step:0.05},
o:["The process may be out of control: a run of points above the mean","The process is in control, since no point is above the upper control limit of 0.30 dB","The specification limits must be changed","No action is needed until a point goes above 0.30"],
e:["Correct. Seven or more consecutive points on one side of the mean signal a non-random cause.","Points can be inside the limits and still show a non-random trend.","The issue is the process, not the specification.","Waiting for a breach misses the early warning."],
k:"Rule of seven: seven or more points in a row on one side of the mean need investigation."},

{c:"x_qual",q:"A new building code comes into force before the project's handover. The deliverables were designed under the old code. What should the project manager do?",
o:["Assess the new code's impact and raise a change","Ignore the new code, since the design was approved under the old code before it came into force","Ask the team to quietly update the design","Let the customer deal with the code after handover"],
e:["Correct. Regulatory compliance must be ensured, and changes go through change control.","Approved designs still need to comply with regulations at handover.","Unrecorded changes bypass change control.","Handing over non-compliant work creates legal and safety risks."],
k:"Help ensure regulatory compliance; changes in rules flow through change control."},

{c:"x_qual",kd:"Which term?",q:"An independent team reviews whether the project is following the organization's quality processes, not whether the product is correct. What is this called?",
o:["Quality audit","Inspection","Validate Scope","Benchmarking"],
e:["Correct. A quality audit checks compliance with processes and policies.","Inspection examines the product itself.","Validate Scope gets acceptance of deliverables.","Benchmarking compares with others' practices."],
k:"Audits check processes; inspections check products."},

{c:"x_qual",y:"m",n:2,kd:"Choose 2",q:"Which two actions support continuous improvement of quality during a project?",
o:["Using retrospective findings to change the process in the next iteration","Analyzing the root causes of repeated defects","Testing only at the end of the project","Hiding defect data to keep morale high","Adding more inspectors without changing the process"],
e:["Correct.","Correct.","Late testing finds problems when they are expensive.","Hiding data prevents improvement.","More inspection catches defects but does not prevent them."],
k:"Continuous improvement uses feedback and root cause analysis to change the process."},

{c:"x_qual",q:"Customer acceptance tests show that 80% of defects come from two modules out of twelve. Which tool best displays this pattern for a decision?",
o:["Pareto chart","Scatter diagram","Control chart","Flowchart"],
e:["Correct. A Pareto chart ranks causes by frequency to show the vital few.","A scatter diagram shows correlation between two variables.","A control chart shows process stability over time.","A flowchart shows process steps."],
k:"Pareto: focus on the few causes behind most problems."},

{c:"x_qual",kd:"Concept",q:"What is the difference between quality and grade?",
o:["Quality means meeting requirements; grade is a category of features","Quality and grade mean the same thing","Grade measures the number of defects, while quality measures the number of features","Low grade always means low quality"],
e:["Correct. A low-grade product can be high quality if it meets its requirements.","They are different concepts.","This reverses the ideas.","A basic product can still meet all its requirements."],
k:"Low quality is a problem; low grade may be a valid choice."},

{c:"x_qual",q:"The team plans a quality review only at the end of each phase. Defects found at that point are costly to fix. What should the project manager change?",
o:["Plan ongoing quality reviews during the work","Lengthen the phase-end reviews so that they can find more of the defects before handover","Remove quality reviews to save time","Ask the customer to do the reviews"],
e:["Correct. Ongoing reviews find defects when they are cheaper to fix.","Longer late reviews still find defects late.","Removing reviews increases failure costs.","The team must own quality; the customer validates."],
k:"Conduct ongoing quality reviews; earlier detection costs less."},

{c:"x_qual",kd:"True or false",q:"True or false? Managing the cost of quality includes considering sustainability, such as choosing materials that reduce waste and rework.",
o:["True","False"],
e:["Correct. The outline pairs cost of quality with sustainability.","Sustainability is part of the quality task in the outline."],
k:"Manage cost of quality and sustainability together."},

{c:"x_qual",q:"Quality requirements for a reporting system have not been defined, and stakeholders have different ideas of what good looks like. What should the project manager do first?",
o:["Agree measurable quality requirements with stakeholders","Let the developers decide what good quality means","Use the quality standards from the last project unchanged, since they were accepted then","Wait until testing to discover quality expectations"],
e:["Correct. Quality requirements must be gathered and agreed before they can be met.","Developers' views may not match users' needs.","Previous standards may not fit this product.","Discovering expectations at testing means late rework."],
k:"Gather quality requirements for deliverables early and make them measurable."},

/* ===================== Schedule ===================== */
{c:"x_sch",kd:"Read the table",q:"Use the table to find the critical path. Which activities are on it?",
tb:[["Activity","Duration (days)","Predecessor"],["A","4","None"],["B","6","A"],["C","3","A"],["D","5","C"],["E","2","B, D"]],
o:["A, C, D, E","A, B, E","A, B, D, E","A, C, E"],
e:["Correct. A-C-D-E = 4 + 3 + 5 + 2 = 14 days, the longest path.","A-B-E = 12 days.","B and D are on different paths, so A-B-D-E is not a path.","C does not lead directly to E."],
k:"The critical path is the longest path; it sets the shortest project duration."},

{c:"x_sch",q:"Using the same network (A 4, B 6, C 3, D 5, E 2; B and C follow A; D follows C; E follows B and D), how many days of total float does activity B have?",y:"n",a:2,tol:0,u:"days",kd:"Calculation",
x:"Critical path A-C-D-E = 14 days. Path A-B-E = 12 days. Float of B = 14 − 12 = 2 days.",
k:"Total float = the critical path length minus the length of the longest path through the activity."},

{c:"x_sch",kd:"Best response",q:"The project is 3 weeks behind on a critical path activity. The sponsor will not accept a later finish. The budget has some room, and the activity can be split between more workers. What should the project manager consider first?",
o:["Crashing the critical activity, comparing cost per week saved","Fast tracking non-critical activities","Removing quality checks to save time","Asking the team to work weekends for the rest of the project, without extra cost to the budget"],
e:["Correct. With budget available and work that can be split, crashing critical activities shortens the schedule.","Non-critical activities do not affect the end date.","Removing checks creates quality and safety risks.","Long-term overtime is unsustainable and reduces quality."],
k:"Crashing adds cost; fast tracking adds risk. Apply either only to critical path work."},

{c:"x_sch",q:"To recover time, the team proposes starting the coding of module 2 before its design is fully approved. What is this technique and its main risk?",
o:["Fast tracking, with a risk of rework","Crashing, with a risk of higher costs","Resource leveling, with a risk of a longer schedule and idle resources","Lag, with a risk of idle time"],
e:["Correct. Overlapping sequential work is fast tracking, which adds rework risk.","Crashing adds resources, not overlap.","Leveling shifts work to balance resources.","A lag is a deliberate delay between activities."],
k:"Fast tracking overlaps activities and adds risk."},

{c:"x_sch",kd:"Concept",q:"What should the schedule baseline be compared with to analyze schedule variation?",
o:["Actual progress and current forecasts","The project charter","The resource calendar","The risk register"],
e:["Correct. Variance analysis compares the baseline with actual and forecast dates.","The charter gives only high-level milestones.","Resource calendars show availability.","The risk register lists risks."],
k:"Analyze schedule variation against the approved baseline."},

{c:"x_sch",q:"The project's construction schedule depends on a city road closure permit that is expected in May. The city has a history of delays. How should this be handled in the schedule?",
o:["Treat it as an external dependency and track it as a risk","Ignore it, since the city controls it","Treat it as a discretionary dependency that the team can remove if the permit is late","Assume the permit will arrive on time and plan no response"],
e:["Correct. External dependencies outside the team's control need to be visible and monitored.","Ignoring it hides a real schedule risk.","The team cannot remove this dependency by choice.","Assuming on-time arrival ignores the history of delays."],
k:"External dependencies are outside the project's control; plan, monitor and manage their risk."},

{c:"x_sch",kd:"What next?",q:"The schedule for a predictive project has been reviewed and agreed by the team and key stakeholders. What should happen next?",
o:["Approve and baseline the schedule","Start changing dates as soon as work begins","Share it only with the team","Keep it as a draft until the first milestone, so that dates can still change freely"],
e:["Correct. A baselined schedule becomes the reference for measuring performance.","Changes after baselining should go through change control.","Stakeholders need visibility too.","Without a baseline, there is no reference for variance."],
k:"Baseline the schedule once it is agreed; change it only through change control."},

{c:"x_sch",y:"m",n:2,kd:"Choose 2",q:"A hybrid project must coordinate its schedule with an ongoing operations shutdown calendar. Which two actions are most important?",
o:["Align key cutover milestones with the operations calendar","Agree communication points with the operations manager","Ignore operations, since it is not part of the project","Schedule all work during the busiest operating period","Let the team decide alone when to take systems offline"],
e:["Correct.","Correct.","Operations constraints affect the project's dates and risks.","Busy periods increase disruption and risk.","System outages affect operations and need agreement."],
k:"Coordinate with other projects and operations when building the schedule."},

{c:"x_sch",q:"An activity has an early start of day 10, an early finish of day 15, a late start of day 13 and a late finish of day 18. What is its total float?",y:"n",a:3,tol:0,u:"days",kd:"Calculation",
x:"Total float = LS − ES = 13 − 10 = 3 days (or LF − EF = 18 − 15 = 3).",
k:"Total float = LS − ES = LF − EF."},

{c:"x_sch",kd:"Which term?",q:"An executive asks for a one-page schedule showing only key dates such as design approval, permit received and go-live. What should the project manager provide?",
o:["A milestone chart","A detailed Gantt chart","A project network diagram","A resource histogram"],
e:["Correct. A milestone chart shows only key events.","A detailed Gantt chart is too detailed for this need.","A network diagram shows logic, not a summary for executives.","A histogram shows resource needs."],
k:"Use milestone charts for executive summaries."},

{c:"x_sch",q:"On an agile project, the product owner wants a forecast for when 180 remaining story points will be finished. The team's average velocity is 30 points per two-week sprint. How many weeks are needed?",y:"n",a:12,tol:0,u:"weeks",kd:"Quick sum",
x:"180 / 30 = 6 sprints. 6 × 2 weeks = 12 weeks.",
k:"Release forecast = remaining points / average velocity, times sprint length."},

{c:"x_sch",kd:"True or false",q:"True or false? A negative total float on an activity means the project is forecast to miss a required date unless action is taken.",
o:["True","False"],
e:["Correct. Negative float shows the current plan cannot meet a constraint.","Negative float signals that the required date is at risk."],
k:"Negative float means the schedule cannot meet a deadline without changes."},

/* ===================== Status, metrics & artifacts ===================== */
{c:"x_stat",kd:"Read the chart",q:"The sprint burndown chart shows the remaining hours for a 10-day sprint. What does it most likely show?",
fig:{t:"line",x:["D1","D2","D3","D4","D5","D6","D7","D8","D9","D10"],s:[{n:"Ideal",v:[200,178,156,133,111,89,67,44,22,0],d:1},{n:"Remaining",v:[200,200,196,195,192,170,140,100,60,20],lab:1}],yl:"Hours remaining",step:50},
o:["A slow start, possibly from blockers, and work will likely be left over","The team was ahead of the ideal plan for the whole sprint and finished early","The team finished all work early","Scope was removed from the sprint on day 2"],
e:["Correct. The flat start and steep late drop suggest early blockers or large items; 20 hours remain at the end.","The remaining line is above the ideal line for the whole sprint.","20 hours still remain on day 10.","Remaining work stayed level at the start; nothing was removed."],
k:"A flat early burndown signals blockers or stories too large to finish early."},

{c:"x_stat",q:"A dashboard shows CPI 1.08 and SPI 0.88 for three periods in a row. What is the best action?",
o:["Investigate the delay and consider using the underrun to recover time","Report the project as healthy, since it is under budget and the delay may recover by itself","Ask for more budget to recover the schedule","Reduce scope immediately without analysis"],
e:["Correct. Behind schedule but under budget suggests budget may be used to recover time.","Under budget does not make a schedule delay acceptable.","The project already has a cost underrun to work with.","Scope cuts need analysis and change control."],
k:"Read CPI and SPI together, then decide what action fits the pattern."},

{c:"x_stat",kd:"Best response",q:"The PMO asks the team to add a new weekly report. The team already maintains a burnup chart, a risk register and a decision log. What should the project manager do?",
o:["Check what the PMO needs and whether existing artifacts meet it","Create the new report as asked without question","Refuse, since agile teams do not write reports","Stop updating the decision log so that the team has time to prepare the new weekly report"],
e:["Correct. Tailor artifacts to need and avoid duplication.","A duplicate report wastes effort.","Agile teams still support governance needs.","Dropping a useful artifact loses information."],
k:"Identify and tailor needed artifacts; avoid creating waste."},

{c:"x_stat",q:"A stakeholder cannot find the latest version of the risk register because it is stored in a personal folder. What should the project manager fix?",
o:["Store artifacts in an accessible, controlled shared location","Email the register to the stakeholder every time it changes so that they always have a copy","Ask the stakeholder to request it from the risk owner","Print the register and post it on the wall"],
e:["Correct. Artifacts must be accessible to those who need them, with version control.","Email copies create version confusion.","This adds a dependency on one person.","Printing does not help remote stakeholders and becomes out of date."],
k:"Help ensure accessibility and version control of project artifacts."},

{c:"x_stat",kd:"Concept",q:"Which of these is a leading indicator for a software release?",
o:["The number of stories not yet refined for the next release","Defects reported by customers after the last release","Final cost variance of the previous phase","Customer satisfaction score from last quarter"],
e:["Correct. It predicts future flow problems before they happen.","This measures results that already happened.","This is a lagging, historical measure.","This reflects past experience."],
k:"Leading indicators predict; lagging indicators confirm."},

{c:"x_stat",q:"BAC is $500,000. EV is $200,000 and AC is $250,000. Management expects current cost performance to continue. What is the estimate at completion (EAC)?",y:"n",a:625000,tol:0,pre:"$",kd:"Calculation",
x:"CPI = 200,000 / 250,000 = 0.8. EAC = BAC / CPI = 500,000 / 0.8 = 625,000.",
k:"EAC = BAC / CPI when current performance is expected to continue."},

{c:"x_stat",y:"m",n:2,kd:"Choose 2",q:"Which two practices improve the reliability of status reporting?",
o:["Base progress on completed, accepted work rather than effort spent","Reconcile metrics from different sources before reporting","Report percent complete as hours spent divided by hours planned","Show only metrics that look favorable","Update the status only at the end of each phase"],
e:["Correct. Earned results reflect real progress.","Correct. Reconciliation prevents conflicting numbers.","Hours spent measure effort, not progress.","Selective reporting misleads stakeholders.","Infrequent updates hide problems."],
k:"Develop metrics, analyze and reconcile them; measure progress by results."},

{c:"x_stat",kd:"What next?",q:"The project's monthly metrics show that defect fix time has doubled since the start of the quarter. What should the project manager do next?",
o:["Analyze the cause with the team and act on it","Stop tracking defect fix time","Report the number without comment","Name the testing team as the cause in the status report so that management can act"],
e:["Correct. Metrics are for analysis and action.","Ignoring the metric removes useful information.","Reporting without analysis gives no direction.","Blame harms collaboration and does not find the cause."],
k:"Measure, analyze and act on project metrics."},

{c:"x_stat",q:"Halfway through a project, the team notices that the issue log and the change log are no longer updated, and nobody uses them. What should the project manager do?",
o:["Review with the team whether these logs still add value, then restore or replace them","Delete both logs to reduce clutter","Ask the PMO to enforce their use, with a monthly check of every log on every project","Continue as is, since the logs exist"],
e:["Correct. Continually assess the effectiveness of artifact management.","Deleting may lose required records.","Enforcement without understanding why they stopped may not help.","Unused artifacts give a false sense of control."],
k:"Continually assess whether artifacts are effective, and tailor them."},

{c:"x_stat",kd:"True or false",q:"True or false? A project with SPI 1.0 at the end of the project can still have been late at several points during the project.",
o:["True","False"],
e:["Correct. SPI is cumulative, and at completion EV equals PV, so SPI returns to 1.0 regardless of delays.","SPI moves toward 1.0 at the end because all planned value is earned."],
k:"SPI loses meaning near the end; look at milestone dates too."},

{c:"x_stat",kd:"Read the table",q:"The PMO reviews three projects with the earned value data below. Which project most needs attention?",
tb:[["Project","CPI","SPI"],["North","0.97","1.02"],["Harbor","1.05","0.98"],["Ridge","0.81","0.84"]],
o:["Ridge, which is both over budget and behind schedule","Harbor, which is the only project behind schedule","North, which has the lowest SPI of the three","None of them, since all indices are close to 1.0"],
e:["Correct. Both indices are well below 1.0 for Ridge.","Harbor is slightly behind but under budget; Ridge is worse on both.","North's SPI is above 1.0, so it is ahead of schedule.","Ridge is about 19% over budget and 16% behind schedule."],
k:"Indices well below 1.0 on both cost and schedule signal the most serious trouble."},

{c:"x_stat",kd:"Read the chart",q:"The chart shows the project's monthly CPI and SPI. What is the best reading of the trend?",
fig:{t:"line",x:["Jan","Feb","Mar","Apr","May","Jun"],s:[{n:"CPI",v:[0.84,0.87,0.9,0.93,0.95,0.97],lab:1},{n:"SPI",v:[1.04,1.01,0.98,0.95,0.92,0.89],lab:1},{n:"Target",v:[1,1,1,1,1,1],d:1}],yl:"Index",min:0.8,max:1.1,step:0.1},
o:["Cost performance is recovering, but schedule performance is steadily getting worse","Both cost and schedule are improving month by month","The project is under budget and ahead of schedule","Schedule performance is recovering, while cost is getting worse"],
e:["Correct. CPI rises toward 1.0 while SPI falls further below it each month.","SPI falls every month.","CPI is still below 1.0 and SPI has dropped below 1.0.","This reverses the two trends."],
k:"Read the trend, not only the latest value: the direction tells you where to act."},

{c:"x_fin",kd:"Read the chart",q:"The chart shows cumulative PV, EV and AC in thousands of dollars. What is the situation at month 6?",
fig:{t:"line",x:["M1","M2","M3","M4","M5","M6"],s:[{n:"PV",v:[40,90,150,220,300,380],lab:1},{n:"EV",v:[35,80,130,185,245,300],lab:1},{n:"AC",v:[30,70,115,165,220,270],lab:1}],yl:"$ thousands",step:100},
o:["Behind schedule but under budget","Ahead of schedule and over budget","On schedule and on budget","Behind schedule and over budget"],
e:["Correct. EV 300 is below PV 380 (SPI about 0.79) but above AC 270 (CPI about 1.11).","EV is below PV, so the work is behind schedule.","EV differs from both PV and AC.","AC is below EV, so the work is under budget."],
k:"EV below PV is a schedule problem; EV above AC means work costs less than planned."},

{c:"x_fin",kd:"Read the table",q:"A project's control accounts show the values below in thousands of dollars. Which control account has the worst cost variance?",
tb:[["Control account","EV","AC"],["Design","120","110"],["Civil works","300","360"],["Electrical","150","165"],["Testing","40","38"]],
o:["Civil works, with a cost variance of −60","Electrical, with a cost variance of −15","Testing, which has the smallest earned value","Design, with a cost variance of +10"],
e:["Correct. CV = EV − AC = 300 − 360 = −60.","Electrical is −15, which is smaller than civil works.","Testing is under budget (CV +2).","Design is under budget."],
k:"Cost variance = EV − AC; negative means over budget."},

/* ===================== Closure & transition ===================== */
{c:"x_close",q:"All deliverables are complete, but the operations team says it does not have trained staff to run the new system. What should the project manager do?",
o:["Confirm transition readiness and plan training before handover","Close the project, since the deliverables are complete","Hand over the system and let operations train themselves, since the deliverables are accepted","Keep the project team running the system indefinitely"],
e:["Correct. Validate readiness for transition before closing.","Completion of deliverables is not the same as readiness to operate.","Handing over without readiness risks failure in operations.","The project must end; support should transfer."],
k:"Validate readiness for transition to operations before closure."},

{c:"x_close",kd:"Best response",q:"The customer has accepted the final deliverable, but a vendor contract has two open invoices and one disputed claim. What should the project manager do?",
o:["Resolve the claim and invoices and close the contract first","Close the project and leave the contract open","Pay the disputed claim in full so that the contract can be closed quickly and without argument","Ignore the claim, since the work is accepted"],
e:["Correct. Procurements must be closed as part of project closure.","Open contracts create financial and legal risk.","Paying a disputed claim without analysis may waste money.","Ignoring claims can lead to legal disputes."],
k:"Conclude activities to close the project, including procurement and financials."},

{c:"x_close",q:"Before closing a phase, what should the project manager confirm first?",
o:["That the agreed closure criteria have been met","That all team members have new assignments","That the final report has been printed","That the next phase's budget is approved by the steering committee and the finance team"],
e:["Correct. Closure depends on agreed criteria.","Reassignment is part of closing but not the first check.","The report is a closure output.","The next phase's budget is a separate decision."],
k:"Determine and confirm criteria for closing the project or phase."},

{c:"x_close",y:"o",kd:"Put in order",q:"Put these closing activities in a sensible order.",
o:["Obtain formal acceptance of the deliverables","Hand over the product to operations","Hold the final lessons learned session","Archive records and release the team"],
k:"Accept, transition, capture lessons, archive and release."},

{c:"x_close",kd:"What next?",q:"The sponsor has decided to cancel the project early because the market has changed. What should the project manager do?",
o:["Follow the closing process, even for a cancelled project","Stop all work and let the team leave immediately","Continue the work until the planned end date, since the team and budget are already in place","Delete project records to save storage"],
e:["Correct. Cancelled projects still need a formal closure.","Leaving without closure loses records and creates loose ends.","The sponsor's decision must be followed.","Records are valuable organizational assets."],
k:"Terminated projects are closed formally, just like completed ones."},

{c:"x_close",q:"During the final retrospective, team members want to talk only about what went well. What should the project manager encourage?",
o:["A balanced review of what worked and what to change","Only positive feedback, so that the project and the team end on a good note","Only problems, since successes need no discussion","Skipping the retrospective because the project is over"],
e:["Correct. Balanced lessons are most useful for future projects.","Ignoring problems loses learning.","Successes are worth repeating, so they should be recorded too.","The final retrospective is key for organizational learning."],
k:"Final lessons learned should cover what to keep and what to change."},

{c:"x_close",kd:"Which is NOT",q:"Which of these is NOT usually part of closing a project?",
o:["Starting work on new scope requested by the customer","Obtaining final acceptance","Updating organizational process assets","Releasing project resources"],
e:["Correct, this is not part of closing. New scope needs a new project or change.","This is part of closing.","This is part of closing.","This is part of closing."],
k:"Closure finalizes work; new scope needs its own authorization."},

{c:"x_close",q:"Who should formally approve project completion?",
o:["The sponsor and stakeholders named in governance","The project team members","The vendors","The project manager alone, since the project manager is accountable for delivery"],
e:["Correct. Those with authority, as set by governance, approve completion.","The team delivers, but does not approve completion.","Vendors close their contracts, not the project.","The project manager seeks approval but does not self-approve."],
k:"Obtain stakeholder approval of project completion."},

{c:"x_close",kd:"True or false",q:"True or false? On an agile project, closure happens only at the end; there is no need to close individual releases.",
o:["False","True"],
e:["Correct. Releases and phases can have their own closure activities, such as release retrospectives and handover.","Releases often have their own handover and review steps."],
k:"Close phases and releases as well as the whole project."}

]);
