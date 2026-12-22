<!doctype html><html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover">
<meta name="theme-color" content="#101618"><title>BLACK RAIN | Requiem</title>
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cpath fill='%23e03924' d='M8 2h6L6 30H0zm9 0h6l-8 28H9zm9 0h6l-8 28h-6z'/%3E%3C/svg%3E">
<link rel="stylesheet" href="./screen.css"></head>
<body class="intro">
<canvas id="game" aria-label="First-person view of the Old Quarter"></canvas>
<svg style="display:none" xmlns="http://www.w3.org/2000/svg"><defs>
<symbol id="s-cross" viewBox="0 0 24 24"><path fill="currentColor" stroke="none" d="M8 1h8v7h7v8h-7v7H8v-7H1V8h7z"/></symbol>
<symbol id="s-skull" viewBox="0 0 24 24"><path fill-rule="evenodd" fill="currentColor" stroke="none" d="M3 9C3-2 21-2 21 9l-1 6-4 2-.5 5H14v-4h-1v4h-2v-4H10v4H8.5L8 17l-4-2zm2-1 1 5 4 .4 1-3zm14 0-6 2.5 1 3 4-.5zm-7 5-1.3 3h2.6z"/></symbol>
<symbol id="s-ammo" viewBox="0 0 28 24"><path fill="currentColor" stroke="none" d="M3 21V8l2-6 2 6v13zm7 0V8l2-6 2 6v13zm7 0V8l2-6 2 6v13zM3 22h4v1H3zm7 0h4v1h-4zm7 0h4v1h-4z"/></symbol>
<symbol id="s-audio" viewBox="0 0 24 24"><path d="M2 9h4l5-4v14l-5-4H2z" fill="currentColor"/><path class="on" d="M15 8q4 4 0 8M18 5q7 7 0 14"/><path class="off" d=""/></symbol>
<symbol id="s-mute" viewBox="0 0 24 24"><path d="M2 9h4l5-4v14l-5-4H2z" fill="currentColor"/><path d="m16 9 6 6m0-6-6 6"/></symbol><symbol id="s-pause" viewBox="0 0 24 24"><path d="M7 4v16M17 4v16" stroke-width="4"/></symbol>
<symbol id="s-full" viewBox="0 0 24 24"><path d="M9 3H3v6M15 3h6v6M3 15v6h6M15 21h6v-6"/></symbol>
<symbol id="s-gear" viewBox="0 0 24 24"><path d="m9 4 1-2h4l1 2 2 1 2-.2 2 3.6L20 10v4l1 1.6-2 3.6-2-.2-2 1-1 2h-4l-1-2-2-1-2 .2-2-3.6L4 14v-4L3 8.4l2-3.6L7 5z"/><circle cx="12" cy="12" r="3.6"/></symbol>
<symbol id="s-bag" viewBox="0 0 28 24"><path d="M2 6h24v15H2zM10 6V3h8v3"/><path d="M14 9v9m-4.5-4.5h9" stroke-width="3"/></symbol>
<symbol id="s-run" viewBox="0 0 24 24"><circle fill="currentColor" cx="16" cy="3" r="2"/><path d="m5 11 3-4 6 .5-3.7 6.5L15 16l-1 6m-4-6-2 3H2M14 8l3 4h5" stroke-width="2.4"/></symbol>
<symbol id="s-play" viewBox="0 0 24 24"><path fill="currentColor" stroke="none" d="M5 3 20 12 5 21Z"/></symbol>
</defs></svg>
<div id="filmFrame"><span id="exitFilm">CLICK TO RETURN</span></div>
<div id="hud">
<section id="district"><canvas id="logo" width="640" height="150" aria-label="Black Rain"></canvas><div id="chapter">REQUIEM</div><div id="wave"><b id="waveN">WAVE 01</b><i></i><svg><use href="#s-skull"/></svg><span id="remaining">12 INFECTED</span></div></section>
<div id="comp"><canvas id="bearing" width="860" height="110"></canvas></div>
<nav><button id="film" aria-label="Watch cinematic" title="Watch cinematic [B]"><svg viewBox="0 0 24 24"><rect x="2.5" y="3.5" width="19" height="17" rx="1.5"/><path d="M3 7h18M3 17h18M8 4v3m4-3v3m4-3v3M8 17v3m4-3v3m4-3v3"/><path fill="currentColor" d="m10 10 4 2-4 2z"/></svg></button><button id="audio" aria-label="Toggle sound" title="Sound [M]"><svg><use href="#s-audio"/></svg></button><button id="full" title="Fullscreen" aria-label="Fullscreen"><svg><use href="#s-full"/></svg></button><button id="options" aria-label="Pause and settings" title="Pause and settings [Esc]"><svg><use id="optIcon" href="#s-gear"/></svg></button></nav>
<div id="ret"><div></div><i></i><i></i><i></i><i></i></div><div id="hit"><i></i><i></i><i></i><i></i></div>
<div id="feed"></div><div id="message"></div><div id="prompt"></div>
<section id="health"><div class="meter"><svg><use href="#s-cross"/></svg><strong id="hp">100</strong><div class="tracks"><div id="vital"><div></div></div><div id="energy"><div></div></div></div></div>
<div id="supply"><kbd>Q</kbd><svg><use href="#s-bag"/></svg><span id="kits">2</span></div></section>
<section id="weapon"><div id="round"><svg><use href="#s-ammo"/></svg><strong id="mag">30</strong><i></i><b id="reserve">150</b></div><div id="gunname">VXR-30<span></span>AUTO</div></section>
<div id="start"><button class="primary" id="deploy"><svg><use href="#s-play"/></svg>DEPLOY</button><small>CLICK TO START</small></div>
</div>
<div id="mobile"><div id="stick"><i></i></div><button id="fireTouch">FIRE</button><button id="aimTouch">AIM</button><button id="reloadTouch">R</button><button id="healTouch">+</button></div>
<div id="pause" hidden><div class="panel">
<div class="marker">BLACK RAIN &nbsp; / &nbsp; OLD QUARTER</div><h1 id="pauseTitle">Paused</h1><p id="stats"></p>
<div id="controls"><div><b>W A S D</b> Move</div><div><b>Mouse</b> Look</div><div><b>LMB / RMB</b> Fire / aim</div><div><b>R</b> Reload</div><div><b>Shift / C</b> Sprint / crouch</div><div><b>Space</b> Jump</div><div><b>V</b> Shove</div><div><b>Q</b> Heal</div><div><b>F</b> Light</div><div><b>H</b> Hide HUD</div></div>
<p id="hint">Survive the waves. Walk over marked cases for supplies.</p>
<label>Look sensitivity<input type="range" id="sens" min="25" max="210" value="90"></label>
<label>Render quality<select id="quality"><option value="auto">Adaptive</option><option value="1">Ultra</option><option value=".8">High</option><option value=".56">Performance</option></select></label>
<label>Volume<input type="range" id="volume" min="0" max="100" value="60"></label>
<label>Reduced lightning<input type="checkbox" id="reduce"></label>
<div class="row"><button class="primary" id="resume">RESUME</button><button id="restart">Restart</button></div></div></div>
<div id="loading" role="status" aria-live="polite"><strong>BLACK <em>RAIN</em></strong>
<div id="stage">Abra o jogo no Chrome ou Edge com JavaScript ativado.</div>
<progress id="startupBar" max="100" value="0" aria-label="Loading"></progress>
<div id="troubleshoot" hidden><div id="reason"></div><button class="primary" id="retry">Tentar novamente</button></div>
<a id="outside" target="_blank" rel="noopener" hidden>Abrir no navegador</a></div>
<script src="./startup.js"></script>
<script src="./three.min.js"></script><script src="./vault.js"></script><script src="./bank.js"></script><script src="./stream.js"></script><script src="./engine.js"></script><script src="./city.js"></script><script src="./anatomy.js"></script><script src="./actors.js"></script><script src="./fx.js"></script><script src="./audio.js"></script><script src="./film.js"></script><script src="./game.js"></script>
</body></html>
