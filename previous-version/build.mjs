// Rebuild the portable HTML with Node. The resulting file needs no server or network.
import {readFileSync, writeFileSync} from "node:fs";
const read = file => readFileSync(new URL(file,import.meta.url), "utf8");
const uri = (name, type) => "data:" + type + ";base64," +
  readFileSync(new URL("assets/" + name, import.meta.url)).toString("base64");
const css = read("src/style.css")
  .replace("illustrations.webp", () => uri("illustrations.webp", "image/webp"))
  .replace("inter-latin.woff2", () => uri("inter-latin.woff2", "font/woff2"));
const page = read("src/page.html")
  .replace("/* CSS */", () => css)
  .replace("<!-- ICONS -->", () => read("assets/icons.svg"))
  .replace("/* CONTENT */", () => read("src/content.js"))
  .replace("/* SCRIPT */", () => read("src/deck.js"))
  .replace("</body>", () => '<script type="text/plain" id="licenses">\n' +
    read("assets/Inter-LICENSE.txt") + "\n" + read("assets/Lucide-LICENSE.txt") + "\n</script>\n</body>");
writeFileSync(new URL("index.html", import.meta.url),page);
