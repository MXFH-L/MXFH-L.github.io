/* Orthographic projection of the extraordinary-wave isofrequency surface.
   Units on the hyperboloid: k0. The two closed surfaces are comparisons. */
(() => {
  'use strict';
  const pi = Math.PI, tau = 2 * pi;
  const { cos, sin, sqrt, abs, min, max, asin } = Math;
  const ink = '#143943', copper = '#c5541d', sea = '#117980';
  const clamp = (a, lo, hi) => max(lo, min(hi, a));
  const face = '"Microsoft YaHei", "PingFang SC", "Noto Sans CJK SC", sans-serif';
  function drawDispersion(canvas, state = {}) {
    const ctx = canvas.getContext('2d');
    const W = canvas.clientWidth || canvas.width, H = canvas.clientHeight || canvas.height;
    if (!ctx || W < 12 || H < 12) return;
    ctx.save();
    ctx.scale(canvas.width / W, canvas.height / H);
    ctx.lineCap = ctx.lineJoin = 'round';
    const detail = Number(state.detail ?? 2), open = detail === 2;
    const level = clamp(state.cut ?? 0.46, -0.9, 0.9);
    const yaw = Number(state.yaw || 0) + 0.53;
    const angle = clamp(0.36 + Number(state.tilt || 0), -0.95, 0.95);
    const s = sin(angle), c = cos(angle);
    const wide = W / H >= 1.77;
    const unit = clamp(min(W / 580, H / 410), 0.73, 1.35);
    const fs = clamp(15 * unit, 11.5, 20);
    const line = (p, col, w = 1, dash = []) => {
      ctx.strokeStyle = col; ctx.lineWidth = w; ctx.setLineDash(dash);
      ctx.stroke(p);
    };
    const fill = (p, col) => { ctx.fillStyle = col; ctx.fill(p); };
    const text = (str, x, y, size = fs, weight = 500) => {
      ctx.fillStyle = ink; ctx.font = weight + ' ' + size + 'px ' + face;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(str, x, y);
    };
    const segment = (x, y, X, Y, col, w = 1, d = []) => {
      const p = new Path2D();
      p.moveTo(x, y); p.lineTo(X, Y); line(p, col, w, d);
    };
    const disc = (x, y, r) => {
      const p = new Path2D(); p.arc(x, y, r, 0, tau); return p;
    };
    const sample = (p, n, a, b, f, join = false) => {
      for (let j = 0; j <= n; j++) {
        const [x, y] = f(a + (b-a) * j/n);
        if (join || j) p.lineTo(x, y);
        else p.moveTo(x, y);
      }
      return p;
    };
    const gradient = (g, colors) => {
      colors.forEach(([v, col]) => g.addColorStop(v, col)); return g;
    };
    // z is in [-1,1]. Zlim is a plot limit, not a physical cut-off.
    const Zlim = 7.2, A = 2.794 / (Zlim * Zlim), B = 2.794 / 8.805;
    const R = open ? sqrt(A + B) : detail === 0 ? 1 : 0.615;
    const radius = z => open ? sqrt(A + B*z*z) : R * sqrt(max(0, 1-z*z));
    const tangent = z => asin(clamp((open ? B : -R*R) * z * s / (max(1e-8,radius(z))*c), -1, 1));
    const left = W * (wide ? 0.463 : 0.616);
    const center = left * 0.5, y0 = H * 0.506;
    const half = R * 1.115;
    const boundY = open ? c + R * abs(s) : Math.hypot(c,R*s);
    const scale = min(
      (left * .475) / (Math.SQRT2 * half),
      H * .447 / max(boundY, c * 0.90 + abs(s) * Math.SQRT2 * half)
    );
    const rad = scale * R;
    const project = (u, v, z) => [center + scale*u, y0 + scale*(v*s-z*c)];
    const point = (z, theta) => project(radius(z)*cos(theta), radius(z)*sin(theta), z);
    // Tangency in the view direction occurs at sin(theta) = r'(z) tan(angle).
    const ring = (p, z, front, join = false, reverse = false) => {
      const t = tangent(z), u = front ? pi-t : -pi-t;
      sample(p, 66, reverse ? u : t, reverse ? t : u, theta => point(z,theta), join);
      return p;
    };
    const sheet = front => {
      const p = new Path2D();
      sample(p, 84, -1, 1, z => point(z,tangent(z)));
      ring(p,1,front,true);
      sample(p, 84, 1, -1, z => point(z,pi-tangent(z)), true);
      ring(p,-1,front,true,true);
      p.closePath();
      return p;
    };
    const plane = new Path2D();
    for (let i = 0; i < 4; i++) {
      const az = yaw + pi/4 + i*pi/2;
      const p = project(half*Math.SQRT2*cos(az), half*Math.SQRT2*sin(az),level);
      if (i) plane.lineTo(...p); else plane.moveTo(...p);
    }
    plane.closePath();
    const makeNet = front => {
      const p = new Path2D();
      const n = W < 450 ? 18 : 26, m = W < 450 ? 14 : 20;
      for (let i = 0; i < n; i++) {
        const az = yaw + tau * i / n;
        let pen = false;
        for (let j = 0; j <= 90; j++) {
          const z = open ? 2*j/90 - 1 : -cos(pi*j/90);
          if ((sin(az)*radius(z)*c >= (open ? B : -R*R)*z*s) !== front) {
            pen = false; continue;
          }
          const [x,y] = point(z,az);
          if (pen) p.lineTo(x,y); else p.moveTo(x,y);
          pen = true;
        }
      }
      for (let i = 1; i < m; i++) {
        const z = open ? 2*i/m-1 : -cos(pi*i/m);
        ring(p,z,front);
      }
      return p;
    };
    fill(plane,'rgba(229,142,72,.085)');
    if (open) {
      const back = sheet(false);
      fill(back, gradient(ctx.createLinearGradient(center-rad,0,center+rad,0), [
        [0,'#9ccfca'],[.31,'#2b787d'],[.58,'#155963'],[1,'#70b8b8']
      ]));
      line(makeNet(false),'rgba(195,245,233,.45)',0.87*unit);
      line(back,'#317b7d',1.08*unit);
      const front = sheet(true);
      fill(front, gradient(ctx.createLinearGradient(center-rad,0,center+rad,0), [
        [0,'#26717a'],[.14,'#70b8b2'],[.31,'#cce9d9'],[.46,'#98d4c8'],
        [.62,'#68b9b1'],[.79,'#32878a'],[.95,'#105463'],[1,'#398588']
      ]));
      fill(front, gradient(ctx.createLinearGradient(0,y0-scale*c,0,y0+scale*c), [
        [0,'rgba(244,255,236,.33)'],[.42,'rgba(16,90,92,.10)'],
        [.71,'rgba(12,84,96,.30)'],[1,'rgba(218,245,216,.16)']
      ]));
      line(front,'#15656e',1.15*unit);
    } else {
      ctx.save();
      ctx.translate(center,y0); ctx.scale(rad,scale*boundY);
      const ball = disc(0,0,1);
      fill(ball,gradient(ctx.createRadialGradient(-.35,-.42,.01,-.20,-.18,1.2),[
        [0,'#dcf2dd'],[.27,'#a5dace'],[.60,'#59afa8'],[.85,'#257981'],[1,'#074655']
      ]));
      ctx.restore();
      const edge = new Path2D();
      edge.ellipse(center,y0,rad,scale*boundY,0,0,tau);
      line(edge,'#1a646b',unit);
    }
    const mesh = makeNet(true);
    ctx.save(); ctx.translate(0,unit*0.77);
    line(mesh,'rgba(239,255,248,.35)',unit*.81); ctx.restore();
    line(mesh,'rgba(5,78,84,.47)',unit*.87);
    // The translucent slice overlays the object. A dashed far arc shows the hidden part.
    const cutCenter = project(0,0,level), cr = radius(level)*scale;
    const cut = new Path2D();
    cut.ellipse(...cutCenter,cr,max(.22,cr*abs(s)),0,0,tau);
    fill(plane,'rgba(246,163,86,.11)');
    line(plane,'rgba(181,96,47,.66)',unit*1.05);
    fill(cut,'rgba(252,183,94,.39)');
    const backRing = ring(new Path2D(), level, false);
    const nearRing = ring(new Path2D(), level, true);
    line(backRing,'#ae501c',1.4*unit,[3.3*unit,3.7*unit]);
    line(nearRing,'rgba(255,243,202,.93)',4.6*unit);
    line(nearRing,copper,2.56*unit);
    for (const x of [-1,1]) {
      const p = disc(cutCenter[0]+x*cr,cutCenter[1],3.55*unit);
      fill(p,copper); line(p,'#fff2d7',unit*1.4);
    }
    const key = (x, y, sub) => {
      const px = clamp(fs*1.04,12,19);
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = ink;
      ctx.font = 'italic '+px+'px Georgia,serif';
      ctx.fillText('k',x-px*.15,y);
      ctx.font = 'italic '+px*.79+'px Georgia,serif';
      ctx.fillText(sub,x+px*.24,y+px*.27);
    };
    function section(x,y,w,h,horizontal) {
      const font = clamp(fs*.97,11,18);
      const cy = y+h/2+font*.61, size = min(w*.391,(h-1.26*font)*.443);
      const zspan = size*(detail === 0 ? .73 : .824);
      const amp = horizontal ? size*.738 : R*zspan;
      const axis = '#7f9a9b';
      text(horizontal?'横截面':'纵截面',x,y+font*.72,font);
      const arrow = new Path2D();
      arrow.moveTo(x-size,cy); arrow.lineTo(x+size,cy);
      arrow.moveTo(x+size-4*unit,cy-2.7*unit); arrow.lineTo(x+size,cy);arrow.lineTo(x+size-4*unit,cy+2.7*unit);
      arrow.moveTo(x,cy+size);arrow.lineTo(x,cy-size);
      arrow.moveTo(x-2.7*unit,cy-size+4*unit); arrow.lineTo(x,cy-size); arrow.lineTo(x+2.7*unit,cy-size+4*unit);
      line(arrow,axis,unit*1.08);
      key(x+size+font*.57,cy+font*.08,'x');
      key(x+font*.81,cy-size-font*.1,horizontal?'y':'z');
      const q = amp * radius(level) / R;
      let v = cy;
      if (horizontal) {
        const circle = disc(x,cy,q);
        fill(circle,'rgba(230,126,51,.11)');
        line(circle,copper,unit*2.35);
      } else {
        const projection = new Path2D();
        for (const sign of [-1,1]) {
          sample(projection,90,0,pi,theta=>[
            x+sign*amp*radius(cos(theta))/R,cy-zspan*cos(theta)
          ]);
        }
        line(projection,sea,unit*2.28);
        v -= level*zspan;
        segment(x-size*.96,v,x+size*.96,v,copper,unit*1.38,[4*unit,3*unit]);
      }
      for (const sign of [-1,1]) {
        const p = disc(x+sign*q,v,unit*3.42);
        fill(p,copper); line(p,'#fff6e3',unit*1.1);
      }
    }
    const right = W-left;
    if (wide) {
      const h = min(H*.9,right*.54);
      section(left+right*.245,(H-h)/2,right*.49,h,false);
      section(left+right*.744,(H-h)/2,right*.49,h,true);
    } else {
      section(left+right*.48,H*.018,right,H*.46,false);
      section(left+right*.48,H*.522,right,H*.46,true);
    }
    ctx.restore();
  }
  window.drawDispersion = drawDispersion;
})();
