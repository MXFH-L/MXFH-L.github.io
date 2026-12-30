(()=>{
'use strict';
const $=id=>document.getElementById(id),qa=s=>Array.from(document.querySelectorAll(s));
const slides=qa('main>section'),sheet=$('sheet'),sz=n=>String(n).padStart(2,'0');
const refs=[
['Science · 2014','Dai 等在 hBN 中测得最高 25 倍波长压缩，并通过薄片厚度调节波长。','https://doi.org/10.1126/science.1246833'],
['Nature Communications · 2023','图 1 展示 hBN 面内红外活性光学声子中 B、N 原子的反相位移。','https://www.nature.com/articles/s41467-023-43501-x'],
['Nature Communications · 2014','Caldwell 等研究 hBN 的两个双曲频带与深亚波长约束。','https://doi.org/10.1038/ncomms6221'],
['Science Advances · 2019','Chaudhary 等用黑磷改变 hBN 的面内色散。图 1 对比三维等频面与面内等频线。','https://doi.org/10.1126/sciadv.aau7171'],
['Nature Communications · hBN 色散模型','上双曲带采用补充材料中的洛伦兹参数。第 3 页忽略阻尼，第 7 页计入 hBN 损耗。','https://energyzhao.github.io/pdf/Sina_hBN_NC.pdf#page=11'],
['Advanced Optical Materials · 2024','Gong 等在 32.9 nm hBN / 49.5 nm Te 晶片中观察到面内各向异性。图 3 对应波矢比 1.29。','https://doi.org/10.1002/adom.202302804'],
['Physical Review B · 2024','二维各向异性材料本身也可产生手性近场。判定晶格贡献需要对照。','https://doi.org/10.1103/PhysRevB.110.L241408'],
['Journal of Physics: Condensed Matter · 2010','圆偏振共振 X 射线衍射区分三方 Te 的两个晶体对映体。','https://doi.org/10.1088/0953-8984/22/12/122201'],
['Physical Review B · 2026','Das 等从微观光学能带出发，解释 Te 中有限动量与天然旋光的联系。','https://doi.org/10.1103/srxs-4xfm'],
['Physical Review B · 2025','Urru 等计算一阶空间色散光学电导及 Te、Se 和石英的旋光谱。','https://doi.org/10.1103/56cw-5h19'],
['JOSA B · 2000','Nelson 的光活性表面极化激元模型中，场分布的一阶改变可与色散响应不同。','https://doi.org/10.1364/JOSAB.17.001571'],
['Hosur 等 · 2014','式 (3) 至 (8) 给出互易性约束下的一阶空间色散与界面项。对原子级界面仍需另行验证。','https://arxiv.org/pdf/1405.0752#page=1'],
['Physical Review A · 2020','Zhang 等理论分析各向异性与手性介质中斜向表面等离激元传播的手性判别。','https://doi.org/10.1103/PhysRevA.102.043502'],
['Nature Communications · 2026','李培宁等通过红外近场成像验证纳米褶皱对声子极化激元的导引。','https://www.nature.com/articles/s41467-026-77593-y'],
['Science Bulletin · 2026','李培宁等参与了方解石 / hBN 中边缘与体声子极化激元的定向传播研究。','https://doi.org/10.1016/j.scib.2026.11.038'],
['Advanced Functional Materials · 2023','姚永刚等用脉冲物理气相沉积分步控制 Te 纳米线成核与生长。','https://doi.org/10.1002/adfm.202211527'],
['Advanced Materials · 2026','姚永刚等参与了金属玻璃的脉冲电合成研究。该体系未验证 Se–Te 的手性选择。','https://doi.org/10.1002/adma.75714'],
['Te 介电响应 · Caldwell','块体寻常光折射率。','https://refractiveindex.info/?shelf=main&book=Te&page=Caldwell-o'],
['Te 介电响应 · Caldwell','块体非常光折射率。','https://refractiveindex.info/?shelf=main&book=Te&page=Caldwell-e']
];
const captions=['7 微米的光可以被压缩到多小？','光如何带动原子一起振动？','双曲色散为何允许更大的波矢？','各向异性衬底如何改变波前？','一维碲链的两种螺旋手性','高波矢下的天然旋光','两种界面假设下的信号','怎样区分体旋光与界面贡献？'];
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const state={waves:{value:25},bn:{},iso:{detail:2,cut:.46},fronts:{value:1.29},te:{},stack:{},chart:{value:30}};
for(const item of Object.values(state)) Object.assign(item,{time:0,yaw:0,tilt:0,paused:reduce.matches,detail:item.detail||0})
const ctxFor=c=>state[c.id]||state.chart;
let page=0,tick=0,start=0;
const motion=['waves','fronts','bn'];
function frame(canvas){
 const r=canvas.getBoundingClientRect(),dpr=Math.min(2.5,Math.max(1.5,window.devicePixelRatio||1));
 if(!r.width||!r.height)return;
 let W=Math.round(canvas.clientWidth*dpr),H=Math.round(canvas.clientHeight*dpr);
 if(W!==canvas.width||H!==canvas.height){canvas.width=W;canvas.height=H}
 const ctx=canvas.getContext('2d');ctx.resetTransform();ctx.clearRect(0,0,W,H)
 const fn=window.figs[canvas.id]||window.crystals[canvas.id]||window.drawDispersion;
 fn(canvas,ctxFor(canvas))
}
function repaint(){
 cancelAnimationFrame(tick)
 const surfaces=[...slides[page].querySelectorAll('canvas')];
 surfaces.forEach(frame)
 const c=surfaces[0];if(!c||!motion.includes(c.id)||document.hidden||sheet.open)return;
 const s=ctxFor(c);if(s.paused||s.detail)return;
 start=performance.now()
 const step=now=>{
   if(now-start>=1000/32){s.time+=Math.min(.12,(now-start)/1000);start=now;frame(c)}
   tick=requestAnimationFrame(step)
 }
 tick=requestAnimationFrame(step)
}
const icons={pause:'<path d="M8 5v14M16 5v14" stroke-width="3"/>',start:'<path d="M6 4v16l14-8z"/>',reset:'<path d="M3 5v6h6M3 11a9 9 0 1 1 2 7"/>'};
function setIcon(btn,icon,title){btn.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+icons[icon]+'</svg>';btn.setAttribute('aria-label',title);btn.title=title}
function playIcons(){
 qa('.play').forEach(btn=>{
   const s=ctxFor(btn.closest('section').querySelector('canvas'));
   btn.disabled=!!s.detail;
   setIcon(btn,s.paused||s.detail?'start':'pause',s.paused||s.detail?'播放动画':'暂停动画')
 })
}
qa('.play').forEach(btn=>btn.onclick=()=>{
 const s=ctxFor(btn.closest('section').querySelector('canvas'));
 s.paused=!s.paused;playIcons();repaint()
})
reduce.addEventListener('change',()=>{for(const v of Object.values(state))v.paused=reduce.matches;playIcons();repaint()})
qa('.reset').forEach(btn=>{setIcon(btn,'reset','复位视角');btn.onclick=()=>{const s=ctxFor(btn.closest('section').querySelector('canvas'));s.yaw=s.tilt=0;repaint()}})
qa('canvas.spin').forEach(c=>{
 let pos=null;
 c.tabIndex=0;c.title='拖动旋转，也可在图上按方向键调整视角';
 function rotate(dx,dy){
   const s=ctxFor(c);s.yaw+=dx;s.tilt=Math.max(-.8,Math.min(.62,s.tilt+dy));repaint()
 }
 c.onpointerdown=e=>{pos=[e.clientX,e.clientY];c.setPointerCapture(e.pointerId)}
 c.onpointermove=e=>{if(!pos)return;rotate((e.clientX-pos[0])*.012,(e.clientY-pos[1])*.009);pos=[e.clientX,e.clientY]}
 c.onpointercancel=c.onlostpointercapture=c.onpointerup=()=>pos=null
 c.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();e.stopPropagation();rotate(e.key==='ArrowLeft'?-.18:e.key==='ArrowRight'?.18:0,e.key==='ArrowUp'?-.1:e.key==='ArrowDown'?.1:0)}}
})
function updateChart(){
 const d=state.chart.value,row=window.scanData[state.chart.detail][60-d];
 $('thVal').textContent=d+' nm'
 $('compression').textContent='轴向 q/k₀ ≈ '+row[6].toFixed(1)
 for(const [id,i] of [['rvalues',2],['dvalues',4]]){
    const fmt=n=>Math.abs(n).toFixed(n>0?3:2)
    $(id).innerHTML='<span>P　'+fmt(row[i])+' ppm</span><span>G　'+fmt(row[i+1])+' ppm</span>'
 }
}
function update(){
 state.waves.value=+$('compress').value;
 $('ratio').textContent=state.waves.value+'×';
 $('waveLength').textContent=Math.round(7000/state.waves.value)+' nm'
 state.iso.cut=+$('cut').value/100;
 $('heightCut').textContent=$('cut').value+'%'
 $('shapeNote').textContent=['各向同性介质示意 · 等频面为球面','正介电常数的单轴介质示意 · 等频面为旋转椭球面','hBN 体材料示意 · 1460 cm⁻¹ · 忽略损耗'][state.iso.detail];
 state.fronts.value=+$('anis').value/100;
 $('aniVal').textContent=state.fronts.value.toFixed(2)
 const sign=state.stack.detail?'−':'+';
 $('odd').textContent='旋光项　'+sign+'γ';
 $('term').innerHTML=sign+' i γ<sub>ijl</sub> k<sub>l</sub>';
 state.chart.value=+$('thick').value; updateChart();playIcons();repaint()
}
qa('input').forEach(i=>i.oninput=update)
qa('.switch').forEach(group=>{
 group.setAttribute('role','group')
 Array.from(group.children).forEach((b,i)=>b.onclick=()=>{
    state[group.dataset.key].detail=i;
    for(const btn of group.children)btn.setAttribute('aria-pressed',String(btn===b))
    update()
 })
})
for(const can of qa('.plot canvas')){
 function drag(e){
   let rect=can.getBoundingClientRect(),w=rect.width,sz=Math.max(11,Math.min(w*.023,18));
   let x=(e.clientX-rect.left-2.9*sz)/(w-3.86*sz);
   $('thick').value=Math.round(60-x*50); update()
 }
 can.onpointerdown=e=>{can.setPointerCapture(e.pointerId);drag(e)}
 can.onpointermove=e=>{if(can.hasPointerCapture(e.pointerId))drag(e)}
}
function show(n,hash=true){
 if(sheet.open)sheet.close()
 page=Math.min(slides.length-1,Math.max(0,n))
 slides.forEach((s,i)=>{s.hidden=i!==page;s.classList.toggle('arrive',i===page)})
 Array.from($('progress').children).forEach((b,i)=>{if(i===page)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')})
 $('page').textContent=sz(page+1);$('pageName').textContent=slides[page].dataset.name;
 $('prev').disabled=page===0
 $('next').querySelector('span').textContent=page===7?'回到开篇':slides[page+1].dataset.name;
 $('next').title=page===7?'回到开篇 (Home)':'下一页 (→)'
 if(hash)history.replaceState(null,'',page?'#'+(page+1):location.pathname+location.search)
 window.scrollTo({top:0,behavior:'instant'});repaint();requestAnimationFrame(repaint)
}
slides.forEach((s,i)=>{let b=document.createElement('button');b.title=sz(i+1)+' '+s.dataset.name;b.setAttribute('aria-label',b.title);b.onclick=()=>show(i);$('progress').appendChild(b)})
$('next').onclick=()=>show((page+1)%8);$('prev').onclick=()=>show(page-1)
const models='<h3>第 7 页 · 连续膜灵敏度试算</h3><p>空气 / hBN / 连续 Te / 折射率 1.5 的支撑层，未引入间隙。扫描 hBN 厚度 60–10 nm。Te 固定 10 nm 或取 hBN 厚度的三分之一。计算频率与体参数固定，厚度同时改变波矢和场重叠。</p><p>4×4 传输矩阵求基模复波矢。P 采用局域互易磁电本构的标准边界。G 保留相同的一阶体响应，并采用对称化梯度项，对应不同的界面电极化。两者均为待验证的界面假设。</p><p>令传播方向为 x，表面法向为 z。左图是沿晶轴时 hBN 上表面横场与法向场的幅值比。右图比较 ±45° 传播的实波矢，两方向并非相反传播。图中取绝对值，实验判手性需保留复相位与差值符号。</p><p>K 为无量纲测试张量。hBN 计损耗，Te 取块体折射率并忽略吸收。曲线不能直接给出真实纳米线膜的旋光角或仪器读数。1 ppm 为百万分之一。</p>';
function dialog(mode){
 const toc=mode==='menu',focus=slides[page].dataset.refs.split(',').map(Number);
 if(page===6)focus.push(17,18)
 const row=i=>'<a href="'+refs[i][2]+'" target="_blank" rel="noopener noreferrer">'+refs[i][0]+' ↗</a><small>'+refs[i][1]+'</small>';
 $('sheetTitle').textContent=toc?'汇报目录':(mode==='cal'?'计算说明':'文献与说明 · '+sz(page+1))
 $('sheetBody').innerHTML=toc?captions.map((t,i)=>'<button data-go="'+i+'" '+(i===page?'aria-current="page"':'')+'><span>'+sz(i+1)+'</span>'+t+'</button>').join('')+'<p><small>← → 翻页　 M 目录　 S 文献　 F 全屏　 Esc 关闭</small></p><a href="/reports/1d-materials/">← 返回一维材料目录</a>':
  (page===6?models:'')+focus.map(row).join('')+'<details><summary>其他章节的参考文献</summary>'+refs.map((_,i)=>focus.includes(i)?'':row(i)).join('')+'</details>'
 if(toc)qa('[data-go]').forEach(b=>b.onclick=()=>show(+b.dataset.go))
 sheet.showModal();sheet.scrollTop=0;repaint()
}
$('toc').onclick=()=>dialog('menu');$('refs').onclick=()=>dialog('refs');$('modelNote').onclick=()=>dialog('cal')
$('dismiss').onclick=()=>sheet.close()
sheet.onclose=repaint;sheet.onclick=e=>{if(e.target===sheet){let b=sheet.getBoundingClientRect();if(e.clientY<b.top||e.clientY>b.bottom||e.clientX<b.left||e.clientX>b.right)sheet.close()}}
if(!document.fullscreenEnabled)$('full').hidden=true
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('full').hidden=true}}
document.onfullscreenchange=()=>{$('full').setAttribute('aria-label',document.fullscreenElement?'退出全屏':'进入全屏');repaint()}
document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey||sheet.open)return;
 const key=e.key.toLowerCase()
 if(key==='m')dialog('menu')
 if(key==='s')dialog('refs')
 if(key==='f'&&!$('full').hidden)$('full').click()
 if(e.target.matches('input')||((key===' '||key==='enter')&&e.target.closest('button,a')))return
 const index={'arrowright':page+1,'pagedown':page+1,' ':page+1,'arrowleft':page-1,'pageup':page-1,home:0,end:7}[key]
 if(index!=null){e.preventDefault();show(index)}
})
let swipe=null
document.addEventListener('touchstart',e=>{swipe=(!e.target.closest('button,input,dialog,a,.spin,.plot')&&e.touches.length===1)?e.touches[0]:null},{passive:true})
document.addEventListener('touchend',e=>{if(!swipe||sheet.open)return;const t=e.changedTouches[0],x=t.clientX-swipe.clientX,y=t.clientY-swipe.clientY;if(absX(x)>65&&absX(x)>absX(y)*1.7)show(page+(x>0?-1:1));swipe=null},{passive:true})
const absX=Math.abs;
function fromHash(){show((parseInt(location.hash.slice(1),10)||1)-1,false)}
window.addEventListener('hashchange',fromHash);window.addEventListener('resize',repaint)
document.addEventListener('visibilitychange',repaint)
fromHash();update();document.fonts.ready.then(repaint)
})();
