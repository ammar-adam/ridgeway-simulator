import{an as G,aH as S,aI as L,aJ as V,aK as at,ap as ut,s as I,r as N,a5 as it,a8 as k,aL as dt,V as F,aM as rt,aN as ft,a1 as mt,aO as wt,am as ct,aP as Y,aQ as vt,aR as gt,aS as yt,G as tt,aT as xt,aU as bt,aV as Mt,aW as kt,aD as et,aX as lt,at as zt,aY as Pt,aZ as At,a_ as St}from"./index-C6bcxfzh.js";import{s as nt}from"./rink-C5YJb4mV.js";function Ct(d,t){const e=t?3072:4800,r=N(442139),s=new G,i=new Float32Array(e*6),f=new Float32Array(e*2);for(let a=0;a<e;a++){for(let l=0;l<3;l++)i[6*a+l]=i[6*a+l+3]=r();f[2*a+1]=1}s.setAttribute("position",new S(i,3)),s.setAttribute("endPoint",new S(f,1));const m=new L,w=new V({uniforms:{clock:at,wind:{value:m},amount:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
      uniform float clock,amount;
      uniform vec2 wind;
      attribute float endPoint;
      varying float alpha;
      void main(){
        vec3 span=vec3(17.,12.,17.);
        float seed=fract(dot(position,vec3(51.14,71.83,39.42)));
        vec3 velocity=vec3(wind.x*.73,-(9.75+seed*5.1),wind.y*.73);
        vec3 p=position*span+velocity*clock;
        p=mod(p-cameraPosition+.5*span,span)-.5*span;
        float edge=1.-smoothstep(.38,.50,max(abs(p.y/span.y),max(abs(p.x/span.x),abs(p.z/span.z))));
        p+=cameraPosition+velocity*endPoint*(.008+.008*seed+.003*amount);
        vec4 mv=viewMatrix*vec4(p,1.);
        float fade=step(.02,p.y)*smoothstep(.48,1.3,-mv.z);
        alpha=edge*fade*(.42+.55*amount)*(.24+.29*seed)*(1.-.67*endPoint);
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`
      varying float alpha;
      void main(){gl_FragColor=vec4(.66,.79,.99,alpha);}
    `}),u=new ut(s,w);return u.name="Rain over the lot",u.frustumCulled=!1,u.visible=!1,d.add(u),()=>{const{rain:a,windX:l,windZ:v}=I;u.visible=a>0,u.visible&&(s.setDrawRange(0,2*Math.round(e*a)),m.set(l,v),w.uniforms.amount.value=a)}}function B(d,t,e){const r=new vt(d.map(([i,f])=>new L(i,f)),e);r.scale(1,1,t);const s=new Float32Array(r.attributes.position.count*3);for(let i=0;i<r.attributes.position.count;i++){const f=i%d.length,m=d[f][2]??1,w=e>9&&Math.floor(i/d.length)===e/2;s.fill(m*(w?.63:1),i*3,i*3+3)}return r.setAttribute("color",new S(s,3)),r}const st=[2306899,8862019,9528382,2041901,3162685,4537417,12755578,7041921,1647922,10901300,3958106,4476512],ot=[13538933,16045479,8611995,3225404,5206916,8664388,15327188];function Rt(d,t){const r=new it({vertexColors:!0}),s=(n,o=82)=>{const p=new ct(n,r,o);return p.instanceMatrix.setUsage(Y),p.frustumCulled=!1,p.count=0,d.add(p),p},i=s(B([[0,.669],[.215,.669,.6],[.246,.705],[.25,.776],[.236,.787,.65],[.248,.803],[.241,.894],[.224,.901,.58],[.24,.922],[.231,.996],[.22,1.012,.67],[.24,1.025],[.241,1.11],[.228,1.121,.64],[.253,1.145],[.252,1.209],[.244,1.223,.73],[.252,1.236],[.237,1.301],[.178,1.345],[.067,1.351]],.812,12)),f=s(B([[0,-1.04],[.069,-1.048,.62],[.095,-.94],[.103,-.765],[.093,-.59,.57],[.108,-.52],[.113,-.31],[.107,-.06],[.087,.096],[.052,.209],[0,.256]],1.014,8),328),m=s(B([[.064,1.259],[.163,1.277,.79],[.17,1.303],[.155,1.33,.8],[.161,1.363],[.132,1.398],[.077,1.396]],1.014,12)),w=new k,u=new k,a=new k,l=new k,v=new dt,h=new gt,c=[i,f,m],g=new F,b=new F,z=new k,X=new rt,j=new Map;for(let n=1;n<=144;n++)j.set(n,{scale:1.038+.067*Math.cos(n*2.87),frame:.902+.057*Math.sin(n*6.768),top:st[(n*7+Math.floor(n/5))%st.length],neck:ot[n%ot.length],wear:ft(n).top});const C=(n,o,p)=>{n.setColorAt(n.count,v.setHex(p)),n.setMatrixAt(n.count++,o)},U=new F,P=new F,E=(n,o,p,x,M,y)=>{const _=(n-1)%144+1,A=j.get(_),ht=A.scale;w.makeRotationY(M).scale(P.setScalar(ht)).setPosition(o,p,x);const T=y?A.wear:A.top,J=_%4===0?1.14:_%3===0?.942:1;u.copy(w).multiply(l.makeTranslation(0,1.32*(1-J),0)).scale(P.set(A.frame,J,.956)),C(i,u,T),C(m,u.copy(w).scale(P.set(A.frame,1,.956)),A.neck);for(const W of[-1,1]){const Z=y?.getObjectByName(W<0?"armL":"armR");if(Z)U.copy(Z.position),h.copy(Z.rotation);else{const Q=Math.sin(_*2.27),$=Math.cos(_*1.43);U.set(W*.213*A.frame,1.234,.001),h.set(.135+.18*W*Q+.068*$,0,W*(.052+.03*$)+.021*Q)}const R=y&&yt(y,W);a.makeRotationFromEuler(h).setPosition(U).premultiply(w),R&&a.multiply(l.makeRotationX(R[0]));const K=R?.297:.271;C(f,u.copy(a).scale(P.set(.95,K,.945)),T),a.multiply(l.makeTranslation(0,-K,0)),R&&a.multiply(l.makeRotationX(R[1])),C(f,u.copy(a).scale(P.set(.835,R?.219:.214,.86)),T)}},O=(n,o,p)=>i.count>=82||(n-g.x)**2+(p-g.z)**2>39**2?!1:(b.set(n,o+.88,p),X.planes.every(x=>x.distanceToPoint(b)>-1.4)),D=[];function q(n,o,p,x,M,y){D.length>=21||(n-g.x)**2+(p-g.z)**2>18**2||D.push({x:n-.194*Math.sin(x),y:o+1.476*M,z:p-.194*Math.cos(x),angle:x,key:y})}function H(n,o){if(!n.visible)return;let p=n.position.x,x=n.position.z,M=n.position.y;for(let y=n.parent;y&&y!==t.stage;y=y.parent){if(!y.visible)return;p+=y.position.x,M+=y.position.y,x+=y.position.z}O(p,M,x)&&(o&&E(o,p,M,x,n.rotation.y,n),q(p,M,x,n.rotation.y,n.scale.y,o))}return n=>{D.length=0;for(const o of c)o.count=0;g.copy(n.position),X.setFromProjectionMatrix(z.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse)),H(t.avatar,0),t.walkers.forEach((o,p)=>H(o,p+59));for(const[o,p]of mt)H(o,p);for(const o of wt)O(o.x,.14,o.z)&&(E(o.style,o.x,.14,o.z,o.heading),q(o.x,.14,o.z,o.heading,j.get(o.style).scale,o.id));for(const o of c)o.visible=o.count>0,o.count&&(o.instanceMatrix.needsUpdate=!0,o.instanceColor.needsUpdate=!0);return D}}const pt=N(77811);function Ft(d,t){const e=t?2560:4350,r=new G,s=new Float32Array(e*3);for(let m=0;m<s.length;m++)s[m]=pt();r.setAttribute("position",new S(s,3));const i=new V({uniforms:{clock:{value:0},pixels:{value:700},wind:{value:new L}},transparent:!0,depthWrite:!1,vertexShader:`
      uniform float clock,pixels;uniform vec2 wind;
      varying float strength;
      void main(){
        vec3 span=vec3(36.,17.,36.);
        vec3 p=position*span;
        float seed=fract(position.z*101.71);
        p.y-=clock*(.71+.968*seed);
        p.xz+=.38*wind*clock;
        p.x+=.266*clock+.58*sin(position.y*30.+clock*1.085);
        p.z+=.42*cos(position.x*95.+clock);
        p=mod(p-cameraPosition+.5*span,span)-.5*span;
        float edge=1.-smoothstep(.365,.5,max(max(abs(p.x)/span.x,abs(p.z)/span.z),abs(p.y)/span.y));
        p+=cameraPosition;
        vec4 mv=viewMatrix*vec4(p,1.);
        float depth=max(-mv.z,.12);
        float size=(.011+.029*seed)*pixels*projectionMatrix[1][1]/depth;
        gl_PointSize=clamp(size,1.02,7.25);
        strength=edge*smoothstep(.025,.37,p.y)*smoothstep(.325,1.5,depth)*(.48+.47*seed);
        gl_Position=projectionMatrix*mv;
      }
    `,fragmentShader:`
      varying float strength;
      void main(){
        vec2 d=gl_PointCoord-.5;
        float alpha=strength*(1.-smoothstep(.031,.247,dot(d,d)));
        gl_FragColor=vec4(.892,.939,1.,alpha);
      }
    `}),f=new lt(r,i);return f.frustumCulled=!1,f.name="Falling snow",d.add(f),m=>{r.setDrawRange(0,Math.round(e*I.snow)),i.uniforms.wind.value.set(I.windX,I.windZ),i.uniforms.clock.value=m,i.uniforms.pixels.value=Math.min(1450,innerHeight*devicePixelRatio)*.54}}function jt(d){const t=new G,e=new S(new Float32Array(441),3).setUsage(Y),r=new S(new Float32Array(147),1).setUsage(Y);t.setAttribute("position",e),t.setAttribute("life",r);const s=new V({uniforms:{pixels:{value:392}},depthWrite:!1,transparent:!0,vertexShader:`
      uniform float pixels;
      attribute float life;
      varying float strength;
      void main(){
        vec4 mv=viewMatrix*vec4(position,1.);
        float depth=max(.5,-mv.z);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=min(118.,(.064+.438*life)*pixels*projectionMatrix[1][1]/depth);
        strength=.238*(1.-life)*smoothstep(.0,.13,life)*smoothstep(.45,1.39,depth);
      }
    `,fragmentShader:`
      varying float strength;
      void main(){
        vec2 d=gl_PointCoord-.5;
        gl_FragColor=vec4(.716,.819,.944,strength*(1.-smoothstep(.001,.246,dot(d,d))));
      }
    `}),i=new lt(t,s);return i.frustumCulled=!1,i.name="Breath",d.add(i),(f,m)=>{let w=0;for(const u of m){const a=(f+.619*u.key+.184)%(2.4+.125*(u.key%6));if(a>1.46)continue;const l=-Math.sin(u.angle),v=-Math.cos(u.angle);for(let h=0;h<7;h++){const c=a-h*.071;if(c<=0||c>=1)continue;const g=.58*c-.14*c*c;e.setXYZ(w,u.x+g*l+c*(.183+.068*Math.sin(8*c+h*4.3)),u.y+.246*c+.073*c*Math.sin(h*18),u.z+g*v+.087*c*Math.cos(h*2.5)),r.setX(w++,c)}}s.uniforms.pixels.value=Math.min(1380,innerHeight*devicePixelRatio)*.5,i.visible=w>0,t.setDrawRange(0,w),e.needsUpdate=r.needsUpdate=w>0}}function Ut(d){const t=new zt(1,12,8,0,Math.PI*2,0,Math.PI*.535),e=t.attributes.position,r=new Float32Array(e.count*3);for(let a=0;a<e.count;a++){const l=e.getX(a),v=e.getY(a),h=e.getZ(a),c=1+.109*Math.sin(11*l+4*h)*Math.cos(14*v-4*l)+.049*Math.sin(7*h+4*v),g=(.191+.73*v+.128*Math.cos(7*h+3*l))*(.72+.39*pt());r.set([g*.86,g*.91,g],a*3),e.setXYZ(a,l*c*(1-.366*v),Math.min(.98,v*c)*(1-.262*Math.abs(l)),h*c*(1-.28*v))}t.setAttribute("color",new S(r,3)),t.computeVertexNormals();const s=new ct(t,Pt(new it({vertexColors:!0}),"packedSnow"),480);s.name="Plowed parking bays",d.add(s),s.frustumCulled=!1,s.instanceMatrix.setUsage(Y);const i=[],f=new k,m=new rt;return{draw:a=>{m.setFromProjectionMatrix(f.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse)),s.count=0;for(const l of i)if(!(l.bounds.center.distanceToSquared(a.position)>148**2||!m.intersectsSphere(l.bounds)))for(const v of l.blocks)s.setMatrixAt(s.count++,v);s.visible=s.count>0,s.visible&&(s.instanceMatrix.clearUpdateRanges(),s.instanceMatrix.addUpdateRange(0,s.count*16),s.instanceMatrix.needsUpdate=!0)},build:()=>{i.length=0;const a=new k,l=new k,v=new F;s.count=0;for(const h of At){const c=N(119*h.id+3005);a.makeRotationY(h.a).setPosition(h.x,.019,h.z);const g=[];for(let b=0;b<10;b++){const z=b<3,X=b===1,j=z?(c()-.5)*.32:(b%2?1:-1)*(.413+c()*.257),C=z?(b-1)*1.16+(c()-.5)*.36:(b-6)*.568,U=z?.783+.228*c():.29+c()*.26,P=X?.973+c()*.42:z?.62+c()*.47:.256+c()*.44;l.makeRotationY((c()-.5)*.29).scale(v.set(U,P,z?1.21:.42+c()*.31)),l.setPosition(j,0,C).premultiply(a),g.push(l.clone())}i.push({blocks:g,bounds:new St(new F(h.x,.6,h.z),3.1)})}},get count(){return i.length}}}class _t{constructor(t){this.plaza=t;const e=this.layer;e.name="December at Ridgeway",t.stage.add(e),this.coat=Rt(e,t),this.breath=jt(e),this.clothing=e.children.slice(),this.chill.visible=!1,this.chill.name="Cold dry air",t.stage.add(this.chill),this.snow=Ft(e,Math.min(innerHeight,innerWidth)<600),this.banks=Ut(e)}plaza;layer=new tt;coat;banks;snow;breath;t=0;court=!1;rain;chill=new tt;clothing;set(t,e=[]){this.apply(t?xt:bt,e)}apply(t,e=[]){const r=t.snow>0;Mt(t),kt(r,e,t.snow),this.layer.visible=r,this.chill.visible=!r&&t.cold;const s=this.chill.visible?this.chill:this.layer;if(this.clothing[0]?.parent!==s)for(const i of this.clothing)s.add(i);t.rain&&!this.rain&&(this.rain=Ct(this.plaza.stage,Math.min(innerHeight,innerWidth)<600)),this.rain?.(),r?this.banks.build():this.court&&(this.court=!1,nt(this.plaza,!1))}update(t){this.t=t}dress(t){if(at.value=this.t,!this.layer.visible&&!this.chill.visible)return;this.layer.visible&&!this.court&&Math.hypot(t.position.x-et.x,t.position.z-et.z)<94&&(this.court=!0,nt(this.plaza,!0)),this.layer.visible&&(this.banks.draw(t),this.snow(this.t));const e=this.coat(t);this.breath(this.t,t.userData.exposure?e.filter(r=>Math.hypot(r.x-t.position.x,r.z-t.position.z)>4):e)}}function Dt(d,t,e=[]){(d.winter??=new _t(d)).set(t,e)}export{_t as Winter,Dt as weather};
