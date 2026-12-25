import{aZ as T,bc as S,bd as L,be as V,bf as it,a$ as ut,ac as D,ab as E,l as at,aO as k,bg as dt,V as j,bh as rt,bi as ft,aK as mt,bj as wt,I as ct,bk as Y,bl as vt,bm as bt,bn as gt,G as tt,bo as yt,bp as xt,bq as Mt,br as kt,b9 as et,bs as lt,S as zt,bt as Pt,bu as At,bv as St}from"./index-DWlqhim9.js";import{s as nt}from"./rink-DUl9YVbQ.js";function Ct(d,t){const e=t?3072:4800,r=E(442139),s=new T,a=new Float32Array(e*6),f=new Float32Array(e*2);for(let i=0;i<e;i++){for(let l=0;l<3;l++)a[6*i+l]=a[6*i+l+3]=r();f[2*i+1]=1}s.setAttribute("position",new S(a,3)),s.setAttribute("endPoint",new S(f,1));const m=new L,w=new V({uniforms:{clock:it,wind:{value:m},amount:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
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
    `}),u=new ut(s,w);return u.name="Rain over the lot",u.frustumCulled=!1,u.visible=!1,d.add(u),()=>{const{rain:i,windX:l,windZ:v}=D;u.visible=i>0,u.visible&&(s.setDrawRange(0,2*Math.round(e*i)),m.set(l,v),w.uniforms.amount.value=i)}}function H(d,t,e){const r=new vt(d.map(([a,f])=>new L(a,f)),e);r.scale(1,1,t);const s=new Float32Array(r.attributes.position.count*3);for(let a=0;a<r.attributes.position.count;a++){const f=a%d.length,m=d[f][2]??1,w=e>9&&Math.floor(a/d.length)===e/2;s.fill(m*(w?.63:1),a*3,a*3+3)}return r.setAttribute("color",new S(s,3)),r}const st=[2306899,8862019,9528382,2041901,3162685,4537417,12755578,7041921,1647922,10901300,3958106,4476512],ot=[13538933,16045479,8611995,3225404,5206916,8664388,15327188];function Rt(d,t){const r=new at({vertexColors:!0}),s=(n,o=82)=>{const p=new ct(n,r,o);return p.instanceMatrix.setUsage(Y),p.frustumCulled=!1,p.count=0,d.add(p),p},a=s(H([[0,.669],[.215,.669,.6],[.246,.705],[.25,.776],[.236,.787,.65],[.248,.803],[.241,.894],[.224,.901,.58],[.24,.922],[.231,.996],[.22,1.012,.67],[.24,1.025],[.241,1.11],[.228,1.121,.64],[.253,1.145],[.252,1.209],[.244,1.223,.73],[.252,1.236],[.237,1.301],[.178,1.345],[.067,1.351]],.812,12)),f=s(H([[0,-1.04],[.069,-1.048,.62],[.095,-.94],[.103,-.765],[.093,-.59,.57],[.108,-.52],[.113,-.31],[.107,-.06],[.087,.096],[.052,.209],[0,.256]],1.014,8),328),m=s(H([[.064,1.259],[.163,1.277,.79],[.17,1.303],[.155,1.33,.8],[.161,1.363],[.132,1.398],[.077,1.396]],1.014,12)),w=new k,u=new k,i=new k,l=new k,v=new dt,h=new bt,c=[a,f,m],b=new j,x=new j,z=new k,W=new rt,F=new Map;for(let n=1;n<=144;n++)F.set(n,{scale:1.038+.067*Math.cos(n*2.87),frame:.902+.057*Math.sin(n*6.768),top:st[(n*7+Math.floor(n/5))%st.length],neck:ot[n%ot.length],wear:ft(n).top});const C=(n,o,p)=>{n.setColorAt(n.count,v.setHex(p)),n.setMatrixAt(n.count++,o)},U=new j,P=new j,N=(n,o,p,y,M,g)=>{const _=(n-1)%144+1,A=F.get(_),ht=A.scale;w.makeRotationY(M).scale(P.setScalar(ht)).setPosition(o,p,y);const B=g?A.wear:A.top,K=_%4===0?1.14:_%3===0?.942:1;u.copy(w).multiply(l.makeTranslation(0,1.32*(1-K),0)).scale(P.set(A.frame,K,.956)),C(a,u,B),C(m,u.copy(w).scale(P.set(A.frame,1,.956)),A.neck);for(const I of[-1,1]){const G=g?.getObjectByName(I<0?"armL":"armR");if(G)U.copy(G.position),h.copy(G.rotation);else{const J=Math.sin(_*2.27),Q=Math.cos(_*1.43);U.set(I*.213*A.frame,1.234,.001),h.set(.135+.18*I*J+.068*Q,0,I*(.052+.03*Q)+.021*J)}const R=g&&gt(g,I);i.makeRotationFromEuler(h).setPosition(U).premultiply(w),R&&i.multiply(l.makeRotationX(R[0]));const $=R?.297:.271;C(f,u.copy(i).scale(P.set(.95,$,.945)),B),i.multiply(l.makeTranslation(0,-$,0)),R&&i.multiply(l.makeRotationX(R[1])),C(f,u.copy(i).scale(P.set(.835,R?.219:.214,.86)),B)}},q=(n,o,p)=>a.count>=82||(n-b.x)**2+(p-b.z)**2>39**2?!1:(x.set(n,o+.88,p),W.planes.every(y=>y.distanceToPoint(x)>-1.4)),X=[];function O(n,o,p,y,M,g){X.length>=21||(n-b.x)**2+(p-b.z)**2>18**2||X.push({x:n-.194*Math.sin(y),y:o+1.476*M,z:p-.194*Math.cos(y),angle:y,key:g})}function Z(n,o){if(!n.visible)return;let p=n.position.x,y=n.position.z,M=n.position.y;for(let g=n.parent;g&&g!==t.stage;g=g.parent){if(!g.visible)return;p+=g.position.x,M+=g.position.y,y+=g.position.z}q(p,M,y)&&(o&&N(o,p,M,y,n.rotation.y,n),O(p,M,y,n.rotation.y,n.scale.y,o))}return n=>{X.length=0;for(const o of c)o.count=0;b.copy(n.position),W.setFromProjectionMatrix(z.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse)),Z(t.avatar,0),t.walkers.forEach((o,p)=>Z(o,p+59));for(const[o,p]of mt)Z(o,p);for(const o of wt)q(o.x,.14,o.z)&&(N(o.style,o.x,.14,o.z,o.heading),O(o.x,.14,o.z,o.heading,F.get(o.style).scale,o.id));for(const o of c)o.visible=o.count>0,o.count&&(o.instanceMatrix.needsUpdate=!0,o.instanceColor.needsUpdate=!0);return X}}const pt=E(77811);function jt(d,t){const e=t?2560:4350,r=new T,s=new Float32Array(e*3);for(let m=0;m<s.length;m++)s[m]=pt();r.setAttribute("position",new S(s,3));const a=new V({uniforms:{clock:{value:0},pixels:{value:700},wind:{value:new L}},transparent:!0,depthWrite:!1,vertexShader:`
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
    `}),f=new lt(r,a);return f.frustumCulled=!1,f.name="Falling snow",d.add(f),m=>{r.setDrawRange(0,Math.round(e*D.snow)),a.uniforms.wind.value.set(D.windX,D.windZ),a.uniforms.clock.value=m,a.uniforms.pixels.value=Math.min(1450,innerHeight*devicePixelRatio)*.54}}function Ft(d){const t=new T,e=new S(new Float32Array(441),3).setUsage(Y),r=new S(new Float32Array(147),1).setUsage(Y);t.setAttribute("position",e),t.setAttribute("life",r);const s=new V({uniforms:{pixels:{value:392}},depthWrite:!1,transparent:!0,vertexShader:`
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
    `}),a=new lt(t,s);return a.frustumCulled=!1,a.name="Breath",d.add(a),(f,m)=>{let w=0;for(const u of m){const i=(f+.619*u.key+.184)%(2.4+.125*(u.key%6));if(i>1.46)continue;const l=-Math.sin(u.angle),v=-Math.cos(u.angle);for(let h=0;h<7;h++){const c=i-h*.071;if(c<=0||c>=1)continue;const b=.58*c-.14*c*c;e.setXYZ(w,u.x+b*l+c*(.183+.068*Math.sin(8*c+h*4.3)),u.y+.246*c+.073*c*Math.sin(h*18),u.z+b*v+.087*c*Math.cos(h*2.5)),r.setX(w++,c)}}s.uniforms.pixels.value=Math.min(1380,innerHeight*devicePixelRatio)*.5,a.visible=w>0,t.setDrawRange(0,w),e.needsUpdate=r.needsUpdate=w>0}}function Ut(d){const t=new zt(1,12,8,0,Math.PI*2,0,Math.PI*.535),e=t.attributes.position,r=new Float32Array(e.count*3);for(let i=0;i<e.count;i++){const l=e.getX(i),v=e.getY(i),h=e.getZ(i),c=1+.109*Math.sin(11*l+4*h)*Math.cos(14*v-4*l)+.049*Math.sin(7*h+4*v),b=(.191+.73*v+.128*Math.cos(7*h+3*l))*(.72+.39*pt());r.set([b*.86,b*.91,b],i*3),e.setXYZ(i,l*c*(1-.366*v),Math.min(.98,v*c)*(1-.262*Math.abs(l)),h*c*(1-.28*v))}t.setAttribute("color",new S(r,3)),t.computeVertexNormals();const s=new ct(t,Pt(new at({vertexColors:!0}),"packedSnow"),480);s.name="Plowed parking bays",d.add(s),s.frustumCulled=!1,s.instanceMatrix.setUsage(Y);const a=[],f=new k,m=new rt;return{draw:i=>{m.setFromProjectionMatrix(f.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse)),s.count=0;for(const l of a)if(!(l.bounds.center.distanceToSquared(i.position)>148**2||!m.intersectsSphere(l.bounds)))for(const v of l.blocks)s.setMatrixAt(s.count++,v);s.visible=s.count>0,s.visible&&(s.instanceMatrix.clearUpdateRanges(),s.instanceMatrix.addUpdateRange(0,s.count*16),s.instanceMatrix.needsUpdate=!0)},build:()=>{a.length=0;const i=new k,l=new k,v=new j;s.count=0;for(const h of At){const c=E(119*h.id+3005);i.makeRotationY(h.a).setPosition(h.x,.019,h.z);const b=[];for(let x=0;x<10;x++){const z=x<3,W=x===1,F=z?(c()-.5)*.32:(x%2?1:-1)*(.413+c()*.257),C=z?(x-1)*1.16+(c()-.5)*.36:(x-6)*.568,U=z?.783+.228*c():.29+c()*.26,P=W?.973+c()*.42:z?.62+c()*.47:.256+c()*.44;l.makeRotationY((c()-.5)*.29).scale(v.set(U,P,z?1.21:.42+c()*.31)),l.setPosition(F,0,C).premultiply(i),b.push(l.clone())}a.push({blocks:b,bounds:new St(new j(h.x,.6,h.z),3.1)})}},get count(){return a.length}}}class _t{constructor(t){this.plaza=t;const e=this.layer;e.name="December at Ridgeway",t.stage.add(e),this.coat=Rt(e,t),this.breath=Ft(e),this.clothing=e.children.slice(),this.chill.visible=!1,this.chill.name="Cold dry air",t.stage.add(this.chill),this.snow=jt(e,Math.min(innerHeight,innerWidth)<600),this.banks=Ut(e)}plaza;layer=new tt;coat;banks;snow;breath;t=0;court=!1;rain;chill=new tt;clothing;set(t,e=[]){this.apply(t?yt:xt,e)}apply(t,e=[]){const r=t.snow>0;Mt(t),kt(r,e,t.snow),this.layer.visible=r,this.chill.visible=!r&&t.cold;const s=this.chill.visible?this.chill:this.layer;if(this.clothing[0]?.parent!==s)for(const a of this.clothing)s.add(a);t.rain&&!this.rain&&(this.rain=Ct(this.plaza.stage,Math.min(innerHeight,innerWidth)<600)),this.rain?.(),r?this.banks.build():this.court&&(this.court=!1,nt(this.plaza,!1))}update(t){this.t=t}dress(t){if(it.value=this.t,!this.layer.visible&&!this.chill.visible)return;this.layer.visible&&!this.court&&Math.hypot(t.position.x-et.x,t.position.z-et.z)<94&&(this.court=!0,nt(this.plaza,!0)),this.layer.visible&&(this.banks.draw(t),this.snow(this.t));const e=this.coat(t);this.breath(this.t,t.userData.exposure?e.filter(r=>Math.hypot(r.x-t.position.x,r.z-t.position.z)>4):e)}}function Xt(d,t,e=[]){(d.winter??=new _t(d)).set(t,e)}export{_t as Winter,Xt as weather};
