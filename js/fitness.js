(() => {
  "use strict";
  const KEY = "an-stamina-tracker-v1";
  const days = [
    {name:"Monday",title:"Chest + triceps",tag:"LIFT + EASY CARDIO",summary:"Keep your normal chest and triceps workout. Do your usual working sets and track your main lifts.",items:["Your regular chest exercises and working sets","Your regular triceps exercises and working sets","After lifting: easy treadmill walk or bike — 15–20 min","Keep the cardio conversational; don't turn it into a race."]},
    {name:"Tuesday",title:"Back + biceps",tag:"LIFT + EASY CARDIO",summary:"Keep your normal back and biceps workout. Prioritise good reps and progressive overload.",items:["Your regular back exercises and working sets","Your regular biceps exercises and working sets","After lifting: easy bike or incline walk — 15–20 min","Finish feeling like you could have done a little more."]},
    {name:"Wednesday",title:"Shoulders + legs",tag:"LIFTING PRIORITY",summary:"Keep your full shoulders and legs session. No extra cardio today so your legs can recover.",items:["Your regular shoulder exercises and working sets","Your regular leg exercises and working sets","5–10 min easy warm-up before lifting","No hard cardio after this session."]},
    {name:"Thursday",title:"Chest + triceps",tag:"LIFT + STEADY CARDIO",summary:"Repeat your chest and triceps split. Add a slightly longer easy cardio session after lifting.",items:["Your regular chest exercises and working sets","Your regular triceps exercises and working sets","After lifting: steady treadmill walk or bike — 20–25 min","Conversational pace; reduce duration if recovery is poor."]},
    {name:"Friday",title:"Back + biceps",tag:"LIFT + INTERVALS",summary:"Keep your back and biceps workout. Finish with controlled low-impact bike intervals.",items:["Your regular back exercises and working sets","Your regular biceps exercises and working sets","Bike: 5 min easy warm-up","6 rounds: 1 min brisk + 2 min easy","5 min easy cooldown; hard efforts should feel controlled."]},
    {name:"Saturday",title:"Shoulders + legs",tag:"LIFTING PRIORITY",summary:"Complete your normal shoulders and legs session. Skip extra conditioning and protect recovery.",items:["Your regular shoulder exercises and working sets","Your regular leg exercises and working sets","Use your usual working weights with clean technique","Optional gentle cooldown walk — 5 min."]},
    {name:"Sunday",title:"Complete rest",tag:"RECOVERY",summary:"No structured training. Let your muscles and cardiovascular system adapt.",items:["Rest from gym training","Eat enough and hydrate","Aim for 7–9 hours of sleep","A gentle walk is optional."]}
  ];
  const phases = [
    ["Keep the base","Keep cardio short and easy: 15–20 minutes on Monday and Tuesday, 20 minutes Thursday. Friday: 4 controlled bike intervals of 1 min brisk / 2 min easy."],
    ["Keep the base","Repeat the same schedule. Prioritise lifting performance, sleep and feeling recovered between sessions."],
    ["Build gradually","If recovery is good, add up to 5 minutes to one easy cardio session. Friday: 5 controlled bike intervals."],
    ["Build gradually","Keep easy cardio conversational. Friday: 5–6 controlled bike intervals; don't increase the hard pace and volume together."],
    ["Build capacity","Maintain lifting loads and reps. Easy cardio can reach 20–25 minutes where comfortable. Friday: 6 intervals."],
    ["Build capacity","Repeat week 5. Only progress cardio if your legs, sleep and gym performance are holding up."],
    ["Consolidate","Keep the same cardio volume. Focus on consistent lifting, steady breathing and good recovery."],
    ["Review and retest","Compare your continuous jog, energy and resting heart rate with week 1. Keep your strength routine in place."] 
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