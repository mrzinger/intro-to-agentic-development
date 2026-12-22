const $ = selector => document.querySelector(selector);
const icon = name => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const art = name => `<span aria-hidden="true" class="art ${name}"></span>`;
const number = i => String(i+1).padStart(2,"0");
const initial = { model: 1, harness: 0, office: 0, connector: 0, access: 0 };
const choice = {...initial};
const stage = $("#stage");
const last = slides.length - 1;
let current = 0, step = -1, timer = null;

function cover() {
  return `<section class="cover">
    <div>
      <h1>Anatomy of<br>an <em>AI Agent</em></h1>
      <p>What should we build, buy, or rent to put a digital employee to work?</p>
      <div class="start">
        <button class="primary" data-command="next">Start presentation ${icon("ArrowRight")}</button>
        <span>${icon("Clock3")} 12 min</span>
      </div>
    </div>
    ${art("robot")}
  </section>`;
}

function decision(s) {
  const active = choice[s.key];
  const models = s.key === "model";
  const name = s.alternate && active ? s.alternate : s.title;
  const intro = s.lines
    ? '<dl>' + s.lines.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")+'</dl>'
    : `<p>${s.intro}</p>${s.detail ? `<p>${s.detail}</p>` : ""}`;
  const buttons = s.options.map(([label, , size, cost],i) =>
    `<button data-option="${i}" aria-pressed="${i===active}">
      ${models ? `${art(label.toLowerCase())}<span>${label}<small>${size} · ${cost}</small></span>` : label}
    </button>`).join("");
  return `<section class="decision ${s.key}">
    <div class="story">
      <div>
        <div class="eyebrow">${s.label}</div>
        <h1>${name}</h1>
        ${intro}
      </div>
      ${s.art ? art(s.art) : ""}
    </div>
    <div class="comparison">
      <div class="options" role="group" aria-label="${models ? 'Choose a model' : 'Compare options'}">${buttons}</div>
      <div class="result" aria-live="polite">
        ${models ? "<strong>Example task</strong>" : ""}
        <span>${s.options[active][1]}</span>
      </div>
      ${models ? '<p class="fine">Costs are illustrative. Compare real models on cost per successful task.</p>' : ''}
    </div>
  </section>`;
}

function steps() {
  return [
    ["Read the ticket", `The ${choice.connector ? 'internal tracker' : 'Jira ticket'} says pasting an email address can block login. The agent reproduces the failure with a trailing space.`],
    ["Try a fix", `In ${choice.office ? "our internal" : "the rented"} workspace, the agent edits the login form to remove spaces at the end of the email address.`],
    ["Check the result", "The original test passes. A second test fails when the space comes before the address. The harness returns that result to the model."],
    ["Revise and retest", "The agent removes spaces at both ends of the email address. Both tests pass, and the password stays untouched."],
    ["Hand off to a human", choice.access
      ? "The badge allows local edits only. The agent gives an engineer the proposed change and test results to submit for review."
      : "The agent opens a GitHub pull request with the change and test results. An engineer must review and approve the fix before it can go live."]
  ];
}

function simulation(s) {
  const run = steps();
  return `<section class="simulation">
    <div class="eyebrow">${s.label}</div>
    <h1>${s.title}</h1>
    <p class="assignment">“Fix sign-in for customers who paste their email address. Prepare the change for review.”</p>
    <div class="walkthrough">
      <ol>${run.map(([title],i)=>`<li><button data-step="${i}" ${step===i?'aria-current="step"':''} class="${i<step?'done':''}"><span>${i<step ? icon('Check') : number(i)}</span>${title}</button></li>`).join("")}</ol>
      <div class="outcome" aria-live="polite">
        ${art('bug')}
        <div>
          <h2>${step < 0 ? "The assignment" : run[step][0]}</h2>
          <p>${step < 0 ? "The agent has a bug report, a workspace and permission to " + (choice.access ? "edit a local copy only." : "submit a fix for review.") : run[step][1]}</p>
        </div>
      </div>
    </div>
    <div class="controls">
      <button data-command="play" class="primary">${playLabel()}</button>
      <button data-command="step" ${step===run.length-1 ? "disabled" : ""}>${icon("StepForward")} Next step</button>
      <button data-command="rewind" aria-label="Reset simulation" title="Reset simulation">${icon("RotateCcw")}</button>
    </div>
  </section>`;
}

function playLabel() {
  if (timer) return icon("Pause") + " Pause";
  if (step === steps().length-1) return icon("RotateCcw") + " Replay";
  return icon("Play") + (step < 0 ? " Run simulation" : " Continue");
}

function pause() {
  clearInterval(timer);
  timer = null;
  if ($('[data-command="play"]')) $('[data-command="play"]').innerHTML = playLabel();
}

function showStep(n, manual = true) {
  if (manual || n === steps().length - 1) pause();
  step = n;
  refresh();
}

function play() {
  if (timer) return pause();
  if (step === steps().length-1) step = -1;
  timer = setInterval(()=>showStep(step+1, false), 6000);
  showStep(step+1, false);
}

function summary(s) {
  const model = ["small", "mid-sized", "large"][choice.model];
  const rows = [
    ["Brain", "Rent", `Use a provider’s ${model} model.`, "Check quality and cost per fix."],
    ["Harness and tools", ...(choice.harness ?
      ["Build", "Create a custom harness.", "Maintain the logic and tools."] :
      ["Buy", "License a coding agent.", "Choose its permitted actions."])],
    ["Office", ...(choice.office ?
      ["Build", "Set up our own workspace.", "Maintain the setup and access."] :
      ["Rent", "Use a cloud workspace.", "Set up the project and access."])],
    ["Connections", ...(choice.connector ?
      ["Build", "Connect our private tracker.", "Maintain the custom connector."] :
      ["Reuse", "Adopt existing MCP servers.", "Limit access to relevant projects."])],
    ["Handbook and badge", "Build", "Write playbooks and set access.", choice.access ? "Submit and review local edits." : "Review each proposed change."]
  ];
  return `<section class="summary">
    <div class="eyebrow">Our pilot</div>
    <h1>${s.name}</h1>
    <table>
      <thead><tr><th>Component</th><th colspan="2">Our choice</th><th>Our responsibility</th></tr></thead>
      <tbody>${rows.map(([name,verb,decision,own],i)=>`<tr>
        <th scope="row"><button title="Revisit this decision" data-go="${i+1}">${name} ${icon("ArrowUpRight")}</button></th>
        <td>${verb}</td><td>${decision}</td><td>${own}</td>
      </tr>`).join("")}</tbody>
    </table>
    <div class="closing"><p>Would this reduce the cost per accepted fix, including review time?</p>
    <button data-command="restart">${icon('RotateCcw')} Start over</button></div>
  </section>`;
}

function refresh() {
  const s = slides[current];
  const active = document.activeElement;
  const focusKey = stage.contains(active) && active !== stage
    ? ["option","command","step"].find(k => k in active.dataset) : null;
  stage.innerHTML = current === 0 ? cover() : s.key ? decision(s) :
    current === last ? summary(s) : simulation(s);
  if (focusKey) {
    const target = stage.querySelector(`[data-${focusKey}="${active.dataset[focusKey]}"]`);
    if (target && !target.disabled) target.focus({preventScroll:true});
  }
}

function renderNotes() {
  const s=slides[current];
  $("#script").innerHTML = `<div class="eyebrow">${number(current)} / ${number(last)} &nbsp; · &nbsp; ${s.time}</div>
    <h3>${s.name}</h3>
    <p class="cue">${s.cue}</p>
    ${s.notes.map(p=>`<p>${p}</p>`).join("")}
    ${s.refs ? '<h4>Further reading</h4>' + s.refs.map(id=>{
      const [title,url] = references[id];
      return `<a href="${url}" target="_blank" rel="noopener noreferrer">${title} ${icon("ArrowUpRight")}</a>`;
    }).join("") : ""}`;
  $("#notes").scrollTop = 0;
}

function renderOverview() {
  $("#contents").innerHTML = slides.map((s,i)=>`<li><button data-go="${i}" ${current===i?'aria-current="page"':''}><span>${number(i)}</span>${s.name}<small>${s.time}</small></button></li>`).join("");
}

function go(i) {
  if (i<0 || i>last) return;
  if ($("#overview").open) $("#overview").close();
  pause();
  current = i;
  refresh();
  stage.scrollTop = 0;
  $("#page-number").textContent=number(i);
  $("#announce").textContent=`Slide ${i+1} of ${last+1}. ${slides[i].name}`;
  document.querySelectorAll("#progress button").forEach((el,j)=>{
    el.classList.toggle("past",j<i);
    if(i===j) el.setAttribute("aria-current","page");
    else el.removeAttribute("aria-current");
  });
  document.querySelectorAll('.paging button, .note-nav button').forEach(button=>{
    button.disabled=button.dataset.command==="prev"?i===0:i===last;
  });
  if ($("#notes").open) renderNotes();
  else stage.focus({preventScroll:true});
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
    stage.firstElementChild.animate([{opacity:.15, transform:"translateY(6px)"},{opacity:1,transform:"translateY(0)"}],{duration:225,easing:"ease-out"});
}

function toggleDialog(name) {
  const d=$("#"+name);
  if (d.open) return d.close();
  pause();
  $("dialog[open]")?.close();
  if (name==="notes") renderNotes();
  else renderOverview();
  d.showModal();
  d.scrollTop=0;
}

async function fullscreen() {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    $("#fullscreen").hidden = true;
  }
}

document.addEventListener("fullscreenchange",()=>{
  const el=$("#fullscreen"), full=!!document.fullscreenElement;
  el.innerHTML=icon(full?"Minimize":"Maximize");
  el.title=full?"Exit full screen (F)":"Full screen (F)";
  el.setAttribute("aria-label",el.title);
});
if (!document.fullscreenEnabled) $("#fullscreen").hidden = true;

const commands = {
  next: ()=>go(current+1), prev: ()=>go(current-1),
  overview: ()=>toggleDialog("overview"), notes: ()=>toggleDialog("notes"),
  close: ()=>$("dialog[open]")?.close(), fullscreen, play,
  step: ()=>showStep(Math.min(step+1,steps().length-1)),
  rewind: ()=>showStep(-1),
  restart: ()=>{Object.assign(choice,initial); step=-1; go(0);}
};

document.addEventListener("click",event=>{
  if (event.target.matches("dialog")) return event.target.close();
  const button=event.target.closest("button");
  if (!button || button.disabled) return;
  const data=button.dataset;
  if (data.command) commands[data.command]();
  else if ("go" in data) go(+data.go);
  else if ("step" in data) showStep(+data.step);
  else if ("option" in data) {
    choice[slides[current].key]=+data.option;
    step=-1;
    refresh();
  }
});

document.addEventListener("keydown",event=>{
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  const key=event.key.toLowerCase();
  if (key==="n" || key==="o") {
    event.preventDefault();
    if (!event.repeat) toggleDialog(key==="n"?"notes":"overview");
    return;
  }
  if ($("#overview").open) return;
  if (key===" " && (event.target.closest("button, a") || $("#notes").open)) return;
  const nav = {
    arrowright: commands.next, pagedown: commands.next, " ": commands.next,
    arrowleft: commands.prev, pageup: commands.prev,
    home: ()=>go(0), end: ()=>go(last), f: fullscreen
  };
  if (Object.hasOwn(nav,key)) {
    event.preventDefault();
    if (!event.repeat) nav[key]();
  }
});

let touch;
stage.addEventListener("touchstart",e=>{
  touch = e.touches.length===1 && !e.target.closest("button") ? e.touches[0] : null;
},{passive:true});
stage.addEventListener("touchend",e=>{
  if (!touch || e.touches.length) return;
  const dx=e.changedTouches[0].clientX-touch.clientX;
  const dy=e.changedTouches[0].clientY-touch.clientY;
  if (Math.abs(dx)>65 && Math.abs(dx)>Math.abs(dy)*2) go(current+(dx<0?1:-1));
  touch=null;
},{passive:true});
document.addEventListener("visibilitychange",()=>{if (document.hidden) pause();});
$("#total").textContent=number(last);
$("#progress").innerHTML=slides.map((s,i)=>`<button data-go="${i}" aria-label="Slide ${i+1}. ${s.name}" title="${number(i)} · ${s.name}"></button>`).join("");
go(0);
