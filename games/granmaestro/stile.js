export const CSS = `
.gm-f{--ink:#2e221a;--dim:#5f4d3b;--cera:#8e2c22;--salice:#4a5a3c;--legge:#3a4f63;--oro:#7a5516;--carta:#e9ddc2;background:#d9caa8!important;color:var(--ink);padding:0!important;font-family:'Noto Serif',Georgia,'Times New Roman',serif;font-size:16px;gap:0!important}
.gm-f>*{max-width:none!important;margin:0!important}
.gm-f h2,.gm-f h3{font-family:inherit!important;text-transform:none!important;font-weight:700;letter-spacing:0;line-height:1.15;margin:0}.gm-f h2{font-size:24px!important}.gm-f h3{font-size:17px!important}
.gm-f p{margin:0;line-height:1.42}
.gm{position:relative;min-height:100%;box-sizing:border-box;background:radial-gradient(120% 90% at 40% 30%,#eee3ca,#e2d4b5 60%,#cdbb94)}
.gm button{font-family:inherit;color:var(--ink);touch-action:manipulation}
.gm-desk{height:100%;display:grid;grid-template:46px auto minmax(0,1fr) 62px/100%;overflow:hidden}
.gm-su{display:flex;align-items:center;gap:8px;padding:0 60px 0 8px;border-bottom:1.5px solid #2e221a55;font-size:16px}
.gm-su b.a{font-size:23px;letter-spacing:.5px;margin-right:auto;white-space:nowrap}.gm-su .x{min-width:44px;justify-content:center;display:flex;align-items:center;gap:3px;min-height:44px;background:none;border:0;padding:0 2px;font-size:17px;font-weight:700}
.gm-map{position:relative;width:100%;aspect-ratio:6/5;max-height:calc(var(--pieno,100dvh)*.52);margin:0 auto;overflow:hidden;border-bottom:1.5px solid #2e221a55}
.gm-map>i.f{position:absolute;inset:0;background-size:100% 100%}
.gm-c{position:absolute;width:46px;height:46px;margin:-26px 0 0 -23px;background:none;border:0;padding:0;border-radius:50%}
.gm-c svg.p{position:absolute;left:3px;top:5px;width:40px;height:24px;overflow:visible}.gm-c em{position:absolute;left:50%;top:28px;transform:translateX(-50%);font:italic 700 14px/15px 'Noto Serif',Georgia,serif;white-space:nowrap;letter-spacing:-.4px;text-shadow:0 0 3px #e6d9bd,0 0 3px #e6d9bd,0 0 4px #e6d9bd,0 0 5px #e6d9bd}
.gm-c .o{position:absolute;right:-5px;top:-7px;min-width:20px;height:20px;border-radius:10px;font:700 14px/20px Georgia,serif;text-align:center;background:#e9ddc2;border:1.5px solid #2e221a;box-sizing:border-box;line-height:17px}.gm-c .o.m{background:#d8a13c}.gm-c .o.alto{background:#8e2c22;color:#fbeedd}
.gm-c .g{position:absolute;left:-3px;top:14px;display:flex;flex-direction:column;gap:1px}.gm-c .g u{width:7px;height:7px;border-radius:50%;background:#8e2c22;border:1px solid #2e221a;text-decoration:none}
.gm-c .s{position:absolute;right:-11px;top:11px;color:var(--salice);background:#e9ddc2;border-radius:50%;width:20px;height:20px;display:grid;place-items:center;border:1.3px solid var(--salice)}
.gm-c .t{position:absolute;left:50%;top:-6px;transform:translateX(-50%);display:flex;gap:1px}.gm-c .t u{width:6px;height:6px;transform:rotate(45deg);border:1px solid #2e221a;background:#e9ddc2;text-decoration:none}.gm-c .t u.v{background:#7a5516}
.gm-c.spenta svg.p{opacity:.55}.gm-c.qui::before{content:'';position:absolute;inset:-4px;border:2.5px dashed var(--cera);border-radius:50%;animation:gmb 1.6s ease-in-out infinite}
@keyframes gmb{50%{transform:scale(1.14);opacity:.45}}
.gm-c.scelta::after{content:'';position:absolute;inset:-3px;border:2.5px solid var(--cera);border-radius:50%}.gm-c.fuoco svg.p{filter:drop-shadow(0 -3px 3px #c2491d)}
.gm-via{position:absolute;z-index:4;pointer-events:none;color:var(--cera);background:#f4ead4;border:1.3px solid #2e221a;border-radius:3px;width:24px;height:18px;display:grid;place-items:center;margin:-9px 0 0 -12px}
.gm-foglietto{position:absolute;left:6px;right:6px;top:6px;z-index:3;background:#f6eedb;border:1.3px solid #2e221a88;box-shadow:2px 3px 0 #2e221a33;padding:7px 9px;font-size:15px;line-height:1.3;border-radius:0;text-align:left;display:flex;gap:6px;align-items:center;min-height:46px}.gm-foglietto span{flex:1}.gm-col{flex-direction:column;gap:3px!important}.gm-foglietto.basso{top:auto;bottom:6px}
.gm-cif{position:absolute;right:6px;bottom:6px;min-width:46px;min-height:46px;background:#f6eedb;border:1.5px solid var(--salice);box-shadow:2px 3px 0 #2e221a33;color:var(--salice)!important;font-weight:700;font-size:14px;display:flex;align-items:center;gap:5px;padding:4px 8px;z-index:3}
.gm-pir{position:relative;display:grid;grid-template-rows:minmax(48px,.85fr) repeat(3,minmax(56px,1fr));min-height:0;overflow:hidden;padding:0 4px}
.gm-pir>svg{position:absolute;inset:0;width:100%;height:100%;z-index:0}
.gm-r{position:relative;display:flex;justify-content:center;align-items:center;min-height:0}
.gm-r.apice{justify-content:space-between;padding:0 4px;gap:6px}
.gm-p{position:relative;flex:0 1 20%;max-width:86px;min-width:0;height:100%;max-height:92px;background:none;border:0;padding:0;display:flex;flex-direction:column;align-items:center;justify-content:center}
.gm-v{position:relative;display:block;width:var(--v,40px);height:var(--v,40px);border-radius:50%;background:#efe5cd;border:1.8px solid #2e221a;overflow:hidden;box-sizing:border-box;flex:none}
.gm-v img{position:absolute;width:132%;left:-16%;top:-12%;display:block}
.gm-p em{font:700 14px/16px 'Noto Serif',Georgia,serif;white-space:nowrap;letter-spacing:-.4px;text-shadow:0 0 2px #e6d9bd,0 0 3px #e6d9bd}
.gm-p .k{position:absolute;left:calc(50% + var(--v,40px)/2 + 1px);top:50%;transform:translateY(-68%);display:grid;grid-template-columns:7px 7px;gap:2px}.gm-p .k u{width:7px;height:7px;border-radius:50%;background:var(--cera);border:1px solid #2e221a;box-sizing:border-box}.gm-p .k u.h{background:linear-gradient(90deg,var(--cera) 50%,#e9ddc2 50%)}.gm-p .k u.n{visibility:hidden}
.gm-p .m{position:absolute;right:calc(50% + var(--v,40px)/2 - 7px);top:calc(50% - var(--v,40px)/2 - 9px);width:18px;height:18px;border-radius:50%;background:#e9ddc2;border:1.2px solid #2e221a;display:grid;place-items:center}
.gm-p.vuoto .gm-v{border-style:dashed;opacity:.42;background:none}.gm-p.lume .gm-v{box-shadow:0 0 0 3px var(--cera)}.gm-p.lume.qui .gm-v{animation:gmb 1.6s ease-in-out infinite}.gm-p.preso .gm-v::after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(90deg,#2e221a 0 3px,transparent 3px 10px)}
.gm-ma{display:flex;align-items:center;gap:7px;min-width:0;background:none;border:0;text-align:left;padding:0}.gm-ma span.n{display:block;font-weight:700;font-size:15px;line-height:1.15}.gm-ma small{display:block;font-size:14px;color:var(--dim);line-height:1.15}
.gm-six{display:flex;gap:0;background:none;border:0;min-height:46px;align-items:center;padding:0}
.gm-bar{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;padding:4px 6px 6px;border-top:1.5px solid #2e221a55;background:#d4c4a0;z-index:2}
.gm-b{position:relative;min-height:50px;background:#efe5cd;border:1.5px solid #2e221a;border-radius:4px;font-weight:700;font-size:15px;line-height:1.2;padding:7px 10px;text-align:left;display:flex;align-items:center;gap:8px;box-shadow:1px 2px 0 #2e221a44}
.gm-b:active{transform:translateY(1px)}.gm-b:disabled{opacity:.52;box-shadow:none;cursor:default}.gm-b small{display:block;font-weight:400;font-size:14px;color:var(--dim);margin-top:2px;line-height:1.3}.gm-b.w{background:var(--cera);color:#fbeedd!important;border-color:#4e130d}.gm-b.w small{color:#f3d9c4}.gm-b.on{outline:3px solid var(--cera);outline-offset:-1px}.gm-b.c{justify-content:center;text-align:center}
.gm-bar .gm-b{flex-direction:column;gap:1px;justify-content:center;padding:2px;min-width:0;font-size:14px;min-height:0;text-align:center}.gm-b .bad{position:absolute;right:-3px;top:-5px;min-width:20px;height:20px;border-radius:10px;background:var(--cera);color:#fbeedd;font:700 14px/20px Georgia,serif;text-align:center}
.gm-b.qui{animation:gmq 1.3s ease-in-out infinite}@keyframes gmq{50%{box-shadow:0 0 0 4px #8e2c2299}}
.gm-pag{padding:12px 14px 0;display:flex;flex-direction:column;gap:12px;max-width:640px!important;margin:0 auto!important;min-height:100%}
.gm-pag>*{flex:none}.gm-tit{display:flex;align-items:center;gap:10px;padding-right:56px;min-height:44px}
.gm-sotto{position:sticky;bottom:0;margin:auto -14px 0;padding:8px 14px 12px;background:linear-gradient(#d9caa800,#d9caa8 18%);display:grid;gap:8px;z-index:3}
.gm-ved{display:block;width:100%;aspect-ratio:640/290;border:1.5px solid #2e221a;background:#e9ddc2;box-sizing:border-box}
.gm-let{background:#f6eedb;border:1.2px solid #2e221a66;box-shadow:2px 4px 0 #2e221a33;padding:14px 14px 12px;position:relative}.gm-let p{font-size:16.5px;white-space:pre-line}.gm-let .f{text-align:right;font-style:italic;margin-top:8px}.gm-let .sa{font-style:italic;margin-bottom:6px;color:var(--dim)}
.gm-ov{display:block;background:#efe5cd;border:1.8px solid #2e221a;border-radius:50%/50%;overflow:hidden;position:relative;flex:none}.gm-ov img{display:block;width:100%}
.gm-ch{display:flex;flex-wrap:wrap;gap:3px 9px;margin-top:4px;font-weight:400;font-size:14px;color:var(--dim)}.gm-ch span{display:inline-flex;align-items:center;gap:3px;white-space:nowrap}.gm-ch .piu{color:#2f5a35}.gm-ch .meno{color:#8e2c22}.gm-b.w .gm-ch,.gm-b.w .gm-ch *{color:#fbeedd!important}
.gm-ind{display:grid;gap:5px;list-style:none;margin:0;padding:0}.gm-ind li{display:flex;gap:7px;font-size:15px;line-height:1.35}.gm-ind li.s{font-style:italic;color:#4f4031}.gm-ind li svg{margin-top:2px}
.gm-box{border:1.2px solid #2e221a66;background:#f1e7d0;padding:9px 11px}.gm-box.s{border-style:dashed;background:#eadec3}.gm-box h3{display:flex;align-items:center;gap:7px;margin-bottom:6px}
.gm-seg{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}.gm-seg .gm-b{flex-direction:column;text-align:center;padding:6px 2px;gap:3px;justify-content:flex-start;font-size:14px}.gm-seg .gm-b.ha{background:#e3c9a9;border-width:2.5px}
.gm-mini{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:flex-start}.gm-mini span.z{display:inline-flex;flex-direction:column;align-items:center;font-size:14px;line-height:1.1;gap:2px;min-width:44px}
.gm-g2{display:grid;grid-template-columns:1fr 1fr;gap:8px}.gm-riga{display:flex;gap:10px;align-items:center}
.gm-pers{width:100%;box-sizing:border-box}.gm-pers .gm-b{width:100%}
.gm-cif2{display:grid;grid-template-columns:repeat(6,1fr);gap:3px;max-width:270px;margin:0 auto;width:100%}.gm-cif2 span{aspect-ratio:1;display:grid;place-items:center;font:700 19px/1 Georgia,serif;background:#4a3a2d;color:#4a3a2d;border-radius:2px;transition:background .25s}.gm-cif2 span.ap{background:#f6eedb;color:#2e221a;box-shadow:inset 0 0 0 1.5px #2e221a}
.gm-txt{font:700 21px/1.750 Georgia,serif;letter-spacing:1.5px;background:#f6eedb;border:1.2px solid #2e221a66;padding:8px 10px;word-spacing:4px}.gm-txt i.s{overflow:hidden;font-style:normal;display:inline-grid;place-items:center;width:27px;height:32px;vertical-align:middle;border:0;border-bottom:2px solid #2e221a;background:#e3d3b0;padding:0;font:700 21px/1 Georgia,serif;margin:1px}.gm-txt i.s.on{background:#d8a13c}.gm-txt i.w{display:inline-block;white-space:nowrap;font-style:normal}
.gm-let8{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.gm-let8 .gm-b{justify-content:center;padding:0;font-size:20px;min-height:46px}
.gm-s6{grid-template-columns:repeat(6,1fr)!important}.gm-s6 .gm-b{height:64px}
.gm-rot{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.gm-rot .gm-b{flex-direction:column;gap:0;justify-content:center;font-size:27px;min-height:64px}
@media (max-height:748px){.gm-cif2{max-width:204px;gap:2px}}
@media (min-width:680px) and (max-height:520px){.gm-let8{grid-template-columns:repeat(8,1fr)}.gm-s6 .gm-b{height:46px;flex-direction:row}
.gm-desk{grid-template:44px minmax(0,1fr) 56px/calc((var(--utile,100dvh) - 44px)*1.2) minmax(0,1fr)}.gm-su{grid-area:1/1;padding-right:8px}.gm-map{grid-area:2/1/4/2;height:calc(var(--utile,100dvh) - 44px);max-height:none;aspect-ratio:auto;border-right:1.5px solid #2e221a55}.gm-pir{grid-area:1/2/3/3}.gm-pir .apice{padding-right:62px}.gm-bar{grid-area:3/2}
.gm-corso{grid-template:44px minmax(0,1fr) 62px/calc((var(--utile,100dvh) - 44px)*1.2) minmax(0,1fr)!important}.gm-corso .gm-dice{grid-area:1/2/3/3!important;padding-top:52px}.gm-corso .gm-sotto{grid-area:3/2!important}
.gm-pag{max-width:none!important}.gm-pag:has(>.gm-ved){padding-left:300px}.gm-pag>.gm-ved{position:absolute;left:14px;top:66px;width:270px}.gm-pag:has(>.gm-ved)>.gm-sotto{margin-left:0;padding-left:0}
.gm-pag:has(>.gm-cif2){padding-left:240px}.gm-pag>.gm-cif2{position:absolute;left:14px;top:70px;width:210px;max-width:none;margin:0}.gm-pag:has(>.gm-cif2)>.gm-sotto{margin-left:0;padding-left:0}.gm-sotto:not(:has(>:nth-child(3))){grid-auto-flow:column;grid-auto-columns:1fr}
}
.gm-corso{height:100%;display:grid;grid-template:46px auto minmax(0,1fr) auto/100%;overflow:hidden}.gm-dice{padding:10px 14px;overflow:auto;display:flex;flex-direction:column;gap:8px}.gm-corso .gm-sotto{margin:0;position:static}
@media (prefers-reduced-motion:reduce){.gm *{animation:none!important}}
`;
