export const STILE = `<style>
.foglio.mlf{padding:0;background:#2c1d1a;overflow:hidden;--ml-o:#ff8d5c;color:#f6ecd4}
.foglio.mlf>*{max-width:none;margin:0!important}
.ml{position:absolute;inset:0;display:grid;grid-template:44px minmax(0,1fr) 206px / minmax(0,1fr);background:linear-gradient(#3b2723,#2a1a16)}
.ml-su{display:flex;align-items:center;gap:8px;padding:0 62px 0 10px;min-width:0}
.ml-su b{font:800 21px/1 Display,sans-serif;white-space:nowrap}
.ml-pti{display:grid;grid-template-columns:repeat(12,1fr);gap:3px;flex:1;max-width:230px}
.ml-pti i{height:12px;border-radius:4px;background:#573c33}.ml-pti i.si{background:#5fc79a}.ml-pti i.no{background:#e2694c}.ml-pti i.pa{background:#a08c70}.ml-pti i.on{outline:2px solid #ffd257;outline-offset:1px}
.ml-c{position:relative;margin:0 6px;border-radius:8px;overflow:hidden;box-shadow:0 3px 0 #1c110e;background:#f6ecd4;min-height:0;touch-action:none}
.ml-c>canvas{display:block;touch-action:none}
.ml-giu{display:grid;grid-template-rows:42px 42px 50px 54px;gap:2px;padding:4px 6px 6px;min-width:0}
.ml-r{display:flex;gap:6px;min-width:0;align-items:stretch}
.ml-r>*{flex:1 1 0;min-width:0}
.ml-voce{font-size:15px;line-height:1.24;font-weight:600;display:flex;align-items:center;padding:0 4px;overflow:hidden}
.ml-voce em{font-style:normal;color:#ffd257}
.ml button{touch-action:manipulation}
.ml-b{border-radius:10px;background:#573c33;color:#f6ecd4;display:flex;align-items:center;justify-content:center;gap:7px;font-weight:700;font-size:16px;line-height:1.1;padding:2px 6px;min-height:0;box-shadow:inset 0 -3px 0 rgba(0,0,0,.25)}
.ml-b svg{width:28px;height:28px;flex:none}.ml-b:active{transform:scale(.97)}
.ml-b.on{background:#f6ecd4;color:#2c5aa0;box-shadow:none}
.ml-b.y{background:#ff8d5c;color:#2a1410;font:800 21px/1 Display,sans-serif;text-transform:uppercase}
.ml-b.dsu.on{background:#cfe8d6;color:#1f7a45}.ml-b.dgiu.on{background:#f3cfc4;color:#a3301d}
.ml-b:disabled{opacity:.36}.ml-b.nn{visibility:hidden}
.ml-b.col{flex-direction:column;gap:1px;font-size:14px}.ml-b.col svg{width:24px;height:24px}
.ml-rig{position:relative;flex:1 1 0}.ml-rig canvas{position:absolute;inset:3px 0;width:100%;height:calc(100% - 6px);border-radius:8px;touch-action:none}
.ml-z{flex:0 0 46px!important}
.ml-ris{flex-direction:column;gap:1px;font-size:15px;padding:0}.ml-ris span{display:flex;align-items:flex-end;height:14px}.ml-ris span i{width:18px;height:5px;margin-top:-1px;border-radius:50%/3px;background:#ffd257;border-bottom:1.5px solid #a8791c;display:block}
.ml-ris span{flex-direction:column-reverse;align-items:center;justify-content:flex-start;height:22px}
.ml-ris.on{color:#2a1410;background:#ffd98a}.ml-ris.on span i{background:#c98a1c;border-color:#7a5210}
.ml-giu.corre{grid-template-rows:28px 106px 54px}
.ml-corsie{display:grid;grid-template-rows:repeat(4,1fr);gap:1px;background:#33211c;border-radius:8px;padding:2px 6px}
.ml-co{display:grid;grid-template-columns:84px 1fr 56px;align-items:center;gap:6px;font-size:14px;font-weight:700;white-space:nowrap}
.ml-co u{text-decoration:none;overflow:hidden;text-overflow:ellipsis}
.ml-co>span{position:relative;height:6px;border-radius:3px;background:linear-gradient(90deg,#b5462f 0 40%,#6b5a4c 40% 41%,#2f7d6b 41%)}
.ml-co>span i{position:absolute;top:50%;width:24px;height:24px;margin:-12px;border-radius:50%;border:2px solid;background:#2c1d1a;transition:left .12s linear}.ml-co>span i svg{display:block;width:100%;height:100%}
.ml-co>b{text-align:right;font-variant-numeric:tabular-nums}
.ml-sch{position:absolute;inset:0;background:rgba(28,16,13,.72);display:flex;align-items:flex-end;justify-content:center;z-index:3;padding:6px}
.ml-es{background:#f6ecd4;color:#33231d;border-radius:14px;padding:12px 14px 4px;width:100%;max-width:560px;max-height:100%;overflow-y:auto;display:grid;gap:9px;animation:mlsu .35s ease-out}
@keyframes mlsu{from{transform:translateY(40px);opacity:0}}
.ml-es h3{font:800 24px/1.05 Display,sans-serif;text-transform:none;margin:0}.ml-es p{margin:0;font-size:16px;line-height:1.35}.ml-es small{font-size:14px;color:#7a6648;font-weight:600;display:block}
.ml-t{display:grid;grid-template-columns:54px 1fr;gap:10px;align-items:center}.ml-t>svg{width:54px;height:54px}
.ml-e2{display:grid;grid-template-columns:84px 1fr;gap:10px;align-items:center}.ml-e2>svg{width:84px}
.ml-e2 b.g{font:800 30px/1 Display,sans-serif}
.ml-5{display:grid;grid-template-columns:repeat(5,1fr);gap:4px}.ml-5 button{background:#e6d6b0;border-radius:8px;min-height:46px;padding:3px 0;font-size:14px;font-weight:700;color:#33231d;text-align:center;line-height:1.1;letter-spacing:-.2px}.ml-5 button i{display:block;height:7px;margin:0 7px 4px;border-radius:4px;background:#c5b088;overflow:hidden}.ml-5 button i::after{content:"";display:block;height:100%;width:var(--q);background:#2f7d6b}
.ml-es .ml-pers{align-self:start}.ml-pers{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;text-align:center;font-size:14px;font-weight:700}.ml-pers>*{display:flex;flex-direction:column;align-items:center;justify-content:flex-start;line-height:1.2!important}.ml-pers button{color:inherit;background:none;padding:0;font-size:14px;font-weight:700;min-height:62px;line-height:1.15}.ml-pers svg{width:38px;height:38px;display:block;margin:0 auto 2px;border-radius:50%;box-shadow:0 0 0 2.5px var(--c)}
.ml-es .segue{color:#7a6648;min-height:44px;padding-bottom:14px}.ml-es .segue.sta{color:#33231d}
.ml-p{position:absolute;inset:0;overflow-y:auto;display:flex;flex-direction:column;gap:12px;padding:12px max(12px,calc(50% - 290px)) 18px}
.ml-p h2{font:800 30px/1 Display,sans-serif;padding-right:60px;margin:4px 0 0}.ml-p p{font-size:16px;line-height:1.4;margin:0}.ml-p .d{color:#d3bd99}
.ml-p>*{flex:none}.ml-p>.ml-lez{flex:1 0 auto;height:auto;min-height:100%}.ml-casa{padding-top:0}.ml-stanza{display:block;width:calc(100% + 24px);margin:0 -12px;flex:1 1 0;min-height:150px;max-height:46%}
.ml-grande{min-height:64px;border-radius:14px;background:#ff8d5c;color:#2a1410;font:800 26px/1 Display,sans-serif;text-transform:uppercase;text-align:center;box-shadow:inset 0 -4px 0 rgba(0,0,0,.2);flex:none}
.ml-3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;flex:none}.ml-3 .ml-b{min-height:60px}
.ml-ob{display:grid;gap:6px;background:#442e27;border-radius:12px;padding:10px 12px;font-size:16px;font-weight:600;flex:none}.ml-ob div{display:grid;grid-template-columns:26px 1fr;gap:8px;align-items:center;line-height:1.25}.ml-ob svg{width:24px;height:24px;color:#8a7264}.ml-ob .si svg{color:#5fc79a}.ml-ob .no svg{color:#e2694c}
.ml-l{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}.ml-l button{background:#442e27;border-radius:12px;padding:8px;text-align:left;font-weight:700;font-size:16px;color:#f6ecd4;line-height:1.15;display:grid;gap:6px;align-content:start}.ml-l button svg{width:100%;border-radius:6px;display:block}.ml-l button.si{box-shadow:inset 0 0 0 2px #5fc79a}
.ml-dr{display:grid;grid-template-columns:72px 1fr;gap:10px;background:#442e27;border-radius:12px;padding:8px 10px;align-items:center}.ml-dr>svg{width:72px}.ml-dr b{font-size:17px}.ml-dr p{font-size:15px;line-height:1.3}
.ml-bar{position:relative;height:16px;border-radius:8px;background:#2c1d1a;margin:5px 0;overflow:hidden}.ml-bar i{position:absolute;top:0;bottom:0}.ml-bar u{position:absolute;top:0;bottom:0;width:2px;left:50%;background:#f6ecd4}
.ml-av{height:10px;border-radius:5px;background:#2c1d1a;overflow:hidden}.ml-av i{display:block;height:100%;background:#ffd257}
.ml-lez{display:grid;grid-template-rows:auto minmax(190px,1fr) auto;gap:8px;height:100%}.ml-lez .ml-c{margin:0}
.ml-stat{display:grid;gap:4px;font-size:15px;font-weight:700}.ml-stat span{display:block;height:20px;border-radius:6px;background:#2c1d1a;position:relative;overflow:hidden}.ml-stat span i{position:absolute;inset:0 auto 0 0;border-radius:6px}.ml-stat span em{position:absolute;top:0;bottom:0;background:rgba(255,255,255,.4)}
.ml-sg{display:grid;grid-template-columns:repeat(5,1fr);gap:6px}.ml-sg .ml-b{min-height:52px;font-size:18px}
.ml-ind{flex:none;align-self:start;min-height:48px;padding:8px 16px}
.ml-sel{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.ml-sel .ml-b{min-height:48px;font-size:15px}
@media (orientation:landscape) and (max-height:520px){.ml{grid-template:44px minmax(0,1fr) / minmax(0,1fr) 276px}.ml-giu>.ml-r{gap:4px}.ml-c{grid-row:1/3;margin:6px 0 6px 6px}.ml-su{padding-left:8px;gap:6px}.ml-su b{font-size:18px}.ml-pti{gap:2px}.ml-giu{align-content:end;grid-template-rows:minmax(42px,1fr) 64px 56px 60px;gap:6px}.ml-giu.corre{grid-template-rows:minmax(28px,60px) minmax(106px,1fr) 60px}.ml-giu .ml-voce{font-size:16px}.ml-b.dsu,.ml-b.dgiu{gap:2px}.ml-b.dsu svg,.ml-b.dgiu svg{width:22px}.ml-sch{align-items:center}.ml-es{max-width:640px;grid-template-columns:1fr 1fr;column-gap:16px}.ml-es>.segue{grid-column:1/3}.ml-es>.lar{grid-column:1/3}.ml-es>.ml-e2{grid-row:span 2}.ml-es>.ml-pers{grid-column:2}
.ml-casa{display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:min-content;align-content:safe center;gap:8px 18px;padding:10px 64px 10px 16px;overflow:auto}.ml-casa h2{margin:0}.ml-casa .ml-ob{gap:3px;padding:7px 12px;font-size:15px}.ml-casa .ml-grande{min-height:56px}.ml-casa .ml-3 .ml-b{min-height:50px}.ml-p:has(>.ml-lez){padding:8px 10px}.ml-lez{padding-right:0!important;column-gap:12px!important}.ml-casa .ml-stanza{grid-row:1/9;height:min(330px,calc(var(--pieno,100dvh) - 24px));max-height:none;width:100%;margin:0;border-radius:14px}.ml-lez{grid-template:auto 1fr/1.2fr 1fr;padding-right:60px}.ml-lez .ml-c{grid-row:1/3;grid-column:1;min-height:0}.ml-lez>.tx,.ml-lez>.bs{grid-column:2}}
</style>`;
