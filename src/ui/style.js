// HUD and menu styles. Identity: a wet Marine Drive night — lamp-string beads, enamel street
// plates, bus-ticket paper and Art Deco stepped corners. System fonts only. Owner: PLAY.
import { C } from './glyphs.js';

const step = (a, b) => `polygon(0 ${a}, ${b} ${a}, ${b} ${b}, ${a} ${b}, ${a} 0, calc(100% - ${a}) 0, calc(100% - ${a}) ${b}, calc(100% - ${b}) ${b}, calc(100% - ${b}) ${a}, 100% ${a}, 100% calc(100% - ${a}), calc(100% - ${b}) calc(100% - ${a}), calc(100% - ${b}) calc(100% - ${b}), calc(100% - ${a}) calc(100% - ${b}), calc(100% - ${a}) 100%, ${a} 100%, ${a} calc(100% - ${b}), ${b} calc(100% - ${b}), ${b} calc(100% - ${a}), 0 calc(100% - ${a}))`;

export const CSS = `
#ui { font-family: Bahnschrift, "DIN Alternate", "Avenir Next Condensed", "Segoe UI", system-ui, "Nirmala UI", sans-serif; font-size: clamp(9px, min(1.95vh, 1.5vw), 23px); color: ${C.cream}; font-variant-numeric: tabular-nums; line-height: 1.25; }
#ui * { box-sizing: border-box; }
#ui .hud, #ui .hud *, #ui .down, #ui .fade, #ui .ticket { pointer-events: none; }
.hud { position: absolute; inset: 0; transition: opacity .25s; }
.hud.off { opacity: 0; visibility: hidden; }
.sh { text-shadow: 0 0 .25em ${C.ink}, 0 .08em .12em ${C.ink}, 0 0 .8em ${C.ink}aa; }
.cap { font-size: .86em; letter-spacing: .09em; color: ${C.dim}; font-weight: 600; }

/* --- top left: the job --- */
.tl { position: absolute; left: 1.6em; top: 1.5em; width: 25em; display: flex; flex-direction: column; gap: .7em; }
.job { background: linear-gradient(90deg, ${C.ink}e6, ${C.ink}c4 70%, ${C.ink}00); padding: .8em 3em .85em 1.1em; border-left: .28em solid ${C.lamp}; display: none; }
.job.on { display: block; animation: slideR .35s cubic-bezier(.2,.8,.2,1); }
.job .name { font-size: .95em; color: ${C.lamp}; font-weight: 700; }
.job .obj { font-size: 1.36em; font-weight: 600; margin-top: .1em; line-height: 1.18; }
.job .row { display: flex; align-items: baseline; gap: 1em; margin-top: .3em; }
.job .timer { font-size: 1.9em; font-weight: 700; } .job .timer.low { color: ${C.hibiscus}; }
.job .clk { font-size: .95em; color: ${C.dim}; } .job .clk:empty, .job .timer:empty, .job .far:empty, .job .tip:empty { display: none; }
.job .tip { font-size: .98em; color: ${C.cream}; opacity: .9; margin-top: .35em; line-height: 1.25; }
.bar span { display: flex; justify-content: space-between; gap: 1em; max-width: 18.500em; } .bar span em { font-style: normal; font-weight: 700; white-space: nowrap; }
.yield, .bc.held > * { visibility: hidden !important; }
.job .foot { margin-top: .4em; } .job .name:empty, .job .obj:empty { display: none; } .job.note .hints, .job.note .tip, .job.teach .tip { display: none; }
.hints { display: flex; flex-wrap: wrap; gap: .3em .9em; align-items: center; } .hints:empty { display: none; }
.hints div { display: flex; align-items: center; gap: .25em; font-size: .98em; font-weight: 600; animation: slideR .25s cubic-bezier(.2,.8,.2,1); } .hints span { margin-left: .2em; } .hints .ok { color: ${C.leaf}; opacity: .75; }
.ptr { position: absolute; left: 0; top: 0; width: 0; height: 0; display: none; --c: ${C.lamp}; will-change: transform; } .ptr.on { display: block; }
.ptr svg { position: absolute; left: -1.300em; top: -1.300em; width: 2.600em; height: 2.600em; display: none; } .ptr.edge svg { display: block; } .ptr path { fill: var(--c); stroke: ${C.ink}; stroke-width: 2; paint-order: stroke; }
.ptr span { position: absolute; left: 0; top: 0; transform: translate(-50%, -100%); white-space: nowrap; background: ${C.ink}e0; border-bottom: .2em solid var(--c); padding: .15em .6em .2em; font-size: 1.12em; font-weight: 700; } .ptr.edge span { transform: translate(-50%, 1.750em); }
.start { position: absolute; left: 53%; top: 12%; width: 38em; margin-left: -19em; text-align: center; background: ${C.ink}e6; border-top: .3em solid ${C.lamp}; padding: .9em 1.6em 1em; display: none; pointer-events: none; } .start.on { display: block; }
.start h1 { margin: 0; font-size: 2.700em; line-height: 1.05; color: ${C.lamp}; font-weight: 700; letter-spacing: -.01em; } .start p { margin: .45em 0 0; font-size: 1.300em; line-height: 1.3; font-weight: 500; } .start .first { font-weight: 600; } .start .first b { color: ${C.lamp}; margin-right: .4em; }
.menu-open .start { visibility: hidden; }
.ticket .tip, .ticket .next { font-size: 1.180em; margin: .5em 0 0; max-width: 21em; line-height: 1.28; } .ticket .next { font-weight: 600; } .ticket.slip .body { font-size: 1.250em; }
.job .far { font-size: 1.05em; color: ${C.cream}; opacity: .85; }
.bar { margin-top: .45em; } .bar span { font-size: .95em; color: ${C.cream}; }
.bar i { display: block; height: .5em; margin-top: .15em; background: #ffffff26; width: 100%; max-width: 17em; position: relative; }
.bar i b { position: absolute; inset: 0; transform-origin: 0 50%; background: ${C.lamp}; }
.bar i::after { content: ''; position: absolute; inset: 0; background: repeating-linear-gradient(90deg, transparent 0 calc(5% - 1.5px), ${C.ink} calc(5% - 1.5px) 5%); }
.hud.hush > * { visibility: hidden; }
.toast { padding: .1em 0 .1em .6em; font-size: 1.08em; font-weight: 600; border-left: .22em solid ${C.sea}; animation: slideR .25s cubic-bezier(.2,.8,.2,1); transition: opacity .3s; }
.toast.cash { border-color: ${C.leaf}; color: #c9f5c4; } .toast.bad { border-color: ${C.hibiscus}; } .toast.good { border-color: ${C.lamp}; } .toast.out { opacity: 0; }

/* --- top right: money, time, heat --- */
.tr { position: absolute; right: 1.7em; top: 1.3em; text-align: right; }
.tr .cash { font-size: 2.5em; font-weight: 700; letter-spacing: .005em; line-height: 1; }
.tr .cash small { font-size: .78em; color: ${C.lamp}; margin-right: .08em; font-weight: 600; }
.delta { font-size: 1.25em; font-weight: 700; height: 1.2em; color: ${C.leaf}; opacity: 0; } .delta.neg { color: ${C.hibiscus}; } .delta.on { animation: rise 1.8s forwards; }
.clock { font-size: 1.2em; font-weight: 600; margin-top: .28em; } .clock em { font-style: normal; color: ${C.lamp}; margin-left: .5em; }
.heat { margin-top: .5em; display: none; } .heat.on { display: block; }
.heat .lamps { display: flex; justify-content: flex-end; gap: .32em; }
.heat svg { width: 2em; height: 1.75em; color: #1d1728; filter: drop-shadow(0 0 .12em #000); overflow: visible; }
.heat svg .rim { stroke: #f7ecd688; stroke-width: 1.2; fill: none; }
.heat svg.lit { color: ${C.hibiscus}; animation: beaconA .8s steps(1) infinite; } .heat svg.lit:nth-child(even) { animation-name: beaconB; }
.heat.cool svg.lit { opacity: .55; }
.heat p { margin: .2em 0 0; font-size: 1.05em; font-weight: 600; }

/* --- bottom left: street plates over the arch map --- */
.bl { position: absolute; left: 1.3em; bottom: 1.2em; } .bl .place { position: absolute; left: 0; bottom: calc(100% + .8em); width: max-content; max-width: 24em; }
.gun { display: none; align-items: center; gap: .9em; justify-content: flex-end; text-align: right; padding: .2em .4em; text-shadow: 0 0 .25em ${C.ink}, 0 .08em .12em ${C.ink}, 0 0 .8em ${C.ink}; } .gun svg { filter: drop-shadow(0 0 .2em ${C.ink}); }
.gun.on { display: flex; } .gun svg { width: 5.6em; height: 2.1em; color: ${C.cream}; }
.gun .n:empty { display: none; } .gun .n { font-size: 1.95em; font-weight: 700; line-height: 1; } .gun .n small { font-size: .56em; color: ${C.dim}; font-weight: 600; margin-left: .35em; }
.gun .n.low { color: ${C.hibiscus}; } .gun .w { font-size: .98em; color: ${C.dim}; font-weight: 600; margin-top: .1em; }
.gun .rl { height: .22em; background: ${C.lamp}; transform-origin: 100% 50%; margin-top: .25em; }
.place { opacity: 0; transform: translateX(-1em); transition: opacity .45s, transform .45s cubic-bezier(.2,.8,.2,1); } .place.on { opacity: 1; transform: none; }
.place h2 { margin: 0; font-size: 2.7em; font-weight: 700; line-height: .98; letter-spacing: -.01em; } .place h2 + p { margin: .15em 0 0; font-size: 1.3em; color: ${C.lamp}; font-weight: 600; }
.plate { display: inline-block; background: ${C.plate}; color: #fff; font-weight: 700; font-size: 1.15em; padding: .3em .85em .32em; border: .14em solid #fff; outline: .16em solid ${C.plate}; border-radius: .18em; box-shadow: 0 .2em .6em #0008; margin: .16em; }

/* --- bottom right: speed fan over the weapon --- */
.br { position: absolute; right: 1.3em; bottom: 1.2em; display: flex; flex-direction: column; align-items: flex-end; gap: .7em; }
.mapbox { position: relative; width: 16em; border-radius: .5em; overflow: hidden; box-shadow: 0 .3em 1em #00000052; }
.mapbox::after { content: ''; position: absolute; inset: 0; border: 1px solid #ffffff2b; border-radius: inherit; }
.mini { width: 16em; height: 16em; display: block; }
.mfoot { position: relative; background: #17191c; padding: .45em .7em .5em; }
.vit { display: grid; grid-template-columns: 2fr 1fr; gap: .3em; } .vit i { display: block; height: .3em; background: #ffffff1f; overflow: hidden; } .vit b { display: block; height: 100%; background: #8fb396; transform-origin: 0 50%; } .vit b.low { background: #e2574f; } .vit .av b { background: #8ba6bd; }
.where { margin-top: .35em; line-height: 1.22; white-space: nowrap; color: #ebe8e1; } .where b { display: block; height: 1.22em; font-size: 1.1em; font-weight: 600; overflow: hidden; text-overflow: ellipsis; } .where span { display: block; height: 1.22em; font-size: .95em; font-weight: 300; color: #a9acab; }
.sill { position: absolute; right: .85em; bottom: .62em; display: flex; gap: .7em; font-size: .86em; line-height: 1.2; font-weight: 500; color: #a9acab; }
.sill svg { width: .8em; height: .8em; vertical-align: -.06em; margin-right: .25em; } .sill b { font-weight: 500; } .sill .h.low { color: #e2574f; }
.fan { position: relative; width: 14em; text-align: center; display: none; } .fan.on { display: block; }
.fan canvas { width: 14em; height: 8em; display: block; }
.fan .v { font-size: 1.05em; font-weight: 600; } .fan .r { font-size: .98em; color: ${C.lamp}; font-weight: 600; min-height: 1.3em; }

/* --- centre --- */
.bc { position: absolute; left: 51%; bottom: 2.4em; transform: translateX(-50%); width: 33em; max-width: 40vw; text-align: center; display: flex; flex-direction: column; align-items: center; gap: .8em; }
.sub { font-size: 1.42em; font-weight: 500; background: ${C.ink}c9; padding: .35em .9em .42em; display: none; line-height: 1.3; font-family: "Segoe UI", system-ui, sans-serif; } .sub.on { display: inline-block; } .sub b { color: ${C.lamp}; font-weight: 700; margin-right: .45em; }
.prompt { display: none; align-items: center; gap: .65em; font-size: 1.25em; font-weight: 600; background: ${C.ink}d6; padding: .35em .95em .35em .4em; } .prompt.on { display: flex; }
kbd { font: inherit; font-weight: 700; display: inline-block; min-width: 1.75em; text-align: center; background: ${C.cream}; color: ${C.ink}; padding: .1em .45em .14em; border-bottom: .16em solid ${C.lamp}; }
.xh { position: absolute; left: 50%; top: 50%; width: 0; height: 0; display: none; } .xh.on { display: block; }
.xh i { position: absolute; width: .17em; height: .75em; background: #fff; box-shadow: 0 0 0 1px ${C.ink}cc; left: -.085em; top: 0; transform-origin: 50% 0; }
.xh u { position: absolute; width: .26em; height: .26em; border-radius: 50%; background: ${C.lamp}; left: -.13em; top: -.13em; box-shadow: 0 0 0 1px ${C.ink}; }
.hm { position: absolute; left: 50%; top: 50%; width: 3.4em; height: 3.4em; margin: -1.7em; filter: drop-shadow(0 0 1px #000); opacity: 0; background: linear-gradient(45deg, transparent 47%, #fff 47% 53%, transparent 53%), linear-gradient(-45deg, transparent 47%, #fff 47% 53%, transparent 53%); -webkit-mask: radial-gradient(circle, transparent 38%, #000 39%); mask: radial-gradient(circle, transparent 38%, #000 39%); }
.hm.kill { background: linear-gradient(45deg, transparent 45%, ${C.hibiscus} 45% 55%, transparent 55%), linear-gradient(-45deg, transparent 45%, ${C.hibiscus} 45% 55%, transparent 55%); }
.hurt { position: absolute; inset: 0; opacity: 0; background: radial-gradient(ellipse at center, transparent 45%, #d0202099 100%); box-shadow: inset 0 0 5em #d02020aa; } .hurt.steel { background: radial-gradient(ellipse at center, transparent 45%, #35c4b577 100%); box-shadow: inset 0 0 5em #35c4b588; }
.sill .h.hit { color: #e2574f; }
.from { position: absolute; left: 50%; top: 50%; width: 15em; height: 15em; margin: -7.5em; opacity: 0; border-radius: 50%; background: conic-gradient(from -26deg, transparent, ${C.hibiscus} 18deg 34deg, transparent 52deg); -webkit-mask: radial-gradient(closest-side, transparent 90%, #000 91%); mask: radial-gradient(closest-side, transparent 90%, #000 91%); }
.count { position: absolute; left: 0; right: 0; top: 24%; text-align: center; font-size: 10em; font-weight: 700; line-height: 1; opacity: 0; color: ${C.cream}; } .count.go { animation: punch .95s forwards; }

/* --- the job ticket --- */
.menu-open .ticket { visibility: hidden; }
.ticket { position: absolute; left: 53%; top: 5.5%; width: 39em; margin-left: -19.5em; color: #2a2030; display: none; filter: drop-shadow(0 .5em 1.6em #000a); }
.ticket.slip { left: auto; right: 2.4em; top: 17em; margin: 0; width: 27em; font-size: .62em; } .ticket.slip .stub { display: none; } .ticket.slip .paper { min-height: 0; } .ticket.slip .stamp { width: 4em; height: 4em; font-size: 1em; bottom: .6em; } .ticket.slip h1 { font-size: 2.6em; }
.whois { display: none; text-align: left; background: ${C.ink}e0; border-left: .3em solid; padding: .4em 1.1em .5em .8em; } .whois.on { display: block; animation: slideR .3s cubic-bezier(.2,.8,.2,1); } .whois b { display: block; font-size: 1.6em; line-height: 1.1; } .whois small { font-size: 1.05em; color: ${C.dim}; font-weight: 600; }
.dial { position: absolute; right: 1.6em; bottom: 20em; width: 19em; display: none; background: ${C.ink}e0; padding: .5em 0 .45em; } .dial.on { display: block; } .dial div { padding: .18em 1em .2em .8em; border-left: .25em solid transparent; color: ${C.dim}; display: flex; justify-content: space-between; align-items: baseline; gap: .8em; white-space: nowrap; } .dial div small { font-size: .85em; overflow: hidden; text-overflow: ellipsis; } .dial div.sel { color: ${C.cream}; border-color: ${C.lamp}; background: #ffffff14; } .dial.full { width: 25em; bottom: 13em; } .dial p { margin: .4em 1em 0; font-size: .9em; color: ${C.dim}; }
.plaque { width: 30em; text-align: left; display: none; background: #efe3c8; color: #2a2030; padding: .9em 1.3em 1em; border-top: .3em solid #a8792f; } .plaque.on { display: block; } .plaque b { font-size: 1.4em; } .plaque p { margin: .3em 0 0; font-size: 1.12em; line-height: 1.35; font-weight: 500; }
.hud.indoors .mini, .hud.indoors .where, .hud.indoors .mapbox::after, .hud.indoors .place.road { visibility: hidden; } .hud.indoors .mapbox { box-shadow: none; }
.people { font-size: .84em; display: grid; grid-template-columns: 1fr 1fr; gap: .8em 2em; } .people div { border-left: .3em solid; padding: .1em 0 .2em .9em; } .people b { font-size: 1.35em; } .people small { display: block; font-size: 1em; color: ${C.lamp}; font-weight: 600; } .people p { margin: .25em 0 0; font-size: 1.05em; line-height: 1.32; color: #f7ecd6cc; } .people .no { opacity: .7; }
.band { display: grid; grid-template-columns: 1fr 1fr; gap: .5em 1em; } .band button { text-align: left; } .band small { display: block; font-weight: 500; opacity: .8; }
.ticket.on { display: block; animation: ticketIn .6s cubic-bezier(.16,.9,.25,1) both; } .ticket.out { animation: ticketOut .4s ease-in forwards; } .ticket.slip.on { animation: fadeIn .4s; } .ticket.slip.out { opacity: 0; animation: none; transition: opacity .3s; }
.ticket .paper { display: flex; background: radial-gradient(circle at 0 50%, transparent .42em, #f6ead0 .45em) 0 0/ 51% 1.5em repeat-y, radial-gradient(circle at 100% 50%, transparent .42em, #f6ead0 .45em) 100% 0/ 51% 1.5em repeat-y; min-height: 13.5em; }
.ticket .stub { width: 5.6em; border-right: .16em dashed #b89f78; display: grid; place-content: center; writing-mode: vertical-rl; transform: rotate(180deg); font-weight: 700; font-size: 1.05em; color: #8b3a34; text-align: center; }
.ticket .body { flex: 1; padding: 1.3em 1.8em 1.2em 1.6em; position: relative; }
.ticket h1 { margin: 0; font-size: 3.7em; line-height: .95; font-weight: 700; letter-spacing: -.02em; color: #8b2f2a; } .ticket h3 { margin: .3em 0 .7em; font-size: 1.45em; font-weight: 600; }
.ticket table { border-collapse: collapse; font-size: 1.25em; font-weight: 600; } .ticket td { padding: .08em 1.6em .08em 0; } .ticket td + td { text-align: right; font-weight: 700; }
.ticket .stamp { position: absolute; right: 1.5em; bottom: 1.1em; width: 5.3em; height: 5.3em; border: .3em double #2f7d5b; border-radius: 50%; color: #2f7d5b; display: grid; place-content: center; font-size: 1.15em; font-weight: 700; transform: rotate(-14deg); animation: stamp .35s .55s both; }
.ticket.bad h1 { color: #41364c; } .ticket.bad .stamp { color: #b9322b; border-color: #b9322b; } .ticket.bad .stub { color: #41364c; }

/* --- wasted / nabbed --- */
.fade { position: absolute; inset: 0; background: #0a070e; opacity: 0; pointer-events: none; }
.down { position: absolute; inset: 0; display: none; pointer-events: none; } .down.on { display: block; animation: fadeIn .5s; }
.down .wash { position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 45%, transparent 35%, #0a070ed9 105%), linear-gradient(#0a070e00 55%, #0a070ecc); backdrop-filter: saturate(.12) brightness(.62) contrast(1.05); animation: drain 1.6s ease-out both; }
.down.wasted .wash { background-color: #5a0d1230; } .down.busted .wash { background-color: #10275c40; }
.down .txt { position: absolute; left: 8%; bottom: 15%; } .down h1 { margin: 0; font-size: 8.4em; line-height: .86; letter-spacing: -.03em; font-weight: 700; animation: slideR .7s 1.1s cubic-bezier(.16,.9,.25,1) both; }
.down p { font-size: 1.7em; margin: .7em 0 0; font-weight: 500; color: ${C.cream}; animation: fadeIn .6s 1.7s both; } .down.wasted h1 { color: #ff8274; } .down.busted h1 { color: #9cc0ff; }

/* --- menus --- */
.menu { position: absolute; inset: 0; display: none; pointer-events: auto; } .menu.on { display: block; }
.menu .bg { position: absolute; inset: 0; background: linear-gradient(90deg, #120d19fa 0, #120d19f2 44%, #120d1980 78%, #120d1940); }
.menu.full .bg { background: #120d19; }
.menu nav { position: absolute; left: 5.5%; top: 13%; width: 18em; display: flex; flex-direction: column; }
.brand { font-size: 3em; font-weight: 700; line-height: .86; letter-spacing: -.02em; margin: 0 0 1.05em; color: ${C.lamp}; } .brand span { color: ${C.cream}; display: block; }
.menu button { all: unset; cursor: pointer; font-size: 1.5em; font-weight: 600; padding: .32em .8em .36em .7em; border-left: .2em solid transparent; color: ${C.cream}; }
.menu nav button.sel { background: ${C.lamp}; color: ${C.ink}; border-color: ${C.hibiscus}; }
.menu button:focus-visible { outline: .14em solid ${C.sea}; }
.pane { position: absolute; left: calc(5.5% + 21em); top: 13%; right: 5%; bottom: 8%; overflow: auto; scrollbar-width: thin; }
.pane h2 { margin: 0 0 .7em; font-size: 2.2em; font-weight: 700; letter-spacing: -.01em; }
.nowdo { margin: 0 0 .8em; font-size: 1.35em; font-weight: 600; border-left: .22em solid ${C.lamp}; padding-left: .7em; } .nowdo small { display: block; font-size: .75em; color: ${C.lamp}; }
.cols.two { display: grid; grid-template-columns: 1fr 1fr; gap: 0 2.500em; } .mrow { display: flex; align-items: center; justify-content: space-between; gap: .8em; padding: .16em 0; border-bottom: 1px solid #ffffff17; } .mrow b { display: block; font-size: 1.2em; font-weight: 600; } .mrow small { font-size: 1.02em; color: ${C.dim}; } .mrow.done b { color: ${C.leaf}; } .mrow.locked b { color: ${C.dim}; } .mrow .opt { flex: none; font-size: 1em; padding: .3em .6em; margin: 0; }
.pane table { border-collapse: collapse; font-size: 1.22em; } .pane td { padding: .32em 2.2em .32em 0; border-bottom: 1px solid #ffffff17; } .pane td + td { font-weight: 600; } .pane kbd { font-size: .92em; }
.cols { display: flex; gap: 1.5em 3em; flex-wrap: wrap; }
.cols.keymap { display: grid; grid-template-columns: repeat(auto-fit, minmax(20em, 1fr)); gap: .9em 2em; } .keymap p { margin: 0 0 .2em; } .pane .keymap table { width: 100%; font-size: 1.12em; } .pane .keymap td { padding: .2em .8em .2em 0; } .pane .keymap td:first-child { width: 46%; } .pane kbd { white-space: nowrap; }
.set { display: flex; align-items: center; gap: 1.2em; font-size: 1.25em; margin: .75em 0; } .set label { width: 9em; } .set input { width: 15em; accent-color: ${C.lamp}; } .set .opt { font-size: 1em; padding: .3em .9em; background: #ffffff14; border: 0; } .set .opt.sel { background: ${C.lamp}; color: ${C.ink}; }
.note { color: ${C.dim}; font-size: 1.1em; max-width: 34em; }
.url { font-family: ui-monospace, Consolas, monospace; font-size: 1.05em; background: #ffffff12; padding: .7em 1em; user-select: text; word-break: break-all; max-width: 40em; }
.fullmap { position: absolute; inset: 0; width: 100%; height: 100%; cursor: crosshair; display: block; }
.menu.full .bg { background: #1b2831; }
.legend { position: absolute; right: 1.6em; top: 1.6em; width: 14.500em; padding: .9em 1.1em .85em; background: #17191ce6; border: 1px solid #ffffff1c; border-radius: .5em; max-height: calc(100% - 3.200em); overflow: hidden; }
.legend h2 { margin: 0 0 .55em; font-size: 1.15em; font-weight: 600; color: #ebe8e1; } .legend div { display: flex; align-items: center; gap: .65em; font-size: 1em; line-height: 1.6; color: #c9cac7; } .legend img { width: 1.45em; height: 1.45em; }
.keys { position: absolute; left: 1.6em; bottom: 1.4em; font-size: 1em; color: #c9cac7; background: #17191ce6; border: 1px solid #ffffff1c; border-radius: .5em; padding: .45em .8em .45em .5em; } .menu.full kbd { background: #ffffff17; color: #ebe8e1; border: 0; border-radius: .25em; font-weight: 500; padding: .1em .5em; margin: 0 .45em 0 1.300em; } .menu.full .keys kbd:first-child { margin-left: 0; }
.shop { position: absolute; left: 7%; top: 14%; width: 40em; background: ${C.ink}f5; padding: 0 0 1.2em; clip-path: ${step('.5em', '.25em')}; }
.shop header { padding: 1.2em 1.7em 1em; color: ${C.ink}; } .shop header h2 { margin: 0; font-size: 2.35em; font-weight: 700; line-height: 1; letter-spacing: -.01em; } .shop header p { margin: .35em 0 0; font-size: 1.15em; font-weight: 600; }
.shop ul { list-style: none; margin: .7em 0 0; padding: 0 .8em; } .shop li { display: grid; grid-template-columns: 2em 1fr auto; gap: .9em; align-items: center; padding: .55em .9em; cursor: pointer; } .shop li.sel { background: #ffffff1c; box-shadow: inset .25em 0 ${C.lamp}; } .shop li.no { opacity: .5; }
.shop li b { font-size: 1.3em; font-weight: 600; display: block; } .shop li small { font-size: 1.02em; color: ${C.dim}; } .shop li .p { font-size: 1.45em; font-weight: 700; } .shop li kbd { font-size: 1.05em; }
.shop footer { display: flex; justify-content: space-between; padding: .9em 1.8em 0; font-size: 1.15em; color: ${C.dim}; } .shop footer b { color: ${C.cream}; font-size: 1.15em; }

/* --- title --- */
.title .sky { position: absolute; inset: 0; background: linear-gradient(#120d19e0, #2a1530a8 45%, #120d19f5); }
.title .rays { position: absolute; left: -10%; right: -10%; top: -10%; height: 75%; opacity: .2; background: repeating-conic-gradient(from -90deg at 50% 100%, ${C.lamp} 0 4deg, transparent 4deg 9deg); -webkit-mask: radial-gradient(ellipse at 50% 100%, #000 8%, transparent 68%); mask: radial-gradient(ellipse at 50% 100%, #000 8%, transparent 68%); }
.title .strand { position: absolute; left: 0; right: 0; top: 0; width: 100%; height: 100%; }
.title .c { position: absolute; left: 4%; right: 4%; top: 8%; bottom: 14%; text-align: center; display: flex; flex-direction: column; justify-content: center; }
.title h1 { margin: 0; white-space: nowrap; font-size: 9.6em; line-height: .84; letter-spacing: -.035em; font-weight: 700; color: ${C.cream}; } .title h1 span { color: ${C.lamp}; }
.title .tag { font-size: 1.5em; margin: 1.1em 0 2.2em; } .title .go { display: flex; flex-wrap: wrap; justify-content: center; gap: 1em; } .title button { background: #ffffff14; border: 0; padding: .5em 1.5em .56em; } .title button.sel { background: ${C.lamp}; color: ${C.ink}; }
.title .foot { position: absolute; left: 0; right: 0; bottom: 4%; padding: 0 6%; text-align: center; font-size: 1.12em; color: ${C.dim}; }

@keyframes slideR { from { transform: translateX(-2em); opacity: 0; } }
@keyframes drain { 0% { background-color: #c0101099; backdrop-filter: saturate(1.4) brightness(.8) contrast(1.05); } 25% { background-color: #5a0d1250; } }
@keyframes fadeIn { from { opacity: 0; } }
@keyframes rise { 0% { opacity: 0; transform: translateY(.5em); } 12%, 70% { opacity: 1; transform: none; } 100% { opacity: 0; transform: translateY(-.3em); } }
@keyframes beaconA { 0% { color: ${C.hibiscus}; } 50% { color: #4d8dff; } }
@keyframes beaconB { 0% { color: #4d8dff; } 50% { color: ${C.hibiscus}; } }
@keyframes punch { 0% { opacity: 0; transform: scale(1.7); } 20%, 60% { opacity: 1; transform: scale(1); } 100% { opacity: 0; transform: scale(.92); } }
@keyframes ticketIn { from { transform: translate(0, 1.5em) rotate(1deg); opacity: 0; } to { transform: rotate(-1.6deg); } }
@keyframes ticketOut { from { transform: rotate(-1.6deg); } to { transform: translate(0, 1.5em) rotate(-1.6deg); opacity: 0; } }
@keyframes stamp { from { opacity: 0; transform: rotate(-14deg) scale(2.2); } to { opacity: .92; transform: rotate(-14deg) scale(1); } }
@media (max-width: 860px), (max-aspect-ratio: 8/5) {
  .ticket { font-size: .72em; left: 57%; } .ticket.slip { font-size: .5em; }
  .tl { width: 21em; } .job { padding-right: 1.5em; }
  .br { gap: .3em; font-size: .85em; }
  .bl .place { max-width: 21em; } .place h2 { font-size: 1.8em; }
  .bc { left: 50%; width: calc(100vw - 38em); max-width: none; bottom: 1.5em; }
  .menu nav { left: 4%; top: 9%; width: 15em; } .pane { left: calc(4% + 17em); top: 9%; right: 3%; bottom: 5%; }
  .menu nav button { font-size: 1.35em; } .brand { font-size: 2.6em; margin-bottom: .7em; }
  .set label { width: 8em; } .set input { width: 11em; } .shop { left: 3%; top: 5%; } .down h1 { font-size: 6.6em; }
}
@media (max-height: 420px) and (min-aspect-ratio: 8/5) { .bc { left: 50%; width: 27em; } .place h2 { font-size: 1.5em; } .place h2 + p { display: none; } .plate { font-size: 1em; } }
@media (max-height: 420px) { .pane { top: 5%; bottom: 3%; } .pane h2 { margin-bottom: .35em; } .pane .keymap table { font-size: 1.02em; } .cols.keymap { gap: .5em 1.5em; } }
@media (prefers-reduced-motion: reduce) { #ui *, #ui *::before { animation-duration: .01s !important; transition: none !important; } }
.say { text-align: left; display: none; min-width: 13em; background: ${C.ink}d6; padding: .5em .7em .6em; font-size: 1.12em; } .say.on { display: block; } .say.wait { opacity: .55; }
.say h4 { margin: 0 0 .35em; font-size: 1em; color: ${C.lamp}; font-weight: 700; } .say div { padding: .22em .4em; font-weight: 600; } .say div.at { background: ${C.lamp}33; } .say kbd { margin-right: .6em; }
`;
