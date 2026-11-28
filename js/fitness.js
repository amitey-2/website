(() => {
  "use strict";
  const KEY = "an-stamina-tracker-v1";
  const days = [
    {name:"Monday",title:"Aerobic endurance",tag:"MODERATE",summary:"Build your aerobic base at a steady, conversational pace.",items:["Treadmill jog — 20 min","Incline walk — 10 min","Stationary bike — 10 min","Cooldown walk — 5 min"]},
    {name:"Tuesday",title:"Muscular endurance",tag:"MODERATE",summary:"Controlled reps, good technique and comfortable resistance.",items:["Goblet squats — 3 × 15","Push-ups — 3 × 12","Lat pulldowns — 3 × 15","Dumbbell shoulder press — 3 × 12","Plank — 3 × 40 sec"]},
    {name:"Wednesday",title:"Cardio intervals",tag:"CHALLENGING",summary:"Short efforts with easy recovery. Keep the hard efforts controlled.",items:["Warm-up — 5 min","Fast cycling — 1 min","Easy cycling — 2 min","Repeat the cycle 8 times","Cooldown — 5 min"]},
    {name:"Thursday",title:"Active recovery",tag:"EASY",summary:"Move gently and leave the session feeling better than when you started.",items:["Easy walk — 20–30 min","Mobility — 10 min","Gentle stretching — 10 min"]},
    {name:"Friday",title:"Long endurance",tag:"MODERATE",summary:"Stay at a pace where you can speak in full sentences.",items:["Treadmill jog — 25–30 min","Cycling — 10 min","Core work — 5–10 min"]},
    {name:"Saturday",title:"Full-body conditioning",tag:"CHALLENGING",summary:"Complete 3 controlled rounds. Rest 90 seconds between rounds.",items:["Kettlebell swings — 15","Walking lunges — 12 per leg","Seated cable rows — 15","Mountain climbers — 30 sec","Bodyweight squats — 15"]},
    {name:"Sunday",title:"Complete rest",tag:"RECOVERY",summary:"No structured training. Give your body time to adapt.",items:["Rest and recover","Hydrate and eat well","Aim for 7–9 hours of sleep"]}
  ];
  const phases = [
    ["Build the base","Find a sustainable rhythm, focus on technique and finish sessions feeling capable."],
    ["Build the base","Repeat the routine and make the easy cardio feel more comfortable."],
    ["Add a little volume","Where recovery is good, add up to 5 minutes to one or two steady cardio sessions."],
    ["Add a little volume","Keep your pace controlled while gradually extending your aerobic work."],
    ["Build capacity","Increase resistance slightly on strength work only if your form stays consistent."],
    ["Build capacity","Maintain steady cardio and controlled intervals. Avoid chasing exhaustion."],
    ["Bring it together","Focus on consistency, good recovery and smooth transitions between efforts."],
    ["Review and retest","Compare your jogging time, energy and recovery with your first week."]
  ];
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {done:{},metrics:{}}; } catch { return {done:{},metrics:{}}; } };
  let state = read();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {} };
  const $ = id => document.getElementById(id);
  const weekSelect = $("weekSelect");
  for (let i=1;i<=8;i++){ const o=document.createElement("option");o.value=i;o.textContent="Week "+i;weekSelect.appendChild(o); }
  const weekKey = (w,d) => "w"+w+"-"+d;
  function totals(){let count=0;for(let w=1;w<=8;w++)for(let d=0;d<6;d++)if(state.done[weekKey(w,d)])count++;return count;}
  function renderStats(){
    const w=Number(weekSelect.value||1), weekDone=days.slice(0,6).filter((_,i)=>state.done[weekKey(w,i)]).length, total=totals();
    $("weekCount").innerHTML=weekDone+' <small>/ 6</small>';
    $("overallCount").innerHTML=Math.round(total/48*100)+'<small>%</small>';
    $("overallBar").style.width=(total/48*100)+"%";
    $("progressLabel").textContent="Week "+w+" of 8 · "+total+" of 48 sessions";
  }
  function renderWeek(){
    const w=Number(weekSelect.value||1),phase=phases[w-1];
    $("weekFocus").innerHTML="<div><strong>"+phase[0]+"</strong><p>"+phase[1]+"</p></div><span>WEEK "+String(w).padStart(2,"0")+" / 08</span>";
    const list=$("dayList");list.replaceChildren();
    days.forEach((day,i)=>{
      const key=weekKey(w,i),done=!!state.done[key],card=document.createElement("article");card.className="day-card"+(done?" is-done":"");
      const top=document.createElement("div");top.className="day-top";
      const check=document.createElement("input");check.type="checkbox";check.className="day-check";check.checked=i===6?false:done;check.disabled=i===6;check.setAttribute("aria-label",i===6?"Sunday is a rest day":"Mark "+day.name+" as completed");
      if(i!==6)check.addEventListener("change",()=>{state.done[key]=check.checked;save();renderWeek();renderStats();});
      const main=document.createElement("div");main.className="day-main";
      const line=document.createElement("div");line.className="day-title-line";
      const title=document.createElement("h3");title.textContent=day.name+" — "+day.title;
      const tag=document.createElement("span");tag.className="day-tag";tag.textContent=day.tag;
      line.append(title,tag);
      const summary=document.createElement("p");summary.textContent=day.summary;
      main.append(line,summary);top.append(check,main);card.append(top);
      const ul=document.createElement("ul");ul.className="exercise-list";
      day.items.forEach(item=>{const li=document.createElement("li");li.textContent=item;ul.appendChild(li);});
      card.appendChild(ul);list.appendChild(card);
    });
    renderStats();
  }
  weekSelect.addEventListener("change",renderWeek);
  $("metricsForm").addEventListener("submit",event=>{
    event.preventDefault();
    state.metrics={jog:$("jogMinutes").value,hr:$("restingHr").value,energy:$("energy").value};save();
    $("metricsStatus").textContent="Progress saved on this device.";
  });
  $("jogMinutes").value=state.metrics.jog||"";
  $("restingHr").value=state.metrics.hr||"";
  $("energy").value=state.metrics.energy||"";
  renderWeek();
})();