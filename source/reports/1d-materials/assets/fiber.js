document.head.innerHTML="\n<meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1,viewport-fit=cover\">\n<title>一维链状材料与空芯光纤的集成 · 三方硒与反谐振薄壁</title>\n<meta name=\"description\" content=\"从纳米限域到各向异性薄膜。三方硒的链轴取向与反谐振空芯光纤，附文献和交互式局部穿壁模型。\">\n<style>\n:root{--ink:#102b36;--soft:#455f67;--accent:#c33f23;--teal:#087775;--rule:#c4d0ce;--paper:#f8f8f4;--font:\"Noto Sans SC\",\"Microsoft YaHei\",\"PingFang SC\",system-ui,sans-serif;--num:Georgia,\"Times New Roman\",serif;--mono:Consolas,\"SFMono-Regular\",monospace;--u:min(1vw,1.65vh);--edge:max(4.7vw,(100vw - 1690px)/2);--head:clamp(56px,8.1vh,82px);--foot:clamp(56px,7.5vh,76px);--body:clamp(16px,calc(var(--u)*1.43),27px);--sm:clamp(13px,calc(var(--u)*1.09),21px)}\n*{box-sizing:border-box}\nhtml,body,h1,h2,h3,h4,p,figure,ol,ul{margin:0}\nbody{color:var(--ink);background:var(--paper);font:400 var(--body)/1.64 var(--font);font-variant-numeric:tabular-nums;-webkit-font-smoothing:antialiased}\nbutton,input,a{font:inherit;color:inherit}\nbutton{background:none;border:none;padding:0;cursor:pointer;line-height:1.4;transition:color .17s,background .17s,border-color .17s,transform .17s}a{text-decoration:none}\nbutton:hover:not(:disabled),a:hover{color:var(--accent)}\nbutton:active:not(:disabled){transform:scale(.97)}button:disabled{opacity:.3;cursor:default}\n:focus-visible{outline:3px solid #f58954;outline-offset:3px}\nsvg{display:block;overflow:visible}svg text{font-family:var(--font)}\nb,strong{font-weight:650}i{font-family:var(--num)}em{color:var(--accent);font-style:normal}sub,sup{font-size:65%;line-height:0}\nheader,footer{position:fixed;z-index:5;left:0;right:0;background:var(--paper);padding:0 var(--edge);display:flex;align-items:center;justify-content:space-between;font-size:var(--sm)}\nheader{height:var(--head);top:0;border-bottom:1px solid var(--rule)}\nfooter{height:var(--foot);bottom:0;border-top:1px solid var(--rule)}\n.brand,.bar,.nav,.act,.cite,.controls,.legend,.calc,.badge,.indexbtn,.primary,.jump,.row,.seg{display:flex;align-items:center}\n.brand{font-weight:650;font-size:1.1em;gap:10px;white-space:nowrap}\n.brand svg{width:2.05em}.nav{gap:2.25vw;height:100%}.nav button{position:relative;height:100%;font-weight:500;white-space:nowrap;color:var(--soft)}.nav span,.count,.mono,.idx,.tag,.step{font:500 .95em var(--mono);letter-spacing:.035em}\n.nav span{margin-right:.5em}\n.nav button[aria-current]{color:var(--accent);font-weight:650}\n.nav button[aria-current]:after{content:\"\";height:3px;position:absolute;bottom:-1px;left:0;right:0;background:var(--accent)}\n.bar{gap:1vw}.icon{display:inline-flex;align-items:center;justify-content:center;width:2.55em;height:2.55em;border-radius:50%;flex-shrink:0}.icon svg,.cite svg,.jump svg,.primary svg,.indexbtn svg{width:1.36em;height:1.36em}.icon:hover:not(:disabled){background:#e6ebe8}\n.indexbtn,.cite{gap:.55em}.cite{color:var(--soft);max-width:65vw;text-align:left;line-height:1.45}.cite svg{flex-shrink:0}.indexbtn{white-space:nowrap}\n.act{gap:.8em}.act .icon{border:1px solid var(--rule)}.act .icon:last-child{border-color:var(--ink);background:var(--ink);color:white}.act .icon:last-child:hover:not(:disabled){background:var(--accent);border-color:var(--accent);color:white}\n.count{font-size:1.08em;margin:0 .45em;color:var(--soft)}.count b{color:var(--ink)}.progress{height:3px;position:absolute;top:-2px;left:0;background:var(--accent);transition:width .32s}\nmain{height:100dvh;overflow-y:auto;overflow-x:hidden;scroll-snap-type:y mandatory;scrollbar-width:none;overscroll-behavior-y:none}\nmain::-webkit-scrollbar{display:none}\nsection{scroll-snap-align:start;scroll-snap-stop:always;position:relative;isolation:isolate;min-height:100dvh;display:flex;flex-direction:column;justify-content:center;padding:calc(var(--head) + 3.2vh) var(--edge) calc(var(--foot) + 3.2vh);overflow:hidden}\n.kicker,.badge{font-size:var(--sm);letter-spacing:.08em;font-weight:600;color:var(--accent);gap:.8em;display:flex;align-items:center;line-height:1.42}\n.kicker:before{content:\"\";width:2.5em;height:2px;background:currentColor}\n.kicker .idx{font-size:1.03em}.meta{margin-bottom:min(3.3vh,2.2vw)}\nh1,h2,h3{font-weight:680;line-height:1.26;letter-spacing:-.025em;text-wrap:balance}\nh1{font-size:calc(var(--u)*4.88);line-height:1.21;letter-spacing:-.045em;margin:.4em 0}\nh2{font-size:calc(var(--u)*3.05);margin-top:.33em}\nh3{font-size:1.32em;margin-bottom:.48em}\np{color:var(--soft);text-wrap:pretty}p strong{color:var(--ink)}\nh4{font-size:1.01em;margin:.28em 0}\n.hero{height:100dvh;min-height:610px;display:flex;align-items:flex-start;background:linear-gradient(113deg,#fafaf7 23%,#f4f6f3 60%,#e5eeeb)}\n.cover{width:46.5%;position:relative;z-index:2}.cover p{font-size:1.08em;max-width:23.5em;line-height:1.76}.cover h1 span{font-family:\"Noto Serif SC\",\"STSong\",serif;font-weight:650;font-size:.485em;display:block;color:var(--accent);margin-top:.65em;letter-spacing:.04em}\n.heroArt{position:absolute;width:min(62vw,102vh);right:-3%;top:50%;transform:translateY(-50%);z-index:-1}\n.heroArt svg{width:100%}\n.controls,.legend{gap:1em;flex-wrap:wrap;font-size:var(--sm)}\n.controls{margin-top:1.3em}\n.jump,.primary{justify-content:center;gap:.75em;padding:.82em 1.25em;border:1px solid #a4b2b3;border-radius:5px;font-weight:600}\n.primary{color:#fff;background:var(--ink);border-color:var(--ink)}\n.primary:hover:not(:disabled){background:var(--accent);color:#fff;border-color:var(--accent)}\n.jump:hover{border-color:var(--accent)}\n.hero .controls{margin-top:2.4em}\n.split,.two,.trio{display:grid;align-items:center;gap:4.4%;grid-template-columns:1.2fr 1fr}\n.split>*,.two>*,.trio>*{min-width:0}\n.two{grid-template-columns:1fr 1fr;align-items:stretch;gap:5%}\n.trio{grid-template-columns:repeat(3,1fr);align-items:start;gap:3.5%}\n.diagram svg{width:100%;max-height:45vh}.two .diagram svg{max-height:26vh}.trio .diagram svg{max-height:23vh}\n.diagram{position:relative}\n.two .unit,.trio .unit,.lined{border-top:1px solid var(--rule);padding-top:.84em;position:relative}\n.two .unit+ .unit:before{content:\"\";position:absolute;left:-5.25%;top:0;bottom:0;width:1px;background:var(--rule)}\n.two .unit,.trio .unit{display:flex;flex-direction:column;gap:.5em}\n.unit h3{margin:0}.unit p{font-size:.96em}\n.unit .badge{color:var(--teal)}.unit .diagram{margin:.15em 0}\n.lower,.take{display:flex;align-items:baseline;gap:1.2em;font-size:.95em;padding:.92em 0 0;border-top:1px solid var(--rule);margin-top:1.32em}\n.take b,.lower b{color:var(--accent);white-space:nowrap}.take{line-height:1.5}\n.desc{display:grid;gap:1em}.desc p{font-size:.98em}.desc h3{margin-bottom:.28em}\n.sub{color:var(--soft);font-size:.85em;line-height:1.6}\n.num{font:normal 3.3em/1.1 var(--num);letter-spacing:-.04em;white-space:nowrap}\n.num small{font:500 .405em var(--font);letter-spacing:0}\n.feature{display:flex;align-items:baseline;gap:.4em;line-height:1.2;font-size:1em}\n.tag{font-size:var(--sm);color:var(--soft)}\n.calc{gap:2.1em}.calc>div{display:grid;gap:.13em}.calc .num{font-size:2.34em}\n.strong{color:var(--teal)}.sep{border-left:1px solid var(--rule);padding-left:1.8em}\n.equation{font:normal 1.44em/1.5 var(--num);color:var(--ink);white-space:nowrap}\n.seg{display:inline-flex;flex-wrap:wrap;gap:.42em;font-size:.89em}\n.seg button,.quiet{border:1px solid #a6b6b8;font-weight:530;padding:.55em 1em;border-radius:4px}\n.seg button[aria-pressed=\"true\"]{color:white;background:var(--ink);border-color:var(--ink)}\n.seg button:hover:not([aria-pressed=true]),.quiet:hover{border-color:var(--accent);background:#fff}\n.range{display:grid;grid-template-columns:1fr auto;align-items:center;font-size:.92em;gap:.75em .5em;font-weight:560}.range output{font:600 1.18em var(--mono);color:var(--accent)}\ninput[type=range]{margin:0;grid-column:1/-1;accent-color:var(--accent);width:100%;cursor:ew-resize;height:1.15em}\n.hint{font-size:var(--sm);color:var(--soft);line-height:1.55}\n.cite sup{color:var(--accent)}.ref{font-size:var(--sm);font-weight:530;line-height:1.5;color:var(--teal);text-align:left;display:inline-flex;align-items:center;gap:.42em;max-width:100%}\n.ref:after{content:\"↗\";font-family:Arial;font-size:1.13em}.unit .ref{margin-top:auto;align-self:flex-start}\n.dark{--ink:#f1f7f4;--paper:#0c303b;--soft:#bfd4d4;--rule:#43626b;--accent:#ff9674;--teal:#76d7ca;background:var(--paper);color:var(--ink)}\n.dark .seg button[aria-pressed=true]{color:#13353b}.dark .seg button:hover:not([aria-pressed=true]){background:#183f4b}\n.dark .jump:hover{color:var(--accent);border-color:currentColor}.dark .primary{color:#12333c}\n.tbl{width:100%;border-collapse:collapse;text-align:left;font-size:.9em;line-height:1.5}\n.tbl td,.tbl th{border-bottom:1px solid var(--rule);padding:.75em .9em .75em 0;vertical-align:middle}.tbl th{font-weight:500;font-size:.93em;color:var(--soft);padding-top:.25em}\n.tbl td:first-child{font-weight:600;color:var(--ink);width:19%}.tbl td:nth-child(2){width:44%}\n.tbl .ref{font-size:1em}\n.chartLayout{grid-template-columns:1.8fr 1fr;gap:4.6%}.graph svg{max-height:43.5vh;width:100%;overflow:visible}\n.chartLayout .desc{gap:.83em}\n.labelrow{display:flex;justify-content:space-between;align-items:center;font-size:var(--sm);color:var(--soft);margin-top:.25em}\n.legend{gap:1.3em;flex-wrap:wrap;color:var(--ink)}\n.legend span:before{content:\"\";display:inline-block;vertical-align:middle;border-top:3px solid var(--c);width:1.6em;margin-right:.42em}\n.legend .bare:before{border-top-style:dashed}\n#modelRead .num{font-size:2.55em}\n.detail{font-size:var(--sm);display:inline-flex;gap:.4em;font-weight:600;align-items:center;color:var(--teal);line-height:1.45;text-align:left}\n.wide{max-width:40em}.lead{font-size:1.11em;line-height:1.65}\n.story{padding:.45em 0 1em;border-bottom:1px solid var(--rule)}.story:last-child{border:0;padding-bottom:0}\ndialog{margin:0 0 0 auto;background:#f9faf7;border:0;box-shadow:-16px 0 70px #17333817;width:min(675px,100vw);height:100dvh;max-height:100dvh;max-width:100vw;color:#15313c;padding:0;font-size:clamp(16px,1.25vw,21px);overscroll-behavior:contain}\ndialog::backdrop{background:#071d2780;backdrop-filter:blur(3px)}\n.dhead{position:sticky;top:0;background:#f9faf7;padding:1.05em 1.7em;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--rule);z-index:1}.dhead h3{margin:0;font-size:1.23em}\n#inner{padding:1.5em 1.8em 3em;overflow-wrap:anywhere}\n#inner h4{margin:1.5em 0 .4em;color:var(--accent)}#inner h4:first-child{margin-top:0}\n#inner p{margin:.4em 0 .8em}\n#inner a,#inner .dlink{display:block;padding:1em 0;border-bottom:1px solid var(--rule);font-size:.92em}\n#inner a b{color:var(--teal)}#inner a:hover b{color:var(--accent)}#inner a span{display:block;line-height:1.45;font-size:.93em;margin:.35em 0}\n#inner .dlink{width:100%;display:flex;align-items:baseline;gap:1em;text-align:left;border:0;padding:.59em 0}\n#inner .dlink span{font: .85em var(--mono);color:var(--teal)}\n#inner .dlink[aria-current]{color:var(--accent);font-weight:620}\n#inner .controls{margin:0 0 1.2em}#inner .equation{font-size:1.15em;white-space:normal}\n#inner .quiet{margin-top:1.3em}\n.sronly{position:absolute;overflow:hidden;clip-path:inset(50%);width:1px;height:1px}\n@keyframes reveal{from{transform:translateY(12px);opacity:0}to{transform:translateY(0);opacity:1}}\n@media screen and (prefers-reduced-motion:no-preference){[data-enter]{animation:reveal .64s ease-out both}.heroArt svg{animation:reveal .84s ease-out both}.seg button{transition:all .2s}}\n@media screen and (max-height:705px) and (min-width:981px){:root{--head:50px;--foot:48px;--body:clamp(14px,2.38vh,17px);--sm:clamp(12px,1.94vh,15px)}.take{margin-top:.91em;padding-top:.75em}.desc{gap:.72em}.meta{margin-bottom:2.15vh}.hero{min-height:540px}.tbl td{padding:.54em .4em .54em 0}}\n@media screen and (max-width:1100px){:root{--edge:4vw}.nav{gap:1.6vw}.nav span{display:none}.bar{gap:.6em}.diagram svg{max-height:39vh}.hero .controls{gap:.6em}.primary,.jump{padding:.8em 1em}.calc{gap:1.3em}.calc .sep{padding-left:1em}.cover{width:49%}}\n@media screen and (max-width:980px), screen and (max-aspect-ratio:1/1){:root{--body:clamp(16px,2.18vw,20px);--head:56px;--foot:56px;--sm:clamp(13px,1.75vw,16px);--edge:5vw}.nav{display:none}.bar{gap:1em}main{scroll-snap-type:y proximity}section{padding-block:calc(var(--head) + 2.5em) calc(var(--foot) + 2.5em)}\nh2{font-size:clamp(26px,4.5vw,40px)}.meta{margin-bottom:1.4em}\n.split{grid-template-columns:1fr;gap:1.5em}.diagram svg,.graph svg{max-height:36vh}.two .diagram svg,.trio .diagram svg{max-height:20vh}\n.hero{height:auto;min-height:100dvh;align-items:stretch}.cover{display:contents}.cover h1{order:1;font-size:clamp(37px,6.6vw,63px);margin:.35em 0}.cover h1 br{display:none}.cover p{order:3;max-width:100%;font-size:1.06em}.heroArt{position:static;transform:none;order:2;max-width:100%;width:100%;display:flex;justify-content:center;margin:.8em 0}.heroArt svg{height:clamp(200px,32vh,390px);width:100%}.hero .controls{order:4;margin-top:1em}.cover h1 span{font-size:.51em}.cover .kicker{order:0}\n.split>.desc{gap:.85em}.two{gap:4%}.two .unit+.unit:before{left:-4.2%}.two .unit .num{font-size:2.35em}.num{font-size:2.8em}.take{margin-top:1.1em}.unit h3{font-size:1.15em}.hero .controls,.controls{font-size:.89em}.seg button{min-height:42px}.icon{height:40px;width:40px}.act{gap:.45em}.cite{max-width:60vw}.cite span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.chartLayout .desc{gap:.85em}\n}\n@media screen and (max-width:660px){\n:root{--edge:5.5vw;--body:16px;--head:52px;--foot:55px;--sm:13px}\nsection{padding-block:calc(var(--head) + 1.65em) calc(var(--foot) + 1.8em)}\n.cover h1 br{display:block}.cover h1{font-size:clamp(35px,9.2vw,52px);line-height:1.13}.cover h1 span{margin-top:.73em}.heroArt{margin:.5em 0 .8em}.heroArt svg{height:min(31vh,58vw)}.heroArt{isolation:isolate;position:relative}.heroArt text{display:none}.heroArt .guide{display:none}.heroArt:after{content:'硒膜示意 · 厚度放大';font-size:11px;position:absolute;right:3%;bottom:0;color:var(--soft)}\n.bar{gap:.8em}.act{gap:.22em}.act .icon{height:36px;width:36px}.count{font-size:12px}.cite{max-width:48vw}.hero .controls{gap:.7em}.hero .controls button{font-size:.91em;padding:.78em .82em;gap:.36em}\n.two,.trio{grid-template-columns:1fr;gap:1.65em}.two .unit+.unit:before{display:none}.unit p{font-size:1em}.take,.lower{display:block}.take b,.lower b{display:block;margin-bottom:.35em}.trio .diagram svg{max-height:185px}.two .diagram svg{max-height:27vh}\n.tbl,.tbl tbody,.tbl tr,.tbl td{display:block;width:100%!important}.tbl thead{display:none}.tbl tr{padding:.75em 0;border-top:1px solid var(--rule)}.tbl td{border:0;padding:.15em 0}.tbl td:nth-child(3){color:var(--soft)}.tbl td:nth-child(3):before{content:\"局限  ·  \";color:var(--accent)}.seg{font-size:.86em;gap:.45em}.seg button{padding:.55em .8em}.graph svg,.diagram svg{max-height:none}.legend{font-size:12px;gap:.74em}.calc .num{font-size:2em}.brand{gap:.45em}.indexbtn{gap:.3em}.desc p{font-size:1em}.equation{font-size:1.23em}.labelrow{flex-wrap:wrap;gap:.3em}.dhead{padding:.7em 1em}#inner{padding:1.1em 1.15em 3em}\n}\n@media screen and (min-width:661px) and (max-width:980px) and (min-height:900px){.diagram svg,.graph svg{max-height:30vh}}\n@media screen and (max-height:670px) and (min-width:981px){.two .diagram svg{max-height:23vh} .graph svg{max-height:40vh}}\n.printnotes{display:none}@page{size:16in 9in;margin:0}\n@media print{:root{--u:14.8px;--body:21px;--sm:16px}.graph svg{max-height:380px}.diagram svg{max-height:395px}.two .diagram svg{max-height:205px}.trio .diagram svg{max-height:198px}.meta{margin-bottom:28px}.heroArt svg{width:100%}html,body,main{height:auto!important;display:block;overflow:visible;scroll-snap-type:none}*{-webkit-print-color-adjust:exact;print-color-adjust:exact;animation:none!important}section{min-height:9in;height:9in;break-after:page;display:flex;padding:55px 76px 80px;position:relative}section:last-child{break-after:auto}.printnotes{display:flex;align-items:baseline;gap:1.4em;position:absolute;bottom:23px;left:76px;right:76px;padding-top:10px;font-size:15px;color:var(--soft);border-top:1px solid var(--rule)}.printnotes a{color:var(--teal)}.ref:after{display:none}.range input,.range output{appearance:none}.seg button[aria-pressed=true]{border:none;color:var(--ink);background:none;padding:0}.ref{color:var(--soft)}header,footer,dialog,.controls,.detail{display:none}.hero{min-height:9in;height:9in}.heroArt{width:858px;right:-2%;top:8px;transform:none}.range input{display:none}.seg button:not([aria-pressed=true]){display:none}}\n\n.switcher{display:flex;flex-wrap:wrap;gap:1em;margin:0 0 1.1em;padding:.7em 0;font-size:.97em;border-block:1px solid var(--rule)}#inner .switcher a{color:var(--teal);font-weight:620;padding:.3em 0;border:0}\n.switcher a:hover,#inner .switcher a:hover{color:var(--accent)}\n#inner details{margin:1.25em 0;padding:.85em 0;border-block:1px solid var(--rule)}\n#inner details a{display:inline-block;color:var(--teal);padding:.12em 0}\n#inner summary{cursor:pointer;color:var(--teal);font-weight:600}\n#inner details p{font-size:.94em;line-height:1.8;margin-top:1em}\n#inner article{overflow-x:auto;overflow-wrap:anywhere}\n#inner article table{width:100%;min-width:410px;border-collapse:collapse;font-size:.88em;line-height:1.64;margin-top:1.2em}\n#inner article th,#inner article td{padding:.75em .56em;vertical-align:top;text-align:left;border-bottom:1px solid var(--rule)}\n#inner article th{color:var(--teal);font-weight:600}\n#inner article td:first-child{white-space:nowrap}\nnav.nav{gap:1.83vw}\n.devicecover h1{font-size:calc(var(--u)*4.5)}.devicecover .heroArt{right:1%;width:min(53vw,90vh)}\n.tbl .inrow,.inrow{display:inline-flex;align-items:center;gap:.42em;color:var(--teal);font-weight:640;text-align:left}\n.inrow:hover{color:var(--accent)}.inrow svg{width:1.03em}\n.fact{padding:1em 0;display:grid;grid-template-columns:23% 1fr;align-items:baseline;border-top:1px solid var(--rule);gap:3.2%}\n.fact p{font-size:1em}.fact b{font-weight:640;color:var(--teal)}\n.fact:last-child b{color:var(--accent)}.notes{max-width:82em}\n.liveExpl{display:grid;gap:1em}.liveExpl h3{font-size:1.23em;margin:.1em 0 .26em}.liveExpl p{line-height:1.6}\n.dark .inrow{color:var(--teal)}\n.biglink{white-space:nowrap;font-size:var(--sm);font-weight:600;color:var(--teal)}\n.listing td a{color:var(--teal)}.listing td,.listing th{padding:.9em .7em .9em 0}.listing td:nth-child(2){width:39%}\n.disc b{width:auto}.disc .num{font-size:2.5em}\n.lens{display:block;position:relative;max-width:100%;width:100%;background:#e9eded;cursor:zoom-in;overflow:hidden;border-radius:3px}\n.lens img{display:block;object-fit:contain;width:100%;height:31vh;transition:transform .2s}\n.lens:hover img{transform:scale(1.015)}.lens i{display:flex;align-items:center;justify-content:center;position:absolute;right:10px;top:10px;font-style:normal;border-radius:50%;width:32px;height:32px;color:white;background:#122e3cdf}\n.lens i svg{width:21px}.trio .lens img{height:26vh}.tiny img{height:18vh}\n.dualview{display:grid;grid-template-columns:1.1fr .94fr;gap:1em;align-items:center}\n.dualview .lens img{height:29vh}.dualview .tiny img{height:21vh}\ndialog.zoom{margin:auto;width:min(96vw,1440px);height:auto;max-height:95vh;overflow:auto;background:#f9faf7;border-radius:8px}\n.zoom #inner{padding:1em}.zoom img{max-height:70vh;width:100%;object-fit:contain}.zoom .dhead h3{font-size:1em}.zoom .dhead{padding:.6em 1.25em}.zoom p{font-size:.9em;text-align:center}\n.data{border-collapse:collapse;width:100%;font-size:.85em;line-height:1.5}\n.data th,.data td{border-bottom:1px solid var(--rule);padding:.58em .65em .58em 0;position:relative;text-align:left}\n.data th{font-size:.94em;color:var(--soft);font-weight:500}.data td:first-child{font-weight:660}\n.data th button{font-weight:610;color:var(--teal);padding:.3em 0}\n.data .sortmark{font-family:Arial;font-size:.95em;color:var(--accent)}\n.data td:first-child{width:9%}.data td:nth-child(2){width:40%}.data td:nth-child(n+3){width:17%}\n.data .vbar{display:flex;align-items:center;gap:.72em}\n.data .vbar strong{width:4.3em;text-align:right;white-space:nowrap;font-weight:600}\n.barbg{flex:1;background:#e3e8e6;height:.57em;margin-right:.85em}.barbg i{display:block;height:100%}\n.data tbody tr:hover{background:#eff3f0}.data .sel td{background:#e7efeb}\n.data .urow td:first-child{width:8%}.data .urow td:nth-child(2){width:55%}\n.data .urow td:nth-child(3){width:37%}.data .urow .vbar strong{width:6.2em}\n.data + .hint{margin-top:1em}\n.data.time td:first-child{width:12%}.data.time td:nth-child(n+2){width:44%}.data.time td{padding:1em .7em 1em 0}\n.data.time{font-size:1em}.data.time tr:nth-child(2) td:first-child{color:var(--accent)}\n.hero.tubecover .heroArt{width:min(58vw,98vh);right:-2%}.hero.tubecover h1{font-size:calc(var(--u)*4.2)}\n.hero.tubecover .cover p{max-width:22em}.hero.tubecover .cover{width:48%}\n@media screen and (min-width:981px) and (max-width:1230px){.nav{font-size:.95em}.data td{padding:.49em .55em .49em 0}}\n@media screen and (max-height:780px) and (min-width:981px){.data td{padding:.41em .6em .41em 0}.data .barbg{margin-right:.18em}.listing td{padding:.7em .45em .7em 0}.fact{padding:.75em 0}.lens img{height:28vh}.tiny img{height:19vh}}\n@media screen and (max-width:980px),screen and (max-aspect-ratio:1/1){.hero.devicecover .heroArt,.hero.tubecover .heroArt{width:100%}.hero.devicecover h1,.hero.tubecover h1{font-size:clamp(36px,6.1vw,59px)}.data .barbg{margin:0}.data .vbar{gap:.2em}.data.time{font-size:.9em}.lens img{height:24vh}.tiny img{height:17vh}.trio .lens img{height:18vh}.dualview{grid-template-columns:1fr}.dualview .lens img{height:22vh}.dualview .tiny img{height:13vh}.hero.tubecover .cover p{max-width:none}.fact{grid-template-columns:26% 1fr}}\n@media screen and (max-width:660px){.hero.devicecover h1,.hero.tubecover h1{font-size:clamp(29px,8.2vw,47px)}.hero.devicecover .heroArt:after{content:'链束与电极示意'}.hero.tubecover .heroArt:after{content:'双壁结构示意'}.hero .heroArt text{display:none}.fact{display:block}.fact p{margin-top:.5em}.tbl.listing td:nth-child(3):before{content:''}.liveExpl h3{font-size:1.19em}.data th,.data td{padding:.48em .42em .48em 0}.data{font-size:13px}.data.time{font-size:14px}.data .urow .barbg{display:none}.data .vbar strong{text-align:left}.data .urow td:nth-child(3){width:29%}.data .urow td:nth-child(2){width:60%}.data.time td:first-child{white-space:nowrap}.data.seven .barbg{display:none}.data.seven td:first-child{width:10%}.data.seven td:nth-child(2){width:37%;word-break:break-word}.data.seven td:nth-child(n+3){width:15%}.data.seven .vbar strong{width:auto;font-size:.96em}.data.seven td:last-child{width:23%}.trio .lens img{height:26vh}.lens img{height:30vh}.tiny img{height:18vh}.dualview{grid-template-columns:1fr 1fr;gap:.4em}.dualview .lens img{height:21vh}.dualview .tiny img{height:14vh}.zoom .dhead h3{font-size:15px}dialog.zoom{width:100vw}}\n@media print{.hero.tubecover .heroArt,.hero.devicecover .heroArt{top:35px;width:816px}.lens i,.sortmark{display:none}.data td{padding:.48em .5em .48em 0}.lens img{height:263px}.tiny img{height:163px}.trio .lens img{height:233px}.fact{padding:.9em 0}.data.time td{padding:.8em}.hero.tubecover h1,.hero.devicecover h1{font-size:64px}.devicecover .heroArt{right:0!important}.hero.tubecover .heroArt{right:-2%!important}}\n\n</style>\n";
document.body.innerHTML="\n<header><a class=\"brand\" href=\"./\" aria-label=\"返回一维材料总目录\"><svg viewBox=\"0 0 46 36\" aria-hidden=\"true\"><path d=\"M6 23L17 10L29 23L40 10M6 29L17 16L29 29L40 16\" stroke=\"#183a46\" fill=\"none\" stroke-width=\"2.6\"/><g fill=\"#bc4023\"><circle cx=\"6\" cy=\"23\" r=\"4.3\"/><circle cx=\"17\" cy=\"10\" r=\"4.3\"/><circle cx=\"29\" cy=\"23\" r=\"4.3\"/><circle cx=\"40\" cy=\"10\" r=\"4.3\"/></g></svg>一维材料</a><nav class=\"nav\" id=\"nav\" aria-label=\"章节\"></nav><div class=\"bar\"><button class=\"indexbtn\" id=\"index\" onclick=\"openPanel('index')\"></button><button class=\"icon\" id=\"full\" aria-label=\"切换全屏\" title=\"切换全屏 F\" onclick=\"full()\"></button></div></header>\n<main id=\"deck\" aria-label=\"研究汇报\"></main>\n<footer><div id=\"progress\" class=\"progress\"></div><button class=\"cite\" onclick=\"openPanel('src')\" id=\"srcBtn\" title=\"本页文献与讲解\"></button><div class=\"act\"><span id=\"count\" class=\"count\"></span><button class=\"icon\" id=\"prev\" title=\"上一页\" aria-label=\"上一页\" onclick=\"go(now-1)\"></button><button class=\"icon\" id=\"next\" title=\"下一页\" aria-label=\"下一页\" onclick=\"go(now+1)\"></button></div></footer>\n<dialog id=\"panel\" aria-labelledby=\"pt\"><div class=\"dhead\"><h3 id=\"pt\"></h3><button id=\"exit\" class=\"icon\" onclick=\"panel.close()\" aria-label=\"关闭\"></button></div><div id=\"inner\"></div></dialog>\n";



const $=id=>document.getElementById(id), ink='#132f3c',soft='#4b676f',red='#c44324',sea='#087875',neutral='#6e8390',pale='#e6edeb',wh='#f8f8f4',pi=Math.PI
const A=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join(''),fmt=n=>String(n).padStart(2,'0'),W=window
const icon=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`,arrow=icon('M4 12h16m-7-7 7 7-7 7'),book=icon('M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14')
const svg=(w,h,s,alt='结构示意')=>`<svg role="img" aria-label="${alt}" viewBox="0 0 ${w} ${h}">${s}</svg>`,g=(transform,s,extra='')=>`<g transform="${transform}" ${extra}>${s}</g>`,cir=(x,y,r,c='none',s='none',z=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${s}" stroke-width="${z}"/>`,el=(x,y,r,v,c,s='none',z=1)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${v}" fill="${c}" stroke="${s}" stroke-width="${z}"/>`,path=(d,s='none',w=1,f='none',ext='')=>`<path d="${d}" stroke="${s}" stroke-width="${w}" fill="${f}" ${ext}/>`,line=(x,y,u,v,c=soft,w=1,d='')=>path(`M${x} ${y}L${u} ${v}`,c,w,'none',d?`stroke-dasharray="${d}"`:''),label=(x,y,t,c=ink,size=21,align='middle',b=500)=>`<text x="${x}" y="${y}" font-size="${size}" text-anchor="${align}" fill="${c}" font-weight="${b}">${t}</text>`,rect=(x,y,w,h,f,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`,grad=(id,arr,mode=0)=>`<linearGradient id="${id}" x2="${mode===1?'100%':mode===2?'85%':'0'}" y2="${mode===1?'0':'100%'}">${arr.map((c,i)=>`<stop offset="${i/(arr.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`,url=id=>`url(#${id})`
const axis=(x,y,u,v,c=ink,w=2)=>line(x,y,u,v,c,w)+g(`translate(${u} ${v}) rotate(${Math.atan2(v-y,u-x)*180/pi})`,path('M0 0L-11 -4.5V4.5Z','none',0,c))
const ring=(n,k=0)=>A(6,i=>g(`rotate(${60*i+k})`,n(i)))
const art=(s,id='',cls='diagram')=>`<div class="${cls}" ${id?`id="${id}"`:''}>${s}</div>`,btn=(t,num,cls='jump')=>`<button class="${cls}" onclick="go(${num})">${t}${arrow}</button>`,pair=(a,b,cls='split')=>`<div class="${cls}">${a}${b}</div>`,desc=t=>`<div class="desc">${t}</div>`,end=(a,t)=>`<div class="take"><b>${a}</b><div>${t}</div></div>`,seg=(id,labels,n=0)=>`<div class="seg" id="${id}">${labels.map((t,i)=>`<button aria-pressed="${n==i}" type="button">${t}</button>`).join('')}</div>`,rng=(id,t,min,max,step,val,unit)=>`<label class="range" for="${id}">${t}<output id="${id}O">${val} ${unit}</output><input id="${id}" type="range" min="${min}" max="${max}" step="${step}" value="${val}"></label>`,ref=(id,t='')=>`<button class="ref" onclick="openPanel('paper','${id}')">${t||sources[id][0]}</button>`,unit=(tag,title,s,t,id)=>`<div class="unit"><div class="badge">${tag}</div><h3>${title}</h3>${s?art(s):''}<p>${t}</p>${id?ref(id):''}</div>`,metric=(n,u,t)=>`<div><div class="num">${n} <small>${u}</small></div><div class="hint">${t}</div></div>`
const ch=['调研结论','链状材料','反谐振导光','研究基础','薄膜的光学影响'],start=[0,2,4,6,12]

$('nav').innerHTML=ch.map((c,i)=>`<button onclick="go(${start[i]})"><span>${fmt(i+1)}</span>${c}</button>`).join('')
$('index').innerHTML=icon("M4 5h16M4 12h16M4 19h16")+'目录'
$('full').innerHTML=icon("M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6")
$('prev').innerHTML=icon('M20 12H4m7-7-7 7 7 7');$('next').innerHTML=arrow;$('exit').innerHTML=icon('M5 5l14 14M19 5 5 19')
function cover(){
let defs=grad('shell',['#58737c','#ebf3f5','#fdfefe','#c4d7db','#b6cbd0','#708995','#e2edee','#496879','#203f50','#72909f','#ced9db','#526a77'])+grad('rim',['#819aa7','#eef6f7','#a2bbc4','#f3f7fa','#557383','#bacbcf','#fff','#778f9b'],2)+grad('inside',['#b8d3de','#6c929f','#284655','#0c2836','#0a2431','#254654','#6b92a4','#d7e8eb','#557585'])+grad('end',['#153745','#547783','#224556','#6b8791'],2)+grad('tube',['#374e5a','#f7fbfb','#c2dce1','#effafb','#a9c4cd','#7195a0','#345466','#aac1c9','#26424f'])+grad('rim2',['#ffffff','#b7cdd4','#f5ffff','#95afb9','#effafb','#859da4'],1)+grad('film',['#e96635','#fcad76','#ba351c','#fb8052','#903320','#f2a081','#c43c23'],2)+grad('film2',['#812e1b','#f88353','#ffa86d','#c24422','#88301c','#d85a33','#ffb589','#983b1c','#64291b'])+grad('air',['#567984','#163444','#081e2b','#122f3c','#48717c'],2)
let k=.726,front=(x,y,r,fill,stroke='none',w=1)=>el(x,y,r*k,r,fill,stroke,w)
let wall=(x,y,r,len,fill,opacity=1)=>path(`M${x} ${y-r}h${len}v${2*r}h${-len}a${k*r} ${r} 0 0 1 0 ${-2*r}Z`,'none',0,fill,`opacity="${opacity}"`)
let body=wall(0,0,287,1040,url('shell'))+A(21,i=>{let y=[-281,-270,-267,-253,-240,-210,-188,-177,-149,-121,-107,-105,-26,55,129,159,170,193,252,262,277][i];return line(k*Math.sqrt(287**2-y**2),y,990,y,'#fff',i%4==1?3:.85)+''})
let scene=front(0,0,287,url('rim'),'#5b7784',1.2)+front(0,0,284,'none','#faffff',1.2)+front(0,0,263,url('inside'),'#e5f0f0',4)
let tubes=''
for(let [i,a] of [210,150,270,90,330,30].entries()){
 let x=188*k*Math.cos(a*pi/180),y=188*Math.sin(a*pi/180)
 let sh=wall(0,0,74,610,url('tube'))+front(0,0,74,url('rim2'),'#e3ebee',1.4)+front(0,0,67.4,url('film'),'#9f411f',.65)+front(0,0,62.5,url('film2'),'#ffb795',1.1)+`<clipPath id="cap${i}">${front(0,0,62,'#fff')}</clipPath>`+`<g clip-path="url(#cap${i})">`+front(15,0,60,url('air'))+front(38,0,63,url('inside'))+front(49,0,61,url('air'))+`</g>`+front(0,0,70.7,'none','#fff',1.1)
 tubes+=g(`translate(${x} ${y})`,sh)
}
let guide=path('M347 514L468 617H639','#536c73',1.5)+cir(347,514,5,red,'#fff',2)+label(639,648,'毛细管内壁 · 硒膜',ink,22,'end',570)+label(639,678,'结构示意，膜厚放大',soft,17,'end')
return svg(820,755,`<defs>${defs}<filter id="dif" x="-60%" y="-100%" width="230%" height="380%"><feGaussianBlur stdDeviation="28"/></filter></defs>`+`<g filter="url(#dif)" opacity=".23">${el(318,687,217,22,'#2d505a')}</g>`+g('translate(292 385) rotate(-30)',body+scene+`<clipPath id="jack">${front(0,0,262,'white')}</clipPath><g clip-path="url(#jack)">`+front(65,0,247,url('end'))+tubes+`</g>`+front(0,0,263,'none','#f7fbfc',1.1))+'<g class="guide">'+guide+'</g>','六管反谐振空芯光纤剖视，红色为管腔内侧硒膜，厚度放大')
}
const defs=`<svg style="position:absolute;width:0;height:0" aria-hidden="true"><defs><radialGradient id="atom" cx=".34" cy=".23" r=".79"><stop stop-color="#fff1da"/><stop offset=".14" stop-color="#ffb184"/><stop offset=".38" stop-color="#eb6136"/><stop offset=".81" stop-color="#a32b16"/><stop offset=".95" stop-color="#702112"/><stop offset="1" stop-color="#b64e2e"/></radialGradient>${grad('glass',['#83a8b3','#e6f4f6','#c5dce3','#64939f'])}${grad('aqua',['#125366','#287b89','#0a414e'])}${grad('fog',['#a9cdd7','#f3f8f8','#cddee1'])}${grad('heat',['#d44a25','#ee9861','#d4c6a1','#99c1c3','#68a6ba'],1)}</defs></svg>`
function atoms(n,len,r,phase=0,spread=1){
const nodes=Array.from({length:n},(_,i)=>{let a=i*2*pi/3+phase;return [i*len/(n-1),Math.cos(a)*r*spread,Math.sin(a)*r]})
let objs=[]
nodes.forEach(([x,y,z],i)=>{if(i){let [u,v,d]=nodes[i-1];objs.push([(d+z)/2-2*r,line(x,y,u,v,'#732b1d',r*.59)+line(x,y-1,u,v-1,'#ee8454',r*.32)])}
objs.push([z,cir(x,y,r*(.61+.082*z/r),url('atom'))])})
return objs.sort((a,b)=>a[0]-b[0]).map(o=>o[1]).join('')
}
const micro=(mode,ww=320)=>svg(ww,190,rect(0,0,ww,190,mode===2?'#ebefea':'#e9efee',3)+(mode==0?A(6,i=>g(`translate(${i%3*105+53} ${i<3?51:137}) rotate(${[17,81,44,135,177,22][i]})`,i%3==0?A(8,j=>cir(Math.cos(j*pi/4)*28,Math.sin(j*pi/4)*28,10,url('atom'))):path('M-36 -19l17 23 19 5 20 -18 17 20','#a4462d',7)+[[-36,-19],[-19,4],[0,9],[20,-9],[37,11]].map(([x,y])=>cir(x,y,11,url('atom'))).join(''))):A(6,i=>g(`translate(${i%3*105+55} ${i<3?49:141}) rotate(${mode===2?0:[-32,5,74,37,83,-19][i]})`,A(4,j=>g(`translate(-37 ${-28+j*19})`,atoms(7,74,7,.2,.65)))))),'薄膜微观有序度示意')
function tube2(mode){
let s='',cnt=mode===0
if(cnt){
 s=rect(26,60,471,84,'#e3e9e8',4)+A(2,j=>g(`translate(25 ${j?144:60})`,A(16,i=>g(`translate(${i*29} 0)`,path('M0 -17L10 0L0 17M10 0H29',soft,2.6)+cir(10,0,4.6,ink)+cir(0,-17,4,ink)+cir(0,17,4,ink)))))+line(42,102,480,102,'#995036',7)+A(15,i=>cir(43+i*31,102,12,url('atom')))+label(260,200,'线性 Se 链',red,21)
}else{
 s=A(2,i=>g(`translate(25 ${i?176:28})`,rect(0,-14,470,28,url('glass'),2)+rect(0,i?-21:14,470,7,red)))+label(260,111,'保留空气通道',ink,24)+axis(110,132,405,132,sea,2)
}
return svg(520,217,s,cnt?'纳米管限域一根硒链':'毛细管壁纳米薄膜，厚度放大')
}
function xs(mode=0,sym=false){
let c=sym?'#d7e7e9':'#cadbdb',col=sym?'#bbd9dc':ink,core=sym?'#123e4b':mode===0?'#eeeee2':'#e7eeee'
let s=cir(0,0,192,sym?'#315563':'#c0d2d6')+cir(0,0,177,core)+ring(i=>{
let on=sym?(mode===0||mode===2||i%3===0):true
let r=cir(0,-127,50,sym?'#6c9ca6':'#78a4af',sym?'#a9c4c7':'#50818f',1)+cir(0,-127,48,sym?'#092c39':mode==1?'#fff1e6':'#f9fbf9')
if(sym){if(on)r+=cir(0,-127,45,'none','#ff9874',5)
if(mode===2)r+=g(`translate(0 -127) rotate(${-60*i})`,axis(-29,0,29,0,'#ffd1ba',3))
}else{if(mode==0||mode==2)r+=path('M-44 -102A50 50 0 0 0 44 -102',red,4)
if(mode==1||mode==2)r+=cir(0,-127,46,'none',mode===2?sea:red,3)}
return r})
if(!sym)s+=cir(0,0,77,'none','#8a999b',1.3).replace('stroke-width','stroke-dasharray="6 5" stroke-width')+label(0,-6,'空芯',ink,20)+label(0,21,'60 μm',ink,19)
else s+=axis(-61,0,65,0,'#f4b395',2.5)+axis(0,61,0,-65,'#7addcb',2.5)+label(69,24,'X','#ffcaaa',21)+label(17,-65,'Y','#8de3d6',21)
return svg(470,405,g('translate(235 202.5)',s),'六管反谐振光纤截面，膜厚已放大')
}



const opening=`<div class="cover" data-enter><div class="kicker">专题调研　/　硒与光纤</div><h1>一维链状材料与<br>空芯光纤的集成<span>从纳米限域到各向异性薄膜</span></h1><p>微米孔道难以靠几何限域稳定单根硒链。<br>可让硒<strong>在内壁成膜</strong>。关键在于形成有序的螺旋链，并控制<strong>链轴取向</strong>。</p><div class="controls">${btn('04　研究基础',6,'primary')}${btn('05　光学影响',12)}</div></div>${art(cover(),'','heroArt')}`



const sources={
cnt:['Adv. Mater. · 2025','Flexible Selenium Nanowires with Tuneable Electronic Bandgaps','10.1002/adma.202501821','图 2d 与相应原子模型。0.73 nm 指该样品的碳纳米管内径，管内观察到线性原子链。'],
geo:['Crystals · 2021','Geometrical Scaling of Antiresonant Hollow-Core Fibers for Mid-Infrared Beam Delivery','10.3390/cryst11040420','图 1 的六管建模参数。内径和间隙由外径、壁厚及芯径推算。'],
mat:['Energy Environ. Sci. · 2025','Intrinsic point defect tolerance in selenium for indoor and tandem photovoltaics','10.1039/D4EE04647A','三方硒沿 c 轴的螺旋链及其晶格堆积。'],
no:['Gampel & Johnson · JOSA 1969','Index of Refraction of Single-Crystal Selenium','10.1364/JOSA.59.000072','单晶 1.15 μm 处 nₒ = 2.737、nₑ = 3.573，各自报告误差 ±0.008。仅作为量级示例。'],
amo:['Toreniyaz 等 · 2026','Photoelectric Properties of Amorphous Selenium Thin Films Deposited by Thermal Evaporation','10.32604/cl.2026.081101','图 1 的非晶与晶态硒结构、拉曼与衍射表征。'],
cer:['Jouin 等 · Adv. Eng. Mater. 2024','Internal Ceramic Protective Coating of Hollow-Core Fibers','10.1002/adem.202302209','Kagome 型空芯光纤，铝硅酸盐保护层。20–30 nm 对应作者优化后的样品。'],
xiao:['Xiao 等 · Adv. Mater. 2023','Optical Fibers Embedded with As-Grown Carbon Nanotubes for Ultrahigh Nonlinear Optical Responses','10.1002/adma.202303046','光子带隙空芯光纤中的内壁 CVD 生长和可饱和吸收。'],
ch:['Chiera 等 · Thin Solid Films 2015','Vapor deposition coating of fused silica tubes with amorphous selenium','10.1016/j.tsf.2015.08.043','图 2、图 3。题目强调非晶沉积，文章同时报告了高温段的三方硒针晶。'],
ca:['Caño 等 · Adv. Energy Sustain. Res. 2025','Oriented for Efficiency: Textured Se Thin Films Fabricated by Vapor Transport Deposition for Emerging Photovoltaic Applications','10.1002/aesr.202500189','图 2、图 4 及实验部分。平面光伏基底的温度与织构关系仅在文中条件下成立。'],
bn:['Cheng 等 · JACS 2025','Vertically Stacked Boron Nitride/Graphene Heterostructure for Tunable Antiresonant Hollow-Core Fiber','10.1021/jacs.5c09658','根据摘要核对膜厚和非线性调制深度。两个范围的端点没有逐项配对。'],
hbn:['hBN 光学常数 · 2023','Hexagonal boron nitride nanophotonics: a record-breaking material for the ultraviolet and visible spectral ranges','https://pubmed.ncbi.nlm.nih.gov/37139604/','材料本征双折射的独立测量。不能直接作为光纤模式双折射。'],
vo:['Huang 等 · Opt. Lett. 2020','Optical modulation in hybrid antiresonant hollow-core fiber infiltrated with vanadium dioxide phase change nanocrystals','10.1364/OL.396311','VO₂ 纳米晶的温致相变，S、C、L 通信波段的损耗调制。'],
mo:['Zhong 等 · Adv. Mater. 2025','2D Molybdenum Disulfide Embedded Photonic Crystal Fiber for all-Fiber Phase Retarder','10.1002/adma.202504464','选择性化学气相沉积破坏材料分布的圆对称性。拍长是相位积累 2π 所需长度。'],
mos:['华南师范大学 · 2025','团队介绍 · 二维材料光纤相位延迟器','https://physics.scnu.edu.cn/a/20250826/13064.html','选孔生长工艺及生长长度。'],
sun:['Sun 等 · Sci. Rep. 2025','Design and fabrication of metasurface engineered antiresonant fibers for polarization dependent terahertz wave modulation','10.1038/s41598-025-10347-w','图 7–9。4 mm 芯径、16 cm 样品。约 7 dB 是 1 THz 处输出功率谱密度差。'],
sym:['Steel 等 · Opt. Lett. 2001','Symmetry and degeneracy in microstructured optical fibers','10.1364/OL.26.000488','从波导横截面对称性理解理想微结构光纤基模的简并。'],
jy:['Yerolatsitis 等 · JLT 2020','Birefringent Anti-Resonant Hollow-Core Fiber','10.1109/JLT.2020.3000706','不同壁厚。1550 nm 处测得群双折射 4.4 × 10⁻⁵，对应相双折射 2.5 × 10⁻⁵。'],
wang:['Wang 等 · Nanophotonics 2026','Polarizing Antiresonant Hollow-Core Fiber','10.1002/nap2.70382','双环双壁厚样品的传播损耗与偏振消光比，按期刊发表摘要。'],
disp:['Light Sci. Appl. · 2017','Resonance-enhanced multi-octave supercontinuum generation in antiresonant hollow-core fibers','https://www.nature.com/articles/lsa2017124','展示共振附近色散变化的影响。并非硒膜光纤的数据。'],
mk:['Markos · Sci. Rep. 2016','Thermo-tunable hybrid photonic crystal fiber based on solution-processed chalcogenide glass nanolayers','10.1038/srep31711','PCF 空气孔内的 As₂S₃ 玻璃纳米层改变传输窗口，高折射率玻璃膜同样能引起共振。']
}



function porous(t){
let a=rect(42,143,436,40,url('glass'))+label(260,171,'石英',ink,19)
return svg(520,206,a+(t?A(12,i=>path(`M${45+34*i} 143 q${i%2?-40:40} -55 44 -52t-6 52`,i%2?ink:sea,4))+label(260,48,'管壁上的碳纳米管',ink,21):rect(42,18,436,37,url('glass'))+rect(42,55,436,8,red)+rect(42,135,436,8,red)+label(260,107,'空气芯',ink,22)+label(260,43,'石英',ink,19)),'内壁覆盖示意')
}
function texture(curved){
if(curved)return svg(520,248,path('M42 99 Q260 327 478 99','#83a5b0',23)+A(9,i=>{let x=65+i*48.75,u=(x-42)/436,y=99+456*u*(1-u),a=Math.atan((456/436)*(1-2*u))*180/pi;return g(`translate(${x} ${y}) rotate(${a})`,axis(0,-16,0,-81,red,3)+cir(0,-14,4,red))})+label(260,55,'局部法向随位置改变',ink,22),'管壁各处法向示意')
return svg(520,248,rect(21,191,478,22,url('glass'))+rect(21,185,478,6,soft)+line(260,38,260,182,'#a9babb',1,'5 5')+label(133,36,'较低基底温度',ink,21)+label(386,36,'110–120 °C',red,22)+A(4,i=>g(`translate(54 ${71+i*29}) rotate(${i%2?1.2:-1.2})`,atoms(10,156,10,.3,.86)))+A(6,i=>g(`translate(${302+i*32} 175) rotate(${-90+(i%3-1)*2})`,atoms(8,108,10,.3,.8)))+label(130,241,'偏面内',sea,20)+label(390,241,'偏法向',red,20),'不同温度下链轴择优取向示意')
}
function lattice(){
let cells=''
for(let y=-3;y<=3;y++)for(let x=-5;x<=5;x++){let u=x*35+17.5*(Math.abs(y)%2),v=y*30.3;if(Math.abs(u)<195&&Math.hypot(u,v)>10)cells+=cir(u,v,12.5,wh,y===0?red:'#91aab0',y===0?4:2)}
return svg(520,225,g('translate(260 112)',cells+cir(0,0,11,sea)),'选择性覆盖一排微孔的 PCF 示意')
}
function stripe(){
let rods=A(8,j=>{let x=-21+j*6,y=Math.sqrt(29**2-x*x);return line(x,-72-y,x,-72+y,red,3)})
let t=ring(i=>cir(0,-72,33,wh,'#68929b',2.5)+(i%3===0?rods:''),90)
return svg(520,225,g('translate(260 112)',cir(0,0,108,pale,'#88a2aa',2)+t)+axis(248,127,248,87,ink,2)+axis(248,127,290,127,ink,2),'两个包层管引入金属条纹的方位示意')
}
function layerArt(){
return svg(590,368,g('translate(48 44)',A(3,i=>{
let y=[190,161,97][i],h=[70,15,50][i],colors=[['#d5e6e8','#8cb4bf','#6494a2'],['#2e505c','#172d3c','#355660'],['#ffb394','#ce5031','#a23920']][i]
return path(`M0 ${y}l278 45 127 -72 -278 -45Z`,'none',1,colors[0])+path(`M0 ${y}l278 45v${h}l-278 -45Z`,'none',1,colors[1])+path(`M278 ${y+45}l127 -72v${h}l-127 72Z`,'none',1,colors[2])
})+[[88,'BN'],[142,'石墨烯'],[196,'石英']].map(([y,t],i)=>line(366,y,431,y,'#b9dcdf',1.5)+cir(366,y,3,i===0?'#f79b76':'#b9dcdf')+label(445,y+7,t,'#deeeeb',21,'start')).join('')+label(10,-12,'BN / Gr　叠层示意','#b9dcdf',19,'start')),'膜厚放大的复合层示意')
}
function depo(){
let a=rect(32,68,522,24,url('glass'))+rect(32,205,522,24,url('glass'))
return svg(590,340,label(35,36,'约 483 K',red,23,'start',600)+label(551,36,'≤ 363 K',sea,23,'end',600)+a+line(279,49,279,255,'#9cacae',1.5,'5 6')+A(19,i=>{let x=40+i*11.9,h=20+i*15%47;return path(`M${x} 205l${h*.38} -${h}L${x+7} 205Z`,'none',1,i%2?red:'#872c21')+path(`M${x} 92l${h*.54} ${h*.67}L${x+5} 92Z`,'none',1,i%2?'#bd4931':'#ec865c')})+rect(301,192,252,13,'#bc6c4d')+rect(301,92,252,13,'#bc6c4d')+rect(33,270,520,8,url('heat'),4)+label(36,318,'t-Se 针晶',ink,22,'start')+label(548,318,'非晶沉积',ink,22,'end'),'沿温度梯度的两段管壁沉积示意，非显微照片')
}

function localDir(n){
let s=path('M64 269l274 58 198 -130 -274 -58Z','#6a969d',1.5,'#e1eeed')+path('M64 269l274 58v21L64 290Z','none',0,'#88b0b9')+path('M338 327l198 -130v21L338 348Z','none',0,'#628e98')
for(let j=0;j<3;j++)for(let i=0;i<4;i++){
let x=250+67*i-52*j,y=165+14*i+36*j,a=n===0?[23,-105,77,-35,8,46,-40,82,-22,-80,125,35][i+4*j]:[0,-33,-90,12][n]
s+=g(`translate(${x} ${y}) rotate(${a}) translate(${n===2?0:-29} 0)`,atoms(n===2?9:6,n===2?77:56,7.6,1,.87))}
s+=axis(54,107,54,40,ink,2)+axis(54,107,133,124,ink,2)+axis(54,107,124,61,ink,2)+label(54,25,'x 法向',ink,19)+label(102,150,'y 周向',ink,19)+label(161,58,'z 轴向',ink,19)
return svg(600,380,s,'局部管壁的法向、周向、纤轴与链取向')
}
function twoFilm(){
return svg(540,342,rect(35,131,470,70,url('glass'))+rect(35,201,470,16,red)+label(43,95,'空气芯',ink,19,'start')+label(47,175,'石英',ink,21,'start')+label(466,245,'t-Se',red,20)+line(466,217,466,226,red,2)+label(43,282,'管腔空气',ink,19,'start')+axis(120,31,220,130,sea,3)+axis(220,130,320,31,sea,3)+path('M220 131L252 201L284 131L317 201L353 131',sea,2.3)+axis(284,131,383,31,sea,2)+axis(252,201,259,217,red,2.5)+axis(259,217,358,316,red,2.5)+label(351,111,'反射',sea,19,'start')+label(368,319,'穿壁',red,20,'start'),'平板近似中的多束反射与穿壁光，方向和厚度示意')
}
function impulse(diff){
return svg(520,180,A(2,j=>{let s='';for(let i=0;i<=420;i++){let x=i/420,v=Math.sin(2*pi*(x*(4+(diff?0:j*.25))))*27*(diff?Math.exp(-x*(j*2.7+.08)):1);s+=(i?'L':'M')+(58+i)+' '+(47+j*84-v)}
return line(58,47+j*84,481,47+j*84,'#a5b9b8',1)+path(s,j?red:sea,3.1)+label(24,53+j*84,j?'y':'x',j?red:sea,23)})+line(478,5,478,171,ink,1.4,'5 5'),'两正交偏振的相位积累或衰减示意')
}


const pages=[],add=(title,tag,ids,note,body,cls='')=>pages.push({title,tag,ids:ids.split(' '),note,body,cls})
add('从纳米限域到各向异性薄膜','调研结论','cnt geo ch ca','本汇报聚焦三方硒。研究目标是保留空气芯并利用内壁的有序链状晶体。硒蒸气能进入孔道、内壁能够成膜、晶相和取向可控，是不同层次的证据。',opening,'hero')
add('毛细管内径约为碳纳米管的 5.2 万倍','尺度比较','cnt geo','37.8 μm = 37 800 nm，除以 0.73 nm 约为 51 781。这是两个具体样例。图中两段通道分别放大，不能按图示宽度比较尺寸。碳管中的线性单链与 t-Se 里的螺旋链也有不同原子构型。',
pair(unit('限域实验　/　碳纳米管','0.73 nm　管内径',tube2(0),'透射电镜观察到线性硒原子链。管腔与原子结构的尺度相近，限制了横向排列。','cnt'),unit('几何模型　/　包层毛细管','37.8 μm　管内径',tube2(1),'外径 39 μm，减去两侧各 0.6 μm 的管壁。孔道容得下大量晶粒，缺少单链限域。','geo'),'two')+end('集成思路','以管壁为生长表面，保留中间的空气通道。两图独立放大，硒膜为目标形态。'))
add('三方硒的螺旋链决定了光学主轴','微观结构','mat no','三方硒是许多螺旋链有序堆积而成的晶体。链内共价键与链间作用不同，电子云沿不同方向的极化响应也不同。这里的 nₑ 是主折射率，实际非常光折射率还与传播方向有关。模型只展示一条链。',
pair('<div>'+art('','helix')+rng('rot','绕链轴旋转原子模型',0,360,1,24,'°')+'</div>',desc(`<div><h3>链轴是晶体的 <i>c</i> 轴</h3><p>硒原子以共价键相连，沿 <i>c</i> 轴排成螺旋链。沿链与跨链的电子极化响应不同。</p></div><div class="calc lined">${metric('2.737','','寻常主折射率 nₒ')}${metric('3.573','','非常主折射率 nₑ')}</div><p class="sub">单晶实验　λ = 1.15 μm，主折射率差为 <strong>0.836</strong>。</p>`))+end('材料与器件','多晶薄膜中晶轴的排列，以及导模在膜中的场分布，共同决定光纤能感受到多大的差异。'))
add('结晶以后，还要看晶粒是否朝向一致','链结构与织构','amo mat ca','图为原子有序度的概念示意。非晶硒也可含短程有序链段。衍射可辨认物相，判断取向还需角度分辨信息。随机取向是否适合用标量近似，还取决于晶粒尺寸与孔隙。',
'<div class="trio">'+unit('01　局部有序','非晶硒 · a-Se',micro(0),'局部可有链段或环，缺少统一的长程晶格。')+unit('02　晶粒内有序','随机多晶 · t-Se',micro(1),'每个晶粒都有螺旋链。许多晶粒方向随机，宏观方向差异可能被平均。')+unit('03　晶粒间有偏向','择优取向 · t-Se',micro(2),'较多晶粒的链轴朝向同一方向，薄膜更可能保留可测的光学各向异性。')+'</div>'+end('两个判断','晶相说明形成了什么结构。织构描述许多晶粒的晶轴如何分布。'))
add('一层石英薄壁，两侧是不同的气体通道','六管截面','geo','图中六个管腔沿轴向延伸。芯区可经管间隙横向连通，但不能直接穿过石英进入管腔。若所有端口同时开放，两个表面都可能发生沉积。外套厚度与涂层厚度用于示意。',
pair(art('','sectionFig'),desc(`<div class="calc">${metric('39','μm','毛细管外径')}${metric('0.6','μm','石英壁厚')}</div><div><h3>硒会沉积在哪一面？</h3>${seg('surfaces',['朝空芯一侧','管腔内壁','两侧'],1)}</div><p id="surfaceText" aria-live="polite"></p><div class="hint">六管模型的芯径为 60 μm，邻管间隙为 10.5 μm。彩色线条放大了涂层厚度。</div>`)))
add('薄壁发生共振时，光更容易漏出空芯','裸壁基线','geo disp','局部空气／石英／空气平板，b = β/k₀ = 0.9999。石英层相位 δ = 2πt√(nₛ²−b²)/λ。当 δ = mπ，平板透射增强，靠近两共振之间的反谐振波长时则反射较强。真实光纤损耗还受壁模耦合等因素影响。',
pair(art('','barePlot','graph'),desc(`<h3>改变石英壁厚</h3>${rng('silica','石英壁厚 t',500,700,5,600,'nm')}<div class="lined"><div class="equation">λ₁ = 2<i>t</i> √(nₛ² − b²)</div><div id="bareRead" aria-live="polite"></div></div><p class="hint">局部 TE 波，nₛ = 1.45，b = β/k₀ = 0.9999。取第一阶共振。</p>`),'split chartLayout')+end('读图方向','纵轴越高，横向穿过石英的功率越多。纤芯沿轴向的传输通常会在附近出现损耗峰。'))
add('复杂孔壁能做薄膜，也能直接生长一维材料','内壁沉积　/　实验','cer xiao','左侧是 Kagome 型空芯光子晶体光纤的内壁保护。Kagome 是网格包层，光子带隙光纤则靠包层的周期性结构形成禁带。这里两种纤型都与后面的单环六管反谐振光纤不同。右侧在光子晶体光纤内用化学气相沉积法生长碳纳米管，图示不代表实测的管轴方向。两者都给出孔内材料集成经验，尚不能证明硒的连续成膜和有序结晶。',
pair(unit('Kagome 空芯光纤　·　溶胶凝胶','20–30 nm　铝硅酸盐层',porous(0),'泵入前驱液，热处理后得到致密非晶层。涂层改善了铷蒸气环境下的使用寿命。','cer'),unit('光子带隙空芯光纤　·　CVD','碳纳米管直接长在孔壁上',porous(1),'以碳纳米管为可饱和吸收体，在约 1064 和 1561 nm 展示了锁模激光。','xiao'),'two')+end('证据边界','两项工作分别验证了纳米薄层和一维材料的孔内集成。碳纳米管能工作，尚不足以证明其整体定向。'))
add('同一根石英管内，热端长针晶，冷端沉积非晶硒','气相沉积　/　Chiera 等 · 2015','ch','Chiera 等研究内径 4 mm 的熔石英管，论文主要目标为非晶膜。图 2–3 的局部结果特别关键。图中两个温度属于特定实验的壁面位置，不能作为微米毛细管的通用相界。硒源供给蒸气，壁温影响凝结和原子重排。高温有利于表面迁移和重排，也会增加再蒸发。入口沉积过多时，纵向覆盖可能不均匀。',
pair('<div>'+art(depo())+'<div class="labelrow"><span>管内壁沉积示意</span><span>依据论文图 2–3</span></div></div>',desc(`<div class="feature"><span class="num">4 <small>mm</small></span> 熔石英管内径</div><div class="lined"><h3><em>约 210 °C</em>　出现三方硒</h3><p>针状晶体的 X 射线衍射确认了三方晶相。</p></div><div><h3><span class="strong">≤ 90 °C</span>　观察到非晶沉积</h3><p>硒源提供蒸气，管壁温度影响吸附、再蒸发和原子重排。</p></div>`))+end('尺度限制','毫米管中的针晶证明了局部结晶。微米孔道内能否长成连续、定向的薄膜，仍需验证。'))
add('平面上的垂直取向，到了管壁就是径向','晶轴取向　/　实验与推断','ca','Caño 等在带界面层的平面光伏基底上研究气相输运沉积。基底材料、温度和成核条件共同影响织构。图中箭头只表示“若保持相同局部取向规则”的几何后果。管壁的面内方向也可能是轴向、周向或两者混合。',
pair(unit('文献实验　/　平面光伏基底','升高基底温度，链轴更偏向法向',texture(false),'气相输运沉积时，基底温度在 110–120 °C 更利于法向织构。较低温度有利于面内取向。','ca'),unit('几何推断　/　石英毛细管','沿壁面法向生长，对应局部径向',texture(true),'若相同规律能迁移到管壁，不同位置的链轴会朝向不同方向。面内取向又可分为轴向和周向。'),'two')+end('迁移限制','平面光伏基底和弯曲石英的界面不同，已有温度值不能直接当作孔内定向生长条件。'))
add('改变纳米层厚度，可以调节反谐振光纤的非线性','直接先例　/　Cheng 等 · JACS 2025','bn hbn','团队直接在反谐振空芯光纤中生长 BN/Gr 叠层。摘要报告 BN 厚度可控范围，以及非线性调制深度的提升，不能据此把 5 和 50 nm 与 4% 和 10% 一一对应。示意图仅表达层叠关系。hBN 具有本征各向异性，当前结果主要支持膜厚的作用。',
pair(art(layerArt()),desc(`<div><div class="badge">非线性光学调制深度</div><div class="num">4% <em>→</em> 10%</div></div><div class="lined"><h3>氮化硼厚度可控在 5–50 nm</h3><p>氮化硼改变薄壁共振，石墨烯处的光场强度随之变化，进而调节非线性光学响应。</p></div><p class="sub">这里的百分数描述非线性调制深度，不能直接换算为偏振消光比。</p>`))+end('与硒膜的联系','膜厚调谐已有实验先例。固定膜厚后，转动链轴还能让共振移动多少？'),'dark')
add('偏振控制可以改变相位，也可以改变功率','空间分布　/　对照实验','mo mos sun','MoS₂ 通过选择性生长改变横截面折射率分布，依赖孔位。太赫兹实验在两个包层管引入金属图案，4 mm 芯径、16 cm 样品。简化图只标出选择性覆盖方式。两项结果对应不同平台、波段与观测量。',
pair(unit('光子晶体光纤　/　选择生长','一排孔中的 MoS₂',lattice(),'选孔沉积打破截面对称性，使正交偏振积累相位差。实测拍长约 <strong>7.7 cm</strong>。','mo'),unit('太赫兹反谐振光纤　/　超表面','两根包层管上的金属条纹',stripe(),'条纹与管位共同改变偏振损耗。16 cm 样品在 1 THz 的两偏振功率谱密度相差约 <strong>7 dB</strong>。','sun'),'two')+end('归因问题','选择孔位或图案本身就能产生偏振差异。观察到分裂后，还需分离材料晶轴的贡献。'))
add('现有实验证据能支持到哪一步？','文献对照　/　研究基础','cer xiao ch ca bn vo mo sun','本次调研截至 2026 年 12 月 15 日，整理了可查阅的原始研究及公开摘要。未检得直接报道不能作为首创结论。每一行的样品和测量量不同。VO₂ 的温致损耗调制与 BN/Gr 的非线性调制深度不能直接比较。点击表中研究可查看原文入口。',`<table class="tbl"><thead><tr><th>相关研究</th><th>已经测得</th><th>尚不能据此推断</th></tr></thead><tbody>${[['cer','Jouin · 2024','Kagome 光纤内壁形成致密纳米保护层','t-Se 同样能连续成膜'],['ch','Chiera · 2015','毫米石英管内出现三方硒针晶','微米管内获得均匀晶膜'],['ca','Caño · 2025','平面硒膜的织构随基底温度变化','曲面石英上实现轴向取向'],['bn','Cheng · 2025','BN 膜厚调节反谐振光纤的非线性响应','独立改变晶轴能产生相同调制'],['vo','Huang · 2020','VO₂ 纳米晶相变带来约 60% 光损耗调制','硒晶化具备同样的可逆性'],['mo','Zhong · 2025','选孔生长 MoS₂ 引入相位延迟','偏振差已证明晶轴有序']].map(([id,t,a,b])=>`<tr><td>${ref(id,t)}</td><td>${a}</td><td>${b}</td></tr>`).join('')}</tbody></table>`+end('尚缺直接证据','石英反谐振空芯光纤内，尚未查到独立测量硒链取向，并据此解释共振谱变化的报道。'))

const modelLink='<button class="detail" onclick="openPanel(\'method\')">查看传输矩阵与模型边界　↗</button>'
const curves=`<div class="legend"><span class="bare" style="--c:${neutral}">裸石英</span><span style="--c:${sea}">链轴沿纤轴</span><span style="--c:${red}">链轴沿周向</span></div>`
add('石英上多一层硒，反射相位和振幅都会改变','复合薄壁　/　物理机制','geo mk disp','从空气芯向管腔作局部剖面。反射的复振幅取决于各层的相位、导纳及界面匹配。无吸收平板的反射降低意味着穿壁增强。真实损耗还包括散射、材料吸收、非理想几何与耦合。图中射线路径只标示分束关系。',
pair(art(twoFilm()),desc(`<div><h3>多一段传播相位</h3><p>硒层内的横向波矢与膜厚决定新增相位。晶轴取向也会改变横向波矢。</p></div><div class="lined"><h3>多一个界面</h3><p>石英与硒、硒与空气的反射系数不同。多束反射相干叠加，改变泄漏与共振。</p></div>${modelLink}`))+end('光谱后果','穿壁峰可移动，反射相位随波长的变化也会影响芯模色散。两层物理厚度直接相加会丢失界面信息。'))
add('转动链轴，电场会看到哪个折射率？','晶轴与偏振　/　单轴近似','no mat','单轴张量 ε = εₒI + (εₑ − εₒ) ĉĉᵀ。电场沿链轴的投影决定各向异性部分的权重。示意为局部展平壁段，忽略手性和吸收。局部入射面是 xz，TE 电场沿 y，TM 电场在 xz 面内。',
pair(art('','dirArt'),desc(`${seg('dirs',['随机','轴向 z','径向 x','周向 y'],3)}<div id="dirCopy" aria-live="polite"></div><div class="lined"><div class="equation">ε = ε<sub>o</sub> I + (ε<sub>e</sub> − ε<sub>o</sub>) ĉĉ<sup>T</sup></div><div class="hint">ĉ 表示链轴单位向量。局部入射面为 xz，TE 电场沿 y，TM 电场在 xz 面内。</div></div>`))+end('方向约定','x、y 是这一小片管壁的局部坐标。绕毛细管移动后，局部法向和周向也会随之改变。'))
add('相同膜厚下，链轴转向能让共振移动多少？','传输矩阵计算　/　局部平板模型','no geo','这里比较两种不同的理想取向样品。两条有膜曲线在每次调节后保持膜厚相同。TE 电场沿周向，换向会直接改变传播相位。TM 同时受法向和轴向分量影响，薄层传输矩阵中的导纳也随方向改变。本例 TM 两峰几乎重合，不能据此推断各向异性消失。曲线不含吸收，数值不是成纤测量。',
pair(`<div>${curves}${art('','spectrum','graph')}<div class="labelrow"><span>空气 / 石英 600 nm / 单面 t-Se / 空气</span><button class="detail" onclick="resetSpec()">恢复初值 ↺</button></div></div>`,desc(`${seg('pol',['局部 TE','局部 TM'])}${rng('seH','硒膜厚度 h',0,20,.1,10,'nm')}<div id="modelRead" class="lined" aria-live="polite"></div>${modelLink}`),'split chartLayout')+end('模型边界','仅计算横向穿壁。固定单晶折射率，忽略色散、吸收与曲率。峰距描述两种取向样品，不能当成整纤偏振分裂。'))
add('只测到一个共振峰，能反推出链轴方向吗？','厚度与取向　/　反例','no geo','两条线由同一个无吸收传输矩阵模型计算。将轴向样品作为目标，数值求解能产生相同 TE 峰位的周向膜厚。可见只用单个峰位同时反演厚度和取向没有唯一解。',
pair(`<div><div class="legend"><span style="--c:${sea}">轴向膜</span><span style="--c:${red}">周向膜</span></div>${art('','matchPlot','graph')}</div>`,desc(`${rng('known','轴向膜厚度',4,20,.1,10,'nm')}<div class="lined" id="matchRead" aria-live="polite"></div>${modelLink}`),'split chartLayout')+end('不能唯一确定','两种取向、两种厚度可以给出同一个 TE 峰。只有独立知道膜厚，才有条件把峰位变化归因于取向。'))
add('局部各向异性，何时能区分整纤两个偏振？','截面对称性　/　定性推断','sym jy mo','这里的 X、Y 属于整纤横截面。理想六管直纤保留六重旋转和镜面对称时，无手性线性模型中的两个基模简并。降低对称性后允许分裂，效应强弱要由全矢量模型计算。图中彩色圈代表被覆盖的毛细管，箭头表示共同的横向晶轴投影。',
pair(art('','symPic'),desc(`${seg('symModes',['六管等覆','仅一对管','统一横向轴'])}<div id="symText" aria-live="polite"></div><p class="hint">假定无弯曲、无应力扰动，忽略手性。示意仅判断对称性，不给出整纤双折射数值。</p>`))+end('判断依据','把几何形状和各点的介电张量一起旋转。若旋转 60° 后整个系统仍重合，局部方向性可以与基模简并共存。'),'dark')
add('两个偏振可以走得不同步，也可以衰减得不同','整纤观测量　/　几何实验','jy wang','左侧的拍频与相位差反映有效折射率实部差。右侧两偏振的衰减不同，可能来自泄漏或吸收。输出功率比还受初始激励与串扰影响。曲线示意相位与振幅含义，不是原始数据。',
pair(unit('相位差　/　不等壁厚','双折射改变相位积累',impulse(false),'Δφ = 2πL·Δn / λ。1550 nm 处测得群双折射 4.4 × 10⁻⁵，对应<strong>相双折射 2.5 × 10⁻⁵</strong>。','jy'),unit('功率差　/　双环双壁厚','选择性泄漏抑制一个偏振',impulse(true),'一个偏振更易耦合到有损包层模。10 m 样品报告<strong>消光比超过 21 dB</strong>，低损耗偏振低至 0.11 dB/m。','wang'),'two')+end('对照意义','两篇工作利用几何结构实现偏振控制。测到偏振响应后，还需区分几何、沉积位置和晶轴取向的贡献。'))
add('从单根硒链到取向薄膜，关键在三个尺度','调研结论　/　回到最初的问题','cnt ch ca bn sym','本次查到的证据支持分步可行性。尚未找到在石英反谐振空芯光纤内实现有取向证据的连续 t-Se 膜，并在控制膜厚与几何后独立测得链轴贡献的直接报道。文献汇报截至 2026 年 12 月。所有结构图均为原理示意。',
pair(desc(`<div class="story"><h3><em>01</em>　孔道决定集成形态</h3><p>微米孔道很难稳定孤立单链，内壁为硒提供了生长表面。</p></div><div class="story"><h3><em>02</em>　晶粒取向决定薄膜的方向性</h3><p>得到三方硒之后，还要看大量螺旋链能否保持共同取向。</p></div><div class="story"><h3><em>03</em>　截面对称性决定偏振能否分开</h3><p>共振可以整体移动，两个线偏振基模仍可能保持简并。</p></div>`),`<div><div class="kicker">待验证的物理问题</div><h3 style="font-size:1.65em;line-height:1.53;margin-top:.55em">控制住膜厚与晶相后，<br>硒链取向还能解释多少<br><em>反谐振光谱的变化？</em></h3><div class="controls"><button class="primary" onclick="openPanel('all')">全部文献 ${book}</button>${btn('回到光谱演示',14)}</div></div>`),'dark')
const chapter=i=>start.filter(v=>v<=i).length-1
const deck=$('deck'),panel=$('panel')
deck.innerHTML=defs+pages.map(({title,tag,ids,body,cls},i)=>`<section id="p${i+1}" class="${cls}" data-print="${fmt(i+1)} / 19　 ·　${ids.slice(0,3).map(k=>sources[k][0]).join('　 /　')}" aria-label="${fmt(i+1)}　${title}">${i?`<div class="meta"><div class="kicker"><span class="idx">${fmt(chapter(i)+1)} / ${fmt(i-start[chapter(i)]+1)}</span>${tag}</div><h2>${title}</h2></div>`:''}${body}<div class="printnotes"><b>${fmt(i+1)} / 19</b>${ids.slice(0,4).map(k=>{let [a,t,d]=sources[k];return '<a href="'+(d.startsWith('http')?d:'https://doi.org/'+d)+'">'+a+'</a>'}).join('')}</div></section>`).join('')


const B=.9999,NO=2.737,NE=3.573,NS=1.45
function layer(l,h,nx,ny,nz,tm){
let q=tm?nz*Math.sqrt(1-(B/nx)**2):Math.sqrt(ny*ny-B*B),Y=tm?nz*nz/q:q,d=2*pi*q*h/l
return [Math.cos(d),Math.sin(d)/Y,Math.sin(d)*Y]
}
function wall(l,h,dir,tm=false,t=600){
const [a,u,v]=layer(l,t,NS,NS,NS,tm),[c,d,e]=layer(l,h,...['x','y','z'].map(k=>dir===k?NE:NO),tm)
let y=Math.sqrt(1-B**2);if(tm)y=1/y
return 4/((2*a*c-u*e-v*d)**2+((a*d+u*c)*y+(v*c+a*e)/y)**2)
}
function peak(h,k,tm=false){
let a=1120,b=1700
for(let i=0;i<42;i++){let x=(a*2+b)/3,y=(a+2*b)/3;if(wall(x,h,k,tm)<wall(y,h,k,tm))a=x;else b=y}
return (a+b)/2
}
function match(h){
let peak0=peak(h,'z'),a=0,b=20
for(let i=0;i<26;i++){let m=(a+b)/2;if(peak(m,'y')>peak0)b=m;else a=m}
return [peak0,(a+b)/2]
}
function frame(id,xmin,xmax,ymin,ymax,xt,yt,xTitle,yTitle,draw){
let small=$(id).clientWidth<475,ww=small?485:765,hh=small?351:409,fs=small?16:18,mg=small?58:74,L=ww-30,T=49,H=hh-67
let X=a=>mg+(L-mg)*(a-xmin)/(xmax-xmin),Y=a=>H-(H-T)*(a-ymin)/(ymax-ymin)
let grid=label(7,21,yTitle,ink,fs,'start',600)+label(L,hh-4,xTitle,soft,fs,'end')+yt.map(a=>line(mg,Y(a),L,Y(a),'#c7d5d4',1)+label(mg-12,Y(a)+6,String(a),soft,fs,'end')).join('')+xt.map((a,i)=>line(X(a),H,X(a),H+5,soft)+label(X(a),H+27,String(a),soft,fs)).join('')+line(mg,H,L,H,soft,1)+line(mg,T,mg,H,soft,1)
let trace=(fn,color,w=3.1,dash='',n=1150)=>path(Array.from({length:n+1},(_,i)=>{let a=xmin+i/n*(xmax-xmin);return (i?'L':'M')+X(a).toFixed(2)+' '+Y(Math.max(ymin,Math.min(ymax,fn(a)))).toFixed(2)}).join(''),color,w,'none',dash?'stroke-dasharray="'+dash+'"':'')
$(id).innerHTML=svg(ww,hh,grid+draw(X,Y,trace,fs,L,H,small),yTitle+'随'+xTitle+'变化')
}
function bare(){
const t=+$('silica').value,k=2*t*Math.sqrt(NS*NS-B*B)
$('silicaO').textContent=t+' nm';$('bareRead').innerHTML=metric(k.toFixed(0),'nm','一阶穿壁共振')
frame('barePlot',960,1560,0,105,[1000,1125,1250,1375,1500],[0,25,50,75,100],'真空波长 λ / nm','横向穿壁功率透射率 / %',(X,Y,trace,fs,L,H)=>trace(w=>100*wall(w,0,'z',false,t),sea,3.5)+line(X(k),Y(100),X(k),H,red,1.4,'5 4')+cir(X(k),Y(100),5,red)+label(X(k),Y(100)-16,Math.round(k)+' nm',red,fs))
}
let tm=false
function spectrum(){
let h=+$('seH').value,az=peak(h,'z',tm),ay=peak(h,'y',tm)
$('seHO').textContent=h.toFixed(1)+' nm'
$('modelRead').innerHTML=`<div class="hint">两种取向的峰位间距</div><div class="num"><em>${Math.abs(ay-az).toFixed(tm?2:1)}</em> <small>nm</small></div><div class="sub"><span class="strong">轴向  ${az.toFixed(tm?2:1)}</span>　<em>周向  ${ay.toFixed(tm?2:1)}</em> nm</div>`
frame('spectrum',1150,1710,0,103,[1200,1320,1440,1560,1680],[0,25,50,75,100],'真空波长 λ / nm','横向穿壁功率透射率 / %',(X,Y,tr,fs,L,H)=>{
let out=tr(l=>100*wall(l,0,'z',tm),neutral,2.5,'6 6')
if(h>0)out+=tr(l=>100*wall(l,h,'z',tm),sea,3.3)+tr(l=>100*wall(l,h,'y',tm),red,3.3,tm?'8 5':'')
if(h===0)return out+label(X(1260),Y(100)-12,'三线重合',ink,fs)
if(Math.abs(X(ay)-X(az))<16){let mid=(X(ay)+X(az))/2;return out+label(mid,Y(100)-11,'两峰接近',ink,fs)}
for(let [v,c] of [[az,sea],[ay,red]]){let y=100*wall(v,h,c===sea?'z':'y',tm);out+=cir(X(v),Y(y),4.5,c)+line(X(v),Y(y)+7,X(v),H,c,1,'3 5')+label(X(v)+(v===az?-5:5),Y(y)-15,Math.round(v),c,fs,v===az?'end':'start',600)}
return out})
}
let cache={}
function matchPlot(){
let h=+$('known').value,[k,r]=match(h)
$('knownO').textContent=h.toFixed(1)+' nm'
$('matchRead').innerHTML=`<div class="hint">同一个局部 TE 共振</div><div class="num" style="font-size:2.5em">${k.toFixed(1)} <small>nm</small></div><p>轴向膜 <strong class="strong">${h.toFixed(1)} nm</strong><br>周向膜只需 <strong><em>${r.toFixed(2)} nm</em></strong></p>`
frame('matchPlot',0,20,1240,1680,[0,5,10,15,20],[1260,1350,1450,1550,1650],'硒膜厚度 h / nm','TE 穿壁峰波长 / nm',(X,Y,tr,fs,L,H)=>{
let s=['z','y'].map((dir,i)=>tr(x=>cache[x+dir]??(cache[x+dir]=peak(x,dir)),i?red:sea,3.4,'',100)).join('')+line(X(0),Y(k),L,Y(k),ink,1.5,'5 5')
for(let [v,c] of [[h,sea],[r,red]])s+=line(X(v),Y(k),X(v),H,c,1.6,'4 3')+cir(X(v),Y(k),6,c,wh,2)+label(X(v)+(v===r?3:7),Y(k)+(v===r?-13:25),v.toFixed(v===r?2:1),c,fs,v===r||v>17?'end':'start',600)
return s})
}
function select(id,i){[...$(id).children].forEach((e,j)=>e.setAttribute('aria-pressed',i===j))}
function bind(id,init,fn){[...$(id).children].forEach((e,i)=>e.onclick=()=>{select(id,i);fn(i)});fn(init)}
function resetSpec(){tm=false;select('pol',0);$('seH').value=10;spectrum()}
function helix(){
let a=+$('rot').value;$('rotO').textContent=a+'°'
$('helix').innerHTML=svg(620,273,line(22,137,592,137,soft,1.2,'6 6')+g('translate(50 137)',atoms(13,505,44,a*pi/180))+axis(54,238,556,238,ink)+label(583,245,'c',ink,28)+label(30,31,'t-Se　单条螺旋链示意',soft,20,'start'),'硒原子绕纤细虚线所示的晶体轴排列')
}
bind('surfaces',1,i=>{$('sectionFig').innerHTML=xs(i);$('surfaceText').innerHTML=['<em>红色</em>是小管面对中心空芯的外弧。中心空芯与管间隙相通，蒸气也可能扩散到弧面侧方。','<em>红色</em>是六根毛细管各自的内壁。硒蒸气从管端进入，石英壁隔开了管腔与中心空芯。','若两种入口都开放，<em>外弧</em>和<span class="strong">管腔内壁</span>都可能沉积。这时需要用双面覆膜模型。'][i]})
bind('dirs',3,i=>{$('dirArt').innerHTML=localDir(i);$('dirCopy').innerHTML='<h3>'+['随机取向　多方向平均','轴向　c ∥ z','径向　c ∥ x','周向　c ∥ y'][i]+'</h3><p>'+['细小晶粒若均匀随机取向，薄膜可能接近各向同性。等效折射率还取决于致密程度。','局部 TE 电场横跨链轴，采样 nₒ。TM 电场有 z 分量，也会感受到沿链响应。','局部 TE 仍采样 nₒ。与轴向情形相比，TM 需要同时考虑法向和轴向介电分量的交换。','局部 TE 电场平行于硒链，采样 nₑ。将链轴由 z 转向 y，直接改变了 TE 在膜内积累的相位。'][i]+'</p>'})
bind('symModes',0,i=>{$('symPic').innerHTML=xs(i,true);$('symText').innerHTML='<h3>'+['六重对称仍保留','选孔本身就能破坏对称性','介电张量选定横向方向'][i]+'</h3><p>'+['六根管上膜厚相同，链轴均沿纤轴或沿各自局部法向。整体共振可移动，正交线偏振基模仍简并。','只给一对相对管镀膜，即使材料是各向同性的，两种偏振也可能出现相位差或损耗差。','各管等厚，但链轴都偏向同一个横向方向。几何轮廓仍对称，材料响应已区分横向 X 和 Y。该排布是理想假设。'][i]+'</p>'})
bind('pol',0,i=>{tm=!!i;spectrum()})
for(let [id,f] of [['seH',spectrum],['known',matchPlot],['rot',helix],['silica',bare]]){$(id).oninput=f;f()}


const secs=[...deck.querySelectorAll('section')],reduced=matchMedia('(prefers-reduced-motion: reduce)')
let now=-1
function mark(n){
 if(now===n)return;now=n;const p=pages[n]
 $('count').innerHTML=`<b>${fmt(n+1)}</b> / ${pages.length}`
 $('progress').style.width=100*(n+1)/pages.length+'%'
 $('prev').disabled=!n;$('next').disabled=n===pages.length-1
 $('srcBtn').innerHTML=book+`<span>本页文献与讲解　·　${p.ids.length} 篇</span>`
 ;[...$('nav').children].forEach((el,i)=>{if(chapter(n)===i)el.setAttribute('aria-current','location');else el.removeAttribute('aria-current')})
 if(location.hash||n>0){try{history.replaceState(null,'','#p'+(n+1))}catch{}}
}
function sync(){
let n=0,y=deck.scrollTop+deck.clientHeight*.50
while(n<secs.length-1&&secs[n+1].offsetTop<=y)n++
mark(n)
}
function go(n,instant=false){
 n=Math.max(0,Math.min(n,pages.length-1));if(panel.open)panel.close();instant=instant||Math.abs(n-now)>1
 deck.scrollTo({top:secs[n].offsetTop,behavior:instant||reduced.matches?'instant':'smooth'})
 if(instant||reduced.matches)mark(n)
}
let wheelTime=0,wheelSum=0,blockUntil=0
deck.addEventListener('wheel',ev=>{
 if(panel.open||ev.ctrlKey||ev.metaKey||innerWidth<=980||Math.abs(ev.deltaX)>Math.abs(ev.deltaY)||secs[now].offsetHeight>innerHeight+3)return
 ev.preventDefault()
 let v=ev.deltaY*(ev.deltaMode===1?16:ev.deltaMode===2?innerHeight:1),t=performance.now()
 if(t-wheelTime>160||Math.sign(v)!==Math.sign(wheelSum))wheelSum=0
 wheelTime=t
 if(t<blockUntil){wheelSum=0;return}
 wheelSum+=v
 if(Math.abs(wheelSum)>=42){go(now+Math.sign(wheelSum));blockUntil=t+530;wheelSum=0}
},{passive:false})
function goByHash(){go((Number(location.hash.slice(2))||1)-1,true)}
if('scrollRestoration' in history)history.scrollRestoration='manual'
goByHash();deck.addEventListener('scroll',sync,{passive:true});W.addEventListener('hashchange',goByHash)
const link=id=>{let [author,t,d,n]=sources[id];return `<a href="${d.startsWith('http')?d:'https://doi.org/'+d}" rel="noreferrer noopener" target="_blank"><b>${author} ↗</b><span>${t}</span><p class="hint">${n}</p><small class="mono">${d.startsWith('http')?new URL(d).hostname:d}</small></a>`}
function openPanel(kind,id){
let p=pages[now],body='',heading='',extra=''
if(kind!=='index')extra=`<button class="quiet" onclick="openPanel('index')">汇报目录</button>`
if(kind!=='all')extra+=`<button class="quiet" onclick="openPanel('all')">全部文献 · ${Object.keys(sources).length}</button>`
if(kind==='index'){
heading='汇报目录'
body=`<div class="switcher"><a href="./">全部专题 ↗</a><a href="?topic=devices">光电器件</a><a href="?topic=dwcnt">双壁碳管</a></div><div class="hint">方向键或空格翻页　·　F 全屏　·　M 目录　·　S 文献　·　Esc 关闭</div>`+pages.map(({title},i)=>(start.includes(i)?`<h4>${fmt(chapter(i)+1)}　${ch[chapter(i)]}</h4>`:'')+`<button class="dlink" ${now===i?'aria-current="page"':''} onclick="go(${i})"><span>${fmt(i+1)}</span>${title}</button>`).join('')
}else if(kind==='method'){
heading='局部平板传输矩阵'
body=`<h4>约定</h4><p>从空芯沿局部法向穿过石英、硒膜到管腔，两侧空气相同。石英厚 600 nm，折射率 1.45，b = β/k₀ = 0.9999。忽略曲率、色散、吸收、手性和散射，界面平整。单晶 1.15 μm 处 nₒ = 2.737，nₑ = 3.573，光谱扫描中固定使用。</p><h4>主轴对齐时的层参数</h4><p>局部法向 x、周向 y、轴向 z。链轴对应方向取 nₑ，另两方向取 nₒ。石英三向相同。设各层主折射率为 nₓ、nᵧ、n<sub>z</sub>。</p><p class="equation">TE　q = √(nᵧ² − b²)，Y = q<br>TM　q = n<sub>z</sub> √(1 − b²/nₓ²)，Y = n<sub>z</sub>²/q</p><p>q 为归一化横向波矢，Y 为归一化光导纳。空气导纳 Y₀ 令所有主折射率为 1 求出。</p><h4>每层相位与矩阵连乘</h4><p class="equation">δ = 2πqh / λ<br>Mⱼ = [[cos δ, i sin δ / Y], [iY sin δ, cos δ]]<br>M = M<sub>石英</sub> M<sub>Se</sub></p><p class="equation">T = 4 / |M₁₁ + M₂₂ + Y₀ M₁₂ + M₂₁ / Y₀|²</p><p>图中以百分数显示 T，波长和厚度均以 nm 为单位。用数值搜索连续跟踪第一阶峰。模型自检包括裸壁解析峰位、无损能量守恒与零膜厚重合。</p><h4>适用范围</h4><p>该近似只计算局部横向穿壁功率，未求解整根光纤的本征模。任意倾斜光轴可能引入偏振混合，需使用 4 × 4 各向异性传输矩阵或全矢量模型。10 nm 连续膜是计算假设。</p>`+link('no')+link('geo')
}else if(kind==='all'){
heading='全部参考文献'
body='<p class="hint">按汇报主题排列。英文标题下附本页采用的证据与适用条件。原文在新标签页中打开。</p>'+Object.keys(sources).map(link).join('')
}else if(kind==='paper'){
heading='论文与证据范围';body=link(id)
}else{
heading=fmt(now+1)+'　文献与讲解';body=`<h4>${p.title}</h4><p>${p.note}</p>${[5,12,13,14,15].includes(now)?modelLink:''}<h4>本页文献</h4>`+p.ids.map(link).join('')
}
$('pt').textContent=heading;$('inner').innerHTML=`<div class="controls">${extra}</div>`+body
if(!panel.open)panel.showModal()
panel.scrollTop=0;$('exit').focus({preventScroll:true})
}
panel.addEventListener('click',e=>{if(e.target===panel&&e.clientX<panel.getBoundingClientRect().left)panel.close()})
async function full(){try{if(document.fullscreenElement)await document.exitFullscreen();else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();else openPanel('index')}catch{openPanel('index')}}
function advance(d){
let diff=secs[now].offsetTop-deck.scrollTop,remain=diff+secs[now].offsetHeight-deck.clientHeight
if((d===1&&remain>15)||(d===-1&&diff< -15))deck.scrollBy({top:d*Math.min(d===1?remain:-diff,deck.clientHeight*.68),behavior:reduced.matches?'instant':'smooth'})
else go(now+d)
}
W.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||panel.open||e.target.matches('input,textarea,select')&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(e.key))return
 let k=e.key.toLowerCase()
 if(k===' '&&e.target.closest('button')&&e.target.closest('section')===secs[now])return
 if(k==='arrowright'||k==='pagedown')go(now+1)
 else if(k==='arrowleft'||k==='pageup')go(now-1)
 else if(k==='arrowdown'||k===' '&&!e.shiftKey)advance(1)
 else if(k==='arrowup'||k===' '&&e.shiftKey)advance(-1)
 else if(k==='home')go(0)
 else if(k==='end')go(pages.length-1)
 else if(k==='m')openPanel('index')
 else if(k==='s')openPanel('src')
 else if(k==='f')full()
 else return
 e.preventDefault()
})
let resizeTimer
W.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{bare();spectrum();matchPlot();go(now,true)},130)})
document.fonts.ready.then(()=>{go(now,true)})
W.addEventListener('beforeprint',()=>{bare();spectrum();matchPlot()});W.addEventListener('afterprint',()=>{bare();spectrum();matchPlot()})
