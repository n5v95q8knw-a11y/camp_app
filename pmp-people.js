/* PMP practice items: People domain (33% of the exam). Written for practice (unofficial).
   Same format as the CAPM bank: correct option(s) first, the page shuffles them.
   c = PMP topic id. y: s single (default), m multiple response (n correct), o order, n typed number.
   kd = the small label above the question. */
window.PBANK = (window.PBANK||[]).concat([

/* ===================== Shared vision & leadership styles ===================== */
{c:"x_vis",q:"Three months into a hybrid project, two senior developers start describing the product as an internal reporting tool, while the sponsor sees it as a customer-facing portal. Design decisions are drifting apart. What should the project manager do first?",
o:["Restate the product vision with the sponsor and the team, linking it to the business goal","Ask the developers to follow the requirements document and stop changing the design","Report the drift to the PMO as a scope issue and wait for direction","Let each group continue for now and plan to reconcile the two views formally at the next phase gate review"],
e:["Correct. A misunderstood vision is fixed at its root, by restating it with the people who hold it.","Pointing to the document ignores why the team's understanding drifted.","Escalation is premature; the project manager can resolve this directly.","Waiting lets more design work go in the wrong direction."],
k:"Keep the vision shared and current: when understanding drifts, find the cause and realign key stakeholders early."},

{c:"x_vis",kd:"Best response",q:"A newly formed team of experienced specialists has worked together on two earlier projects and has a strong record of delivery. Which leadership approach is most suitable at the start of this project?",
o:["A delegating style that sets the goal and lets the team decide how to reach it","A directing style with detailed task assignments and daily check-ins","A coercive style that relies on penalties and warnings whenever a planned date is missed","A transactional style that ties every task to an individual bonus"],
e:["Correct. Skilled, committed teams need autonomy more than instruction.","Close direction suits new or inexperienced teams, not this one.","Coercion damages trust and is rarely the right choice.","Pure reward-for-task management undercuts a self-managing team."],
k:"Situational leadership: match the style to the team's competence and commitment."},

{c:"x_vis",q:"The project manager has no formal authority over the engineers lent by two functional departments. The engineers keep putting project work behind their department tasks. Which source of power is the project manager most likely to rely on to change this?",
o:["Referent and expert power built through trust and credibility","Legitimate power that comes from the formal role named in the project charter","Coercive power through negative performance reviews","Reward power through salary decisions"],
e:["Correct. Without line authority, influence comes from relationships and knowledge.","The charter gives authority over the project, not over the engineers' departments.","The project manager does not write their reviews and coercion backfires.","Salary decisions belong to the functional managers."],
k:"In a matrix, the project manager leads mostly through influence, not position."},

{c:"x_vis",kd:"Concept",q:"Which statement best describes servant leadership on an agile team?",
o:["The leader removes obstacles and grows the team so it can deliver on its own","The leader assigns tasks each morning and checks that they are finished","The leader acts as the team's representative only when the sponsor asks","The leader stays out of all team matters on purpose so that the team learns from its own mistakes"],
e:["Correct. Serving the team, shielding it and developing it is the core idea.","Daily task assignment is command-and-control, not servant leadership.","Servant leaders represent the team continuously, not only on request.","That describes a hands-off style, not servant leadership."],
k:"Servant leaders put the team's needs first: clear impediments, coach, and protect focus."},

{c:"x_vis",q:"Halfway through, a competitor launches a similar product, and the sponsor revises the target market. Several team members now ask why they are still building features for the old segment. What is the best action?",
o:["Update the vision and roadmap with the sponsor, then explain the change to the team","Keep the original vision because the scope baseline was already approved","Tell the team that the change is confidential for now and ask them to continue exactly as planned","Ask each team member to decide which features still make sense"],
e:["Correct. The vision must stay current, and the team needs to know the reason behind the change.","A changed business goal must flow into the vision and, through change control, into scope.","Hiding the reason erodes trust and keeps the team building the wrong things.","Individual decisions would fragment the product."],
k:"Keep the vision current and promote it: when the business goal moves, the shared vision moves with it."},

{c:"x_vis",y:"m",n:2,kd:"Choose 2",q:"A project manager wants to promote a shared vision across a team spread over three countries. Which two actions help most?",
o:["Link each release goal to the vision in planning sessions","Create a short vision statement with the team and display it where everyone works","Send the full business case to all team members and ask them to read it","Let each location write its own vision statement","Mention the vision only at the kickoff so as not to repeat it"],
e:["Correct. Tying near-term goals to the vision keeps it alive.","Correct. A co-created, visible statement builds shared ownership.","A long document is rarely read and does not create alignment.","Separate visions split the team.","A vision has to be repeated and reinforced to stay shared."],
k:"Co-create the vision, keep it visible, and connect daily work to it."},

{c:"x_vis",kd:"What next?",q:"The team has asked the project manager to speak to senior management about unrealistic overtime expectations. The team has data showing velocity falling after three weeks of overtime. What should the project manager do?",
o:["Show the data to senior management and speak up for a sustainable pace","Tell the team that senior management decisions cannot be questioned","Ask the team to keep working overtime until the release is out, then review the workload afterwards","Quietly reduce the scope of the next sprint without telling anyone"],
e:["Correct. Representing the voice of the team with evidence is part of leading it.","This ignores a valid concern backed by data.","Continuing an unsustainable pace will cut quality and velocity further.","Hidden scope changes break trust and bypass the product owner."],
k:"Represent the voice of the team: carry its concerns, backed by data, to decision makers."},

{c:"x_vis",kd:"Which is NOT",q:"Which of these is NOT typical of emotional intelligence in a project leader?",
o:["Keeping decisions purely factual and ignoring how people feel about them","Recognizing one's own frustration before reacting in a tense meeting","Noticing that a usually talkative team member has gone quiet","Adjusting the message to how a stakeholder is likely to react"],
e:["Correct, this is not emotional intelligence. Ignoring feelings is the opposite of it.","Self-awareness is a core part of emotional intelligence.","Social awareness means noticing others' emotions.","Relationship management means adapting to others' reactions."],
k:"Emotional intelligence: self-awareness, self-management, social awareness and relationship management."},

{c:"x_vis",q:"A team member is technically strong but keeps missing internal deadlines. In a one-to-one meeting, what should the project manager do first?",
o:["Ask open questions to understand what is getting in the way","Explain the consequences of further missed deadlines","Reassign the member's tasks to more reliable colleagues until the deadlines are back on track","Report the pattern to the member's functional manager"],
e:["Correct. Understanding the root cause comes before any corrective step.","Warnings may be needed later but skip the cause.","Reassigning work without talking first damages trust and may not be needed.","Going to the functional manager first bypasses a direct conversation."],
k:"Coach before correcting: find out why performance is slipping."},

{c:"x_vis",y:"o",kd:"Put in order",q:"Put these steps for restoring a shared vision in a sensible order.",
o:["Find out where and why understanding differs","Agree the updated vision with the sponsor and key stakeholders","Share the agreed vision with the whole team","Check regularly that decisions still match the vision"],
k:"Diagnose, agree, communicate, then keep checking."},

{c:"x_vis",kd:"Situation",q:"A large program is about to merge two departments with different working styles. The project manager wants people to commit to the new way of working rather than just follow orders. Which leadership style fits best?",
o:["Transformational","Transactional, based on rewards and corrections","Laissez-faire","Autocratic"],
e:["Correct. Transformational leaders inspire commitment through vision and personal example.","Transactional leadership gains compliance through rewards, not commitment.","A hands-off style gives no direction during a difficult change.","Autocratic leadership gets obedience but little ownership."],
k:"Transformational leadership builds commitment to a vision; transactional leadership trades rewards for results."},

{c:"x_vis",q:"A project manager notices that decisions in meetings are made by the two most senior engineers while others stay silent. What is the best way to support the team's varied experiences and perspectives?",
o:["Use round-robin input or silent brainstorming so that everyone contributes","Let the senior engineers decide, since they have the most experience","Hold separate meetings for junior and senior members","Ask the quieter members to send their ideas to the project manager by email after the meeting"],
e:["Correct. Structured techniques give every voice equal room.","Relying on seniority loses useful ideas and hurts engagement.","Splitting the team weakens collaboration.","Moving input outside the meeting keeps the imbalance in the room."],
k:"Include every voice: structure discussions so different perspectives are heard."},

{c:"x_vis",kd:"Which term?",q:"A project manager asks a long-time PMP holder from another department to meet a junior colleague once a month for a year to discuss career choices and professional growth. What is this called?",
o:["Mentoring","Coaching","Shadowing","Performance appraisal"],
e:["Correct. Mentoring is a longer-term relationship focused on growth and career.","Coaching is usually shorter and focused on specific performance.","Shadowing means observing someone at work.","An appraisal evaluates past performance."],
k:"Mentoring: long-term guidance by an experienced person. Coaching: targeted help to improve performance."},

{c:"x_vis",q:"The sponsor of an agile project asks the project manager to tell the team exactly how to design a new module, because a key customer is waiting. The team is self-organizing. What should the project manager do?",
o:["Share the customer's urgency and constraints and let the team decide the design","Pass the sponsor's design instructions on to the team as required tasks for the sprint","Tell the sponsor that agile teams cannot accept input from management","Design the module personally to save time"],
e:["Correct. The team owns the how; the leader brings the context and urgency.","Imposing design undermines self-organization and ownership.","Agile teams do welcome input, especially on goals and priorities.","The project manager doing the design takes ownership away from the team."],
k:"Empower the team: leaders set the what and why, the team decides the how."},

{c:"x_vis",kd:"True or false",q:"True or false? On a predictive project with a strong matrix structure, leadership is mainly about giving orders, so the project manager does not need to build trust with the team.",
o:["False","True"],
e:["Correct. Leadership through trust and influence matters in every approach and structure.","Authority helps, but without trust people comply without commitment."],
k:"Authority is not a substitute for trust in any delivery approach."},

/* ===================== Team building, empowerment & roles ===================== */
{c:"x_team",q:"A new hybrid team has just formed. Members are polite but unsure of their roles, and several tasks have been done twice. What should the project manager do first?",
o:["Facilitate a session to agree roles and ground rules in a team charter","Assign every task personally until the team is more mature","Wait for the team to sort itself out through the storming stage","Ask the functional managers to clarify each person's job description and responsibilities on the project"],
e:["Correct. Clear roles and agreed ways of working prevent duplicated effort.","Personal assignment of every task slows the team and blocks growth.","Waiting lets confusion and waste continue.","Job descriptions do not define roles on this project."],
k:"Establish clear roles and responsibilities early, with the team."},

{c:"x_team",kd:"Concept",q:"Which stage of the Tuckman ladder is the team most likely in if members openly challenge each other's ideas and argue about how work should be done?",
o:["Storming","Forming","Norming","Adjourning"],
e:["Correct. Storming brings disagreements and tension as people find their place.","Forming is polite and cautious.","Norming is when working habits settle and trust grows.","Adjourning is the closing of the team."],
k:"Tuckman: forming, storming, norming, performing, adjourning."},

{c:"x_team",q:"A team member who joined two weeks ago still lacks access to the code repository and has not met the product owner. Velocity is down because others keep helping the newcomer. What should the project manager do?",
o:["Set up a clear onboarding checklist and remove the access blocker today","Ask the newcomer to wait until the next sprint before starting any work on the backlog","Tell the team to stop helping so velocity recovers","Report the newcomer's slow start to the functional manager"],
e:["Correct. Good onboarding is part of building the team and removes the cause.","Waiting wastes a resource and does not fix the cause.","Stopping help isolates the newcomer.","The slow start is caused by the process, not the person."],
k:"Onboarding is the project manager's job: access, context, introductions."},

{c:"x_team",kd:"Best response",q:"A self-organizing team keeps asking the project manager to choose between two technical options for every decision, even small ones. What is the best response?",
o:["Coach the team to make the decision, and agree which decisions the team owns","Make each decision quickly and personally so that the team's work is never delayed","Ask the sponsor to define decision rules for the team","Refuse to answer any technical question"],
e:["Correct. Building the team's decision-making skill is the goal of empowerment.","Deciding for them keeps the dependency going.","The sponsor does not need to decide team-level technical matters.","Refusing support without coaching leaves the team stuck."],
k:"Empowerment means growing the team's ability to decide, not deciding for it."},

{c:"x_team",y:"m",n:2,kd:"Choose 2",q:"A project team is spread across Vancouver, Toronto and Manila. Collaboration is weak, and people rarely ask each other questions. Which two actions are most likely to help?",
o:["Agree core overlap hours and a shared online space for questions and decisions","Hold an online team-building session where people share how they like to work","Ask each site to work separately and report weekly","Move all decisions to email so there is a written record","Make the Vancouver site responsible for all other sites"],
e:["Correct. Overlap hours and a shared space make real-time help possible.","Correct. Getting to know each other builds trust in a virtual team.","Working apart makes the collaboration problem worse.","Email alone slows decisions and does not build connection.","A hub-and-spoke structure can reduce the others' ownership."],
k:"Virtual teams need deliberate overlap time, shared tools and trust building."},

{c:"x_team",q:"A team member asks why a colleague received public recognition for fixing a production bug, while the member's careful testing that prevented many bugs went unnoticed. What should the project manager learn from this?",
o:["Recognize preventive work as well as visible rescues","Avoid recognizing anyone publicly to prevent jealousy","Explain that fixing bugs is more important than testing","Give the same reward to everyone on the team regardless of what each person contributed"],
e:["Correct. Recognition shapes behavior; rewarding only firefighting discourages prevention.","Removing recognition loses a useful motivator.","Prevention is usually cheaper than correction.","Equal rewards for unequal contributions reduce motivation."],
k:"Recognition should reinforce the behavior the project needs, including quiet prevention."},

{c:"x_team",kd:"Situation",q:"The team will need a security specialist for six weeks in the middle of the project. Nobody on the team has these skills. What should the project manager do as part of planning?",
o:["Record the skill gap in the resource plan and agree how to fill it","Ask the most experienced developer to learn application security in the evenings before the work starts","Leave the need out of the plan until the work begins","Assume the security team will join when needed"],
e:["Correct. Gaps found in planning should be planned for: hire, borrow, contract or train.","Unplanned evening learning is unrealistic and risky.","Leaving it out risks a delay when the work starts.","Assumptions about availability must be confirmed."],
k:"Use a skills matrix in planning: find gaps and decide how to fill them in time."},

{c:"x_team",q:"A team member says privately that they do not feel safe admitting mistakes, because a senior colleague mocks errors in stand-ups. What should the project manager do?",
o:["Speak privately with the senior colleague and reinforce the ground rules","Tell the member to toughen up, since mistakes should be rare","Raise the issue in the next stand-up and name the senior colleague so the whole team hears it","Ignore it, because the senior colleague is critical to delivery"],
e:["Correct. Psychological safety needs protecting, and the behavior should be addressed privately first.","Dismissing the concern damages safety further.","Public naming humiliates and escalates the conflict.","Tolerating it harms the whole team over time."],
k:"Psychological safety lets people admit mistakes early; protect it."},

{c:"x_team",kd:"What next?",q:"A functional manager plans to pull a key tester from the project for two weeks to help with an urgent operations problem. The tester is on the critical path. What should the project manager do next?",
o:["Discuss options with the functional manager, such as a substitute","Refuse to release the tester because the resource was promised to the project in the plan","Accept the change and update the schedule without discussion","Escalate immediately to the sponsor"],
e:["Correct. Negotiating with the resource owner using the impact data is the first step.","A flat refusal ignores the business's urgent need.","Accepting without discussion misses options that could protect the schedule.","Escalation comes after trying to resolve it with the functional manager."],
k:"Resource conflicts: analyze impact and negotiate with the resource owner before escalating."},

{c:"x_team",kd:"Which term?",q:"A grid lists every team member against skills such as SQL, testing and cloud setup, each rated from 1 to 4. What is it called?",
o:["Skills matrix","RACI chart","Resource histogram","Organizational breakdown structure"],
e:["Correct. A skills matrix shows who has which skills and how strong they are.","A RACI chart shows responsibility for work, not skill levels.","A resource histogram shows resource quantities over time.","An OBS shows the organization's departments and the work assigned to them."],
k:"Skills matrix: skills by person, used to plan pairing, training and hiring."},

{c:"x_team",q:"A team is meeting its sprint goals, but the retrospective shows that two members do most of the difficult work while others pick easy stories. What should the project manager suggest?",
o:["Pairing and swarming so that knowledge spreads across the team","Assigning the most difficult stories to the two strongest members of the team on a permanent basis","Measuring each member's individual velocity","Asking the product owner to split the team in two"],
e:["Correct. Pairing builds T-shaped skills and reduces dependence on two people.","Permanent assignment keeps the risk and the imbalance.","Individual velocity encourages competition, not collaboration.","Splitting the team does not address the skill gap."],
k:"Spread knowledge to reduce single points of failure: pairing, swarming, rotation."},

{c:"x_team",kd:"Concept",q:"In Herzberg's two-factor theory, which of these is a motivator rather than a hygiene factor?",
o:["Recognition for achievement","Fair salary","Safe working conditions","Clear company policies"],
e:["Correct. Achievement and recognition increase motivation.","Salary is a hygiene factor: its absence demotivates, but it rarely motivates for long.","Working conditions are a hygiene factor.","Company policies are a hygiene factor."],
k:"Hygiene factors prevent dissatisfaction; motivators such as achievement, recognition and growth create motivation."},

{c:"x_team",y:"m",n:3,kd:"Choose 3",q:"Which three items are usually part of a team charter?",
o:["Ground rules for meetings and communication","How decisions will be made","How conflicts will be handled","The detailed cost baseline","The list of approved change requests"],
e:["Correct.","Correct.","Correct.","The cost baseline is part of the project management plan.","Approved changes are recorded in the change log."],
k:"A team charter records values, agreements, ground rules, decision making and conflict handling."},

{c:"x_team",q:"The project manager learns that a team member is struggling with a new tool the team adopted, but the member has not asked for help. What is the best approach?",
o:["Offer private support, such as pairing or short training","Wait until the member asks, so as not to embarrass them","Replace the member with someone who knows the tool","Tell the team in the next stand-up that the member needs training on the new tool"],
e:["Correct. Proactive, private support helps without embarrassment.","Waiting may let the problem grow and affect delivery.","Replacement is excessive when training would solve it.","Public discussion could embarrass the member."],
k:"Support team members' growth proactively and respectfully."},

{c:"x_team",kd:"Best response",q:"An agile team wants to change its daily stand-up time from 9:00 to 11:00 to suit members in another time zone. The project manager prefers the earlier time. What should the project manager do?",
o:["Support the team's decision on its own meeting time","Keep 9:00 because the project manager runs the meeting","Ask the sponsor to decide the time","Cancel the stand-up and replace it with short written updates from each member in a chat channel"],
e:["Correct. Self-organizing teams decide their own working arrangements.","The stand-up belongs to the team, not the project manager.","Meeting times are not a sponsor-level decision.","Removing the stand-up loses daily coordination."],
k:"Self-organizing teams own how they work, including meeting logistics."},

{c:"x_team",q:"A project spans 14 months. The project manager wants to keep team performance high and spot problems early. Which practice helps most?",
o:["Regular team assessments and retrospectives with follow-up actions","An annual performance review at the end of the project","Tracking only the number of hours each person logs","Comparing each member's output against the others in public so that everyone can see the ranking"],
e:["Correct. Regular reviews let the team improve during the project.","An end-of-project review comes too late to help this project.","Hours logged say little about effectiveness.","Public comparisons hurt collaboration."],
k:"Assess team performance regularly and act on what you learn."},

{c:"x_team",kd:"True or false",q:"True or false? A RACI chart should show more than one person as Accountable for the same activity, so that responsibility is shared.",
o:["False","True"],
e:["Correct. Each activity should have exactly one Accountable person.","Shared accountability usually means nobody is accountable."],
k:"RACI: many may be Responsible, but only one is Accountable."},

{c:"x_team",q:"After a restructuring, the project team learns that two colleagues will leave at the end of the month. Morale drops and several people start looking for other jobs. What should the project manager do first?",
o:["Talk openly about what is known and listen to the team's concerns","Avoid the topic so that the team stays focused on delivery","Promise that nobody else will be affected","Ask HR to handle all communication with the team about the restructuring from now on"],
e:["Correct. Honest communication and listening help keep trust during uncertainty.","Avoiding the topic increases rumours and worry.","The project manager cannot make that promise.","HR has a role, but the project manager is still the team's leader."],
k:"During uncertainty, share what is known, listen, and do not over-promise."},

{c:"x_team",kd:"Which is NOT",q:"Which of these is NOT a good reason to give an agile team more decision authority?",
o:["The project manager wants to avoid accountability for results","The team knows the technical details better than anyone else","Faster decisions reduce waiting time","Ownership increases motivation and quality"],
e:["Correct, this is not a good reason. Leaders stay accountable for creating the right environment.","This is a sound reason for empowerment.","This is a sound reason for empowerment.","This is a sound reason for empowerment."],
k:"Empowerment moves decisions close to the work; it does not remove the leader's accountability."},

/* ===================== Conflict & ground rules ===================== */
{c:"x_conf",q:"Two senior engineers disagree strongly about which database to use. Both options meet the requirements, and the decision is needed in a week. Which conflict-handling approach is best?",
o:["Collaborate: explore both options and agree criteria for choosing","Force: choose the option of the more senior engineer","Withdraw: postpone the decision until after the release","Smooth: point out the many things they agree on and steer the discussion away from the main issue"],
e:["Correct. With time available and an important decision, collaboration gives the best, lasting result.","Forcing may damage the relationship and lose good ideas.","Postponing a needed decision blocks progress.","Smoothing leaves the real conflict unresolved."],
k:"Collaborating is the preferred approach when there is time and the issue matters."},

{c:"x_conf",kd:"Best response",q:"During a stand-up, a developer accuses a tester of slowing the team down. The conversation becomes heated. What should the project manager do?",
o:["Stop the argument politely and talk with both right after the stand-up","Let them argue it out so the tension is released","Side with the developer in front of the team, since speed matters most in this sprint","Report both to their functional managers"],
e:["Correct. Contain it in the moment, then address it privately and quickly.","Public arguments harm the whole team and rarely resolve anything.","Taking sides before understanding the cause is unfair.","Escalation comes after trying to resolve it directly."],
k:"Handle interpersonal conflict privately and promptly, after calming the moment."},

{c:"x_conf",q:"A conflict between two team leads has continued for weeks. The project manager wants to understand it before acting. Which step comes first?",
o:["Identify the source of the conflict and the context around it","Choose a resolution strategy and announce it","Escalate to the sponsor to show the conflict is being taken seriously","Separate the two leads by giving them different work"],
e:["Correct. Analysis of the source and context comes before choosing a strategy.","A strategy chosen before understanding the cause may not work.","Escalation is premature.","Separation may hide the conflict without solving it."],
k:"Conflict steps: identify sources, analyze context, agree and apply a resolution, then follow up."},

{c:"x_conf",kd:"Concept",q:"What is the most common source of conflict on projects?",
o:["Schedules, priorities and scarce resources","Personality differences","Cost overruns","Technical opinions"],
e:["Correct. Studies of project conflict put schedules, priorities and resources at the top.","Personalities matter, but they are usually a smaller cause.","Cost is a source but less frequent than these.","Technical opinions cause conflict, but less often than these."],
k:"Most project conflict comes from schedules, priorities and resources, not personalities."},

{c:"x_conf",q:"The team agreed that cameras stay on during design reviews, but one member keeps turning the camera off and doing other work. Others are starting to copy the behavior. What should the project manager do?",
o:["Remind the team of the ground rule and talk privately with the member","Remove the ground rule, since it is no longer followed","Announce a penalty for anyone who turns off the camera during a review from now on","Ignore it, since the reviews still finish on time"],
e:["Correct. Ground rules need to be reinforced, and a private talk finds the reason.","Dropping the rule because it is broken weakens all agreements.","Penalties damage trust and are not part of the team's agreement.","Ignoring violations lets the norm decay further."],
k:"Manage and correct ground rule violations early and respectfully."},

{c:"x_conf",y:"m",n:2,kd:"Choose 2",q:"Two functional managers both want the same specialist for overlapping work. The project manager has arranged a meeting. Which two behaviors are most likely to lead to a good outcome?",
o:["Focusing on each department's underlying needs rather than their stated positions","Using schedule and impact data to explore options such as sharing or resequencing","Deciding before the meeting which department will win","Avoiding the meeting and letting the sponsor decide","Proposing that the specialist works overtime for both"],
e:["Correct. Interests, not positions, open room for agreement.","Correct. Data and options support a fair, workable decision.","A predetermined outcome makes the meeting pointless.","Avoidance just moves the problem.","Overtime is an unsustainable default."],
k:"Negotiate on interests with facts and options; escalate only if that fails."},

{c:"x_conf",kd:"Which term?",q:"A project manager says: \"We are out of time and the safety inspector needs an answer today, so I am making this decision.\" Which conflict style is this?",
o:["Force / direct","Compromise / reconcile","Collaborate / problem solve","Smooth / accommodate"],
e:["Correct. Forcing is acceptable in an emergency or when a safety decision is needed quickly.","Compromise would mean each side gives something up.","Collaboration needs time to explore options together.","Smoothing plays down differences."],
k:"Forcing is a valid style when time is short and the issue is urgent, such as safety."},

{c:"x_conf",q:"A vendor's lead and the project's architect disagree about an interface design. Both accept that a quick, partly satisfying answer is fine because the interface will be replaced in six months. Which approach fits best?",
o:["Compromise","Collaborate","Force","Withdraw"],
e:["Correct. A temporary, acceptable middle ground suits a short-lived decision.","Full collaboration takes more time than this decision deserves.","Forcing may damage the vendor relationship without need.","Withdrawing leaves the design undecided."],
k:"Compromise when a quick, acceptable solution matters more than the perfect one."},

{c:"x_conf",kd:"What next?",q:"The project manager helped two team members agree a resolution to their conflict over code reviews. Two weeks have passed. What should the project manager do now?",
o:["Check with both members whether the agreement is working","Close the matter, since an agreement was reached","Ask the team to vote on whether the conflict is over","Document the conflict and its outcome in both members' annual performance reviews"],
e:["Correct. Following up confirms the resolution is holding.","Agreements can fail quietly without follow-up.","A team vote exposes a private matter.","Recording it in reviews punishes members for a normal team issue."],
k:"Follow up on conflict resolutions to make sure they hold."},

{c:"x_conf",q:"An external stakeholder group is upset with how the team handled a disagreement over field access and has complained to the sponsor. What should the project manager do?",
o:["Explain the conflict management approach and work with the group on a fair way forward","Tell the group politely that internal team matters are not something that concerns them","Ask the sponsor to deal with the group directly","Give the group what it wants to end the complaint"],
e:["Correct. Communicating conflict principles to external stakeholders builds trust.","Dismissing them escalates the conflict.","The project manager should lead the engagement, keeping the sponsor informed.","Giving in without analysis may harm the project."],
k:"Communicate how conflicts are handled to the team and to external stakeholders."},

{c:"x_conf",kd:"True or false",q:"True or false? Conflict on a project team is always a sign of poor leadership and should be eliminated.",
o:["False","True"],
e:["Correct. Healthy conflict about ideas often improves decisions; it should be managed, not eliminated.","Some conflict is normal and useful; what matters is handling it well."],
k:"Conflict is inevitable and can be productive when it is about ideas and handled openly."},

{c:"x_conf",q:"A new member joins an agile team that has a working agreement. Within days, the member is criticized for merging code without a review. What should have happened to prevent this?",
o:["The working agreement should have been shared with the member during onboarding","The member should have been given a written warning on day one","The team should have dropped the review rule for newcomers","The product owner should have reviewed every merge"],
e:["Correct. New members need to learn the team's agreements as part of onboarding.","A warning before any problem damages trust.","Rules should apply to everyone.","Code review is a team practice, not the product owner's job."],
k:"Make ground rules and working agreements part of onboarding."},

{c:"x_conf",kd:"Situation",q:"Two departments disagree over the priority of features, and the disagreement now blocks sprint planning. The project manager has tried facilitation twice without success. What is the best next step?",
o:["Escalate to whoever owns priorities, such as the product owner, with options and impact","Choose the priority personally and tell both departments","Postpone sprint planning until the departments agree","Split the backlog so that each department gets exactly half of every sprint's capacity from now on"],
e:["Correct. After direct resolution fails, escalate to whoever owns the decision, with clear options.","Priority is not the project manager's decision on an agile project.","Postponing stops all delivery.","An even split ignores value and may waste capacity."],
k:"When direct resolution fails, escalate to the decision owner with options and impacts."},

{c:"x_conf",kd:"Which is NOT",q:"Which of these is NOT a good ground rule for a project team?",
o:["Disagreements are settled by whoever has been with the company longest","We start and end meetings on time","We raise problems early, even if they are our own","We criticize ideas, not people"],
e:["Correct, this is not a good rule. Seniority is not a fair or effective way to decide.","A common and useful ground rule.","A useful rule that supports transparency.","A useful rule that protects respect."],
k:"Good ground rules are fair, agreed by the team and support respect and openness."},

/* ===================== Stakeholder engagement & expectations ===================== */
{c:"x_stk",q:"Two weeks into the project, a regional manager who will use the new system says nobody ever asked for her input. She was not in the stakeholder register. What should the project manager do first?",
o:["Add her to the stakeholder register, analyze her influence and plan her engagement","Explain to her that the requirements were already approved by the sponsor and cannot be reopened","Ask the sponsor to tell her that the project is on track","Include her in the next status report distribution"],
e:["Correct. A missed stakeholder needs to be identified, analyzed and engaged.","Brushing her off may turn a user into a resistor.","This does not address her concerns.","A report alone is not engagement."],
k:"Stakeholder identification continues through the project; add and analyze anyone missed."},

{c:"x_stk",kd:"Read the table",q:"The table shows a stakeholder engagement assessment. Which stakeholder needs the most attention now?",
tb:[["Stakeholder","Current","Desired"],["Finance director","Supportive","Supportive"],["IT security lead","Resistant","Supportive"],["Call-center supervisors","Neutral","Supportive"],["External auditor","Unaware","Neutral"]],
o:["IT security lead","Finance director","Call-center supervisors","External auditor"],
e:["Correct. The gap from resistant to supportive is the largest, and security can block the release.","Current matches desired, so no gap.","There is a gap, but smaller.","The gap is from unaware to neutral, and neutral is the target."],
k:"Engagement matrix: focus first on the biggest gap between current and desired engagement."},

{c:"x_stk",q:"A key stakeholder has high power but little interest in the project. According to the power/interest grid, how should the project manager engage this person?",
o:["Keep satisfied: meet their needs without overloading them","Manage closely: involve them in all key decisions","Keep informed: send detailed weekly updates","Monitor: check occasionally with minimal effort"],
e:["Correct. High power and low interest means keep satisfied.","Manage closely is for high power and high interest.","Keep informed is for low power and high interest.","Monitor is for low power and low interest."],
k:"Power/interest grid: manage closely, keep satisfied, keep informed, monitor."},

{c:"x_stk",kd:"Best response",q:"The customer expected the first release to include reporting features, but the roadmap places them in the third release. The customer is frustrated. What should the project manager do?",
o:["Meet the customer to understand the need and review the roadmap together","Add the reporting features to the first release so that the customer stays happy with the project","Tell the customer the roadmap was approved and cannot change","Ask the team to work overtime to add reporting quietly"],
e:["Correct. Understanding the underlying need allows a solution within the agreed process.","Adding scope without analysis or change control is risky.","A flat refusal damages the relationship and ignores possible options.","Hidden scope changes bypass the product owner and change control."],
k:"Align expectations: find the need behind the request and work through options transparently."},

{c:"x_stk",y:"m",n:2,kd:"Choose 2",q:"Which two actions best help build trust with a skeptical stakeholder?",
o:["Keep the commitments you make, even small ones","Share bad news early and honestly, with a plan","Send more frequent and longer reports","Agree with every request they make","Avoid involving them until results are visible"],
e:["Correct. Reliability builds trust over time.","Correct. Transparency about problems shows integrity.","More volume is not the same as trust.","Agreeing to everything leads to broken promises later.","Exclusion increases skepticism."],
k:"Trust comes from reliability and honest, early communication."},

{c:"x_stk",q:"A stakeholder in a hybrid project keeps contacting developers directly with new feature ideas, disrupting the sprint. What should the project manager do?",
o:["Explain the process and route new ideas through the product owner","Ask the developers to ignore the stakeholder","Accept the ideas into the current sprint to show flexibility and keep the stakeholder on side","Remove the stakeholder from all project communications"],
e:["Correct. Ideas are welcome, but the product owner manages the backlog and the sprint stays protected.","Ignoring the stakeholder harms the relationship.","Changing the sprint scope disrupts the team's commitment.","Exclusion would damage engagement."],
k:"Channel stakeholder input through the product owner and the backlog; protect the sprint."},

{c:"x_stk",kd:"Concept",q:"Which stakeholder model classifies people by power, urgency and legitimacy?",
o:["Salience model","Power/interest grid","Stakeholder cube","Stakeholder engagement assessment matrix"],
e:["Correct. The salience model uses power, urgency and legitimacy.","The grid uses power and interest only.","A cube combines three dimensions but is not defined by these three.","The matrix compares current and desired engagement."],
k:"Salience model: power, urgency, legitimacy."},

{c:"x_stk",q:"Customer satisfaction surveys for an internal IT service show a sharp drop after the last release. The release met all its acceptance criteria. What should the project manager do?",
o:["Investigate with the customers what changed and agree actions","Close the matter, since the release met its acceptance criteria","Ask the team to repeat the acceptance tests","Report the survey results to the sponsor and wait for further instructions before doing anything"],
e:["Correct. Meeting criteria does not guarantee satisfaction; find out why and respond.","Satisfaction is the real measure of success for the customer.","Repeating tests will not reveal the user experience problem.","Reporting without action does not fix anything."],
k:"Monitor customer satisfaction, not only acceptance criteria, and respond to drops."},

{c:"x_stk",kd:"What next?",q:"The project manager has finished stakeholder analysis and grouped stakeholders by interest and influence. What should be done next?",
o:["Plan tailored engagement and communication for each group","Close the stakeholder register so it does not change","Send the same detailed weekly report to every stakeholder so that nobody feels left out of the loop","Ask the sponsor to approve each stakeholder"],
e:["Correct. Analysis leads to tailored engagement and communication plans.","The register is a living document.","One report for all ignores different needs.","Stakeholders are identified, not approved."],
k:"Identify, analyze, plan engagement, engage, then monitor."},

{c:"x_stk",q:"A senior manager who supported the project is replaced by a new manager who knows little about it. What should the project manager do?",
o:["Meet the new manager early and update the stakeholder register and engagement plan","Continue exactly as before, since the department's support was already agreed with the previous manager","Send the new manager the project management plan to read","Wait for the new manager to request a meeting"],
e:["Correct. A new stakeholder brings new expectations; engage early.","Support may not transfer to the new person.","A plan document alone does not build a relationship.","Waiting risks losing support."],
k:"When stakeholders change, re-analyze and re-engage."},

{c:"x_stk",kd:"Which is NOT",q:"Which of these is NOT a good way to align different stakeholders' expectations?",
o:["Meeting each group separately and promising each what it asks for","Facilitating a joint workshop to agree priorities","Making trade-offs visible with a simple value and effort chart","Linking requests back to the agreed project objectives"],
e:["Correct, this is not a good approach. Separate promises create conflicting commitments.","Joint workshops help groups see each other's needs.","Visible trade-offs support shared decisions.","Objectives give a common basis for choices."],
k:"Align expectations openly and together, not through separate promises."},

{c:"x_stk",q:"A community group near a fibre construction route is worried about noise and blocked driveways. Some residents threaten to complain to the city. What is the best approach?",
o:["Meet the residents, listen, and agree mitigations such as work hours","Continue the work, since all permits are in place","Ask the city to tell the residents that the work is legal and that all the permits are in place","Pause construction until every resident agrees"],
e:["Correct. Early, honest engagement with affected people reduces opposition.","Legal permission does not remove stakeholder concerns.","Pushing engagement onto the city loses trust.","Waiting for unanimous agreement is unrealistic."],
k:"Engage external stakeholders early; listen and agree reasonable mitigations."},

{c:"x_stk",kd:"Best response",q:"At a sprint review, a stakeholder rejects a feature that met its acceptance criteria, saying it is not what they meant. What should happen next?",
o:["Capture the feedback as backlog items for the product owner to prioritize","Mark the feature as failed and rework it in the next sprint","Tell the stakeholder that the feature is accepted, because it meets all the agreed acceptance criteria","Ask the developers to fix it during the review"],
e:["Correct. Feedback becomes backlog work; the product owner decides priority.","The feature met its criteria; new understanding means new backlog items.","Dismissing the feedback ignores the stakeholder's real need.","Changes are not made during the review meeting."],
k:"Sprint review feedback feeds the backlog; the product owner prioritizes it."},

{c:"x_stk",q:"An important stakeholder prefers short phone calls to written reports, but the communications plan uses weekly written reports for everyone. What should the project manager do?",
o:["Tailor communication for this stakeholder and update the communications plan","Insist that the stakeholder reads the reports","Stop sending written reports to all stakeholders and switch to verbal updates for everyone","Ask the sponsor to tell the stakeholder to read the reports"],
e:["Correct. Communication should fit stakeholder needs; update the plan to match.","Insisting ignores a reasonable preference.","Others may need the written reports.","Using the sponsor this way damages the relationship."],
k:"Analyze and tailor communication to each stakeholder's needs."},

{c:"x_stk",kd:"Situation",q:"An internal customer wants the new system live by March for the tax season, while the external customer wants extra features first. Both are important. What should the project manager do?",
o:["Bring both together with the product owner to agree priorities by value","Deliver what the external customer asks, since they pay","Deliver what the internal customer asks, since they are inside the company","Split the team so that it works on both goals in parallel without discussing it with anyone"],
e:["Correct. Conflicting expectations are best aligned openly, using value and timing.","Paying customers matter, but the tax deadline may carry more value or risk.","Internal status does not settle the priority.","Splitting without agreement may fail both."],
k:"Balance internal and external customer expectations through open prioritization."},

{c:"x_stk",y:"m",n:2,kd:"Choose 2",q:"Which two stakeholders should normally be identified first on a new project?",
o:["The sponsor","The main users or customers of the product","The vendor's accounts payable clerk","Future project managers of later phases","The company's external auditor for next year"],
e:["Correct. The sponsor authorizes and funds the project.","Correct. Users and customers define value and acceptance.","This person is involved only marginally.","Later phases' managers are not yet relevant.","Auditors may matter but are not usually first."],
k:"Start with those who fund, decide and use the product."},

{c:"x_stk",q:"A team member suggests a one-hour monthly session where operations staff mentor the developers on how the system is really used. What is the main benefit?",
o:["It aligns the team's understanding with the users' real expectations","It replaces the need for formal requirements and written acceptance criteria","It reduces the number of stakeholders","It moves responsibility for quality to operations"],
e:["Correct. Mentoring between users and builders closes gaps in expectations.","It complements requirements; it does not replace them.","The number of stakeholders stays the same.","Quality responsibility stays with the team."],
k:"Use mentoring opportunities to align expectations between users and the team."},

{c:"x_stk",kd:"True or false",q:"True or false? Once the stakeholder engagement plan is approved, the stakeholder register should not change unless the sponsor approves.",
o:["False","True"],
e:["Correct. The register is updated whenever stakeholders or their attitudes change.","The register is a living document updated by the project manager."],
k:"The stakeholder register is updated throughout the project."},

{c:"x_stk",q:"Two influential stakeholders have opposite views on whether the project should continue after phase one. The phase gate review is in a month. What should the project manager do now?",
o:["Understand each stakeholder's concerns and prepare clear data for the gate","Lobby the more powerful stakeholder privately so that the project wins the decision at the gate","Avoid both stakeholders until the review","Ask the team to speed up so that the question becomes irrelevant"],
e:["Correct. Clear information and understanding of concerns support a sound gate decision.","Taking sides is not the project manager's role.","Avoidance means surprises at the review.","Speed does not resolve a business decision."],
k:"Support governance decisions with facts and a clear view of stakeholder concerns."},

{c:"x_stk",kd:"Which term?",q:"A stakeholder's attitude moves from neutral to supportive after several demos. Which artifact would show this change most clearly?",
o:["Stakeholder engagement assessment matrix","Risk register","Responsibility assignment matrix","Issue log"],
e:["Correct. It records current and desired engagement for each stakeholder.","The risk register records risks.","A RAM records responsibilities for work.","The issue log records issues."],
k:"The engagement assessment matrix tracks current versus desired engagement levels."},

/* ===================== Communication, reporting & knowledge transfer ===================== */
{c:"x_com",q:"The sponsor says the status reports are too long and asks for something that can be read in two minutes. Other stakeholders still want detail. What should the project manager do?",
o:["Create a one-page dashboard for the sponsor and keep the full report for others","Shorten the report for everyone","Keep the current report as it is, since it is complete and already covers everything the sponsor needs","Ask the sponsor to read only the first page"],
e:["Correct. Reports should be tailored to the audience's needs.","Shortening for all removes detail others rely on.","Completeness does not help if the reader cannot use it.","Making the sponsor adapt ignores the request."],
k:"Create reports aligned with each stakeholder's expectations and needs."},

{c:"x_com",kd:"Concept",q:"An information radiator, such as a burndown chart on the wall, is an example of which kind of communication?",
o:["Pull communication","Push communication","Interactive communication","Formal written communication"],
e:["Correct. People look at it when they want the information.","Push means sending information to recipients, such as email.","Interactive means a real-time exchange, such as a meeting.","It is informal and visual rather than a formal document."],
k:"Push: send it. Pull: people come and get it. Interactive: talk in real time."},

{c:"x_com",q:"A senior architect will retire in four months. Much of the system design knowledge exists only in the architect's head. What should the project manager do first?",
o:["Identify the critical knowledge and plan its transfer, such as pairing","Ask the architect to write a full design document of the whole system during the last week","Hire a replacement after the architect leaves","Accept the knowledge loss as unavoidable"],
e:["Correct. Identify what matters most and use methods suited to tacit knowledge.","A last-minute document will be incomplete and loses tacit knowledge.","Hiring after departure leaves no overlap for transfer.","Knowledge loss can be greatly reduced with planning."],
k:"Knowledge transfer: identify critical knowledge, gather it, and foster sharing early."},

{c:"x_com",kd:"Which term?",q:"A senior field technician knows by experience which streets flood in spring and plans crews around it, but this is not written anywhere. What kind of knowledge is this?",
o:["Tacit knowledge","Explicit knowledge","Organizational process asset","Lessons learned register"],
e:["Correct. Experience-based know-how that is hard to write down is tacit.","Explicit knowledge is already documented.","It could become an OPA once captured, but it is not one yet.","It is not recorded, so it is not in the register."],
k:"Tacit knowledge is shared mainly through people: conversation, pairing, mentoring."},

{c:"x_com",y:"m",n:2,kd:"Choose 2",q:"Which two methods are best for transferring tacit knowledge?",
o:["Pairing an experienced person with a newcomer on real work","Storytelling sessions where experts walk through past problems","Updating the document library","Sending a monthly newsletter","Adding a field to the issue log"],
e:["Correct. Working together passes on judgment and know-how.","Correct. Stories carry context that documents miss.","Documents carry explicit, not tacit, knowledge.","A newsletter shares information but little know-how.","A log field captures data, not experience."],
k:"Tacit knowledge moves through people; explicit knowledge moves through documents."},

{c:"x_com",q:"Stakeholders keep acting on outdated information because they do not read the monthly email. What would most improve the communication?",
o:["Add a feedback loop and adjust format and frequency to what people use","Send the email twice a month","Make the email longer so it covers everything","Ask stakeholders to sign a statement confirming that they have read the email each month"],
e:["Correct. A feedback loop shows what works and lets you adapt.","More of the same format may still be ignored.","Longer emails are even less likely to be read.","Signatures force compliance without real understanding."],
k:"Establish a feedback loop so communication can be checked and improved."},

{c:"x_com",kd:"Best response",q:"A project is reporting green status, but the project manager knows that a key supplier may miss a delivery next month. What should the project manager do?",
o:["Report the supplier risk openly, with its impact and planned responses","Keep the status green, since the delay has not happened yet","Wait until the supplier confirms the delay before telling anyone","Mention it informally to the sponsor over coffee but keep it out of all written status reports"],
e:["Correct. Transparent reporting includes known risks and their responses.","A risk that could affect objectives belongs in the report.","Waiting removes the stakeholders' chance to respond.","Informal mentions do not support governance or record keeping."],
k:"Promote transparency: report risks and bad news early with a plan."},

{c:"x_com",q:"How many communication channels does a team have if it grows from 6 people to 10 people?",y:"n",a:30,tol:0,kd:"Quick sum",u:"more channels",
x:"Before: 6 × 5 / 2 = 15. After: 10 × 9 / 2 = 45. Increase: 45 − 15 = 30.",
k:"Channels = n(n − 1) / 2. Adding people increases channels much faster than headcount."},

{c:"x_com",kd:"Which is NOT",q:"Which of these is NOT usually part of a communications management plan?",
o:["The detailed design of each software module","Who needs which information","How often information will be shared","Who is responsible for sending it"],
e:["Correct, this is not part of it. Design details belong to technical documents.","This is a core element of the plan.","This is a core element of the plan.","This is a core element of the plan."],
k:"The communications plan covers who, what, when, how and by whom."},

{c:"x_com",q:"The PMO requires a monthly governance report in a set format. The agile team says its burnup chart and sprint reviews already show progress. What should the project manager do?",
o:["Produce the required report from the team's existing data","Tell the PMO that agile projects are exempt from reports","Ask the team to write the governance report themselves","Stop the sprint reviews and use only the PMO report so that the team has less work to do"],
e:["Correct. Meet reporting requirements by reusing existing information.","Governance applies to agile projects too.","Adding reporting work to the team disrupts delivery.","Sprint reviews give fast feedback that a report cannot replace."],
k:"Support governance reporting while protecting the team's focus."},

{c:"x_com",kd:"What next?",q:"A project is closing in two weeks. What should the project manager do to make sure knowledge is not lost?",
o:["Hold a final lessons learned session and store the results for future teams","Ask each team member to keep personal notes","Delete working documents to avoid confusion","Wait until the next project starts to collect lessons, when people have had time to reflect on them"],
e:["Correct. Capture lessons and make them accessible as organizational assets.","Personal notes are not shared with the organization.","Deleting documents loses knowledge.","Lessons fade quickly after a project ends."],
k:"Collect lessons learned throughout and at closure, and store them for reuse."},

{c:"x_com",q:"During a video call, a stakeholder says \"fine\" to a proposal, but their tone and expression suggest doubt. What should the project manager do?",
o:["Ask open questions to check the stakeholder's real view before moving on","Record the proposal as agreed in the minutes, since nobody has objected to it so far","Move to the next item to keep the meeting on time","Send the proposal again by email"],
e:["Correct. Active listening includes noticing non-verbal cues and checking understanding.","A doubtful yes can turn into a problem later.","Saving time now may cost much more later.","Email does not address the hesitation in the moment."],
k:"Active listening includes reading tone and body language and checking understanding."},

{c:"x_com",kd:"Concept",q:"Which communication method is best for resolving a complex, sensitive disagreement with a key stakeholder?",
o:["A face-to-face or video conversation","A detailed email","A note in the project dashboard","A formal memo copied to all stakeholders"],
e:["Correct. Interactive, real-time communication suits sensitive and complex topics.","Email loses tone and can increase misunderstanding.","A dashboard is for status, not difficult conversations.","A memo to everyone escalates and publicizes the issue."],
k:"Match the method to the message: sensitive or complex topics need interactive communication."},

{c:"x_com",q:"A team in two countries has misunderstandings because some members use idioms that others do not know. What is the best step?",
o:["Agree plain-language guidelines and encourage questions","Ask non-native speakers to take language classes so that meetings can run in normal English","Use only written communication","Assign a translator to every meeting"],
e:["Correct. Plain language and a culture of asking reduce noise.","This puts all the burden on some members.","Written-only communication slows collaboration.","A translator is unnecessary when everyone shares a working language."],
k:"Reduce noise: plain language, check understanding, welcome questions."},

{c:"x_com",kd:"True or false",q:"True or false? Lessons learned should be collected only at the end of the project, when the full picture is known.",
o:["False","True"],
e:["Correct. Lessons are collected throughout, so the current project can benefit too.","Waiting until the end loses details and benefits."],
k:"Capture lessons learned continuously, not only at closure."}

]);
