// Aspetto della pagina: tavola in alto, il resto sotto; in orizzontale la tavola sta a sinistra.
export const STILE = `<style>
.foglio.xq-f{padding-block:8px 0}.xq{flex:1 0 auto;display:grid;grid-template:auto auto 1fr/100%;gap:7px;max-width:600px}
.xq-su,.xq-giu{display:flex;flex-direction:column;gap:7px;min-width:0}.xq-su{padding-right:52px}.xq-su.lungo{padding-right:0}.xq-b{display:grid;place-items:center;margin-inline:-10px;position:relative}
.coturno{--st:18px}
.xq-q{width:min(100%,calc((100dvh - var(--basso,0px) - var(--sot,252px) - var(--st,0px)) * var(--fo)));aspect-ratio:var(--fo);position:relative;border-radius:5px;overflow:hidden;box-shadow:0 0 0 1px #2a1608,0 8px 20px #000a}
.xq-t{display:block;width:100%;height:100%;touch-action:none}
.xq-p{display:flex;align-items:center;gap:10px;min-height:46px}.xq-p .vs{border:2px solid transparent;border-radius:50%;flex:none}.xq-p.tocca .vs{box-shadow:0 0 0 3px var(--yel)}.xq-n{flex:1;min-width:0;line-height:1.2}.xq-n b{display:block;font-size:18px}.xq-n span{display:block;font-size:15px;color:var(--dim);line-height:17px}
.xq-n+.xq-pr{display:grid;gap:1px;flex:none}.xq .xq-pr span{display:flex;justify-content:flex-end;min-height:21px}.xq-pr img+img{margin-left:-12px}
.xq-m{min-height:46px;font-size:17px;line-height:1.35;margin:0}.xq-m.al{color:var(--yel);font-weight:700}
.xq .fondo{padding:4px 0 12px;display:flex;flex-direction:column;gap:7px}.xq .fondo .tb{min-height:48px;padding:6px 8px}.xq-r{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:7px}
.xq-sc{position:absolute;inset:0;background:#0a1c1dcc;display:grid;place-items:center;z-index:3}.xq-sc>div{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:14px;width:min(320px,92%)}.xq-sc .tb{display:grid;justify-items:center;gap:6px;text-align:center;padding:12px 6px}
.xq-l{display:grid;gap:7px}.xq-l .tb{display:flex;align-items:center;gap:11px;min-height:56px;padding:6px 12px 6px 8px}.xq-l .tb>span{flex:1;min-width:0}.xq-l .ok{color:var(--mint);flex:none;font-size:22px;width:22px;text-align:center}
.xq-f>p,.xq-f>h3{width:100%;max-width:560px;margin-inline:auto}.xq-f .z0{margin-block:0}.xq-reg .z0{margin:0}
.xq-h{display:flex;align-items:center;gap:12px;padding-right:52px;min-height:44px}.xq-h h2{margin:0;font-size:30px;line-height:1}
.xq-c{display:grid;grid-template-columns:repeat(auto-fill,minmax(158px,1fr));gap:8px}.xq-c .tb small{font-size:14px;line-height:1.25}
.xq-o{display:grid;gap:7px}.xq-o .tb{min-height:48px}.xq-g{height:44px;width:100%;display:block;background:var(--up);border-radius:6px}
.xq-reg{display:grid;gap:10px}.xq-reg>div{display:flex;gap:12px;align-items:flex-start;line-height:1.38}.xq-reg img{margin-top:2px}.xq-reg a{color:var(--sky)}
.xq-man{display:grid;grid-template-columns:repeat(7,1fr);gap:4px}.xq-man button,.xq-man span.v{position:relative;display:grid;place-items:center;min-height:48px;border-radius:8px;background:#6b431d;box-shadow:inset 0 2px 5px #0006,0 1px 0 #ffffff1c;padding:0}.xq-man .n{position:absolute;right:3px;bottom:1px;font:800 17px/1 Display,sans-serif;color:#fff;text-shadow:0 0 3px #000,0 1px 2px #000}.xq-man .on{outline:3px solid var(--yel);outline-offset:-2px}.xq-man.tu{box-shadow:0 0 0 3px var(--yel);border-radius:9px}.xq-man .z{opacity:.32}
.xq-ma{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:0 3px;max-width:190px}.xq-ma>span{display:flex;align-items:center}.xq-ma b{font-size:15px;line-height:1;margin-left:-2px;display:inline}
@media (orientation:portrait) and (max-height:748px){.xq-m{min-height:44px;font-size:16px;line-height:1.3}.xq .fondo{padding-bottom:8px}}
@media (orientation:landscape) and (max-height:560px){.foglio.xq-f{padding-inline:12px}.xq{max-width:none;grid-template:auto 1fr/auto minmax(0,1fr);gap:5px 18px}.xq-b{grid-area:1/1/3/2;place-items:start;margin:0}.xq-q{width:calc((100dvh - var(--basso,0px) - 18px - var(--st,0px)) * var(--fo))}.xq-su{grid-area:1/2}.xq-giu{grid-area:2/2}.xq .fondo .tb{min-height:44px}.xq-l{grid-template-columns:1fr 1fr}}
</style>`;
