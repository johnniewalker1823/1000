// L'aspetto delle pagine (menu, istruzioni, plancia). Prefisso fl-
export const CSS = `
.fl{background:linear-gradient(#0d1f24,#0a1518)}.fl .fondo{background:#0a1518}
.fl-q{border-radius:12px;overflow:hidden;background:#04080b}.fl-q canvas{display:block;width:100%}
.fl-sch small{color:var(--dim);font-size:15px}.fl-sch h3{font-size:28px;margin:3px 0}
.fl-dt{display:flex;gap:12px;align-items:flex-start}.fl-dt .vs{flex:none;margin:3px}.fl-dt p{font-size:16.5px}
.fl-ob{display:grid;gap:5px}.fl-ob p{display:flex;gap:9px;align-items:baseline;font-size:16px;flex-wrap:wrap}.fl-ob i{flex:none;width:11px;height:11px;border:2px solid #ffd24a;transform:rotate(45deg);margin:0 5px 0 4px;align-self:center}.fl-ob i.p{background:#ffd24a}.fl-ob p{flex-wrap:nowrap}
.fl-sp{width:20px;height:20px;flex:none;align-self:center}.fl-vu{width:20px;height:20px;flex:none;border:2px solid #6d8488;border-radius:50%}
.fl-ri{display:flex;gap:12px;align-items:center}
.fl-ma{display:block;width:100%;background:#0a2226;border:1px solid #2f5358;border-radius:12px}.fl-ma text{font:700 14px Body,sans-serif}
.fl-vl{align-items:center;gap:8px 16px!important}.fl-vl span{display:flex;align-items:center;gap:7px;font-weight:700}.fl-vl span.vs{display:inline-block}
.fl-con{background:#12292e;border-left:4px solid #59e0d6;border-radius:0 9px 9px 0;padding:9px 12px;font-size:16px}
.fl-st{display:grid;grid-template-columns:1fr 1fr;gap:6px 18px}.fl-st>span{display:flex;justify-content:space-between;align-items:center;font-weight:700}.fl-st i,.fl-en i{display:flex;gap:3px}.fl-st i b{width:13px;height:9px;border-radius:2px;background:#2a464b}.fl-st i b.si{background:#59e0d6}
.fl-nv .tb{padding:8px 9px;font-size:16px}.fl-nv .tb small{font-size:14px}
.fl-ch>b{align-self:center;min-width:82px}.fl-ch{display:flex;flex-wrap:wrap;gap:7px}.fl-ch .tb{min-height:44px;padding:8px 12px}
.fl-en{display:flex;justify-content:space-between;align-items:center}.fl-en i b{width:15px;height:18px;border-radius:3px;background:#0b1a1d}.fl-en .e0{background:#ff8a5c}.fl-en .e1{background:#5fc6ff}.fl-en .e2{background:#ffd24a}
.fl-sc{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}.fl-sc .u{grid-area:1/2}.fl-sc .l{grid-area:2/1}.fl-sc .m_{grid-area:2/2}.fl-sc .r{grid-area:2/3}.fl-sc .d{grid-area:3/2}.fl-sc .tb.r{background:var(--up);color:var(--ink)}.fl-sc .tb.r small{color:var(--dim)}
.fl-sc .tb.tb{min-height:52px;padding:6px 4px;font-size:15.5px}
.fl.fl-pl{background:rgba(7,18,21,.965)}.fl-pl .fondo{background:#081418;padding-bottom:12px}.fl-pl.fl{gap:7px}.fl-pl .col{gap:6px}.fl-pl .tb{min-height:46px;padding-block:6px}
.fl-nu{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;text-align:center;font-size:14px;color:var(--dim)}.fl-nu b{display:block;font:800 25px/1.1 Display,sans-serif;color:var(--ink)}
.fl-ml{display:grid;grid-template-columns:1fr 1fr;gap:12px}.fl-ml>div{display:flex;gap:10px;align-items:center}.fl-me{width:36px;flex:none}.fl-ml small{display:block;font-size:14px;color:var(--dim);line-height:1.25;margin-top:2px}
.fl-due{display:grid;gap:10px}.fl-due>.col{align-content:start;gap:10px;grid-template-columns:minmax(0,1fr)}.fl-pa{min-height:92px}.fondo .fl-pa{margin-bottom:8px}
@media (max-width:480px){.fl-ml{grid-template-columns:1fr}}
@media (orientation:landscape) and (max-height:560px){.foglio.fl{padding-inline:max(14px,calc(50% - 360px))}.foglio.fl>*{max-width:720px}.fl-due{grid-template-columns:1fr 1fr;gap:16px}.fl .fondo{padding:6px 0 8px}.fl-pa{min-height:62px;padding-block:5px}.fl-due .tb{min-height:42px;padding-block:6px}.fl .testa{min-height:34px}.foglio.fl{gap:7px;padding-top:8px}.fl-pl>.col{grid-template-columns:1fr 1fr}.fl-pl>.col>b{display:none}.fl-pl>.col>.fl-ob{grid-column:1/-1}.fl-pl>.col:has(.fl-sc){grid-auto-flow:column;grid-template:repeat(4,auto)/1fr 1fr}.fl-pl .fl-sc{grid-row:1/-1;grid-column:2}.fl-pl .fl-sc .tb.tb{min-height:60px}.fl-pl .testa{min-height:30px}.fl-sel .fl-q{display:none}}
`;
