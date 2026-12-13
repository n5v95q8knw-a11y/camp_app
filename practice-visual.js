/* CAPM and PMP Trainer: diagram and chart practice (added Dec 2026).
   Network diagrams, Gantt charts, EVM S-curves, control and Pareto charts, risk and stakeholder grids,
   burndown, burnup, velocity, flow and resource charts, RACI tables.
   Written in our own words for practice (unofficial). Fictional data. Correct option(s) first; the page shuffles them.
   Appended at the end of QBANK and PBANK so older ids stay the same.
   New figure types (drawn by index.html):
   fig {t:"net", n:[{id, d:duration (leave out for Start/End), c:column, r:row}], e:[[from,to,label]], u:"d"}
   fig {t:"gantt", x:[period labels], rows:[{n, s:start, e:end, p:share done, b:[baseline start,end]} or {n, m:milestone position}], now:status line}
   fig {t:"grid", xl, yl, pts:[{n, x, y}] on a 0-10 scale, mid:5}
   fig {t:"pareto", x:[categories], v:[counts], yl, lab:1 shows cumulative %} */

(function(){
/* ---------- shared diagrams ---------- */
const NET1={t:"net",u:"d",n:[{id:"Start",c:0,r:1},{id:"A",d:3,c:1,r:0},{id:"B",d:5,c:1,r:2},{id:"C",d:4,c:2,r:0},{id:"D",d:4,c:2,r:2},{id:"E",d:3,c:3,r:1},{id:"End",c:4,r:1}],
  e:[["Start","A"],["Start","B"],["A","C"],["B","D"],["C","E"],["D","E"],["E","End"]]};
const NET2={t:"net",u:"d",n:[{id:"Start",c:0,r:1},{id:"A",d:2,c:1,r:1},{id:"B",d:4,c:2,r:0},{id:"C",d:6,c:2,r:2},{id:"D",d:3,c:3,r:0},{id:"E",d:2,c:3,r:2},{id:"F",d:1,c:4,r:1},{id:"End",c:5,r:1}],
  e:[["Start","A"],["A","B"],["A","C"],["B","D"],["C","E"],["D","F"],["E","F"],["F","End"]]};
const NET3={t:"net",u:"d",n:[{id:"Start",c:0,r:1},{id:"A",d:3,c:1,r:1},{id:"B",d:2,c:2,r:0},{id:"C",d:4,c:2,r:2},{id:"D",d:2,c:3,r:1},{id:"End",c:4,r:1}],
  e:[["Start","A"],["A","B","FS +3"],["A","C"],["B","D"],["C","D"],["D","End"]]};
const NETP={t:"net",u:"d",n:[{id:"Start",c:0,r:1},{id:"A",d:4,c:1,r:1},{id:"B",d:6,c:2,r:0},{id:"C",d:3,c:2,r:2},{id:"D",d:5,c:3,r:2},{id:"E",d:3,c:4,r:1},{id:"End",c:5,r:1}],
  e:[["Start","A"],["A","B"],["A","C"],["C","D"],["B","E"],["D","E"],["E","End"]]};
const NETSS={t:"net",u:"d",n:[{id:"Start",c:0,r:1},{id:"A",d:6,c:1,r:0},{id:"B",d:4,c:2,r:2},{id:"C",d:3,c:3,r:1},{id:"End",c:4,r:1}],
  e:[["Start","A"],["A","B","SS +2"],["A","C"],["B","C"],["C","End"]]};
const EVC={t:"line",yl:"$ thousands",step:50,x:["M1","M2","M3","M4","M5","M6","M7","M8"],s:[
  {n:"PV",v:[10,30,55,80,100,130,165,200],lab:1},{n:"EV",v:[8,25,45,65,80,null,null,null],lab:1},{n:"AC",v:[10,30,55,80,100,null,null,null],d:1,lab:1}]};
const EVP={t:"line",yl:"$ thousands",step:50,x:["M1","M2","M3","M4","M5","M6","M7","M8"],s:[
  {n:"PV",v:[20,45,75,110,150,190,220,240],lab:1},{n:"EV",v:[18,40,66,95,125,null,null,null],lab:1},{n:"AC",v:[20,46,76,110,145,null,null,null],d:1,lab:1}]};
const RISKG={t:"grid",xl:"Impact",yl:"Probability",pts:[{n:"R1",x:8,y:8},{n:"R2",x:2,y:8.6},{n:"R3",x:8.8,y:2},{n:"R4",x:2,y:2},{n:"R5",x:5.8,y:6.6}]};
const STKG={t:"grid",xl:"Interest",yl:"Power",pts:[{n:"CFO",x:2,y:8.8},{n:"Team lead",x:8.6,y:8},{n:"Local residents",x:7.6,y:2.2},{n:"Facilities clerk",x:2,y:2}]};

window.QBANK.push(
/* ---------- CAPM: network diagrams ---------- */
{c:"sched",y:"n",kd:"Read the diagram",a:12,tol:0,u:"days",fig:NET1,
 q:"The network diagram shows each activity with its duration in days. How many days will the project take?",
 x:"Path A–C–E = 3 + 4 + 3 = 10 days. Path B–D–E = 5 + 4 + 3 = 12 days. The longest path sets the project duration: 12 days.",
 k:"Project duration = the length of the longest path through the network (the critical path)."},
{c:"sched",kd:"Read the diagram",fig:NET1,q:"In this network diagram, which path is the critical path?",
 o:["B–D–E","A–C–E","A–D–E","Both paths, because they share activity E"],
 e:["Correct. It is the longest path (12 days), so it has zero float.","A–C–E is 10 days, 2 days shorter, so it has float.","A and D are not linked, so A–D–E is not a path in this diagram.","Sharing an activity does not make a path critical; only the longest path is."],
 k:"The critical path is the longest path; its activities have zero total float."},
{c:"sched",y:"n",kd:"Read the diagram",a:2,tol:0,u:"days",fig:NET1,
 q:"Using the same network diagram, how much total float does activity C have?",
 x:"C is on path A–C–E, which is 10 days. The critical path is 12 days, so C can slip 12 − 10 = 2 days without moving the end date.",
 k:"Total float = critical path length − length of the longest path through that activity."},
{c:"sched",kd:"Read the diagram",fig:NET1,q:"Activity A finishes 1 day late. What happens to the project end date?",
 o:["Nothing, because A has 2 days of float","It moves 1 day later","It moves 2 days later","A becomes the only critical activity"],
 e:["Correct. A is on path A–C–E (10 days), which has 2 days of float, so a 1-day slip is absorbed.","Only a delay larger than the float moves the end date.","Even a 2-day slip would just use up all the float.","After a 1-day slip, A–C–E is 11 days, still shorter than B–D–E (12 days)."],
 k:"A delay on a non-critical activity moves the end date only when it is larger than the float."},
{c:"sched",y:"m",n:2,kd:"Read the diagram",fig:NET2,q:"Which two activities in this network diagram have float? (Choose two.)",
 o:["B","D","C","E","F"],
 e:["Correct. B is on path A–B–D–F (10 days), 1 day shorter than the critical path.","Correct. D is on the same 10-day path A–B–D–F.","C is on the critical path A–C–E–F (11 days).","E is on the critical path A–C–E–F.","F is on every path, so it is critical."],
 k:"Activities on paths shorter than the critical path have float."},
{c:"sched",y:"n",kd:"Read the diagram",a:10,tol:0,u:"days",fig:NET2,
 q:"To finish sooner, the team shortens activity C from 6 days to 4 days. How long will the project take now?",
 x:"Path A–C–E–F drops to 2 + 4 + 2 + 1 = 9 days, but path A–B–D–F is still 2 + 4 + 3 + 1 = 10 days. The longer path now sets the end date: 10 days, so only 1 day is saved.",
 k:"Shortening the critical path helps only until another path becomes the longest."},
{c:"sched",y:"n",kd:"Read the diagram",a:10,tol:0,u:"days",fig:NET3,
 q:"The label FS +3 means B can start 3 days after A finishes, for example while concrete cures. How many days will the project take?",
 x:"Path A–B–D = 3 + 3 (lag) + 2 + 2 = 10 days. Path A–C–D = 3 + 4 + 2 = 9 days. The project takes 10 days.",
 k:"A lag adds waiting time to the path even though no work is done in it."},
/* ---------- CAPM: Gantt charts ---------- */
{c:"sched",kd:"Read the chart",
 fig:{t:"gantt",x:["W1","W2","W3","W4","W5","W6","W7","W8","W9","W10"],now:5,nowl:"End of W5",rows:[
  {n:"Design",s:0,e:3,p:1},{n:"Build",s:3,e:7,p:.25},{n:"Training",s:4,e:8,p:.5},{n:"Test",s:6,e:9},{n:"Go-live",m:9}]},
 q:"The Gantt chart shows progress at the end of week 5. The dark part of each bar is work done. Which activity is behind schedule?",
 o:["Build","Design","Training","Test"],
 e:["Correct. By the end of week 5 Build should be half done (2 of its 4 weeks), but only a quarter is finished.","Design is complete.","Training should be a quarter done and is already half done, so it is ahead.","Test does not start until week 7, so nothing is late yet."],
 k:"On a Gantt chart, compare the done part of each bar with the status line."},
{c:"sched",kd:"Read the chart",
 fig:{t:"gantt",x:["W1","W2","W3","W4","W5","W6","W7","W8"],now:3,nowl:"End of W3",rows:[
  {n:"Permit",b:[0,2],s:0,e:3,p:1},{n:"Install",b:[2,6],s:3,e:7},{n:"Inspection",b:[6,7],s:7,e:8},{n:"Handover",m:8}]},
 q:"Dashed outlines show the baseline and filled bars show the current plan. Each activity starts when the one before it finishes. Why is the handover now forecast one week later than the baseline?",
 o:["The permit took one week longer, and every later activity depends on it","Installation was planned to take one week longer","An inspection was added after the baseline was approved","The status line is drawn at the wrong date"],
 e:["Correct. The permit finished at the end of week 3 instead of week 2, and the finish-to-start links push the rest by one week.","Install still takes 4 weeks; it only starts later.","Inspection was in the baseline too.","The status line does not change any dates."],
 k:"With finish-to-start links, a late predecessor pushes every successor."},
/* ---------- CAPM: earned value ---------- */
{c:"cost",y:"n",kd:"Read the chart",a:0.8,tol:0.01,fig:EVC,
 q:"The chart shows cumulative PV, EV and AC. BAC is $200 thousand. What is the CPI at month 5?",
 x:"At month 5, EV = 80 and AC = 100. CPI = EV / AC = 80 / 100 = 0.8.",
 k:"CPI = EV / AC. Below 1 means each dollar spent buys less than a dollar of planned work."},
{c:"cost",y:"n",kd:"Read the chart",a:250,tol:1,pre:"$",u:"thousand",fig:EVC,
 q:"Using the same chart (BAC = $200 thousand), what is the estimate at completion if cost performance so far continues?",
 x:"CPI at month 5 = 80 / 100 = 0.8. EAC = BAC / CPI = 200 / 0.8 = 250, so $250 thousand.",
 k:"If current cost performance continues, EAC = BAC / CPI."},
/* ---------- CAPM: quality charts ---------- */
{c:"qual",kd:"Read the chart",
 fig:{t:"line",yl:"mm",step:1,min:47,max:53,x:["1","2","3","4","5","6","7","8","9","10"],s:[
  {n:"Width",v:[49.6,49.8,50.4,50.6,50.8,50.5,50.9,50.7,50.6,50.8],lab:1},{n:"UCL",v:[52,52,52,52,52,52,52,52,52,52],d:1},
  {n:"Mean",v:[50,50,50,50,50,50,50,50,50,50],d:1},{n:"LCL",v:[48,48,48,48,48,48,48,48,48,48],d:1}]},
 q:"Every point on this control chart is inside the control limits. What should the team conclude?",
 o:["The process may have shifted, because eight points in a row sit above the mean","The process is in control, because no point is outside the limits","The control limits should be moved closer to the mean","The customer's specification limits have been exceeded"],
 e:["Correct. A long run of points on one side of the mean (a common rule is seven or more) is unlikely to be random and is worth investigating.","Points inside the limits can still show a non-random pattern.","Limits come from the process data, not from what the team would like.","Control limits are not specification limits, and no specification is shown."],
 k:"Look for patterns, such as a run of about seven points on one side of the mean, not only points outside the limits."},
{c:"qual",y:"m",n:2,kd:"Read the chart",
 fig:{t:"pareto",yl:"Defects",step:10,x:["Loose connector","Wrong label","Scratched case","Missing screw","Other"],v:[12,48,9,30,6],lab:1},
 q:"The Pareto chart shows defects found last month by cause. The team can fix only two causes this month. Which two give the biggest drop in defects? (Choose two.)",
 o:["Wrong label","Missing screw","Loose connector","Scratched case","Other"],
 e:["Correct. It is the largest cause, 48 of 105 defects.","Correct. Together with wrong labels it covers about 74% of all defects.","Only 12 defects come from loose connectors.","Only 9 defects come from scratched cases.","'Other' is the smallest group."],
 k:"A Pareto chart sorts causes so the team fixes the few that cause most of the defects."},
/* ---------- CAPM: risk and stakeholder grids ---------- */
{c:"risk",kd:"Read the chart",fig:RISKG,
 q:"The grid places five risks by probability and impact. Which risk should get attention first?",
 o:["R1","R2","R3","R4"],
 e:["Correct. R1 is high in both probability and impact.","R2 is likely, but its impact is small.","R3 would hurt, but it is unlikely.","R4 is low in both, so it comes last."],
 k:"Risks high in both probability and impact come first."},
{c:"risk",kd:"Read the chart",fig:RISKG,q:"On the same grid, what is the usual way to handle R4?",
 o:["Keep it on a watch list and review it from time to time","Give it a full response plan and its own contingency budget","Escalate it to the sponsor at once","Delete it from the risk register"],
 e:["Correct. Low-probability, low-impact risks are usually accepted and watched.","That effort is better spent on high-priority risks like R1.","Escalation is for risks outside the project manager's authority, not for small ones.","It stays in the register so it can be reviewed if it changes."],
 k:"Low-priority risks go on a watch list; they are not deleted."},
{c:"stk",kd:"Read the chart",fig:STKG,
 q:"The power/interest grid places four stakeholders. How should the project manager engage the CFO?",
 o:["Keep satisfied: give enough information to meet their needs without overloading them","Manage closely: involve them in key decisions and talk with them often","Keep informed: send regular updates and answer their questions","Monitor: check in from time to time with little effort"],
 e:["Correct. The CFO has high power but low interest.","Manage closely is for high power and high interest, like the team lead.","Keep informed is for high interest and low power, like the local residents.","Monitor is for low power and low interest, like the facilities clerk."],
 k:"High power, low interest: keep satisfied."},
{c:"stk",kd:"Read the chart",fig:STKG,q:"On the same grid, which approach fits the local residents?",
 o:["Keep informed","Manage closely","Keep satisfied","Monitor"],
 e:["Correct. They care a lot about the project but have little power over it.","Manage closely is for high power and high interest.","Keep satisfied is for high power and low interest.","Monitor is for low power and low interest."],
 k:"High interest, low power: keep informed."},
/* ---------- CAPM: agile charts ---------- */
{c:"aplan",kd:"Read the chart",
 fig:{t:"line",yl:"Points left",step:10,x:["D0","D1","D2","D3","D4","D5","D6","D7","D8","D9","D10"],s:[
  {n:"Ideal",v:[40,36,32,28,24,20,16,12,8,4,0],d:1},{n:"Actual",v:[40,36,33,30,38,35,32,29,null,null,null],lab:1}]},
 q:"The sprint burndown chart shows points left each day. What most likely happened on day 4?",
 o:["Work was added to the sprint","The team finished more work than planned","The ideal line was recalculated","Some stories were removed from the sprint"],
 e:["Correct. The points left jumped from 30 to 38, which means 8 points of work were added.","Finishing work makes the line go down, not up.","The ideal line did not change.","Removing work would make the line drop."],
 k:"A burndown line that jumps up means work was added to the sprint."},
{c:"aplan",y:"n",kd:"Read the chart",a:4,tol:0,u:"sprints",
 fig:{t:"bar",yl:"Points done",step:5,x:["S1","S2","S3","S4","S5","S6"],s:[{n:"Velocity",v:[18,22,20,25,23,24],lab:1}]},
 q:"The chart shows the team's velocity. 96 points are left in the release backlog. Using the average of the last three sprints, how many more sprints will the work take?",
 x:"Average of the last three sprints = (25 + 23 + 24) / 3 = 24 points. 96 / 24 = 4 sprints.",
 k:"Forecast = work left / average recent velocity."},
{c:"kan",kd:"Read the chart",
 fig:{t:"line",yl:"Items",step:10,x:["W1","W2","W3","W4","W5","W6"],s:[
  {n:"In progress (cumulative)",v:[16,22,28,34,40,46]},{n:"Testing (cumulative)",v:[10,14,18,22,26,30]},{n:"Done",v:[5,8,10,10,10,10],d:1,lab:1}]},
 q:"The cumulative flow diagram shows items by state over six weeks. What does it show?",
 o:["Nothing has been finished since week 3, while new work keeps starting","The team is finishing work faster than it starts it","The backlog has run out of new work","Work is flowing smoothly through every state"],
 e:["Correct. The Done line is flat from week 3, while the bands above it keep widening, so work piles up and lead time grows.","Done is flat, so the team is finishing nothing.","The top line keeps rising, so new work keeps starting.","Widening bands are a sign that flow is blocked."],
 k:"A flat Done line under widening bands means work is stuck."},
/* ---------- CAPM: resources and roles ---------- */
{c:"sched",kd:"Read the chart",
 fig:{t:"bar",yl:"Testers",step:1,x:["W1","W2","W3","W4","W5","W6"],s:[{n:"Testers needed",v:[2,3,5,6,3,2],lab:1}]},
 q:"The resource histogram shows how many testers the plan needs each week. Only 4 testers are available. Which technique changes the schedule to fit this limit, even if the end date has to move?",
 o:["Resource leveling","Resource smoothing","Fast tracking","Crashing"],
 e:["Correct. Leveling shifts work to stay within available resources and can move the end date.","Smoothing works only within float and does not move the end date, so it may not remove the whole peak.","Fast tracking overlaps activities and would make the peak worse.","Crashing adds resources, which are not available here."],
 k:"Leveling can move the end date; smoothing stays within float."},
{c:"stk",kd:"Read the table",
 tb:[["Activity","Ana","Ben","Chen","Dana"],["Write test plan","R","A","C","I"],["Approve budget","I","A","R","A"],["Train users","A","I","R","C"]],
 q:"What is wrong with this RACI chart?",
 o:["Two people are accountable for approving the budget","Nobody is responsible for training users","Ben is accountable for too many activities","Dana has no role on any activity"],
 e:["Correct. Each activity should have exactly one person accountable (A).","Chen is responsible (R) for training users.","Being accountable for two activities is normal.","Dana is informed, accountable or consulted on every activity."],
 k:"A RACI chart has exactly one A for each activity."}
);

window.PBANK.push(
/* ---------- PMP: network diagrams ---------- */
{c:"x_sch",y:"n",kd:"Read the diagram",a:15,tol:0,u:"days",fig:NETP,
 q:"The network diagram shows activities and durations in days. How many days will the project take?",
 x:"Path A–B–E = 4 + 6 + 3 = 13 days. Path A–C–D–E = 4 + 3 + 5 + 3 = 15 days. The project takes 15 days.",
 k:"The longest path through the network sets the duration."},
{c:"x_sch",kd:"Read the diagram",fig:NETP,
 q:"The sponsor asks you to finish 3 days earlier. Each option below is possible. Which one saves the full 3 days?",
 o:["Shorten E by 3 days","Shorten D by 3 days","Shorten C by 3 days","Shorten B by 3 days"],
 e:["Correct. E is on both paths: A–C–D–E becomes 12 days and A–B–E becomes 10, so the project takes 12.","A–C–D–E becomes 12 days, but A–B–E (13 days) becomes the longest, so only 2 days are saved.","Same result as D: A–B–E (13 days) takes over and only 2 days are saved.","B is not on the critical path, so shortening it saves nothing."],
 k:"When you compress, check whether another path becomes critical."},
{c:"x_sch",kd:"Read the diagram",fig:NETP,
 q:"The team now says activity B could take up to 9 days instead of 6. What would that mean for the project?",
 o:["Path A–B–E would become critical and the project would finish 1 day later","Nothing, because B is not on the critical path","The project would finish 3 days later","Path A–C–D–E would become 3 days longer"],
 e:["Correct. A–B–E would be 4 + 9 + 3 = 16 days, 1 day longer than the current 15-day critical path.","B has only 2 days of float, and this change is 3 days.","Only the part of the delay above B's float (2 days) moves the end date.","A change to B does not affect the other path."],
 k:"A near-critical path becomes critical when a delay exceeds its float."},
{c:"x_sch",y:"n",kd:"Read the diagram",a:9,tol:0,u:"days",fig:NETSS,
 q:"SS +2 means B can start 2 days after A starts. C can start only when both A and B are finished. How many days will the project take?",
 x:"A runs from day 0 to day 6. B can start on day 2 and takes 4 days, so it also ends on day 6. C starts on day 6 and ends on day 9.",
 k:"A start-to-start link lets work overlap, so the schedule is shorter than with finish-to-start."},
/* ---------- PMP: Gantt charts ---------- */
{c:"x_stat",kd:"Read the chart",
 fig:{t:"gantt",x:["W1","W2","W3","W4","W5","W6","W7","W8","W9","W10"],now:6,nowl:"End of W6",rows:[
  {n:"Requirements",s:0,e:2,p:1},{n:"Design",s:2,e:5,p:1},{n:"Build",s:5,e:10},{n:"Data migration",s:4,e:8,p:.75},{n:"Release",m:10}]},
 q:"The Gantt chart shows status at the end of week 6. Build and the release are on the critical path. What should the project manager look into first?",
 o:["Why Build has not started, since it was due to start in week 6","Why data migration is ahead of plan","Why requirements finished on time","Whether to move the release to week 11"],
 e:["Correct. Build should be about a fifth done and shows no progress, and it drives the release date.","Data migration is ahead (75% done against 50% planned), which needs no urgent action.","Finishing on time is not a problem.","Moving the date comes after understanding the cause and the options to recover."],
 k:"Look first at late work on the critical path."},
{c:"x_sch",kd:"Read the chart",
 fig:{t:"gantt",x:["W1","W2","W3","W4","W5","W6","W7","W8","W9"],now:4,nowl:"End of W4",rows:[
  {n:"Site prep",b:[0,3],s:0,e:3,p:1},{n:"Cabling",b:[3,6],s:3,e:7,p:.25},{n:"Equipment order",b:[1,7],s:1,e:7,p:.5},{n:"Commissioning",b:[7,9],s:7,e:9},{n:"Handover",m:9}]},
 q:"Dashed outlines show the baseline. Commissioning needs both cabling and the equipment order. Cabling is now forecast to finish one week late. Why does commissioning still start on time?",
 o:["Cabling had one week of float, because commissioning also waits for the equipment order","Commissioning was crashed to make up the lost week","The baseline was changed to hide the delay","Cabling is not linked to commissioning"],
 e:["Correct. The equipment order finishes at the end of week 7 anyway, so cabling could finish one week later without delaying commissioning.","Commissioning still takes the same two weeks.","The baseline bars are unchanged.","The question says commissioning needs the cabling."],
 k:"An activity has float when another predecessor of the same successor finishes later."},
/* ---------- PMP: earned value ---------- */
{c:"x_fin",y:"n",kd:"Read the chart",a:1.21,tol:0.01,fig:EVP,
 q:"BAC is $240 thousand. Using the values at month 5, what to-complete performance index (TCPI) is needed to finish within BAC?",
 x:"At month 5, EV = 125 and AC = 145. TCPI = (BAC − EV) / (BAC − AC) = (240 − 125) / (240 − 145) = 115 / 95 ≈ 1.21.",
 k:"TCPI above 1 means the remaining work must be done more efficiently than so far."},
{c:"x_fin",kd:"Read the chart",fig:EVP,
 q:"Using the same chart at month 5, what is the project's status and the best next step?",
 o:["Behind schedule and over budget; find the causes and review the forecast with the sponsor","Ahead of schedule and under budget; release part of the reserve","Behind schedule but under budget; use the savings to add people","On track; no action is needed"],
 e:["Correct. EV 125 is below PV 150 (SPI about 0.83) and below AC 145 (CPI about 0.86).","EV is below both PV and AC.","AC is above EV, so the project is over budget.","Both indexes are below 1."],
 k:"EV below PV: behind schedule. EV below AC: over budget."},
/* ---------- PMP: risk ---------- */
{c:"x_risk",kd:"Read the chart",
 fig:{t:"line",yl:"Chance of finishing (%)",min:0,max:100,step:20,x:["W18","W19","W20","W21","W22","W23","W24"],s:[{n:"Cumulative probability",v:[5,20,45,68,82,93,99],lab:1}]},
 q:"A Monte Carlo simulation gives this S-curve: the chance of finishing by each week. The sponsor wants at least 80% confidence in the committed date. Which week should the project manager commit to?",
 o:["Week 22","Week 20","Week 21","Week 24"],
 e:["Correct. Week 22 is the first week with at least 80% confidence (82%).","Week 20 has only a 45% chance.","Week 21 has a 68% chance, below the target.","Week 24 gives 99% confidence, far more buffer than the sponsor asked for."],
 k:"On a simulation S-curve, read the first date that reaches the required confidence level."},
{c:"x_risk",kd:"Read the chart",
 fig:{t:"bar",yl:"Possible cost swing ($k)",step:20,x:["Steel price","Labor rate","Permit delay","Exchange rate"],s:[{n:"Swing",v:[120,45,80,20],lab:1}]},
 q:"A sensitivity analysis shows how much each uncertain factor could swing the total cost. Where should risk responses focus first?",
 o:["Steel price","Permit delay","Labor rate","Exchange rate"],
 e:["Correct. It has the largest effect on total cost ($120k).","Permit delay matters ($80k), but less than steel price.","Labor rate has a smaller effect ($45k).","Exchange rate has the smallest effect ($20k)."],
 k:"Sensitivity (tornado) analysis shows which factors drive the outcome most."},
{c:"x_risk",y:"n",kd:"Read the chart",a:3,tol:0,u:"risks",
 fig:{t:"grid",xl:"Impact",yl:"Probability",pts:[{n:"R1",x:7,y:8},{n:"R2",x:3,y:7},{n:"R3",x:8.2,y:6},{n:"R4",x:6.4,y:3},{n:"R5",x:2,y:2},{n:"R6",x:9,y:9}]},
 q:"The organization's rule is to plan active responses only for risks in the top-right square (high probability and high impact). How many risks on this grid need an active response?",
 x:"R1, R3 and R6 are in the top-right square. R2 has low impact, R4 low probability and R5 is low on both. That makes 3 risks.",
 k:"Risk thresholds decide which risks get active responses and which are watched."},
/* ---------- PMP: stakeholders ---------- */
{c:"x_stk",kd:"Read the chart",
 fig:{t:"grid",xl:"Interest",yl:"Power",pts:[{n:"Regulator",x:2.4,y:9},{n:"Steering committee",x:7.4,y:8.4},{n:"End users",x:8.4,y:3},{n:"Finance analyst",x:2,y:2.6}]},
 q:"The regulator has high power but little interest in the project so far. A change you are planning may draw its attention. What should you do?",
 o:["Keep the regulator satisfied and brief it early about the planned change","Wait until the regulator asks questions","Add the regulator to the team's daily stand-up","Send the regulator only the same newsletter as end users"],
 e:["Correct. High power and low interest calls for keeping it satisfied, and an early briefing avoids surprises.","Waiting can turn a powerful stakeholder against the project.","Daily stand-ups are for the team, not for regulators.","A newsletter fits high-interest, low-power groups, not a powerful one."],
 k:"High power, low interest: keep satisfied, and act early when a change may raise their interest."},
/* ---------- PMP: agile ---------- */
{c:"x_agile",y:"n",kd:"Read the chart",a:5,tol:0,u:"sprints",
 fig:{t:"line",yl:"Story points",step:30,x:["S0","S1","S2","S3","S4","S5"],s:[{n:"Total scope",v:[150,150,150,150,150,150],d:1},{n:"Done",v:[0,15,30,45,60,75],lab:1}]},
 q:"The burnup chart shows done work and total scope after five sprints. At the current pace, how many more sprints will it take to finish all the scope?",
 x:"Done grows 15 points a sprint. 150 − 75 = 75 points are left. 75 / 15 = 5 sprints.",
 k:"Burnup forecast: (scope − done) / average points per sprint."},
/* ---------- PMP: quality ---------- */
{c:"x_qual",y:"n",kd:"Read the chart",a:72.3,tol:1,u:"%",
 fig:{t:"pareto",yl:"Incidents",step:10,x:["User error","Config error","Hardware fault","Network outage","Other"],v:[22,64,10,30,4],lab:1},
 q:"The Pareto chart shows service incidents last quarter by cause. What share of all incidents do the two largest causes account for?",
 x:"The two largest causes are config errors (64) and network outages (30): 94 of 130 incidents. 94 / 130 ≈ 72.3%, which you can also read from the cumulative line.",
 k:"The cumulative line of a Pareto chart shows how much the top causes add up to."},
/* ---------- PMP: resources and roles ---------- */
{c:"x_res",kd:"Read the chart",
 fig:{t:"bar",yl:"People",step:2,x:["W1","W2","W3","W4","W5"],s:[{n:"Needed",v:[4,6,8,5,3],lab:1},{n:"Available",v:[6,6,6,6,6]}]},
 q:"The plan needs 8 people in week 3, but only 6 are available. The extra work in week 3 belongs to activities with 2 weeks of float. What should the project manager try first?",
 o:["Resource smoothing: move that work within its float so the end date stays the same","Resource leveling that moves the end date","Crashing the schedule","Asking the sponsor for two more people for the whole project"],
 e:["Correct. The float allows the peak to be spread out without changing the end date.","Leveling may move the end date, which is not needed here.","Crashing adds people and cost, which makes the shortage worse.","Hiring for a one-week peak leaves people idle for most of the project."],
 k:"Use float first (smoothing) before moving the end date (leveling)."},
{c:"x_team",kd:"Read the table",
 tb:[["Deliverable","PM","Architect","Vendor","Sponsor"],["Solution design","A","R","C","I"],["Vendor contract","R","C","C",""],["Go-live decision","C","C","I","A"]],
 q:"Before baselining the plan, the project manager reviews this RACI chart. What gap should be fixed?",
 o:["Nobody is accountable for the vendor contract","The sponsor is accountable for the go-live decision","The architect is consulted on two deliverables","The vendor is consulted on its own contract"],
 e:["Correct. Every deliverable needs exactly one accountable person (A), and the vendor contract has none.","A sponsor owning the go-live decision is normal.","Being consulted on several items is normal.","Consulting the vendor on its contract is reasonable."],
 k:"Each deliverable needs one, and only one, accountable person."}
);
})();
