// Copies the production build and creates a standalone HTML file.
// No ES-module requests are needed for Lab10/index.html, even under file://.
import { cp, readFile, writeFile, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
import { Script } from "node:vm";

const root = fileURLToPath(new URL("../", import.meta.url));
const dist = join(root, "dist");
await rm(join(root, "assets"), { recursive: true, force: true });
await cp(join(dist, "assets"), join(root, "assets"), { recursive: true });

let html = await readFile(join(dist, "index.html"), "utf8");
const jsTag = html.match(/<script\b[^>]*\bsrc="\.\/([^"]+)"[^>]*><\/script>/);
const cssTag = html.match(/<link\b[^>]*rel="stylesheet"[^>]*\bhref="\.\/([^"]+)"[^>]*>/);
if (!jsTag || !cssTag) throw new Error("Не найдены JS/CSS сборки.");

const js = await readFile(join(dist, jsTag[1]), "utf8");
const css = await readFile(join(dist, cssTag[1]), "utf8");
// Validates that the compiled JavaScript can run as a classic script.
new Script(js);

const safeJs = js.replace(/<\/script/gi, "<\\/script");
const safeCss = css.replace(/<\/style/gi, "<\\/style");
html = html.replace(cssTag[0], () => "<style>\n" + safeCss + "\n</style>");
html = html.replace(jsTag[0], "");
html = html.replace("</body>", () => "<script>\n" + safeJs + "\n</script>\n</body>");

await writeFile(join(root, "index.html"), html);
console.log("Автономная версия готова: Lab10/index.html (работает без сервера).");
