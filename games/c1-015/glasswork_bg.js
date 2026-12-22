<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover"><link rel="icon" href="data:,"><title>Glasswork · Saturday House</title>
<style>
*{box-sizing:border-box;user-select:none;touch-action:none;-webkit-tap-highlight-color:transparent}
body{margin:0;background:#20221e;color:#fff9eb;font:600 12px system-ui;letter-spacing:1px;overflow:hidden}
canvas{width:100%;height:100%;position:fixed;inset:0;cursor:crosshair}
header,footer,#status,.mobile{pointer-events:none;position:fixed;display:flex;align-items:center;gap:9px;text-shadow:0 1px 7px #20160999}
header{top:max(env(safe-area-inset-top),24px);left:3%;right:3%}
strong{font:italic 600 26px Georgia;letter-spacing:-1.5px}#stats{font:600 10px monospace;letter-spacing:1px;margin-right:auto;background:#20170977;border-radius:20px;padding:7px 12px}
footer{bottom:max(24px,env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);white-space:nowrap;padding:6px;border-radius:25px;background:#241c18aa;backdrop-filter:blur(12px);gap:3px}
button{pointer-events:auto;border-radius:22px;background:#20180fa1;color:inherit;font:600 12px system-ui;padding:10px 15px;border:1px solid #ffffff55;cursor:pointer}
footer button{background:none;border:1px solid transparent}button.active{background:#fff4dd;color:#322114}
i{display:inline-block;width:12px;height:12px;border-radius:50%;background:radial-gradient(at 30% 20%,#fff6,transparent 54%),#ef593c;margin-right:6px;vertical-align:-1px}#clay i{background-color:#b67a4e}#steel i{background-color:#91a6ba}small{margin:0 15px;font-size:10px}
#status{top:45%;left:50%;transform:translate(-50%)}.mobile{display:none}
@media(pointer:coarse),(max-width:760px){.mobile{display:grid;place-items:center;right:20px;bottom:74px;border-radius:50%;border:1px solid #fff9;width:84px;height:84px;background:#23160744;font-size:11px}.move{left:20px}small{display:none}header{flex-wrap:wrap;gap:5px}header button{padding:8px 11px}#stats{order:4;margin-right:30%}strong{margin-right:auto;font-size:22px}footer{bottom:max(12px,env(safe-area-inset-bottom))}footer button{padding:9px 12px}}
</style><canvas id="game"></canvas><header><strong>Glasswork</strong><span id="stats"></span><button id="slow">Slow-mo</button><button id="view">Next view</button><button id="reset">Reset</button></header>
<div class="mobile move">MOVE</div><div class="mobile">THROW</div>
<footer><button id="rubber"><i></i>1 Rubber</button><button id="clay"><i></i>2 Clay</button><button id="steel"><i></i>3 Steel</button><small>WASD WALK　 Q TOUR　 DRAG TO AIM　 HOLD &amp; RELEASE</small></footer>
<div id="status">Opening Saturday House…</div>
<script type="module">import init from './glasswork.js';init().catch(e=>document.querySelector('#status').textContent=e.message)</script></html>
