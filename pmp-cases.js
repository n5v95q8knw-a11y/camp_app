/* PMP case-study sets: several questions share one scenario. Written for practice (unofficial).
   Fictional organizations. Correct option(s) first, the page shuffles them. */
window.PCASES = Object.assign(window.PCASES||{}, {
c1:{t:"Fibre network expansion",s:"Northline Telecom is extending its fibre network to 12,000 homes in three towns. Civil works (trenching, ducts, cabinets) follow a predictive plan with a fixed budget of $4.8 million and city permits for each street. The customer sign-up portal is built by a small agile team in two-week sprints. The steering committee meets monthly; the project manager may approve changes up to $50,000. Town councils, residents and two subcontractors are key stakeholders."},
c2:{t:"Hospital scheduling app",s:"Riverside Health is replacing its paper-based clinic scheduling with a mobile app for patients and staff. A cross-functional team of seven works in two-week sprints with a product owner from the clinics. The app will store patient names, appointment reasons and phone numbers. Nurses are worried about extra screen time, and the IT security team must approve each release."},
c3:{t:"Plant upgrade with a vendor",s:"Altmann Foods is upgrading a packaging line at its main plant. A vendor will design, supply and install new machines under a fixed-price contract with performance tests before acceptance. The plant can only stop production for a 3-week window in August. Food safety rules require cleaning validation before any line restarts."},
c4:{t:"Merger of finance teams",s:"Two regional companies have merged, and their finance departments (85 people in total) must move to one process and one accounting system within 9 months. Staff in both offices are anxious about roles. Several experienced accountants plan to retire next year. The CFO is the sponsor; the HR director and the works council must be consulted on role changes."}
});

window.PBANK = (window.PBANK||[]).concat([

/* ---------- c1 Fibre network expansion ---------- */
{c:"x_gov",cs:"c1",q:"A subcontractor proposes a different duct type that would save $30,000 but needs two extra weeks of city approval. What should the project manager do?",
o:["Analyze the impact, decide within the $50,000 authority and record it","Approve it immediately, since it saves money","Send it to the steering committee, since all changes to the civil works plan need its approval","Reject it, since the plan is fixed"],
e:["Correct. The change is within the project manager's threshold, but it still needs impact analysis and a record.","Savings do not remove the need to analyze schedule and permit impacts.","The governance plan gives the project manager authority up to $50,000.","Fixed plans can still change through change control."],
k:"Use delegated authority, but analyze and document every change."},

{c:"x_cmp",cs:"c1",q:"Inspectors find that one crew dug trenches on two streets before the city permits were issued. What should the project manager do first?",
o:["Stop work there, inform the city and the committee, and agree corrections","Finish the streets quickly before anyone notices","Blame the subcontractor in the next status report and ask them to fix the problem alone","Ask the city to backdate the permits"],
e:["Correct. Stop the non-compliant work, be transparent and correct the process.","Hiding non-compliance makes it worse and is unethical.","Blame does not fix the problem.","Backdating permits would be dishonest."],
k:"Stop non-compliant work, be transparent and correct it."},

{c:"x_fin",cs:"c1",kd:"Read the chart",q:"The civil works report shows planned value (PV), earned value (EV) and actual cost (AC) in thousands of dollars. Which conclusion is correct for month 5?",
fig:{t:"line",x:["M1","M2","M3","M4","M5"],s:[{n:"PV",v:[300,700,1150,1650,2200],lab:1},{n:"EV",v:[320,720,1180,1700,2260],lab:1},{n:"AC",v:[360,800,1330,1920,2540],lab:1}],yl:"$ thousands",step:500},
o:["Slightly ahead of schedule but over budget, with CPI about 0.89","Behind schedule and under budget","On budget and behind schedule","Ahead of schedule and under budget"],
e:["Correct. EV 2,260 is above PV 2,200 (SPI about 1.03), but below AC 2,540 (CPI about 0.89).","EV is above PV, so the work is not behind.","AC is well above EV, so the work is over budget.","AC is above EV, so the work is over budget."],
k:"Compare EV with PV for schedule and EV with AC for cost."},

{c:"x_stk",cs:"c1",q:"Residents on one street complain about noise and blocked driveways, and a town councillor asks for the works to stop. What should the project manager do?",
o:["Meet the residents and councillor and agree practical measures","Ignore the complaints, since the permits are valid","Stop all works in the town until the complaints end and the councillor is satisfied","Ask the subcontractor to handle the residents"],
e:["Correct. Engage the stakeholders and look for practical measures.","Valid permits do not remove the need to engage residents.","Stopping everything is excessive.","The project manager remains responsible for stakeholder engagement."],
k:"Engage affected stakeholders early and agree practical measures."},

{c:"x_agile",cs:"c1",q:"The portal team learns that homes cannot sign up until their street is connected, but the civil works plan shows connections only in month 8. What should the project manager do?",
o:["Align portal releases with the civil works milestones","Ask the portal team to stop until month 8","Ask the civil works team to connect the streets faster, without analyzing cost or risk","Release the full portal now and let customers find out"],
e:["Correct. Hybrid projects align iterative releases with predictive milestones.","Stopping wastes the team's capacity.","Speeding up civil works without analysis adds cost and risk.","Releasing features that cannot be used frustrates customers."],
k:"Align adaptive releases with predictive milestones in hybrid projects."},

/* ---------- c2 Hospital scheduling app ---------- */
{c:"x_cmp",cs:"c2",q:"A developer suggests storing appointment reasons in a free cloud tool to speed up testing. What should the team do?",
o:["Use only approved environments and confirm the rules with IT security","Use the free tool, since it is only for testing","Use the free tool for now and delete all the patient data once testing is finished","Ask the patients if they mind"],
e:["Correct. Patient data needs approved, compliant handling even in testing.","Test environments with real data still need protection.","Deleting later does not undo the exposure.","Individual consent requests do not replace compliance."],
k:"Health data is sensitive; use compliant environments only."},

{c:"x_imp",cs:"c2",q:"For two sprints in a row, the IT security approval has taken eight days, so finished features wait before release. What should the project manager do?",
o:["Involve IT security earlier and agree a faster review together","Release without approval","Ask the team to build fewer features","Complain to the sponsor about IT security and ask for the approval step to be removed"],
e:["Correct. Remove the impediment by working with the other team on the process.","Releasing without approval breaks governance.","Building less does not address the bottleneck.","Complaining without trying to solve it first is not effective."],
k:"Treat slow approvals as impediments and improve the process together."},

{c:"x_conf",cs:"c2",q:"In a sprint review, two senior nurses disagree loudly about whether staff should get notifications on their phones. The product owner is unsure. What should the project manager do?",
o:["Explore both nurses' underlying needs and look for an option that meets both","Let the more senior nurse decide, since she has more experience with the clinics","End the meeting and avoid the topic","Ask the developers to choose"],
e:["Correct. Collaborating on underlying needs often leads to a shared solution.","Seniority does not mean the best solution.","Avoiding the topic leaves the conflict open.","Developers should not decide user needs alone."],
k:"Collaborate on interests to resolve conflicts."},

{c:"x_scope",cs:"c2",q:"The product owner wants to add a video call feature before the first release, which would delay it by six weeks. Clinics most need online booking. What should the project manager advise?",
o:["Release online booking first; video calls go to the backlog","Add video calls before the first release, since the product owner decides the scope","Drop video calls permanently","Release both now by skipping testing"],
e:["Correct. Delivering the most valuable feature early gives value sooner.","The project manager can still advise on value and timing.","The feature may still be valuable later.","Skipping testing harms quality and safety."],
k:"Deliver the most valuable features first."},

{c:"x_chg",cs:"c2",q:"After go-live, nurses still book appointments on paper. Usage of the app is low. What is the most likely missing piece?",
o:["Change support: training, clear benefits and involving nurses","More features in the app, so that it becomes more attractive than the paper system","A stricter sprint schedule","A new product owner"],
e:["Correct. Adoption needs change management, not only a working product.","More features do not solve the adoption issue.","Sprint timing is not the problem.","Replacing the product owner does not address user adoption."],
k:"Plan for adoption: people need support to change."},

/* ---------- c3 Plant upgrade ---------- */
{c:"x_res",cs:"c3",q:"The vendor says it will deliver the machines two weeks late because a part is delayed, which would push installation beyond the August window. What should the project manager do first?",
o:["Check the contract and work with the vendor on options","Cancel the contract immediately","Accept the delay and plan the production stop for September instead of August","Ask the plant to stop production now"],
e:["Correct. Use the contract and collaboration to find options.","Cancelling may not be allowed and would make things worse.","Moving the stop without consulting operations may not be possible.","Stopping production early costs money without solving the issue."],
k:"Work with vendors through the contract to protect key dates."},

{c:"x_risk",cs:"c3",q:"There is a risk that the performance tests fail and the line is not ready when the August window closes. What is the best response?",
o:["Plan a trial test run and a fallback to the old line","Accept the risk, since the vendor is responsible for passing the performance tests","Ignore it, since the vendor is experienced","Ask the vendor to sign a letter promising success"],
e:["Correct. Mitigation and a fallback plan protect production.","The plant bears the business impact even if the vendor is responsible.","Experience does not remove the risk.","A promise letter does not reduce the risk."],
k:"Combine mitigation with fallback plans for high-impact risks."},

{c:"x_qual",cs:"c3",q:"The vendor wants to restart the line before cleaning validation is complete to save two days. What should the project manager do?",
o:["Refuse to restart until cleaning validation is complete","Agree to restart, since the schedule is tight and validation can follow within two days","Let the vendor decide","Restart and validate later"],
e:["Correct. Compliance with food safety rules is not negotiable.","Schedule pressure does not justify breaking safety rules.","The plant is accountable for food safety.","Validation after restart breaks the rule."],
k:"Safety and compliance requirements come before schedule."},

{c:"x_close",cs:"c3",q:"The machines pass performance tests and production restarts. What should the project manager do before closing the contract?",
o:["Confirm acceptance, settle payments and claims, and collect documents","Close it immediately, since the line works","Withhold the final payment as leverage so that the vendor gives a discount on future work","Leave the contract open in case of problems"],
e:["Correct. Formal acceptance and settlement close the procurement properly.","Working machines still need formal acceptance and documentation.","Withholding payment without cause breaches the contract.","Open contracts create risk; warranties remain after closure."],
k:"Close procurements formally after acceptance."},

/* ---------- c4 Merger of finance teams ---------- */
{c:"x_vis",cs:"c4",q:"Staff in both offices are anxious and rumours are spreading. What should the project manager do first?",
o:["Share a clear vision of the merged department with the CFO, and keep communicating","Wait until all decisions are final before saying anything, so that the information is complete","Tell staff that nothing will change","Ask managers to stop the rumours"],
e:["Correct. A clear shared vision and open communication reduce anxiety.","Silence lets rumours grow.","False reassurance damages trust.","Rumours stop when people get real information."],
k:"Share a clear vision and communicate often during change."},

{c:"x_stk",cs:"c4",q:"The HR director says some role changes must be discussed with the works council before they are announced. The CFO wants to announce them next week. What should the project manager do?",
o:["Raise it with the CFO and plan the consultation first","Announce the changes as the CFO wants","Ask the HR director to skip the consultation","Delay the whole project by six months until every role change has been fully agreed"],
e:["Correct. Consultation requirements must be met; plan for them.","Announcing first may break legal or agreed requirements.","Skipping required consultation is not appropriate.","A delay may not be needed if the consultation is planned."],
k:"Identify required consultations and plan them into the schedule."},

{c:"x_team",cs:"c4",q:"Several experienced accountants plan to retire next year and hold much of the know-how about the old processes. What should the project manager do?",
o:["Plan knowledge transfer now, such as pairing and recorded walkthroughs","Wait until they announce their retirement","Assume the new accounting system will replace their knowledge once it is configured","Ask them to postpone their retirement"],
e:["Correct. Tacit knowledge needs early, structured transfer.","Waiting risks losing the knowledge.","Systems do not capture all process knowledge.","Retirement plans are personal decisions."],
k:"Plan knowledge transfer early, especially for tacit knowledge."},

{c:"x_com",cs:"c4",q:"Staff in one office say they hear about decisions days after the other office. What should the project manager do?",
o:["Make sure both offices get the same information at the same time","Tell the office to check the shared drive more often, since everything is stored there","Send updates only to managers","Communicate less to reduce confusion"],
e:["Correct. Fair, consistent communication builds trust.","A shared drive alone may not reach people in time.","Sending only to managers creates delays.","Less communication increases confusion."],
k:"Plan communication so that all groups are informed equally."},

{c:"x_ext",cs:"c4",q:"Midway through the project, new tax regulations require changes to the accounting system's configuration. What should the project manager do?",
o:["Assess the impact and raise a change with the CFO","Ignore them until the system goes live","Ask the vendor to change the system configuration right away without waiting for approval","Stop the project"],
e:["Correct. External changes need assessment and change control.","Going live non-compliant creates legal risk.","Changes without approval break governance.","Stopping is not necessary for an assessable change."],
k:"Assess external changes and handle them through change control."}

]);
