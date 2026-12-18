// Trilingual EN/PT/ES page (English default, saved preference).
export const PAGE = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>ARA 1877 — Traffic Flow Simulator</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,Segoe UI,Roboto,sans-serif;background:radial-gradient(900px 500px at 85% -10%,#f8717133,transparent),#070b16;color:#eef2ff}
header{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between;padding:22px clamp(16px,4vw,44px)}
h1{margin:0;font-size:clamp(26px,4vw,42px);letter-spacing:-.02em}h1 em{color:#f87171;font-style:normal}
.sub{color:#aab6d3;max-width:640px;margin:6px 0 0}.pill{display:inline-block;padding:5px 12px;border:1px solid #f8717188;border-radius:999px;color:#f87171;font-size:13px}
.langs{display:flex;gap:6px;align-items:center;flex-wrap:wrap}.langs button{background:rgba(255,255,255,.07);color:#eef2ff;border:1px solid rgba(255,255,255,.2);padding:8px 14px;border-radius:999px;cursor:pointer;font-weight:700}
.langs button.on{background:#f87171;color:#0b1020;border-color:#f87171}
.wrap{display:grid;gap:18px;padding:0 clamp(16px,4vw,44px) 34px;align-items:start}
@media(max-width:820px){.wrap{grid-template-columns:1fr!important}.hero{grid-column:auto!important;grid-row:auto!important}}
.card{background:linear-gradient(160deg,rgba(255,255,255,.09),rgba(255,255,255,.03));border:1px solid rgba(255,255,255,.14);border-radius:24px;padding:20px;backdrop-filter:blur(10px);box-shadow:0 18px 44px rgba(0,0,0,.35)}
.hero svg{width:100%;height:auto;display:block}.cap{color:#aab6d3;margin:10px 2px 0}
.ctl{display:block;margin:16px 0}.ctl span{color:#c7d2ee}.ctl b{color:#f87171;margin-left:8px;font-size:20px}
input[type=range]{width:100%;accent-color:#f87171;height:34px}
button.run{background:#f87171;color:#0b1020;border:0;border-radius:999px;padding:12px 24px;font-weight:800;cursor:pointer;font-size:16px}
.big{font-size:clamp(34px,5vw,54px);font-weight:850;color:#f87171;line-height:1.05;overflow-wrap:anywhere}
.row{display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;align-items:baseline;padding:12px 0;border-bottom:1px solid rgba(255,255,255,.09)}
.bar{height:10px;border-radius:99px;background:rgba(255,255,255,.12);overflow:hidden;flex:1 1 140px}.bar i{display:block;height:100%;background:linear-gradient(90deg,#f87171,#fff);border-radius:99px}
.mut{color:#aab6d3;font-size:14px}footer{padding:0 clamp(16px,4vw,44px) 30px;color:#8b98b8;font-size:14px}
.wrap{grid-template-columns:.85fr 1.25fr}.hero{grid-column:2;grid-row:1/span 2}
</style></head><body>
<header><div><span class="pill">ARA 1877 · 127.0.0.1:18770</span><h1 data-i18n="title"></h1><p class="sub" data-i18n="subtitle"></p></div>
<nav class="langs" aria-label="Language"><span class="mut" data-i18n="lang"></span><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<main class="wrap">
<section class="card hero"><svg viewBox="0 0 640 260" role="img"><g id="sigGrid"></g><rect x="40" y="206" width="560" height="26" rx="13" fill="rgba(255,255,255,.12)"/><rect id="heroMark" x="40" y="206" width="230" height="26" rx="13" fill="#f87171"/><circle cx="90" cy="60" r="26" fill="#f87171"/><circle cx="170" cy="60" r="26" fill="#facc15"/><circle cx="250" cy="60" r="26" fill="#4ade80"/><circle cx="90" cy="140" r="26" fill="#4ade80"/><circle cx="170" cy="140" r="26" fill="#f87171"/><circle cx="250" cy="140" r="26" fill="#facc15"/><rect x="340" y="36" width="260" height="20" rx="10" fill="rgba(255,255,255,.14)"/><rect x="340" y="76" width="190" height="20" rx="10" fill="#f87171" opacity=".8"/><rect x="340" y="116" width="230" height="20" rx="10" fill="rgba(255,255,255,.14)"/><rect x="340" y="156" width="150" height="20" rx="10" fill="#facc15" opacity=".8"/></svg><p class="cap" data-i18n="hero"></p></section>
<section class="card"><label class="ctl"><span data-i18n="slider1"></span><b id="val1"></b><input id="slider1" type="range" min="60" max="140" step="5" value="100" data-field="demand_pct" data-unit="%"></label><button class="run" id="runBtn" data-i18n="run"></button>
<p class="mut" data-i18n="best"></p><div class="big" id="best">—</div>
<p class="mut"><span data-i18n="primary"></span>: <b id="primary">—</b><br><span data-i18n="secondary"></span>: <b id="secondary">—</b></p></section>
<section class="card"><h2 data-i18n="results"></h2><div id="rows"></div>
<h3 data-i18n="warnings"></h3><ul id="warn"></ul></section>
</main><footer data-i18n="footer"></footer>
<script>
var I18N={en:{run:"Recalculate",results:"Results",score:"Score",best:"Best pick",warnings:"Warnings",none:"No warnings for this scenario.",footer:"Local only · 127.0.0.1 · no account, no tracking, your data never leaves this machine.",lang:"Language",primary:"Average delay",secondary:"Worst v/c",title:"Traffic Flow Simulator",subtitle:"Turn demand up and watch which approach breaks first.",hero:"Signal timing grid: green share is capacity you can spend.",slider1:"Demand level",v_flowing:"Flowing",v_busy:"Busy but coping",v_saturated:"Oversaturated",w_oversaturated:"An approach is over capacity: its queue grows every cycle.",w_near_capacity:"An approach is near capacity (v/c above 0.90)."},pt:{run:"Recalcular",results:"Resultados",score:"Pontuação",best:"Melhor escolha",warnings:"Alertas",none:"Sem alertas neste cenário.",footer:"Só local · 127.0.0.1 · sem conta, sem rastreio, seus dados nunca saem desta máquina.",lang:"Idioma",primary:"Atraso médio",secondary:"Pior v/c",title:"Simulador de Fluxo de Tráfego",subtitle:"Suba a demanda e veja qual aproximação quebra primeiro.",hero:"Grade de tempos: a fatia de verde é capacidade para gastar.",slider1:"Nível de demanda",v_flowing:"Fluindo",v_busy:"Carregado, mas aguentando",v_saturated:"Saturado",w_oversaturated:"Uma aproximação está acima da capacidade: a fila cresce a cada ciclo.",w_near_capacity:"Uma aproximação está perto da capacidade (v/c acima de 0,90)."},es:{run:"Recalcular",results:"Resultados",score:"Puntuación",best:"Mejor opción",warnings:"Avisos",none:"Sin avisos en este escenario.",footer:"Solo local · 127.0.0.1 · sin cuenta, sin rastreo, tus datos nunca salen de esta máquina.",lang:"Idioma",primary:"Demora media",secondary:"Peor v/c",title:"Simulador de Flujo de Tráfico",subtitle:"Sube la demanda y mira qué acceso se rompe primero.",hero:"Cuadrícula de tiempos: la parte de verde es capacidad para gastar.",slider1:"Nivel de demanda",v_flowing:"Fluyendo",v_busy:"Cargado, pero aguanta",v_saturated:"Saturado",w_oversaturated:"Un acceso supera su capacidad: su cola crece cada ciclo.",w_near_capacity:"Un acceso está cerca de su capacidad (v/c sobre 0,90)."}};
var DEMO={"demand_pct":100,"approaches":[{"name":"North Ave","lanes":3,"green_s":38,"cycle_s":90,"demand_vph":2100,"sat_per_lane":1800},{"name":"East St","lanes":2,"green_s":30,"cycle_s":90,"demand_vph":1150,"sat_per_lane":1800},{"name":"South Ave","lanes":3,"green_s":34,"cycle_s":90,"demand_vph":1980,"sat_per_lane":1800},{"name":"West St","lanes":2,"green_s":26,"cycle_s":90,"demand_vph":1420,"sat_per_lane":1800},{"name":"Market Sq","lanes":1,"green_s":22,"cycle_s":90,"demand_vph":520,"sat_per_lane":1700}]};
var lang=localStorage.getItem("ara1877-lang")||"en"; if(!I18N[lang])lang="en";
function t(k){return I18N[lang][k]||k;}
function applyLang(){document.documentElement.lang=lang==="pt"?"pt-BR":lang;
 document.querySelectorAll("[data-i18n]").forEach(function(el){el.textContent=t(el.getAttribute("data-i18n"));});
 document.querySelectorAll("[data-lang]").forEach(function(b){b.className=b.getAttribute("data-lang")===lang?"on":"";});
 document.querySelectorAll("input[type=range]").forEach(function(s,i){document.getElementById("val"+(i+1)).textContent=s.value+s.getAttribute("data-unit");});}
document.querySelectorAll("[data-lang]").forEach(function(b){b.onclick=function(){lang=b.getAttribute("data-lang");localStorage.setItem("ara1877-lang",lang);applyLang();run();};});
function payload(){var p=JSON.parse(JSON.stringify(DEMO));
 document.querySelectorAll("input[type=range]").forEach(function(s){p[s.getAttribute("data-field")]=parseFloat(s.value);});return p;}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");}
function run(){applyLang();
 var s=document.querySelector("input[type=range]");var mark=document.getElementById("heroMark");
 if(mark&&s){var f=(parseFloat(s.value)-parseFloat(s.min))/(parseFloat(s.max)-parseFloat(s.min)||1);
  if(mark.tagName==="circle")mark.setAttribute("cx",60+f*520);else mark.setAttribute("width",40+f*480);}
 fetch("/api/plan",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload())})
 .then(function(r){return r.json();}).then(function(d){
  document.getElementById("best").textContent=d.best;
  document.getElementById("primary").textContent=d.primary;
  document.getElementById("secondary").textContent=d.secondary;
  document.getElementById("rows").innerHTML=d.items.map(function(it){
   return '<div class="row"><b>'+esc(it.name)+'</b><span class="mut">'+esc(it.detail)+'</span><div class="bar"><i style="width:'+Math.max(0,Math.min(100,it.score))+'%"></i></div><span>'+t("score")+" "+it.score+'</span><span class="pill">'+esc(t("v_"+it.verdict))+"</span></div>";}).join("");
  document.getElementById("warn").innerHTML=d.warnings.length?d.warnings.map(function(w){return "<li>"+esc(t("w_"+w))+"</li>";}).join(""):"<li>"+esc(t("none"))+"</li>";
 }).catch(function(){document.getElementById("best").textContent="—";});}
document.getElementById("runBtn").onclick=run;
document.querySelectorAll("input[type=range]").forEach(function(s){s.oninput=run;});
applyLang();run();
</script></body></html>
`;
