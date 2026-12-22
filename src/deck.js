const $ = selector => document.querySelector(selector);
const icon = name => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const number = i => String(i+1).padStart(2,"0");
let recap = document.body.hasAttribute("data-recap") || location.hash === "#recap";
const stage = $("#stage");
const last = slides.length - 1;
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
let camera, flight;
function aim([x,y,w,h],animate=true) {
  cancelAnimationFrame(flight);
  const ratio=Math.max(1,world.clientWidth)/Math.max(1,world.clientHeight);
  // Keep the edge of a close-up between objects, even on a wide projector.
  const extent=Math.max(w,h*ratio);
  const closeUp=current>=5 && current<=demo;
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
const monitor = [178,62,136,104];
const sequence = [
  {title:"Read the ticket", text:"A customer can’t sign in after pasting an email address. The agent reads the Jira report.", shot:"issue", cam:monitor},
  {title:"Gather context", text:"The agent checks AGENTS.md, our team’s instructions.", rule:"Both login tests must pass before review.",
    shot:"handbook", cam:[32,48,162,148]},
  {title:"Try a fix", text:"The agent removes spaces at the end of the address and runs both tests in the sandbox.",
    shot:"edit", cam:monitor},
  {title:"Check the result", text:"One test fails. Our context caught a fix that looked right.", shot:"fail", cam:monitor},
  {title:"Revise and retest", text:"The agent removes spaces at both ends. Both tests pass.", shot:"pass", cam:monitor},
  {title:"Hand off for review", text:"The agent’s badge lets it open a pull request. Our rules require an engineer to approve it.",
    shot:"reviewer", cam:[90,52,312,202]}
];

// Read the component names from their SVG callouts so both views stay in sync.
const parts=[...world.querySelectorAll("[data-part]")].map((group,i)=>{
  const name=[...group.querySelectorAll("text")].map(t=>t.textContent).join(" ");
  const [x,y]=group.dataset.pin.split(" ");
  group.insertAdjacentHTML("beforeend",`<g class="pin" transform="translate(${x} ${y})">
    <circle r="19"/><text y="9">${i+1}</text></g>`);
  return {name,from:+group.dataset.from,id:group.dataset.part};
});
const activeParts={
  issue:["mcp","tools"], handbook:["guidance"], edit:["tools","sandbox"],
  fail:["harness","tools"], pass:["model","tools"], reviewer:["badge"]
};
function labelScene(beat) {
  const compact = current>=3 && !beat && frame.clientWidth < (current===3?355:500);
  world.classList.toggle("compact",compact);
  const names=parts.filter(part=>part.from<=current);
  const active=activeParts[beat?.shot] ?? [];
  $("#component-key").innerHTML=compact || beat ? names.map(({id,name},i)=>
    `<span class="${active.includes(id)?"active":""}">${compact?`<b>${i+1}</b>`:""}${name}</span>`
  ).join("") : "";
  return names.map(p=>p.name).join(", ");
}

// Leave each physical layer in the room. Only temporary annotations have an end.
const layers=[...world.querySelectorAll("[data-from]")];
function pointCamera(animate=true) {
  const s=slides[current];
  const beat=current===demo ? sequence[step] : null;
  world.dataset.shot=beat?.shot ?? (current===last?"reviewer":current>=4?"issue":"");
  world.dataset.scene=current;
  world.classList.toggle("expanded",current>=4);
  layers.forEach(g=>g.classList.toggle("visible",current>=+g.dataset.from && current<=+(g.dataset.through??last)));
  const interactive=recap && current===4 && !narrow.matches;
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
  const subject=current===4?"Jira ticket arriving through MCP from the company tools panel":beat?.title ?? s.name;
  world.setAttribute("aria-label",subject+". "+(labels || (current===2?"LLM, harness and tools":"LLM")));
  aim(beat?.cam ?? s.cam,animate);
}
new ResizeObserver(()=>pointCamera(false)).observe(frame);

function cover(s){
  return `<div class="eyebrow">${s.label}</div><h1>${s.title}</h1><p>${recap?s.recap:s.line}</p>
   <div class="start"><button class="primary" data-command="next">${recap?'Start recap':'Start presentation'} ${icon('ArrowRight')}</button>
   ${recap?'':`<span>${icon('Clock3')} 12 min</span>`}</div>`;
}

function concept(s){
  const tiers=s.tiers ? `<div class="tiers" aria-label="Illustrative tasks and costs">${s.tiers.map(([animal,size,cost,task])=>
    `<div><span class="animal ${animal}"></span><b>${size} <small>${cost}</small></b><span>${task}</span></div>`).join("")}</div>`:"";
  const description=recap ? s.recap : s.line;
  return `<div class="eyebrow">${s.label}</div><h1>${s.title}</h1>
    <p>${current===4 && narrow.matches ? description.replace("on the wall","below") : description}</p>${tiers}`;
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
  stack: ()=>`<ol class="stack">${architecture.map(([verb,layer,examples,job])=>
      `<li data-verb="${verb}"><strong>${verb}</strong><b>${layer}</b><span>${examples}</span><small>${job}</small></li>`).join("")}</ol>`
};

function examples(s) {
  $("#examples").dataset.count=s.examples.length;
  if (!s.examples.length || (current===4 && !narrow.matches)) return "";
  const labels=["","Model examples","Coding agents","Sandboxes","Connected tools","Team guidance","","Example workflow"];
  return `<span class="caption">${recap?'Explore examples':labels[current]}</span>`+s.examples.map(({provider:id,name:text},i)=>{
    const [company,src]=providers[id];
    const label=`<img alt="" src="${src}"><span>${text}<small>${company}</small></span>`;
    return recap
      ? `<button class="example" data-example="${i}" title="About ${text}" aria-haspopup="dialog">${label}${icon("ChevronRight")}</button>`
      : `<div class="example">${label}</div>`;
  }).join("");
}
function showExample(i) {
  const {provider,name,ref,detail}=slides[current].examples[i];
  const [company,src]=providers[provider];
  const [source,url]=references[ref];
  $("#example-title").innerHTML=`<img alt="" src="${src}">${name}`;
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
  $("#announce").textContent=[beat.title+".",beat.text,beat.rule].join(" ");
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
