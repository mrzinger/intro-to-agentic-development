const $ = selector => document.querySelector(selector);
const icon = name => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const number = i => String(i+1).padStart(2,"0");
let recap = document.body.hasAttribute("data-recap") || location.hash === "#recap";
const stage = $("#stage");
const last = slides.length - 1;
const connections = slides.findIndex(s=>s.name==="Connections to other systems");
const demo = slides.findIndex(s=>s.name==="A login bug in practice");
let current = 0, step = 0;
const providers = {
  openai:["OpenAI","@@openai@@"], anthropic:["Anthropic","@@anthropic@@"],
  google:["Google","@@google@@"], github:["GitHub","@@github@@"],
  microsoft:["Microsoft","@@microsoft@@"], kubernetes:["Kubernetes (K8s)","@@kubernetes@@"],
  githubcopilot:["GitHub","@@githubcopilot@@"],
  jira:["Atlassian","@@jira@@"], confluence:["Atlassian","@@confluence@@"],
  microsoftsharepoint:["Microsoft","@@microsoftsharepoint@@"],
  microsoftteams:["Microsoft","@@microsoftteams@@"]
};
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
const world = $("#world");
const frame = $("#viewport");
let camera, flight, frameWidth, frameHeight;
function aim([x,y,w,h],animate=true) {
  cancelAnimationFrame(flight);
  frameWidth=world.clientWidth;
  frameHeight=world.clientHeight;
  const ratio=Math.max(1,frameWidth)/Math.max(1,frameHeight);
  // Keep the edge of a close-up between objects, even on a wide projector.
  const extent=Math.max(w,h*ratio);
  const closeUp=current>connections && current<=demo;
  const dest=[x,y,extent,closeUp?(1-w/extent)*50:0,closeUp?(1-h*ratio/extent)*50:0];
  const set=([cx,cy,width,insetX,insetY])=>{
    camera=[cx,cy,width,insetX,insetY];
    world.style.clipPath=insetX || insetY ? `inset(${insetY}% ${insetX}% round 14px)` : "";
    world.setAttribute("viewBox",[cx-width/2,cy-width/ratio/2,width,width/ratio].join(" "));
  };
  if(!camera || !animate || reduce.matches || dest.every((v,i)=>v===camera[i])) return set(dest);
  const start=camera, begin=performance.now();
  const factor=dest[2]/start[2];
  function move(now){
    const t=Math.min(1,Math.max(0,(now-begin)/950));
    const u=t*t*t*(10+t*(-15+6*t));
    const scale=Math.pow(factor,u);
    const f=Math.abs(factor-1)<.00001 ? u : (scale-1)/(factor-1);
    set([start[0]+(x-start[0])*f,start[1]+(y-start[1])*f,start[2]*scale,
      start[3]+(dest[3]-start[3])*u,start[4]+(dest[4]-start[4])*u]);
    if(t<1) flight=requestAnimationFrame(move);
  }
  flight=requestAnimationFrame(move);
}

const narrow = matchMedia("(max-width:600px) and (max-aspect-ratio:11/10)");
narrow.addEventListener("change",()=>{refresh();pointCamera(false)});
const monitor = [192,71,188,127];
const sequence = [
  {title:"Assign the task", text:"An engineer starts a cloud session in the GitHub Copilot app. GitHub creates the workspace where the agent runs.",
    dialogue:["Engineer", "Fix login bug AUTH-42.", "Agent", "I’ll open AUTH-42 in Jira."], shot:"request", mark:"Phone", label:"Assign task", cam:phoneCam},
  {title:"Read the ticket", text:"The agent reads AUTH-42 in Jira. The customer can sign in by typing an email address, but pasting it fails.",
    caption:"The agent calls a <strong>tool</strong> through an <strong>MCP server</strong> to fetch the ticket.",
    alt:"Jira ticket AUTH-42, Login failed", shot:"issue", mark:"FileSearch", label:"Read ticket", cam:monitor},
  {title:"Gather context", text:"The agent checks AGENTS.md, our team’s instructions.", rule:"Both login tests must pass before review.",
    caption:"The handbook gives the agent <strong>context</strong> about which tests to run.",
    alt:"The robot reads the team handbook", shot:"handbook", mark:"BookOpen", label:"Get context", cam:[32,52,184,162]},
  {title:"Try a fix", text:"The agent removes spaces at the end of the address and runs both tests in the sandbox.",
    caption:"The <strong>LLM</strong> proposes a fix. <strong>Tools</strong> edit the code and run tests in the <strong>agent workspace</strong>.",
    alt:"Code editor showing email = email.trimEnd()", shot:"edit", mark:"CodeXml", label:"Try a fix", cam:monitor},
  {title:"Check the result", text:"The test for a trailing space passes. The test for a leading space fails.",
    caption:"The <strong>harness</strong> sends the test results back to the <strong>LLM</strong>.",
    alt:"A check mark for trailing space and a cross for leading space", shot:"fail", mark:"ListChecks", label:"Check tests", cam:monitor},
  {title:"Revise and retest", text:"The agent removes spaces at both ends. Both tests pass.",
    caption:"The <strong>LLM</strong> revises the fix. <strong>Tools</strong> apply it and rerun the tests.",
    alt:"Check marks for both login tests", shot:"pass", mark:"RefreshCw", label:"Retest", cam:monitor},
  {title:"Hand off for review", text:"The agent opens a pull request. An engineer checks the code and test results before deciding whether to approve it.",
    caption:"The agent’s <strong>permissions</strong> let it request a review. Only an <strong>engineer</strong> can approve.",
    alt:"The robot presents a pull request marked Needs review to a human engineer", shot:"reviewer", mark:"GitPullRequest", label:"Get review", cam:[170,52,476,176]}
];

// Read the component names from their SVG callouts so both views stay in sync.
const parts=[...world.querySelectorAll("[data-part]")].map((group,i)=>{
  const name=[...group.querySelectorAll("text")].map(t=>t.textContent).join(" ");
  const [x,y]=group.dataset.pin.split(" ");
  group.insertAdjacentHTML("beforeend",`<g class="pin" transform="translate(${x} ${y})">
    <circle r="19"/><text y="9">${i+1}</text></g>`);
  return {name,from:+group.dataset.from};
});
function labelScene(beat) {
  const compact = current>=3 && !beat && frame.clientWidth < (current===3?355:500);
  world.classList.toggle("compact",compact);
  const names=parts.filter(part=>part.from<=current);
  const key=$("#component-key");
  key.setAttribute("aria-label",beat ? "How this step works" : "Agent components");
  key.innerHTML=beat ? stepCaption(beat) : compact ? names.map(({name},i)=>
    `<span><b>${i+1}</b>${name}</span>`
  ).join("") : "";
  if(beat) return beat.alt;
  return names.map(p=>p.name).join(", ");
}

// Leave each physical layer in the room. Only temporary annotations have an end.
const layers=[...world.querySelectorAll("[data-from]")];
function pointCamera(animate=true) {
  const s=slides[current];
  const beat=current===demo ? sequence[step] : null;
  world.dataset.shot=beat?.shot ?? (current===last?"reviewer":current===connections?"issue":"");
  world.dataset.scene=current;
  world.classList.toggle("expanded",current>=connections);
  layers.forEach(g=>g.classList.toggle("visible",current>=+g.dataset.from && current<=+(g.dataset.through??last)));
  const interactive=recap && current===connections && !narrow.matches;
  world.setAttribute("role",interactive?"group":"img");
  world.querySelectorAll("[data-tool]").forEach(tool=>{
    if(interactive){
      const i=tool.dataset.tool;
      tool.dataset.example=i;
      tool.setAttribute("tabindex","0");
      tool.setAttribute("role","button");
      tool.setAttribute("aria-haspopup","dialog");
      tool.setAttribute("aria-label","About "+s.examples[i].name);
    }else{
      for (const attr of ["data-example","tabindex","role","aria-haspopup","aria-label"]) tool.removeAttribute(attr);
    }
  });
  const labels=labelScene(beat);
  let subject=beat?.title ?? s.name;
  if(world.querySelector(".terminal-label.visible")) subject="The robot uses its tools to run commands in the workspace terminal";
  if(current===connections) subject="The agent reads a Jira bug report through MCP";
  const dialogue=beat?.dialogue ?? s.dialogue;
  const exchange=world.querySelector(".conversation");
  exchange.classList.toggle("visible",Boolean(dialogue));
  if(dialogue) exchange.querySelectorAll("text").forEach((el,i)=>el.textContent=dialogue[i]);
  const caption=dialogue ? exchange : world.querySelector(".anatomy.visible");
  const detail=caption ? [...caption.querySelectorAll("text")].map(t=>t.textContent).join(" ") : labels || (current===0 ? "Full robot with a brain, wiring and gripper hands" : "LLM");
  world.setAttribute("aria-label",subject+". "+detail);
  aim(beat?.cam ?? s.cam,animate);
}
// Changing slides can resize the scene. Only reframe if the new size
// was not already accounted for when the camera move began.
new ResizeObserver(()=>{
  if (world.clientWidth!==frameWidth || world.clientHeight!==frameHeight) pointCamera(false);
}).observe(world);

function cover(s){
  return `<h1>${s.name}</h1>
   <div class="start"><button class="primary" data-command="next">${recap?'Start recap':'Start presentation'} ${icon('ArrowRight')}</button>
   ${recap?'':`<span>${icon('Clock3')} 12 min</span>`}</div>`;
}

function concept(s){
  const tiers=s.tiers ? `<div class="tiers" aria-label="Illustrative tasks and costs">${s.tiers.map(([animal,size,cost,task])=>
    `<div>${icon(animal)}<b>${size} <small>${cost}</small></b><span>${task}</span></div>`).join("")}</div>`:"";
  const description=recap ? s.recap : s.line;
  return `<div class="eyebrow">${s.label}</div><h1>${s.title}</h1>
    <p>${current===connections && narrow.matches ? description.replace("on the wall","below") : description}</p>${tiers}`;
}

function simulation(){
  const beat=sequence[step];
  return `<div class="eyebrow">Login bug · Step ${step+1} of ${sequence.length}</div><h1>${beat.title}</h1>
    <p>${beat.text}${beat.rule?` <strong class="reading-rule">${beat.rule}</strong>`:""}</p>`;
}

function summary(s){
  const rows=[
    ["Pilot","One recurring task and one named reviewer"],
    ["Owner","One person accountable for the context"],
    ["Budget","Team time to write it, plus a capped tool spend"],
    ["Measure","Cost per accepted fix, delivery time and defects"]
  ];
  return `<div class="eyebrow">${s.label}</div><h1>${s.title}</h1>
    <p>${recap?s.recap:s.line}</p>
    <dl class="plan">${rows.map(([term,detail])=>`<div><dt>${term}</dt><dd>${detail}</dd></div>`).join("")}</dl>`;
}

const diagrams = {
  context: ()=>`<ul class="sources">${contextSources.map(([symbol,name,example,owner])=>
      `<li>${icon(symbol)}<b>${name}</b><span>${example}</span><small>${owner}</small></li>`).join("")}</ul>
    <ol class="flow"><li>What we know</li><li>Only what this task needs</li><li>The agent</li></ol>
    <p class="principle">Short · Specific · Owned · Tested</p>`,
  stack: ()=>`<ol class="stack">${architecture.map(([symbol,verb,layer,examples,job])=>
      `<li data-verb="${verb}"><strong>${verb}</strong><b>${icon(symbol)}${layer}</b><span>${examples}</span><small>${job}</small></li>`).join("")}</ol>`
};

function workflowIcon(item) {
  return item.icon ? icon(item.icon) : `<img alt="" src="${providers[item.provider][1]}">`;
}
// Keep the cloud setup and the recap resources with the step they explain.
function stepCaption(beat) {
  const setup=beat.shot==="request";
  const caption=beat.caption ? `<p>${beat.caption}</p>` : "";
  if(!setup && !recap) return caption;
  const items=slides[demo].examples.map((item,i)=>{
    if(!item.shots.includes(beat.shot)) return "";
    const link=item.action ? `<span class="action">${item.action}</span> ` : "";
    const node=workflowIcon(item)+item.label;
    const content=recap
      ? `<button data-example="${i}" aria-haspopup="dialog" title="About ${item.name}">${node}</button>`
      : `<div>${node}</div>`;
    return `<li>${link}${content}</li>`;
  }).join(" ");
  return caption+(setup ? `<ol class="setup" aria-label="Cloud session setup">${items}</ol>`
    : `<ul class="step-links" aria-label="Explore this step">${items}</ul>`);
}
function workflow() {
  return `<ol class="workflow">${sequence.map((beat,i)=>
    `<li><button data-step="${i}" aria-label="Step ${i+1}. ${beat.title}"${i===step?' aria-current="step"':""}>
      <span class="mark">${icon(beat.mark)}</span>${beat.label}
    </button></li>`
  ).join("")}</ol>`;
}
function examples(s) {
  $("#examples").dataset.count=s.examples.length;
  $("#examples").setAttribute("aria-label",current===demo ? "Login fix workflow" : "Product examples");
  if(current===demo) return workflow();
  if (!s.examples.length || (current===connections && !narrow.matches)) return "";
  const labels=["","Model examples","Coding agents","Sandboxes","Interfaces","Connected tools","Team guidance"];
  return `<span class="caption">${recap?'Explore examples':labels[current]}</span>`+s.examples.map(({provider:id,name:text,access},i)=>{
    const [company,src]=providers[id];
    const label=`<img alt="" src="${src}"><span>${text}<small>${access ?? company}</small></span>`;
    return recap
      ? `<button class="example" data-example="${i}" title="About ${text}" aria-haspopup="dialog">${label}${icon("ChevronRight")}</button>`
      : `<div class="example">${label}</div>`;
  }).join("");
}
function showExample(i) {
  const item=slides[current].examples[i];
  const {provider,name,ref,detail}=item;
  const company=provider ? providers[provider][0] : "Login fix workflow";
  const [source,url]=references[ref];
  $("#example-title").innerHTML=workflowIcon(item)+name;
  $("#example-detail").innerHTML=`<div class="eyebrow">${company}</div><p>${detail}</p><a href="${url}" rel="noopener noreferrer" target="_blank">${source} ${icon('ArrowUpRight')}</a>`;
  $("#example-info").showModal();
}
function refresh(){
  const s=slides[current];
  stage.dataset.page=current;
  stage.dataset.recap=recap;
  $("#mode").setAttribute("aria-pressed",String(recap));
  $("#mode").setAttribute("aria-label",recap?"Return to presentation":"Read the recap");
  $("#mode").title=recap?"Return to presentation (R)":"Read the recap (R)";
  $("#mode span").textContent=recap?"Present":"Recap";
  $("#mode .icon use").setAttribute("href",recap?"#i-Play":"#i-BookOpen");
  $("#again").innerHTML=recap ? icon("RotateCcw")+"Replay" : icon("BookOpen")+"Start recap";
  $("#copy").innerHTML=current===0?cover(s):current===last?summary(s):current===demo?simulation():concept(s);
  stage.dataset.diagram=s.diagram ?? "";
  $("#diagram").innerHTML=diagrams[s.diagram]?.() ?? "";
  $("#examples").innerHTML=examples(s);
  pointCamera();
}
function showStep(i){
  step=i;
  refresh();
  if ($("#notes").open) renderNotes();
  else stage.focus({preventScroll:true});
  const beat=sequence[step];
  $("#announce").textContent=[beat.title+".",beat.text,beat.rule,$("#component-key").textContent].join(" ");
}
function advance(dir){
  if(current===demo && step+dir>=0 && step+dir<sequence.length) return showStep(step+dir);
  if(current===demo+1 && dir===-1) return go(demo,sequence.length-1);
  go(current+dir);
}

function renderNotes() {
  const s=slides[current];
  const chapter=narration[current];
  const part=chapter.steps[step] ?? chapter;
  const position=chapter.steps.length ? ` · Step ${step+1} of ${chapter.steps.length}` : "";
  $("#script").innerHTML = `<div class="eyebrow">${number(current)} / ${number(last)}${position} · ${part.time}</div>
    <h3></h3>
    <div id="speech"></div>
    ${s.refs ? '<h4>Further reading</h4>' + s.refs.map(id=>{
      const [title,url] = references[id];
      return `<a href="${url}" target="_blank" rel="noopener noreferrer">${title} ${icon("ArrowUpRight")}</a>`;
    }).join("") : ""}`;
  $("#script h3").textContent=part.title;
  for (const {cue,text} of part.lines) {
    const line=document.createElement("p");
    if (cue) line.className="cue";
    line.textContent=text;
    $("#speech").append(line);
  }
  $("#notes").scrollTop = 0;
}

function renderOverview() {
  $("#contents").innerHTML = slides.map((s,i)=>`<li><button data-go="${i}" ${current===i?'aria-current="page"':''}><span>${number(i)}</span>${s.name}<small>${s.time}</small></button></li>`).join("");
}

function go(i, beat=0) {
  if (i<0 || i>last) return;
  if ($("#overview").open) $("#overview").close();
  step=beat;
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
  document.querySelectorAll('.paging .arrow, .note-nav button').forEach(button=>{
    button.disabled=button.dataset.command==="prev"?i===0:i===last;
  });
  $("#again").hidden=i!==last;
  $(".paging [data-command=next]").hidden=i===last;
  if ($("#notes").open) renderNotes();
  else stage.focus({preventScroll:true});
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
    stage.firstElementChild.animate([{opacity:.25},{opacity:1}],{duration:225,easing:"ease-out"});
}

function toggleDialog(name) {
  const d=$("#"+name);
  if (d.open) return d.close();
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

function setMode(reading, page){
  recap=reading;
  go(page, page===current?step:0);
}
const commands = {
  next: ()=>advance(1), prev: ()=>advance(-1),
  overview: ()=>toggleDialog("overview"), notes: ()=>toggleDialog("notes"),
  close: ()=>$("dialog[open]")?.close(), fullscreen,
  recap: ()=>setMode(!recap,current),
  restart: ()=>setMode(true,0)
};

document.addEventListener("click",event=>{
  if (event.target.matches("dialog")) return event.target.close();
  const button=event.target.closest("button,[data-example]");
  if (!button && stage.contains(event.target) && current!==last && !window.getSelection().toString()) return advance(1);
  if (!button || button.disabled) return;
  const data=button.dataset;
  if ("example" in data) showExample(+data.example);
  else if ("step" in data) {
    showStep(+data.step);
    if(event.detail===0) $("#examples [aria-current]").focus({preventScroll:true});
  }
  else if (data.command) commands[data.command]();
  else if ("go" in data) go(+data.go);

});

document.addEventListener("keydown",event=>{
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  const key=event.key.toLowerCase();
  if ((key==="enter" || key===" ") && event.target.matches("[data-tool][data-example]")) {
    event.preventDefault();
    return showExample(+event.target.dataset.example);
  }
  if (key==="n" || key==="o") {
    event.preventDefault();
    if (!event.repeat) toggleDialog(key==="n"?"notes":"overview");
    return;
  }
  if ($("#overview").open || $("#example-info").open) return;
  if (key==="r" && !$("dialog[open]") && !event.repeat) return commands.recap();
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
  touch = e.touches.length===1 && !e.target.closest("button,[data-example]") ? e.touches[0] : null;
},{passive:true});
stage.addEventListener("touchend",e=>{
  if (!touch || e.touches.length) return;
  const dx=e.changedTouches[0].clientX-touch.clientX;
  const dy=e.changedTouches[0].clientY-touch.clientY;
  if (Math.abs(dx)>65 && Math.abs(dx)>Math.abs(dy)*2) advance(dx<0?1:-1);
  touch=null;
},{passive:true});
$("#total").textContent=number(last);
$("#progress").innerHTML=slides.map((s,i)=>`<button data-go="${i}" aria-label="Slide ${i+1}. ${s.name}" title="${number(i)} · ${s.name}"></button>`).join("");
go(0);
