/* The hero: one sheet of surgical fabric, drawn in a fragment shader.
   It settles out of its folds, gives under the pointer, and its window opens as you scroll. */
(() => {
  const VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  const FS = `
precision highp float;
uniform vec2 R;uniform float T,O,H,D,Ma,Px,F,Ok,Pd;uniform vec2 M,Mv;uniform vec4 W;uniform vec2 Ps;uniform vec4 Fo;uniform sampler2D P;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);
 return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float tri(float x){x=abs(fract(x)-.5)*2.;return sqrt(x*x+.004);}
float hg(vec2 p){
 vec2 w=vec2(ns(p*.9+T*.045),ns(p*.9+7.3-T*.035));
 float c=.82,s=.57;vec2 a=vec2(c*p.x-s*p.y,s*p.x+c*p.y),b=vec2(.94*p.x+.34*p.y,-.34*p.x+.94*p.y);
 float amp=mix(1.,.4,O);
 float h=ns(a*vec2(.75,2.7)+w*1.35)*.42*amp+ns(b*vec2(1.5,4.6)+w*2.1+3.)*.15*amp;
 h+=(tri(p.x*1.55+.1)+tri(p.y*1.9+.3)*.8)*mix(.12,.009,O);
 vec2 wb=(w-.5)*.05;vec2 cr=.5-abs(fract(vec2((p.x+wb.y)*1.9+.12,(p.y+wb.x)*2.35+.5))-.5);h+=(exp(-cr.x*15.)+exp(-cr.y*18.))*.0052;
 vec2 m=p-M;float d=length(m);float an=atan(m.y,m.x);
 h-=Ma*.12*exp(-d*d*7.);
 h+=Ma*.016*sin(an*9.+ns(p*2.)*3.)*exp(-d*2.4)*smoothstep(.02,.3,d);
 return h;}
float box(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
void main(){
 vec2 px=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/D;vec2 V=R/D;float u=1./Px;vec2 p=(px-V*.5)*u;
 float e=1.6*u;float h=hg(p),hx=hg(p+vec2(e,0)),hy=hg(p+vec2(0,e));vec2 g=vec2(hx-h,hy-h)/e;
 vec2 q=px+g*5.;
 float rr=mix(30.,0.,smoothstep(.6,1.,H));
 float sd=box(q-W.xy,W.zw,rr);
 float pad=mix(Pd,90.,H);float rd=box(q-W.xy,W.zw+pad,rr+8.);
 vec3 n=normalize(vec3(-g*1.15,1.));vec3 l=normalize(vec3(-.55*F,-.62,.72));
 float df=dot(n,l);float li=smoothstep(.2,.98,df);
 vec3 col=mix(vec3(.30,.56,.75),vec3(.655,.84,.95),li);
 col+=vec3(.10,.09,.07)*pow(max(df,0.),7.);
 vec2 k=mat2(.7071,-.7071,.7071,.7071)*q/5.2;vec2 kf=fract(k)-.5;float dot_=1.-smoothstep(.17,.3,length(kf));
 col*=1.-dot_*.055;col*=.985+.03*h1(floor(px*1.3));
 float re=1.-smoothstep(-.7,.7,rd);
 float st=smoothstep(.36,.5,abs(fract((q.x+q.y)/9.)-.5));
 col=mix(col,col*mix(vec3(.74,.86,.94),vec3(.46,.66,.8),st),re);
 col*=1.-.28*exp(-max(rd,0.)*.16)*step(0.,rd);
 float tape=(1.-smoothstep(5.,6.4,sd))*step(0.,sd);col=mix(col,vec3(.95,.98,1.)*(.72+.3*li),tape);
 col*=1.-.35*exp(-max(sd-6.,0.)*.2)*step(6.,sd);
 float in_=1.-smoothstep(-.7,.7,sd);
 if(in_>0.){
  vec2 c=(px-Fo.zw)/W.x*0.+(px-Fo.zw);
  vec2 uv=Fo.xy+vec2(c.x*F,c.y)/Ps+vec2(Mv.x*F,Mv.y)*.012*(1.-H);
  vec3 ph=mix(vec3(.03,.16,.24),texture2D(P,clamp(uv,0.,1.)).rgb,Ok);
  float sh=box(px-W.xy-vec2(10.*F,16.),W.zw,rr);
  ph*=mix(1.,.30+.7*smoothstep(0.,60.,-sh),1.-H);
  float g2=F>0.?px.x/V.x:1.-px.x/V.x;
  ph*=mix(1.,mix(.34,1.,smoothstep(.1,.85,g2)),smoothstep(.45,1.,H));
  col=mix(col,ph,in_);}
 gl_FragColor=vec4(col,1.);}`;

  window.Cloth = function (cv, src, rtl) {
    const gl = cv.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' });
    if (!gl) return null;
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(o)); return null; } return o; };
    const v = sh(gl.VERTEX_SHADER, VS), f = sh(gl.FRAGMENT_SHADER, FS); if (!v || !f) return null;
    const pr = gl.createProgram(); gl.attachShader(pr, v); gl.attachShader(pr, f); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
    gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'a');
    gl.vertexAttribPointer(gl.getAttribLocation(pr, 'a'), 2, gl.FLOAT, false, 0, 0);
    const U = {}; for (const n of ['R', 'T', 'O', 'H', 'D', 'Ma', 'Px', 'F', 'Ok', 'Pd', 'M', 'Mv', 'W', 'Ps', 'Fo']) U[n] = gl.getUniformLocation(pr, n);
    const st = { open: 0, win: 0, below: 0, hole: 0, ok: 0, mx: 0, my: 0, tx: 0, ty: 0, ma: 0, tm: 0, iw: 1600, ih: 1667 };
    const tex = gl.createTexture(), im = new Image();
    im.onload = () => {
      st.iw = im.naturalWidth; st.ih = im.naturalHeight; gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im);
      for (const [k, x] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, x); st.ok = 1;
    }; im.src = src;
    let VW = 0, VH = 0, D = 1, slow = 0, last = 0, cap = 1.5;
    const size = () => { VW = cv.clientWidth; VH = cv.clientHeight; D = Math.min(devicePixelRatio || 1, cap); cv.width = Math.round(VW * D); cv.height = Math.round(VH * D); gl.viewport(0, 0, cv.width, cv.height); };
    const mix = (a, b, t) => a + (b - a) * t, ss = t => t * t * (3 - 2 * t);
    st.frame = t => {
      if (cv.clientWidth !== VW || cv.clientHeight !== VH) size();
      const dt = t - last; last = t; if (dt > 34 && dt < 200) { if (++slow > 40 && cap > .8) { cap = Math.max(.75, cap - .35); slow = 0; size(); } } else if (slow > 0) slow -= .5;
      const wide = VW > 900, pd = wide ? 54 : 26, top = st.below + pd + 18, room = VH - top - pd - 14, H = ss(Math.min(1, st.hole));
      // window rectangle: half sizes and centre, in css px
      const hw0 = wide ? Math.min(VW * .165, VH * .36, 300) : Math.min(VW * .5 - pd - 18, 230), hh0 = wide ? Math.min(hw0 * 1.22, VH * .36) : Math.max(60, Math.min(room / 2, hw0 * 1.05));
      const cx0 = wide ? (rtl ? VW * .25 : VW * .75) : VW * .5, cy0 = wide ? VH * .53 : top + Math.max(60, room / 2);
      const z = Math.max(st.win, H), pad = 60 * z; const hw = mix(hw0 * z + pad - 60, VW * .5 + 110, H), hh = mix(hh0 * z + pad - 60, VH * .5 + 110, H), cx = mix(cx0, VW / 2, H), cy = mix(cy0, VH / 2, H);
      // photo scale: fill the window first, the whole screen last
      const s0 = Math.max(2 * hw0 / (st.iw * .62), 2 * hh0 / (st.ih * .62)), s1 = Math.max(VW / st.iw, VH / st.ih) * 1.02, s = mix(s0, s1, H);
      const aw = VW / (st.iw * s1), ah = VH / (st.ih * s1), fx = mix(.60, Math.min(1 - aw / 2, Math.max(aw / 2, .62)), H), fy = mix(.345, Math.min(1 - ah / 2, Math.max(ah / 2, .34)), H);
      st.mx += (st.tx - st.mx) * .09; st.my += (st.ty - st.my) * .09; st.ma += (st.tm - st.ma) * .05;
      const px = Math.min(Math.max(VW, VH) * .78, 1100);
      gl.uniform2f(U.R, cv.width, cv.height); gl.uniform1f(U.T, t / 1000); gl.uniform1f(U.O, st.open); gl.uniform1f(U.H, H); gl.uniform1f(U.D, cv.width / VW); gl.uniform1f(U.Px, px);
      gl.uniform1f(U.Pd, pd); gl.uniform1f(U.F, rtl ? -1 : 1); gl.uniform1f(U.Ok, st.ok); gl.uniform2f(U.M, (st.mx - VW / 2) / px, (st.my - VH / 2) / px); gl.uniform2f(U.Mv, st.mx / VW - .5, st.my / VH - .5); gl.uniform1f(U.Ma, st.ma);
      gl.uniform4f(U.W, cx, cy, hw, hh); gl.uniform2f(U.Ps, st.iw * s, st.ih * s); gl.uniform4f(U.Fo, fx, fy, cx, cy);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    return st;
  };
})();
