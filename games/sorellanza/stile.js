export function stile() {
  if (document.getElementById('so-css')) return; const e = document.createElement('style'); e.id = 'so-css'; e.textContent = `
.foglio.so-f{padding:0;overflow:hidden;background:#17161a;color:#efe6d4;display:block;--or:#d8ae55;--pi:#23211f;--li:#cfc6b4}
.so-f>*{max-width:none!important;margin:0!important}.so-f *{box-sizing:border-box}
.so-f button{font:inherit;color:inherit;border:0;background:none;padding:0;touch-action:manipulation}
.so-f h2,.so-f h3,.so-t{font-family:'Noto Serif',Georgia,serif;text-transform:none;font-weight:600;letter-spacing:.01em;margin:0}.so-f h2{font-size:24px;line-height:1.15}.so-f h3{font-size:19px;line-height:1.2}
.so-f p{margin:0;font-size:16px;line-height:1.42}.so-f .so-d{color:#b8ad9a}
.so-pg{position:absolute;inset:0;display:flex;flex-direction:column}
.so-su{position:relative;height:54px;flex:none;display:flex;align-items:center;gap:9px;padding:3px 62px 3px 10px;background:linear-gradient(#26231f,#1b1a1c);border-bottom:1px solid #4a4136;z-index:5}
.so-su .so-t{font-size:15px;line-height:1.15}.so-su small{display:block;font:400 14px/1.15 Body,sans-serif;color:#b8ad9a}
.so-ge{display:flex;gap:3px;margin-left:auto;align-items:center}.so-ge i{width:15px;height:15px;border-radius:50%;border:2.500px solid var(--or);background:radial-gradient(circle at 35% 30%,#ffe7ab,#c18f34)}.so-ge i.x{background:none;opacity:.4}
.so-md{position:relative;display:block;border-radius:50%;overflow:hidden;border:2px solid var(--k,#cfc8ba);background:#2a2724;flex:none}.so-md img{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 18%}
/* albero */
.so-al{position:relative;flex:1;min-height:0;background:radial-gradient(120% 70% at 70% 0,#3a332b,#1c1a1d 55%,#131217)}
.so-sc{position:absolute;inset:0;overflow:auto;touch-action:pan-x pan-y;scrollbar-width:none;overscroll-behavior:contain}.so-sc::-webkit-scrollbar{display:none}
.so-tl{position:relative}.so-tl>svg{position:absolute;left:0;top:0;pointer-events:none}
.so-f .so-n{position:absolute;width:64px;height:84px;display:flex;flex-direction:column;align-items:center;gap:2px;transition:opacity .25s;font-size:14px;line-height:1.05}
.so-n .so-md{width:46px;height:46px;border-width:2.500px}.so-n.mo .so-md img{filter:grayscale(.75) brightness(.62)}.so-n.mo span:last-child{color:#93897a}.so-n.sp{opacity:.22}.so-n.on .so-md{outline:3px solid #ffe2a0;outline-offset:2px}.so-n.li .so-md{box-shadow:0 0 0 3px #17161a,0 0 0 5px var(--or)}.so-n span:last-child{white-space:nowrap;text-shadow:0 1px 2px #000}
.so-n .q{position:absolute;left:4px;top:-3px;width:19px;height:19px;border-radius:50%;background:#f1dfb4;color:#2a1d10;font:700 15px/19px Body,sans-serif;text-align:center;z-index:1}.so-n .cr{position:absolute;right:2px;top:-7px;z-index:1}
.so-pu5{display:flex;gap:2.500px;height:9px;align-items:center}.so-pu5 i{width:8px;height:8px;border-radius:50%;border:1.500px solid transparent;background:#ffffff1f}
.so-nh{position:absolute;display:flex;align-items:center;gap:6px;font:600 15px 'Noto Serif',Georgia,serif;color:var(--k)}.so-nh svg{width:26px;height:32px}
.so-ri{position:absolute;left:0;width:30px;height:26px;border-radius:0 8px 8px 0;background:#2d2823e6;font:600 14px/26px 'Noto Serif',Georgia,serif;text-align:center;color:#d9c9a4;pointer-events:none}
.so-lt{position:absolute;right:8px;bottom:10px;display:grid;gap:8px;z-index:3}.so-f .so-lt button{width:50px;height:50px;border-radius:50%;background:#2d2823ee;border:1.500px solid #6d5f49;display:grid;place-items:center;font-size:14px}
.so-tt{position:absolute;inset:0;z-index:2;background:#131217}.so-tt svg{width:100%;height:100%}
/* mensola in basso */
.so-me{flex:none;position:relative;background:linear-gradient(#2b2723,#1e1c1b);border-top:2px solid #6d5a38;max-height:58%;overflow-y:auto;touch-action:pan-y;padding:10px 12px 14px;display:flex;flex-direction:column;gap:9px;z-index:4;scrollbar-width:none}
.so-f .so-b{min-height:48px;border-radius:7px;padding:7px 12px;background:#3a342d;border:1px solid #6d5f49;color:#f3ead8;font-weight:700;font-size:16px;line-height:1.18;display:flex;align-items:center;gap:9px;text-align:left}.so-f .so-b small{display:block;font-weight:400;font-size:14.500px;color:#cbbfa9;line-height:1.25;margin-top:2px}.so-f .so-b.or{background:linear-gradient(#e3bd68,#bd8d38);color:#221705;border-color:#f3d794}.so-f .so-b.or small{color:#4a340d}.so-f .so-b.li{background:linear-gradient(#ded5c2,#b3a88f);color:#211d17;border-color:#f2ebdc}.so-f .so-b.li small{color:#4c4436}.so-f .so-b:disabled{opacity:.42}.so-f .so-b.ce{justify-content:center;text-align:center}.so-f .so-b.ro{border-color:#b5483a}.so-f .so-b.on{outline:3px solid #ffe2a0;outline-offset:-2px}
.so-r{display:flex;gap:8px}.so-r>*{flex:1;min-width:0}.so-g3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.so-g2{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.so-ch{display:inline-flex;align-items:center;gap:5px;min-height:26px;padding:2px 9px 2px 6px;border-radius:13px;background:#171513;border:1px solid #57493a;font-size:14.500px;font-weight:400;line-height:1.15;color:#eadfc9}.so-ch.su{border-color:#7f9b62;color:#c9e0a8}.so-ch.gi{border-color:#a8523f;color:#f3b19f}.so-ch svg{flex:none}.so-cs{display:flex;flex-wrap:wrap;gap:5px}.so-b .so-cs{margin-top:5px}
.so-do{display:grid;grid-template-columns:repeat(5,1fr);gap:4px;text-align:center}.so-f .so-do button{display:block;font-size:14px;line-height:1.1;min-height:66px}.so-do svg{display:block!important;margin:0 auto 3px}.so-do .so-arc svg{margin:0}.so-do em{font-style:normal;display:block;color:#b8ad9a}
.so-pa_{display:flex;gap:8px;overflow-x:auto;touch-action:pan-x pan-y;scrollbar-width:none;margin:0 -12px;padding:2px 12px}.so-pa_>*{flex:none}
.so-f .so-ca{width:108px;padding:7px 5px;border-radius:8px;background:#35302a;border:1px solid #5e523f;display:flex;flex-direction:column;align-items:center;gap:3px;font-size:14px;line-height:1.15;text-align:center;font-weight:700}.so-ca small{font-size:14px;font-weight:400;color:#cbbfa9}.so-ca .so-md{width:62px;height:62px}
.so-pip{display:inline-flex;gap:2px}.so-pip i{width:7px;height:12px;border-radius:2px;background:#ffffff1c}
.so-me>*,.so-co>*{flex:none}.so-me.alta{max-height:74%}.so-pro .so-b{min-height:92px!important}.so-fi.so-giu{margin-top:auto!important}.so-fi{position:sticky;bottom:-14px;margin:0 -12px -14px!important;padding:8px 12px 14px;background:#1e1c1b;border-top:1px solid #57493a;display:grid;gap:8px;z-index:2}
.so-co>.so-fi{bottom:-20px;margin:auto -14px -20px!important;padding:8px 14px 16px;background:#1b1a1c}
/* scene */
@media (max-height:748px) and (orientation:portrait){.so-ud .so-sf{flex-basis:39%!important}.so-me{max-height:64%}.so-f .so-ud p{line-height:1.33}}
.so-ud .so-sf{flex:0 0 47%}.so-ud .so-me{flex:1;max-height:none;min-height:0}.so-ud .so-sf::after{height:14px}
.so-me>[data-a="fu"],.so-me>[data-a="prova"][data-v="no"]{position:sticky;bottom:-14px;z-index:3;box-shadow:0 0 0 6px #1e1c1b}@media (max-height:748px) and (orientation:portrait){.so-bi .so-sf{flex:0 0 22%}.so-bi .so-me{flex:1;max-height:none;min-height:0}}
.so-sf{position:relative;flex:1;min-height:0;overflow:hidden;background:#3a342d}.so-sf>svg{position:absolute;inset:0;width:100%;height:100%}.so-sf::after{content:"";position:absolute;inset:auto 0 0;height:60px;background:linear-gradient(transparent,#1e1c1b);pointer-events:none}
.so-fg{position:absolute;left:50%;bottom:-4px;height:104%;aspect-ratio:330/404;transform:translateX(-54%)}.so-fig{width:100%;height:100%;display:block;overflow:visible}
.so-fig .so-pu,.so-fig .so-pa{opacity:0}.so-fig g,.so-fig path{transition:transform .45s ease,opacity .3s ease}
.so-re,.so-br{animation:so-fi 4.500s ease-in-out infinite}@keyframes so-fi{50%{translate:0 -1.500px}}
.so-fig .so-an{transition:stroke .3s}.s-anello .so-mv{transform:translate(12px,-26px) rotate(-14deg)}.s-anello .so-an{stroke:#fff3c0}.s-anello .so-ml{animation:so-gi .5s ease-in-out infinite alternate}.s-anello .so-ma{animation:so-gi .5s ease-in-out infinite alternate-reverse}@keyframes so-gi{to{transform:translate(4px,-2px) rotate(7deg)}}
.s-gola .so-go{transform:translateY(-17px)}.so-fig .so-go{transition:transform .5s cubic-bezier(.5,0,.3,1)}
.s-manica .so-mv{transform:translateX(-46px)}
.s-labbra .so-se{opacity:1}.s-labbra .so-bo{opacity:0}
.s-pugno .so-ma{opacity:0}.s-pugno .so-pu{opacity:1}
.s-respiro .so-re{transform:translateY(-11px)}.s-respiro .so-re,.s-respiro .so-br{animation:none}
.s-ciglio .so-ci{transform:translateY(-8px)}
.s-palpebra .so-pa{animation:so-ba .26s linear 4}@keyframes so-ba{50%{opacity:1}}
.s-sguardo .so-ir{transform:translate(-2.500px,5px)}
.so-fig.sx{transform:scaleX(-1)}
.so-fra{font:400 18px/1.4 'Noto Serif',Georgia,serif!important}.so-fra b{color:#ffe2a0;font-weight:600}
.so-pun{display:flex;gap:6px;justify-content:center}.so-pun i{width:9px;height:9px;border-radius:50%;background:#ffffff26}.so-pun i.on{background:var(--or)}
.so-ve{position:absolute;inset:0;z-index:8;background:#1b1a1c;display:flex;flex-direction:column}.so-co{flex:1;min-height:0;overflow-y:auto;touch-action:pan-y;padding:12px 14px 20px;display:flex;flex-direction:column;gap:10px;scrollbar-width:none}
.so-f .so-sg{position:relative;padding:10px 8px 14px;border-radius:0 0 50% 50%/0 0 14px 14px;background:linear-gradient(100deg,#00000055,transparent 30% 60%,#00000044),var(--k2);border:1px solid var(--k);border-top:5px solid var(--or);display:grid;grid-template-columns:auto 1fr;gap:4px 8px;align-items:center;text-align:left;min-height:112px;font-size:14px;line-height:1.2}.so-sg .sm svg{width:38px;height:46px;display:block}.so-sg b{font:600 17px 'Noto Serif',Georgia,serif;display:block}.so-sg .tu{grid-column:1/3;display:grid;gap:3px}
.so-ba{display:grid;grid-template-columns:78px 1fr 22px;gap:6px;align-items:center;font-size:14px}.so-ba>span:nth-child(2){display:block;height:9px;border-radius:5px;background:#00000066;overflow:hidden}.so-ba i{display:block;height:100%;border-radius:5px;background:var(--or)}
.so-due{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:6px;text-align:center}.so-due .so-md{margin:0 auto 4px}.so-due b{font:600 16px 'Noto Serif',Georgia,serif;display:block}
.so-arc{position:relative;width:46px;height:46px;margin:0 auto 2px;display:grid;place-items:center}.so-arc>svg:first-child{position:absolute;inset:0;margin:0}
.so-map{position:absolute;inset:0;display:flex;align-items:flex-end;justify-content:center;gap:4%;padding-bottom:26px;z-index:1}.so-map .so-md{width:min(29%,128px)!important;height:auto!important;aspect-ratio:1;border-width:3px}
.so-ap{animation:so-ap .7s ease both}@keyframes so-ap{from{opacity:0;transform:translateY(10px)}}
.so-vol{animation:so-vo 1.600s cubic-bezier(.3,.1,.2,1) both}@keyframes so-vo{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
.so-x{position:absolute;right:0;top:0}
@media (orientation:landscape) and (max-height:560px){.so-pg.la{display:grid;grid-template:auto 1fr/minmax(0,1fr) minmax(300px,44%)}.so-pg.la.solo{grid-template-rows:1fr}.so-pg.la.solo .so-me{padding-top:56px}.so-pg.la>.so-su{grid-column:1/3;height:48px}.so-ud .so-sf{flex:none}.so-pg.la>.so-me{max-height:none;min-height:0;border-top:0;border-left:2px solid #6d5a38;padding-top:12px}.so-pg.la>.so-me.lib{padding-top:12px}.so-casa{display:grid;grid-template-columns:1fr 1fr;align-content:start;gap:8px 16px}.so-casa>*{min-width:0}.so-casa>.so-fi{grid-column:1/3}.so-casa .so-pa_{grid-row:1/5;grid-column:2}.so-casa .so-md{width:48px!important;height:48px!important}.so-su .so-md{width:40px!important;height:40px!important}.so-sf::after{display:none}.so-g3.la3{grid-template-columns:repeat(3,1fr)}.so-ch{font-size:14px}.so-gc{grid-template-columns:repeat(4,1fr)!important}.so-fi small{display:none!important}.so-f .so-fi .so-b{justify-content:center;text-align:center}}
@media (prefers-reduced-motion:reduce){.so-re,.so-br,.so-ap,.so-vol{animation:none}}
`; document.head.append(e);
}
