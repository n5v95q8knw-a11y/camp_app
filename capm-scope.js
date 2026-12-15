/* CAPM and PMP Trainer: CAPM scope check against PMBOK 8 (added Dec 2026).
   The CAPM exam reference list (REV Mar 2023) marks PMBOK 7 sections. PMBOK 8 replaces PMBOK 7,
   so the marked sections were mapped to PMBOK 8 by topic:
     PMBOK 7 performance domains (2.1-2.8)  -> PMBOK 8 Guide Section 2 domains and Standard Section 4 (life cycles)
     PMBOK 7 tailoring (3)                  -> PMBOK 8 Guide Section 3
     PMBOK 7 models, methods, artifacts (4) -> PMBOK 8 Guide Sections 4 and 5
     Standard principles (3)                -> PMBOK 8 Standard Section 3
   1) PMP_ONLY: CAPM items whose topic is outside the marked sections. They leave the CAPM trainer
      and are asked in PMP only (same ids, so references and progress stay):
      motivation models (PMBOK 7 4.2.3, not marked), communication models (PMBOK 7 4.2.2, not marked)
      and AI (PMBOK 8 Appendix X3, new in PMBOK 8).
   2) New CAPM questions and terms for marked areas that had little or no practice:
      volatility and uncertainty, overall risk, balancing competing demands, tailoring, resource checks.
   Written in our own words for practice (unofficial); no text from the book is copied.
   Correct option first; the page shuffles them. Load after practice-ba.js and before shared.js. */

window.PMP_ONLY={q:[39,243,245,262,265,408],t:[68,69,111,112,326,342]};

(function(){
const P8="PMBOK 8: ";
const CAPM=[
{c:"life",kd:"Best fit",r:"Standard §4.2.2 Adaptive Approaches, p. 63",
 q:"A team is building an app for a market that changes every few months. Requirements will probably shift a lot as users react. Which development approach fits best?",
 o:["An adaptive approach with short iterations and regular feedback","A predictive approach with a detailed scope baseline signed at the start","A predictive approach with a large contingency reserve for changes","A waterfall plan with formal change control for every new request"],
 e:["Correct. High uncertainty and volatility in requirements point to an adaptive approach: a clear vision, then requirements refined through feedback in each iteration.","A fixed scope baseline assumes the requirements are stable; here they are not.","A reserve covers known risks; it does not help the team learn what users need.","Formal change control on every request would slow a team whose requirements change all the time."],
 k:"High volatility and uncertainty in requirements → adaptive approach."},

{c:"risk",kd:"Which tool?",r:"Guide, Section 5 (Tools and Techniques): Prompt lists, pp. 191–192",
 q:"In a risk workshop, the team walks through four headings, volatility, uncertainty, complexity and ambiguity, to look for sources of risk. What is the team using?",
 o:["A prompt list (VUCA)","A probability and impact matrix","A risk register","A sensitivity analysis"],
 e:["Correct. A prompt list is a ready set of risk categories that helps people think of risks; VUCA, PESTLE and TECOP are common examples.","A probability and impact matrix rates risks that were already found.","The risk register records risks; it does not prompt the search for them.","Sensitivity analysis shows which risks affect the outcome most, using numbers."],
 k:"Prompt list = categories that prompt risk identification (VUCA, PESTLE, TECOP)."},

{c:"risk",kd:"Concept",r:"Guide §2.7.1 Key Concepts, p. 93",
 q:"What is overall project risk?",
 o:["The effect of all uncertainty on the project as a whole","The single risk with the highest probability and impact score","The sum of all contingency reserves in the cost baseline","The list of issues that have already happened on the project"],
 e:["Correct. Overall risk comes from everything uncertain in the project, individual risks included. If it is too high, the organization may cancel the project.","One high-scoring risk is an individual risk, not the overall risk.","Reserves are a response to risk, not the risk itself.","Issues have already happened; risks have not."],
 k:"Overall risk = uncertainty of the whole project; responses are the same kinds as for single risks."},

{c:"risk",kd:"Which term?",r:"Guide §2.7.1 Key Concepts, Figure 2-46 Risk Classification, p. 93",
 q:"A risk appears that nobody on the project or in its wider sphere of influence could have known about. How is it classified?",
 o:["Unknown-unknown (emergent risk)","Known-unknown (classic risk)","Unknown-known (hidden fact)","Known-known (a fact or requirement)"],
 e:["Correct. The knowledge did not exist within the sphere of influence, so the risk could only emerge; management reserve usually covers it.","A known-unknown can be identified, with probability and impact estimated in advance.","An unknown-known is knowledge that exists somewhere but not with the team.","A known-known is a fact, handled as part of scope, not a risk."],
 k:"Unknown-unknown = emergent risk; known-unknown = classic risk."},

{c:"prin",kd:"Best fit",r:"Guide §3.1 Overview, pp. 103–104; Standard §2.1 Creating Value, p. 14",
 q:"The sponsor wants the fastest delivery, finance wants the lowest cost, and the regulator insists on full compliance. What should the project manager do?",
 o:["Make the competing demands visible and agree a balance with the stakeholders","Optimize for speed, because the sponsor funds the project","Optimize for cost, because the budget is a fixed constraint","Wait until the stakeholders settle the conflict among themselves"],
 e:["Correct. Projects balance competing demands such as speed, cost, value, quality, compliance and stakeholder expectations; the project manager helps the stakeholders agree the trade-offs.","Serving one stakeholder only ignores the other constraints.","Cost is one demand among several, and compliance cannot be traded away.","Waiting leaves the project without direction."],
 k:"Value is delivered by balancing competing constraints, not by maximizing one."},

{c:"life",kd:"Concept",r:"Guide §3.2 Why Tailor?, p. 104",
 q:"A six-person internal project is told to follow every process from the method built for large, high-risk projects. Why is this a problem?",
 o:["More processes than needed cost time and money without adding value","A small project must always use an agile approach","Processes cannot be changed once an organization adopts a method","Large-project methods leave out the processes small projects need"],
 e:["Correct. Too few processes make project management ineffective, but too many are costly and wasteful; tailoring finds the right amount.","Tailoring does not force one approach on small projects.","Tailoring exists precisely to adapt an adopted method.","The problem here is too much process, not missing process."],
 k:"Tailor: not too little process, not too much."},

{c:"life",y:"o",kd:"Put in order",r:"Guide §3.4 The Tailoring Process, Figure 3-1, p. 106",
 q:"Put the steps of the tailoring process in order.",
 o:["Select the initial development approach","Tailor for the organization","Tailor for the project","Implement ongoing improvement"],
 k:"Select the approach, tailor for the organization, tailor for the project, then keep improving."},

{c:"pg",kd:"Which action?",r:"Guide §3.3.2 Processes, p. 105",
 q:"To save time, the team combines its design review and its security review into one session that checks both. Which kind of process tailoring is this?",
 o:["Blending","Adding","Removing","Aligning"],
 e:["Correct. Blending combines elements so that they give more value together.","Adding brings in a new element to cover a special need or add rigor.","Removing drops an element; here both reviews still happen.","Aligning makes definitions and use consistent."],
 k:"Process tailoring: add, modify, remove, blend, align."},

{c:"org",kd:"Which role?",r:"Guide §3.4.2 Tailor for the Organization, p. 107",
 q:"A team changes how it runs its own internal reviews, and the change does not affect any other group. Who usually needs to approve this tailoring?",
 o:["The project manager","The PMO","The steering committee","The change control board"],
 e:["Correct. Tailoring that affects only the project team usually needs only the project manager's approval.","The PMO usually reviews tailoring that affects external groups.","A steering committee is not needed for an internal working practice.","A change control board handles changes to baselines and deliverables, not internal ways of working."],
 k:"Internal tailoring → project manager approves; tailoring that affects others → PMO may approve."},

{c:"lead",kd:"Which check?",r:"Guide §2.6.5 Check Results, Table 2-10, p. 92",
 q:"How can a project manager check that resources are being used effectively?",
 o:["Compare actual resource usage with planned usage","Count how many team members attended the kickoff","Check that every role in the team charter is filled","Compare the number of open risks with last month"],
 e:["Correct. Effective use shows when actual usage is close to the plan; downtime, productivity and scrap or rework are other checks.","Attendance says nothing about how resources are used.","Filled roles show staffing, not effective use.","Open risks are a risk measure, not a resource measure."],
 k:"Resource checks: actual vs planned usage, downtime, productivity, scrap and rework."}
];

const TERMS=[
 ["risk","Prompt list","A ready set of risk categories, such as VUCA (volatility, uncertainty, complexity, ambiguity) or PESTLE, used to help identify risks.","Guide, Section 5 (Tools and Techniques): Prompt lists, pp. 191–192"],
 ["life","Process tailoring","Adjusting a process by adding, modifying, removing, blending or aligning its elements to fit the project.","Guide §3.3.2 Processes, p. 105"]
];

const qs=window.QBANK, gl=window.GLOSS, R=window.PMBOK8_REFS=window.PMBOK8_REFS||{};
const q0=qs.length, t0=gl.length;
CAPM.forEach((x,i)=>{R["q"+(q0+i)]=P8+x.r; delete x.r; qs.push(x)});
TERMS.forEach(([c,n,d,r],i)=>{R["t"+(t0+i)]=P8+r; gl.push([c,n,d])});
/* q232 pointed at communication models by mistake; it is a stakeholder question. */
R.q232=P8+"Guide §2.5 Stakeholders Performance Domain, p. 67";
})();
