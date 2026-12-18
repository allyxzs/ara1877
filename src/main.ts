import { readFileSync, writeFileSync } from "node:fs";
import { analyze, demoText, graficoSvg, AGENT, type Payload } from "./core.ts";
import { serve } from "./servidor.ts";
const args = process.argv.slice(2);
if (args.length === 0 || args[0] === "demo") process.stdout.write(demoText());
else if (args[0] === "--version") console.log(AGENT + " 1.0.0");
else if (args[0] === "plan") {
  const payload = JSON.parse(readFileSync(args[1], "utf-8")) as Payload;
  console.log(JSON.stringify(analyze(payload), null, 2));
} else if (args[0] === "grafico") {
  if (args[1]) writeFileSync(args[1], graficoSvg()); else process.stdout.write(graficoSvg());
} else if (args[0] === "serve") serve();
else { console.error("usage: demo | plan <file.json> | grafico [file.svg] | serve | --version"); process.exit(2); }
