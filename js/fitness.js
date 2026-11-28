(() => {
  "use strict";
  const KEY = "an-stamina-tracker-v1";
  const days = [
    {name:"Monday",title:"Chest + triceps",tag:"LIFT + EASY CARDIO",summary:"Target 50–60 min. Warm up 5 min; lift about 35–40 min; finish with easy bike if time and recovery allow.",items:["Machine or barbell bench press — 3 × 6–10","Incline dumbbell press — 3 × 8–12","Cable chest fly — 2 × 12–15","Rope triceps pushdown — 3 × 10–15","Overhead cable triceps extension — 2 × 10–15","Easy stationary bike — 10 min (optional; conversational pace)"]},
    {name:"Tuesday",title:"Back + biceps",tag:"LIFTING",summary:"Target 45–55 min. Warm up 5 min; rest 2–3 min on heavy pulls and 60–90 sec on curls.",items:["Lat pulldown or assisted pull-up — 3 × 8–12","Chest-supported row — 3 × 8–12","Seated cable row — 2 × 10–12","Face pull — 2 × 12–15","Dumbbell biceps curl — 3 × 8–12","Hammer curl — 2 × 10–12"]},
    {name:"Wednesday",title:"Shoulders + legs",tag:"LIFTING PRIORITY",summary:"Target 50–60 min. Keep leg work controlled; no extra cardio. If time is tight, don't rush compound rests.",items:["Leg press or squat — 3 × 6–10","Romanian deadlift — 3 × 8–10","Seated or lying leg curl — 2 × 10–15","Dumbbell or machine shoulder press — 3 × 8–12","Lateral raise — 3 × 12–15","Standing calf raise — 2 × 12–15"]},
    {name:"Thursday",title:"Chest + triceps",tag:"LIFT + EASY CARDIO",summary:"Second chest session: use a different angle and controlled loads. Target 50–60 min including easy cardio.",items:["Incline machine or barbell press — 3 × 6–10","Flat dumbbell press — 2 × 8–12","Pec deck — 2 × 12–15","Close-grip machine press — 2 × 8–12","Cable triceps pushdown — 2 × 10–15","Easy bike or flat treadmill walk — 10 min (optional)"]},
    {name:"Friday",title:"Back + biceps",tag:"LIFT + EASY CARDIO",summary:"Second pull session. Keep form strict and avoid turning every set into a max effort.",items:["Neutral-grip pulldown — 3 × 8–12","One-arm dumbbell row — 3 × 8–12 each side","Straight-arm cable pulldown — 2 × 12–15","Rear-delt cable fly — 2 × 12–15","EZ-bar curl — 3 × 8–12","Incline dumbbell curl — 2 × 10–12","Optional easy bike — 8–10 min only if recovered"]},
    {name:"Saturday",title:"Shoulders + legs",tag:"LIFTING PRIORITY",summary:"Second legs/shoulders session. Keep at least 1–2 reps in reserve; no hard conditioning.",items:["Hack squat or leg press — 3 × 8–12","Hip thrust or glute bridge — 3 × 8–12","Leg extension — 2 × 12–15","Seated leg curl — 2 × 10–15","Machine shoulder press — 2 × 8–12","Cable or dumbbell lateral raise — 3 × 12–15"]},
    {name:"Sunday",title:"Complete rest",tag:"RECOVERY",summary:"No structured gym training. A relaxed walk is fine if it feels restorative.",items:["Rest from lifting and cardio","Eat regular balanced meals and hydrate","Aim for 7–9 hours of sleep","Prepare meals and plan the coming week"]}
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
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {done:{},metrics:{},logs:{}}; } catch { return {done:{},metrics:{},logs:{}}; } };
  let state = read();\n  state.logs = state.logs || {};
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
  function renderWorkoutLog(){
    const w=Number(weekSelect.value||1),root=$("workoutLog");root.replaceChildren();
    let logged=0;
    days.slice(0,6).forEach((day,di)=>{
      const group=document.createElement("details");group.className="log-day";group.open=di===0;
      const summary=document.createElement("summary");summary.textContent=day.name+" — "+day.title;group.appendChild(summary);
      day.items.forEach((exercise,ei)=>{
        if(/optional|easy stationary|easy bike|flat treadmill/i.test(exercise)) return;
        const key="d"+di+"-e"+ei,history=state.logs[key]||[],latest=history[history.length-1];
        const row=document.createElement("div");row.className="log-exercise";
        const name=document.createElement("div");name.className="log-exercise-name";
        const title=document.createElement("strong");title.textContent=exercise;
        const previous=document.createElement("small");previous.textContent=latest?"Last: "+latest.weight+" kg × "+latest.reps+" reps · "+latest.sets+" sets":"No previous entry";
        name.append(title,previous);
        const form=document.createElement("form");form.className="log-entry";
        const fields=[["Weight (kg)","number","weight","0.5"],["Reps","number","reps","1"],["Sets","number","sets","1"]];
        const inputs={};
        fields.forEach(([label,type,id,step])=>{const wrap=document.createElement("label");wrap.textContent=label;const input=document.createElement("input");input.type=type;input.min="0";input.step=step;input.required=true;input.inputMode="decimal";input.placeholder=id==="weight"?"kg":id;input.value=latest?latest[id]:"";inputs[id]=input;wrap.appendChild(input);form.appendChild(wrap);});
        const saveBtn=document.createElement("button");saveBtn.type="submit";saveBtn.textContent="SAVE ENTRY";form.appendChild(saveBtn);
        form.addEventListener("submit",event=>{
          event.preventDefault();
          const entry={weight:Number(inputs.weight.value),reps:Number(inputs.reps.value),sets:Number(inputs.sets.value),date:new Date().toISOString(),week:w};
          if(!Number.isFinite(entry.weight)||entry.weight<=0||entry.reps<1||entry.sets<1)return;
          const records=state.logs[key]||[];records.push(entry);state.logs[key]=records;save();renderWorkoutLog();
        });
        row.append(name,form);group.appendChild(row);if(latest)logged++;
      });
      root.appendChild(group);
    });
    $("logSummary").textContent=logged?logged+" exercises have saved entries. Latest performances are shown above each exercise.":"No lifts logged yet. Your first entry starts your strength history.";
  }
\n  weekSelect.addEventListener("change",()=>{renderWeek();renderWorkoutLog();});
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