import { createServer } from "node:http";
import { analyze, DEMO, AGENT, PORT, type Payload } from "./core.ts";
import { PAGE } from "./pagina.ts";
export function makeServer() {
  return createServer((req, res) => {
    const send = (code: number, body: string, type = "application/json") => {
      res.writeHead(code, { "Content-Type": type }); res.end(body);
    };
    if (req.url === "/") return send(200, PAGE, "text/html; charset=utf-8");
    if (req.url === "/api/health") return send(200, JSON.stringify({ ok: true, agente: AGENT, porta: PORT }));
    if (req.url === "/api/demo") return send(200, JSON.stringify(analyze(DEMO as Payload)));
    if (req.url === "/api/plan" && req.method === "POST") {
      let data = "";
      req.on("data", (c) => { data += c; });
      req.on("end", () => {
        try { send(200, JSON.stringify(analyze(JSON.parse(data || "{}") as Payload))); }
        catch (e) { send(400, JSON.stringify({ error: String(e) })); }
      });
      return;
    }
    send(404, JSON.stringify({ error: "not found" }));
  });
}
export function serve(): void {
  makeServer().listen(PORT, "127.0.0.1", () => console.log("ARA 1877 at http://127.0.0.1:" + PORT));
}
