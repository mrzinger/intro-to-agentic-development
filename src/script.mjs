// Parse the timed headings, stage cues and spoken paragraphs from the rehearsal copy.
export function readScript(markdown) {
  const slides = [];
  let section;
  const intro = [];
  for (const paragraph of markdown.trim().split(/\n\s*\n/)) {
    const heading = /^(##|###) (\d+)\. (.+) · (\d+:\d\d–\d+:\d\d)$/.exec(paragraph);
    if (heading) {
      const [, level, n, title, time] = heading;
      const list = level === "##" ? slides : slides.at(-1).steps;
      if (+n !== list.length+1) throw Error("Out of order: "+paragraph);
      section = {title,time,lines:[],steps:[]};
      list.push(section);
    } else if (section) {
      if (paragraph.startsWith("#")) throw Error("Check script heading: "+paragraph);
      const cue = paragraph.startsWith("*") && paragraph.endsWith("*");
      section.lines.push({cue, text:cue ? paragraph.slice(1,-1) : paragraph});
    } else if (!paragraph.startsWith("#") && !paragraph.startsWith("**")) {
      intro.push(paragraph);
    }
  }
  if (slides.length !== 11 || slides[8].steps.length !== 7) throw Error("Expected eleven slides with seven demo steps");
  return {slides,intro};
}

const escape = text => text.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
const lines = section => section.lines.map(({cue,text}) =>
  cue ? `<p class="cue"><em>${escape(text)}</em></p>` : `<p>${escape(text)}</p>`).join("\n");

export function scriptPage({slides,intro}) {
  return `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Anatomy of the agent · Speaker script</title>
<style>
*{box-sizing:border-box}
body{margin:0 auto;padding:2em 5vw 6em;max-width:51em;color:#111111;font:clamp(17px,1.5vw,22px)/1.52 system-ui,sans-serif}
header{margin-bottom:2em}
header p,.cue{font-size:.88em;color:#444444}
h1,h2,h3{letter-spacing:-.04em;line-height:1.15;margin:.4em 0}
h1{font-size:2em}
h2{font-size:1.6em}
h3{font-size:1.14em}
b,time{font-size:.85em;font-weight:650;letter-spacing:.015em;color:#111111;font-variant-numeric:tabular-nums}
p{margin:.75em 0}
section{padding:1.2em 0;border-top:2px solid #dddddd}
article{margin-top:1.5em}
.cue{padding-left:.88em;border-left:3px solid #111111}
button{color:#111111;float:right;background:none;border:1px solid #cccccc;padding:.5em .9em;border-radius:.5em;font:inherit;font-size:.8em;cursor:pointer}
@media print{
 @page{margin:13mm 15mm}
 body{padding:0;max-width:none;font:11.25pt/1.24 Arial,sans-serif}
 button{display:none}
 header{margin-bottom:.75em}
 h1{font-size:1.6em}
 h2{font-size:1.36em}
 h3{font-size:1.09em}
 section{padding:.75em 0}
 article{margin-top:.55em}
 p{margin:.37em 0}
 .cue{font-size:.9em}
 section:nth-child(4),section:nth-child(8),section:nth-child(9),section:nth-child(10){break-before:page}
 article,p{break-inside:avoid}
}
</style></head><body>
<header><button onclick="window.print()">Print</button><b>Speaker script · 12 minutes</b>
<h1>Anatomy of the agent</h1>
${intro.map(text=>`<p>${escape(text)}</p>`).join("")}</header>
<main>${slides.map(({title,time,steps,lines:body},i)=>`
<section><b>Slide ${i+1} of ${slides.length} · ${time}</b>
<h2>${escape(title)}</h2>${lines({lines:body})}
${steps.map((step,j)=>`<article><b>Step ${j+1} · ${step.time}</b>
<h3>${escape(step.title)}</h3>${lines(step)}</article>`).join("")}</section>`).join("")}</main>
</body></html>`;
}
