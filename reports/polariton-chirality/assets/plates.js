(()=>{
'use strict';
const ink='#102f39',soft='#486069',sea='#087576',amber='#b84b1f',rule='#b9cbc5',paper='#f7f7f0',tau=2*Math.PI;
const {sin,cos,abs,log10,PI}=Math;
const face='"Microsoft YaHei","PingFang SC",Arial,sans-serif';
function tools(canvas){
 const c=canvas.getContext('2d'), w=canvas.clientWidth,h=canvas.clientHeight;
 c.save(); c.scale(canvas.width/w,canvas.height/h);c.lineJoin='round';c.lineCap='round';
 function line(v,col=ink,width=1,dash=[],fill=null){
  c.beginPath();for(let i=0;i<v.length;i++){let [x,y]=v[i];if(i)c.lineTo(x,y);else c.moveTo(x,y)}
  if(fill){c.fillStyle=fill;c.closePath();c.fill()}
  if(width){c.setLineDash(dash);c.lineWidth=width;c.strokeStyle=col;c.stroke();c.setLineDash([])}
 }
 function grad(x1,y1,x2,y2,colors){let g=c.createLinearGradient(x1,y1,x2,y2);colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));return g}
 function disk(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,tau);c.fill()}
 function label(t,x,y,sz,col=ink,align='left',bold=400){c.fillStyle=col;c.font=bold+' '+sz+'px '+face;c.textAlign=align;c.textBaseline='middle';c.fillText(t,x,y)}
 function arrow(a,b,col,n=6){
  line([a,b],col,1.5);let q=Math.atan2(b[1]-a[1],b[0]-a[0]);
  line([b,[b[0]-n*cos(q-.46),b[1]-n*sin(q-.46)],[b[0]-n*cos(q+.46),b[1]-n*sin(q+.46)]],col,1,[],col)
 }
 return {c,w,h,line,grad,disk,label,arrow,done:()=>c.restore()}
}
function waves(can,s){
 const {c,w,h,line,grad,disk,label,done}=tools(can)
 const text=Math.min(21,Math.max(12,w*.026)),a=w*.736,depth=w*.195;
 const x0=.032*w,dy=h*.15,rise=h*.056,t=s.time/5;
 function sheet(base,n,A,warm){
   const light=warm?'#e79753':'#119394', dark=warm?'#9d3b12':'#04545f';
   const phase=.13-t;
   const val=u=>sin(tau*(u*n+phase)),N=Math.max(180,Math.ceil(n*19));
   const root=(u,v)=>[x0+u*a+depth*v,h*base-rise*u-dy*v]
   const pt=(u,v)=>{let [x,y]=root(u,v);return [x,y-A*val(u)]}
   let quad=[root(0,0),root(0,1),root(1,1),root(1,0)];
   c.save();c.shadowBlur=h*.09;c.shadowColor=warm?'#96571822':'#103c4355';c.shadowOffsetY=h*.045;
   line(quad,rule,.8,[],grad(0,base*h-dy,0,base*h,['#e0e9e1','#fffffb']));c.restore()
   for(let j=0;j<=8;j++)line([root(0,j/8),root(1,j/8)],'#30555324',.7)
   for(let i=0;i<=15;i++)line([root(i/15,0),root(i/15,1)],'#30555322',.65)
   const M=warm?46:32;
   let verts=Array.from({length:N+1},(_,i)=>pt(i/N,0));
   for(let j=M;j>=0;j--){
    const v=j/M, xs=depth*v,ys=-dy*v;
    c.save();c.translate(xs,ys)
    c.beginPath();c.moveTo(...verts[0]);for(let i=1;i<=N;i++)c.lineTo(...verts[i]);
    let g=grad(0,base*h-rise-A,0,base*h+A,warm?['#ed9f52','#a74413','#ee9f59']:['#4dc4b5','#087982','#123749']);
    c.lineWidth=j===0?2:warm?.95:1.1;c.strokeStyle=j===0?dark:g;c.globalAlpha=j===0?1:warm?.56:.63;c.stroke();c.restore()
   }
   const steps=warm?36:n;
   for(let i=0;i<steps;i++){
    let u=warm?i/steps:(i+((.25-phase)%1+1)%1)/steps;
    line([pt(u,0),pt(u,1)],warm?'#b34c171f':'#66cabc',warm?1:.9)
   }
   line([pt(1,0),pt(1,1)],light,1.1)
   let y=base*h-dy-A-text*.85-h*.02;
   disk(w*.047,y,text*.21,dark);label(warm?'真空光波':'hBN 极化激元',w*.07,y,text,dark,'left',600)
   let p=warm?'7 μm':(n<=7?+(7/n).toFixed(2)+' μm':Math.round(7000/n)+' nm');
   label(p,w*.962,Math.max(text*.68,y-rise*.99),text,dark,'right',600)
 }
 sheet(.401,1,h*.091,true);sheet(.858,s.value,h*.080,false);
 let y=h*.964;line([[x0,y-4],[x0,y+4],[x0,y],[x0+a,y],[x0+a,y-4],[x0+a,y+4]],soft,.85);
 label('7 μm',x0+a+.02*w,y,Math.max(11,text*.85),soft);
 done()
}
function fronts(can,s){
 const {c,w,h,line,disk,label,done}=tools(can)
 const r=Math.min(.211*w,h*.346),sz=Math.min(20,Math.max(12,w*.026)),cy=h*.46;
 for(let i=0;i<2;i++){
   let cx=w*(.247+i*.506),n=i?s.value:1;
   let x0=cx-r*1.1, y0=cy-r*1.1, len=2.2*r;
   c.save();c.beginPath();c.rect(x0,y0,len,len);c.clip();
   const img=c.createLinearGradient(0,y0,0,y0+len);img.addColorStop(0,'#e6f1eb');img.addColorStop(1,'#d6e5e3');c.fillStyle=img;c.fillRect(x0,y0,len,len);
   for(let j=0;j<15;j++){
     const R=r*(j+(s.time*.44)%1)/5.6;
     if(!R)continue;
     c.beginPath();c.ellipse(cx,cy,R/n,R,0,0,tau);
     c.lineWidth=r/10.2;c.strokeStyle='rgba(8,109,117,'+Math.max(.07,.42-.2*R/r)+')';c.stroke();
     c.lineWidth=Math.max(1,r*.013);c.strokeStyle=sea;c.stroke()
   }
   c.restore()
   line([[x0,cy],[x0+len,cy]],ink,.88,[4,3]);line([[cx,y0],[cx,y0+len]],ink,.88,[4,3]);
   disk(cx,cy,5,paper);disk(cx,cy,3.3,amber)
   if(i){line([[x0,y0+len+6],[x0+len,y0+len+6]],amber,2)}
   label(i?'hBN / Te':'hBN / 等向衬底',cx,cy+r*1.1+sz*1.45,sz,ink,'center',600)
   if(i) label('水平为 Te 螺旋轴',cx,cy+r*1.1+sz*2.94,sz*.87,amber,'center');
 }
 done()
}
function stack(can,s){
 const {c,w,h,line,grad,disk,label,arrow,done}=tools(can);
 const base=Math.min(w*.94,h*1.5),u=base/700,X=w/2,Y=h*.469;
 const f=(x,y,z=0)=>[X+(x+.72*y)*u,Y+(-.21*x+.43*y-z)*u];
 const size=Math.max(12,Math.min(19,18*u)),a=221,b=140;
 function face(points,col,edge='#357576'){line(points.map(p=>f(...p)),edge,.9,[],col)}
 function layer(z,H,top,side,front){
   face([[-a,b,z],[a,b,z],[a,b,z-H],[-a,b,z-H]],front)
   face([[a,-b,z],[a,b,z],[a,b,z-H],[a,-b,z-H]],side)
   face([[-a,-b,z],[a,-b,z],[a,b,z],[-a,b,z]],top)
 }
 layer(-65,27,'#b3c7c0','#98aaa5','#b7cbc7')
 for(let i=-6;i<=6;i++){
  const y=i*20.8, l=f(-a+4,y,-53),r=f(a-4,y,-53);
  const g=grad(l[0]-2*u,l[1]-10*u,l[0]+2*u,l[1]+10*u,['#082b3f','#279998','#94d9cb','#157371','#0e414b']);
  line([l,r],g,18*u);
  for(let j=0;j<23;j++){
   const x=-a+10+j*18.4,off=s.detail?1:-1;
   line([f(x-4*off,y,-60),f(x+4*off,y,-46)],'#d5f1db9c',1.3*u)
  }
  disk(r[0],r[1],u*8.1,'#0f595d');disk(r[0]-u,r[1]-2*u,u*5,'#3a9088')
 }
 layer(17,29,'#dbf3eceb','#a6cfcb','#b4dbd6');
 for(let j=-4;j<=4;j++)line([f(-a,j*29,17),f(a,j*29,17)],'#3f898422',1)
 const P=f(-65,0,17);
 for(let j=1;j<8;j++){
   let points=[];
   for(let i=-40;i<=40;i++){let p=i*PI/100;points.push(f(-65+17*j*cos(p),17*j*sin(p),17))}
   line(points,'#0b78827a',1.5*u);
 }
 line([f(-200,0,17),f(a,0,17)],soft,1,[4,5])
 for(const i of [1,-1]){
   const end=f(49,i*114,17);
   arrow(P,end,i===1?amber:sea,8*u)
   label(i===1?'−45°':'+45°',end[0]+5,end[1]+(i===1?-5:4),size*.9,i===1?amber:sea,'left',600)
 }
 const t=f(-65,0,48),top=f(-65,0,196)
 const shadow=c.createRadialGradient(...P,0,...P,33*u);shadow.addColorStop(0,'#e46b1fbb');shadow.addColorStop(1,'#f2af3b00');disk(...P,34*u,shadow);disk(...P,4*u,amber);
 const g=grad(top[0]-41*u,0,top[0]+41*u,0,['#0c3542','#456469','#cedcd3','#194053']);
 line([[top[0]-38*u,top[1]],[top[0]+38*u,top[1]],t],ink,.7,[],g)
 c.fillStyle='#395562';c.beginPath();c.ellipse(...top,38*u,6*u,0,0,tau);c.fill();
 label('近场探针',top[0]-55*u,top[1]+18*u,size,soft,'right');
 label('hBN',...f(-177,92,17),size,sea,'center',600)
 const start=f(-200,139,-62),end=f(-200,139,-125);
 line([start,end,[end[0]+12,end[1]]],soft,.9);
 label('同向 Te 纳米线',end[0]+16,end[1],size,ink)
 done()
}
function chart(can,s){
 const {c,w,h,line,disk,label,done}=tools(can), R=can.id==='chartR',idx=R?2:4;
 const rows=window.scanData[s.detail],sz=Math.min(18,Math.max(11,w*.023));
 const x0=sz*2.9, y0=sz*1.66, x1=w-sz*.96,y1=h-sz*2.05;
 const x=d=>x0+(60-d)/50*(x1-x0), y=v=>y1-(R?v/1.2:(log10(v)+.2)/3)*(y1-y0);
 for(let t of (R?[0,.3,.6,.9,1.2]:[1,3,10,30,100,300])){
   line([[x0,y(t)],[x1,y(t)]],rule,.8)
   label(String(t),x0-8,y(t),sz,soft,'right')
 }
 label('ppm',x0,sz*.56,sz,soft)
 label('hBN (nm)',x1,sz*.52,sz,soft,'right')
 for(let t of [60,50,40,30,20,10])label(t+'',x(t),y1+sz*1.3,sz,soft,'center')
 line([[x(s.value),y0],[x(s.value),y1]],ink,1,[3,3])
 for(let j of [0,1]){
   let pts=rows.map(row=>[x(row[0]),y(abs(row[idx+j]))]);
   const color=j?amber:sea;
   line(pts,color,Math.max(2.2,w*.0046),j?[]:[6,4])
   let p=pts[60-s.value];
   disk(...p,5.4,paper);disk(...p,3.8,color)
 }
 done()
}
window.figs={waves,fronts,stack,chartR:chart,chartD:chart}
})();
