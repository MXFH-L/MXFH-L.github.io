/* Orthographic molecular drawings. Right-handed world, +y up, +z toward viewer.
   The polar displacement, radii, bond widths and helical guides are schematic. */
(() => {
  'use strict';
  const tau = Math.PI * 2;
  const tints = {
    B: ['#dcfffc', '#84d4d1', '#279294', '#146568', '#0b383f', '#147e80'],
    N: ['#fff2db', '#ffc18c', '#e28043', '#b44b21', '#783a1e', '#c85e28'],
    Te: ['#e2fdfa', '#90d9d2', '#309397', '#135c64', '#0d343e', '#167579'],
    outer: ['#eff6f2', '#b6d9d4', '#6fa7a5', '#3f7a7b', '#214d52', '#407676']
  };

  function rotate(yaw, tilt, roll=0) {
    const s = Math.sin(yaw), c = Math.cos(yaw);
    const u = Math.sin(tilt), v = Math.cos(tilt);
    const p = Math.sin(roll), q = Math.cos(roll);
    return (x,y,z) => {
      const a = c*x + s*z, b = c*z - s*x, d = v*y - u*b;
      return [q*a - p*d, -p*a - q*d, u*y + v*b];
    };
  }

  function atom(g, [x,y], r, tint) {
    const [light, glint, mid, base, edge] = tints[tint];
    const grad = g.createRadialGradient(x-r*.38,y-r*.51,r*.01,x,y,r);
    grad.addColorStop(0, light);
    grad.addColorStop(.19, glint);
    grad.addColorStop(.56, mid);
    grad.addColorStop(.84, base);
    grad.addColorStop(.97, edge);
    grad.addColorStop(1, base);
    g.fillStyle = grad;
    g.beginPath(); g.arc(x,y,r,0,tau); g.fill();
    g.strokeStyle = 'rgba(255,255,255,.24)';
    g.lineWidth = .045*r;
    g.beginPath(); g.arc(x,y,.9*r,.31,1.65); g.stroke();
    g.fillStyle = 'rgba(255,255,255,.52)';
    g.beginPath(); g.ellipse(x-r*.38,y-r*.5,.17*r,.083*r,-.6,0,tau); g.fill();
  }

  function bond(g,[x,y],[X,Y],r,te) {
    const dx=X-x, dy=Y-y, L=Math.hypot(dx,dy);
    if(L < r*1.75) return;
    g.save();
    g.translate(x,y); g.rotate(Math.atan2(dy,dx));
    const a = te ? .172 : .114;
    const dir = dx - .65*dy > 0 ? 1 : -1;
    const grad = g.createLinearGradient(0,-a*dir,0,a*dir);
    grad.addColorStop(0,'#576e71');
    grad.addColorStop(.26,te?'#e3ebe7':'#eef3ee');
    grad.addColorStop(.5,te?'#8ba2a4':'#a5b9b8');
    grad.addColorStop(.94,te?'#284249':'#49656b');
    grad.addColorStop(1,'#829891');
    const cap = r*.82;
    g.fillStyle=grad; g.fillRect(cap,-a,L-2*cap,2*a);
    const collar=g.createLinearGradient(cap,0,L-cap,0);
    collar.addColorStop(0,'rgba(0,25,31,.52)');
    collar.addColorStop(.45,'rgba(0,25,31,.04)');
    collar.addColorStop(.55,'rgba(0,25,31,.04)');
    collar.addColorStop(1,'rgba(0,25,31,.52)');
    g.fillStyle=collar; g.fillRect(cap,-a,L-2*cap,2*a);
    g.restore();
  }

  function vector(g,a,b,ink,width,arrow=false) {
    const [x,y]=a, [X,Y]=b, dx=X-x, dy=Y-y;
    const L=Math.hypot(dx,dy);
    if(L < .001) return;
    g.beginPath(); g.moveTo(x,y); g.lineTo(X,Y);
    g.lineWidth=width; g.lineCap='round'; g.strokeStyle=ink; g.stroke();
    if(!arrow) return;
    const l=Math.min(3.6*width,L*.38);
    g.fillStyle=ink; g.beginPath();
    g.moveTo(X+.45*l*dx/L,Y+.45*l*dy/L);
    g.lineTo(X-l*(dx+.78*dy)/L,Y-l*(dy-.78*dx)/L);
    g.lineTo(X-l*(dx-.78*dy)/L,Y-l*(dy+.78*dx)/L);
    g.closePath(); g.fill();
  }

  function paint(g,items) {
    items.sort((a,b)=>a[0]-b[0]);
    for(const [,draw] of items) draw();
  }

  const sites=[], links=[], map=new Map(), edges=new Set();
  // Each cell shares its vertices and bonds with the adjacent cells.
  for(let j=-2;j<=2;j++){
    const n=j%2 ? 4 : 5;
    for(let i=0;i<n;i++){
      const ids=[];
      for(let k=0;k<6;k++){
        const a=tau*(k+.5)/6;
        const x=Math.sqrt(3)*(i-(n-1)/2)+Math.cos(a), y=1.5*j+Math.sin(a);
        const key=Math.round(x*100)+','+Math.round(y*100);
        if(!map.has(key)){
          map.set(key,sites.length);
          sites.push([x,y,k%2 ? 'N' : 'B']);
        }
        ids.push(map.get(key));
      }
      ids.forEach((id,k)=>{
        const other=ids[(k+1)%6], key=Math.min(id,other)+':'+Math.max(id,other);
        if(!edges.has(key)){ edges.add(key); links.push([id,other]); }
      });
    }
  }
  function bn(canvas,{time=0,yaw=0,tilt=0,detail=0}={}) {
    const g=canvas.getContext('2d'), w=canvas.width,h=canvas.height;
    if(!w || !h) return;
    const project=rotate(-.17+yaw,.83+tilt,-.12);
    const eq=sites.map(([x,y])=>project(x,y,0));
    const size=i=>Math.max(...eq.map(p=>Math.abs(p[i])))+.58;
    const scale=Math.min(w/(2*size(0)),h/(2*size(1)));
    const phase=Math.cos(tau*time/2.35);
    const u=detail ? 0 : .095*phase;
    const xyz=sites.map(([x,y,t])=>project(x+(t==='B'? u : -.772*u),y,0));
    const items=[];
    g.save(); g.translate(w/2,h/2); g.scale(scale,scale);
    for(const [a,b] of links){
      const A=xyz[a], B=xyz[b];
      items.push([(A[2]+B[2])/2-.001,()=>bond(g,A,B,.30,false)]);
    }
    sites.forEach(([x,y,t],i)=>{
      const pos=xyz[i], r=t==='B' ? .314 : .294;
      items.push([pos[2],()=>atom(g,pos,r,t)]);
    });
    paint(g,items);
    if(!detail){
      const v=project(.42,0,0);
      if(Math.hypot(...v.slice(0,2))>.29 && Math.abs(Math.cos(.83+tilt)*Math.cos(-.17+yaw))>.48){
        // At the top of the central cell the N site has displacement -u.
        const sign=phase>=0?-1:1;
        g.globalAlpha=Math.min(1,Math.abs(phase)*5);
        for(const side of [-1,1]){
          const a=project(-side*sign*.36,side*.285,0), b=project(side*sign*.36,side*.285,0);
          vector(g,a,b,'#faf8ee',.13,true);
          vector(g,a,b,side>0?tints.N[5]:tints.B[5],.062,true);
        }
      }
    }
    g.restore();
  }

  function te(canvas,{yaw=0,tilt=0,detail=0}={}) {
    const g=canvas.getContext('2d'), w=canvas.width,h=canvas.height;
    if(!w || !h) return;
    const project=rotate(yaw,.27+tilt);
    const rise=1.68, count=detail?6:3, R=.66;
    const chains=[[0,0]];
    if(detail)for(let k=0;k<6;k++){
      const a=tau*(k+.72)/6;
      chains.push([3.78*Math.cos(a),3.78*Math.sin(a)]);
    }
    // Positive rotation about +y advances a right-handed chain upward.
    // Reflect the whole lattice about the yz plane for its enantiomorph.
    function point(hand,i,offset,r=1) {
      const a=tau*i/3-Math.PI/2+.12;
      return project(hand*(offset[0]+r*Math.cos(a)),rise*i,offset[1]-r*Math.sin(a));
    }
    const scale=Math.min(w/(detail?25:11),h/(detail?24.4:12.4));
    for(const hand of [-1,1]){
      const items=[];
      g.save(); g.translate(w*(.5+.24*hand),h*.485); g.scale(scale,scale);
      const axis=count*rise+.72;
      const lo=project(0,-axis,0), hi=project(0,axis,0);
      g.save(); g.setLineDash([.16,.14]);
      vector(g,lo,hi,'rgba(54,102,102,.46)',.034);
      g.restore();
      chains.forEach((offset,j)=>{
        let prev;
        for(let i=-count;i<=count;i++){
          const p=point(hand,i,offset), r=j?R*.94:R;
          items.push([p[2],()=>atom(g,p,r,j?'outer':'Te')]);
          if(prev){
            const b=prev;
            items.push([.5*(p[2]+b[2])-.01,()=>bond(g,p,b,r,true)]);
          }
          prev=p;
        }
      });
      // The copper curve outside the atoms marks winding, not a second bond.
      const guide=detail?1.77:1.81;
      for(let i=-count*36;i<count*36;i++){
        const a=point(hand,i/36,chains[0],guide);
        const b=point(hand,(i+1)/36,chains[0],guide);
        const c=project(0,rise*(i+.5)/36,0);
        const front=(a[2]+b[2])/2 >= c[2];
        if(!front && i%3===0) continue;
        items.push([.5*(a[2]+b[2]),()=>vector(g,a,b,front?'#bc5d2d':'#dab48a',front ? .062 : .036)]);
      }
      paint(g,items);
      g.restore();
    }
  }
  window.crystals={bn,te};
})();
