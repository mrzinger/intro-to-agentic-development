import {readScript, scriptPage} from "./src/script.mjs";
import {readFileSync, writeFileSync} from "node:fs";
const read = file => readFileSync(new URL(file,import.meta.url), "utf8");
const uri = (name, type) => "data:" + type + ";base64," +
  readFileSync(new URL("assets/" + name, import.meta.url)).toString("base64");
const script = readScript(read("speaker-script.md"));
const narration = JSON.stringify(script.slides).replaceAll("<", "\\u003c");
const scene = read("src/scene.svg").replace(/(?:worker|reading)\.webp/g, name => uri(name, "image/webp"));
const css = read("src/style.css")
  .replace("illustrations.webp", () => uri("illustrations.webp", "image/webp"))
  .replace("inter-latin.woff2", () => uri("inter-latin.woff2", "font/woff2"));
const page = read("src/page.html")
  .replace("/* CSS */", () => css)
  .replace("<!-- ICONS -->", () => read("assets/icons.svg"))
  .replace("<!-- WORLD -->", () => scene)
  .replace("/* CONTENT */", () => read("src/content.js")+"\nconst narration = "+narration+";")
  .replace("/* SCRIPT */", () => read("src/deck.js"))
  .replace(/@@([a-z]+)@@/g, (_,id)=>uri("logos/"+id+".svg","image/svg+xml"))
  .replace("</body>", () => '<script type="text/plain" id="licenses">\n' +
    ["Inter-LICENSE.txt","Lucide-LICENSE.txt","logos/LICENSE.md"].map(x=>read("assets/"+x)).join("\n") + "\n</script>\n</body>");
writeFileSync(new URL("index.html", import.meta.url),page);
// Both copies follow the same sequence. Listeners start with explanatory text.
writeFileSync(new URL("recap.html", import.meta.url),page.replace("<body>", "<body data-recap>").replace("<title>", "<title>Recap · "));
writeFileSync(new URL("speaker-script.html",import.meta.url),scriptPage(script));
