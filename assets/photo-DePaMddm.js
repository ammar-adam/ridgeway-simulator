import{bw as P,bd as K,be as I,bg as z,bx as $,a1 as D,T as Y,$ as l,bm as E,by as T,aj as x,bz as C,bA as B,bB as X,ad as U,ae as q,U as F,W as V,M as N}from"./index-DWlqhim9.js";const Z=`
uniform vec2 focusUV;
uniform float stopSize,stock,focusMetres,isOutside;
vec3 refocus(vec3 col, float z){
  if(stopSize<.1)return col;
  float aim=focusMetres>0.?focusMetres:depthAt(focusUV);
  float coc=clamp(abs(1.-aim/max(.1,z))-.048,0.,1.);
  if(coc<.01)return col;
  vec2 radius=stepUV*stopSize*coc;
  vec3 sum=col;
  float weights=1.;
  // A Vogel disc sampled in linear space preserves bright points. Reject
  // foreground leaks into a distant background and keep the focus plane.
  for(int i=1;i<=32;i++){
    float a=2.39996323*float(i);
    vec2 q=st+vec2(cos(a),sin(a))*radius*sqrt(float(i)/32.);
    float d=depthAt(q);
    float w=z>aim?smoothstep(.88,1.09,d/aim):1.-smoothstep(.84,1.18,d/aim);
    vec3 c=texture2D(picture,q).rgb;
    w*=1.+.9*smoothstep(.54,.95,max(c.r,max(c.g,c.b)));
    sum+=w*c;
    weights+=w;
  }
  return mix(col,sum/weights,smoothstep(0.,.23,coc));
}
float flake(vec2 uv,float size){
  vec2 tile=uv*size;
  vec2 r=texture2D(grainTex,(floor(tile)+.5)/256.).rg;
  float d=length(fract(tile)-.17-.66*r);
  return (1.-smoothstep(.01,.023+.07*r.x,d))*smoothstep(.49,.94,r.y);
}
vec3 develop(vec3 c,vec3 bloom,float z){
  float grey=dot(c,vec3(.22,.66,.12));
  float night=1.-smoothstep(.08,.78,grey);
  if(stock==1.){
    // Sodium lights and blue shadows in the parking aisles.
    c=mix(vec3(grey),c,1.38);
    c*=mix(vec3(1.13,.96,1.),vec3(.76,.93,1.32),night);
    c+=vec3(.016,.005,.032)*night+.31*bloom*vec3(1.18,.68,1.25);
  } else if(stock==2.){
    c=mix(vec3(grey),c,1.09)*vec3(1.11,1.,.84);
    c+=vec3(.053,.021,.004)*(.7+.6*night)+.115*bloom;
  } else if(stock==3.){
    c=mix(vec3(grey),c,.73)*vec3(.93,1.042,1.15)+vec3(.024,.032,.049);
    if(isOutside>.5){
      vec2 at=(st-.5)*vec2(stepUV.y/stepUV.x,1.);
      c=mix(c,vec3(.64,.78,.92),.28*smoothstep(8.,95.,z));
      float flakes=.52*flake(at,14.)*smoothstep(1.3,2.1,z)
                  +.84*flake(at+.151,32.)*smoothstep(2.,6.,z)
                  +.61*flake(at-.413,57.)*smoothstep(4.,14.,z);
      c=mix(c,vec3(.91,.948,1.),min(.95,flakes));
    }
  } else if(stock==4.){
    c=mix(vec3(grey),c,.79);
    c*=mix(vec3(1.09,1.,.85),vec3(.86,.968,1.),night);
    float grain=texture2D(grainTex,gl_FragCoord.xy/256.).g-.5;
    c=c/(1.+c*.17)+vec3(.031,.032,.029)+grain*(.022+.062*grey);
    c+=bloom*vec3(.16,.056,.019);
  }
  return max(vec3(0.),c);
}`,S=p=>Math.max(0,Math.min(1,p)),L=new z(16775914),R=new z(16754528),H=new z(11324388),W=new z(16751219),j=new z(16770510);class O{constructor(t,i){this.host=t;const{key:o,ambient:a,scene:e,dome:s}=t,n=e.fog instanceof P?e.fog:void 0;this.outdoor={value:i?1:0};const r={key:o.color.clone(),strength:o.intensity,p:o.position.clone(),fill:a.color.clone(),power:a.intensity,ground:a.groundColor.clone(),fog:n?.color.clone(),density:n?.density,stars:s.children[0]?.visible};this.original=s.material,this.sky=s.material=s.material.clone(),this.sky.uniforms.solar.value=0,this.sky.uniforms.daylight={value:0},this.sky.fragmentShader=`uniform float daylight;
`+this.sky.fragmentShader.replace("gl_FragColor=vec4(pow(col",`
      vec3 daylightSky=mix(vec3(.918,.926,.934),vec3(.176,.481,.828),pow(y,.52));
      daylightSky+=vec3(.234,.24,.248)*smoothstep(.41,.74,cloud);
      daylightSky+=vec3(.76,.65,.537)*exp(-l*7.)+vec3(.985)*(1.-smoothstep(.03,.036,l));
      col=mix(col,daylightSky,daylight);
      gl_FragColor=vec4(pow(col`),this.restore=()=>{o.color.copy(r.key),o.intensity=r.strength,o.position.copy(r.p),a.color.copy(r.fill),a.groundColor.copy(r.ground),a.intensity=r.power,n&&r.fog&&(n.color.copy(r.fog),n.density=r.density),s.children[0]&&(s.children[0].visible=r.stars),s.material=this.original}}host;shader;stock={value:0};radius={value:0};spot={value:new K(.5,.5)};focus={value:0};outdoor;original;sky;restore;grade(t){return this.shader||(this.shader=new I({uniforms:{...t.uniforms,stock:this.stock,focusUV:this.spot,focusMetres:this.focus,stopSize:this.radius,isOutside:this.outdoor},depthTest:!1,depthWrite:!1,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader.replace("float occlude(",Z+`
float occlude(`).replace("c=gloss(z,c);","c=refocus(gloss(z,c),z);").replace("vec2 p=st-.5;","c=develop(c,bloom,z);vec2 p=st-.5;")})),this.shader}set(t,i,o){const{key:a,ambient:e,dome:s,scene:n,gl:r}=this.host;this.stock.value=t,this.radius.value=o*164e-6*Math.min(r.domElement.width,r.domElement.height);const h=i/60,u=(h-12)*Math.PI/12,d=Math.cos(u),m=S((d-.05)*3.15),c=S(1.2-Math.abs(d-.086)*3.62),f=S(-d*3.18),w=s.material.uniforms.moon.value,v=Math.sin(u);w.set(v*(1-f)+.35*f,.108+.79*Math.max(0,d)+.19*f,-.52-.49*f).normalize(),this.sky.uniforms.daylight.value=m,this.sky.uniforms.sunset.value=c,s.children[0]&&(s.children[0].visible=f>.54),a.color.copy(j).lerp(R,c).lerp(L,m),a.position.set(7*f+10*v*(1-f),5+7*f+12*m,6);const g=this.outdoor.value?1:.39;a.intensity=1.85+g*(.37*c+1.07*m),e.color.setHex(13754623).lerp(W,.34*c).lerp(H,.51*m),e.groundColor.setHex(10060926).lerp(R,.27*c).lerp(L,.31*m),e.intensity=1.4+g*(.33*c+1.02*m),n.fog instanceof P&&(n.fog.color.setHex(5465214).lerp(W,.58*c).lerp(H,.87*m),n.fog.density=(.0064-.0014*m)*(t===3?1.29:1))}dispose(){this.restore(),this.shader?.dispose(),this.sky.dispose()}}const y=N.clamp,Q=["Original","Night neon","Golden hour","Snow","Film"],G=p=>(Math.floor(p/60)%12||12)+":"+String(p%60).padStart(2,"0")+(p>=720?" pm":" am"),_=["KeyW","KeyA","KeyS","KeyD","KeyE","KeyQ","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","ShiftLeft","ShiftRight"];function A(p,t,i,o,a=1){return`<label for="${p}"><span>${t}<output></output></span>
    <input type="range" min="${i}" max="${o}" step="${a}" id="${p}"></label>`}function b(p,t,i,o=""){return`<button type="button" id="${p}" aria-label="${t}" title="${t}">${F(i)}${o?"<span>"+o+"</span>":""}</button>`}function J(p){return`<section class="cameraLab" role="dialog" aria-modal="true" aria-label="Photo mode">
    <header>
      <div class="photoHeading">${F("Camera")}<div>Photo mode<small>${V(p)}</small></div></div>
      <div class="photoFormats">
        <button id="cameraStory"><i></i>Story</button>
        <button id="cameraWide"><i></i>Wide</button>
      </div>
      <div class="photoSwitches">
        ${b("cameraAngle","Cycle camera angles (V)","Rotate3d","Angles")}
        ${b("cameraReset","Reset camera (R)","RotateCcw","Reset")}
        ${b("cameraHide","Hide controls (H) · Tap to return","Eye","Hide")}
        ${b("cameraExit","Exit photo mode (P)","X")}
      </div>
    </header>
    <div id="cameraMat">
      <div id="shotFrame">
        <div class="cameraGuide" hidden></div>
        <div class="focusPoint" hidden></div>
        <div id="cameraPad" aria-label="Move camera" role="group"><i></i></div>
        <div class="photoLift">${b("cameraUp","Raise camera (E)","Plus")}${b("cameraDown","Lower camera (Q)","Minus")}</div>
      </div>
    </div>
    <aside>
      <div class="cameraActions">
        ${b("cameraSave","Save photo","Camera","Save photo")}
        ${b("cameraPrint","Photo booth","Stamp","Photo booth")}
      </div>
      <div class="cameraLooks">
        ${Q.map((t,i)=>`<button data-look="${i}" aria-label="${t}"><i></i>${t}</button>`).join("")}
      </div>
      <div class="cameraSliders">
        ${A("cameraTime","Time of day",0,1425,15)}
        ${A("cameraZoom","Zoom",55,260,5)}
        ${A("cameraBlur","Depth blur",0,100)}
      </div>
      <div class="cameraLine">
        <button id="cameraGrid" aria-pressed="false"><i></i>Grid</button>
        <span id="photoDimensions"></span>
      </div>
      <div class="cameraInstructions">Drag to look · Tap to focus</div>
    </aside>
    <footer><span><b>WASD</b> Move</span><span><b>Q E</b> Height</span><span><b>Shift</b> Faster</span><span><b>Drag</b> Look</span><span><b>Tap</b> Focus</span></footer>
    <div id="cameraMessage" role="status" hidden></div>
  </section>`}class et{constructor(t,i){this.run=t,this.host=i,this.original=this.cam.clone(),this.startAngles.setFromQuaternion(this.cam.quaternion,"YXZ"),this.place=t.room?.shop.name||t.park&&$(t.p)?.shop?.name||"Ridgeway Plaza",this.canvas=i.gl.domElement,this.canvasStyle=this.canvas.style.cssText,this.lens=new O(i,!t.room),this.cam.userData.exposure=this.lens;const{marker:o,highlight:a,trail:e}=t.plaza;for(const s of[o,e,...a])this.objects.push([s,s.visible]),s.visible=!1;document.body.classList.add("shooting"),D.inert=!0,Y.innerHTML=J(this.place),this.studio=l(".cameraLab"),this.bind(),this.reset(),this.resize(),this.update(0)}run;host;original;startAngles=new E(0,0,0,"YXZ");lens;objects=[];keys=new Set;studio;canvasStyle;place;portrait=innerWidth<innerHeight;previewWidth=0;previewHeight=0;pointer;pad=new K;lift=0;angle=0;stock=0;minutes=0;zoom=100;blur=0;yaw=0;pitch=0;hidden=!1;dirty=!0;closed=!1;notice=0;reticle=0;canvas;get cam(){return this.run.camera}get moving(){return this.keys.size>0||!!this.pointer||this.lift!==0||this.pad.lengthSq()>0}reset(){this.release(),this.yaw=this.startAngles.y,this.pitch=this.startAngles.x,this.cam.position.copy(this.original.position),this.angle=this.stock=this.blur=0,this.zoom=100,this.minutes=this.run.sunset>.5?1065:1350,this.lens.spot.value.set(.5,.5),l(".focusPoint").hidden=!0,this.sync()}compose(t,i,o,a,e){this.cam.position.set(t.x,i,t.z),this.cam.lookAt(o.x,a,o.z);const s=new E().setFromQuaternion(this.cam.quaternion,"YXZ");this.yaw=s.y,this.pitch=s.x,this.zoom=e}nextAngle(){this.release(),this.angle=(this.angle+1)%3;const{room:t,park:i,riding:o,p:a,angle:e,plaza:s,vehicle:n}=this.run;if(this.lens.spot.value.set(.5,.5),l(".focusPoint").hidden=!0,!this.angle)this.cam.position.copy(this.original.position),this.yaw=this.startAngles.y,this.pitch=this.startAngles.x,this.zoom=100;else if(t){const r=t.counter,h=r.angle??0,u=t.model.plan.bounds??T,d=x(r,h,.14,this.angle===1?3.22:1.53);d.x=y(d.x,u.left+.4,u.right-.4),d.z=y(d.z,u.back+.5,6.44),t.shop.name==="Nawab's Legendary BBQ"?this.angle===1?this.compose({x:-.87,z:1.02},1.36,{x:.005,z:-2.68},1.65,this.portrait?100:115):this.compose({x:-.91,z:-.72},1.8,{x:-.16,z:5.23},1.28,90):this.angle===1?this.compose(d,1.39,r,1.7,this.portrait?105:125):this.compose(d,2.19,x(r,h,0,9),1.02,90)}else if(this.angle===1){const r=!!i||n===6||n===7,h=r?o?3.08:2.22:6.48,u=r?.42:.8,d=r?.48:2.23;let m=x(a,e,0,h),c=0;for(const w of[-u,u,-1.21,1.21,0,-1.73,1.73,-2.4,2.4,Math.PI]){let v=h;for(let g=d;g<=h+.141;g+=.14){const k=x(a,e+w,0,-g);if(C(k.x,k.z,.31)||B(k.x,k.z,.21,i)||s.walkers.some(M=>M.visible&&Math.hypot(k.x-M.position.x,k.z-M.position.z)<.37)){v=g-.16;break}}if(v>c&&(m=x(a,e+w,0,-v),c=v),v===h)break}const f=r?s.avatar.position.y:s.hero.position.y;this.compose(m,f+(r?1.43:1.11),a,f+(r?1.02:.78),Math.max(65,Math.round((r?this.portrait?155:115:this.portrait?115:160)*c/h/5)*5))}else{const h=$(a)?.angle??e;this.compose(x(a,h,-11,-14),22,x(a,h,3,14),1,this.portrait?120:115)}this.sync()}sync(){l("#cameraMessage").hidden=!0;const t=[["cameraTime",this.minutes,G(this.minutes)],["cameraZoom",this.zoom,(this.zoom/100).toFixed(2)+"×"],["cameraBlur",this.blur,this.blur?this.blur+"%":"Off"]];for(const[i,o,a]of t){const e=l("#"+i);e.value=String(o),e.style.setProperty("--fill",100*(o-Number(e.min))/(Number(e.max)-Number(e.min))+"%"),e.setAttribute("aria-valuetext",a),e.parentElement.querySelector("output").value=a}this.studio.querySelectorAll("button[data-look]").forEach((i,o)=>i.setAttribute("aria-pressed",String(o===this.stock))),l("#cameraStory").setAttribute("aria-pressed",String(this.portrait)),l("#cameraWide").setAttribute("aria-pressed",String(!this.portrait)),l("#photoDimensions").textContent=this.portrait?"1080 × 1920":"1920 × 1080",this.dirty=!0}bind(){this.studio.onclick=e=>{const s=e.target.closest("button");if(e.stopPropagation(),!!s){if(s.dataset.look!==void 0){this.stock=Number(s.dataset.look),this.sync();return}switch(s.id){case"cameraExit":this.close();break;case"cameraAngle":this.nextAngle();break;case"cameraReset":this.reset();break;case"cameraHide":this.hide();break;case"cameraGrid":{const n=l(".cameraGuide");n.hidden=!n.hidden,s.setAttribute("aria-pressed",String(!n.hidden));break}case"cameraWide":case"cameraStory":this.portrait=s.id==="cameraStory",this.sync(),this.resize();break;case"cameraSave":this.save();break;case"cameraPrint":this.save(!0);break}}},this.studio.oninput=e=>{const s=e.target;s.id==="cameraTime"?this.minutes=s.valueAsNumber:s.id==="cameraZoom"?this.zoom=s.valueAsNumber:s.id==="cameraBlur"&&(this.blur=s.valueAsNumber),this.sync()};const t=l("#cameraMat"),i=l("#cameraPad"),o=l("#cameraPad i");t.onwheel=e=>{e.preventDefault(),this.zoom=y(this.zoom-5*Math.sign(e.deltaY),55,260),this.sync()},t.onpointerdown=e=>{e.button!==0||this.pointer||e.target.closest("button,#cameraPad")||(t.setPointerCapture(e.pointerId),this.pointer={id:e.pointerId,x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY,moved:!1})},t.onpointermove=e=>{const s=this.pointer;if(!s||s.id!==e.pointerId||!s.moved&&Math.hypot(e.clientX-s.startX,e.clientY-s.startY)<5)return;const n=1.34*this.cam.fov*Math.PI/180/this.previewHeight;this.pitch=y(this.pitch+(e.clientY-s.y)*n,-1.53,1.53),l("#cameraMessage").hidden=!0,this.yaw+=(e.clientX-s.x)*n,s.x=e.clientX,s.y=e.clientY,s.moved=!0,this.dirty=!0},t.onpointerup=e=>{if(e.pointerId===this.pointer?.id){if(!this.pointer.moved)if(this.hidden)this.hide();else{const s=l("#shotFrame").getBoundingClientRect(),n=(e.clientX-s.left)/s.width,r=(e.clientY-s.top)/s.height;n>=0&&n<=1&&r>=0&&r<=1&&this.focus(n,r)}this.pointer=void 0}},t.onlostpointercapture=e=>{e.pointerId===this.pointer?.id&&(this.pointer=void 0)};const a=e=>{if(!i.hasPointerCapture(e.pointerId))return;const s=i.getBoundingClientRect();this.pad.set((e.clientX-s.left)/s.width-.5,(e.clientY-s.top)/s.height-.5).multiplyScalar(3).clampLength(0,1),o.style.transform=`translate(${this.pad.x*26}px,${this.pad.y*26}px)`};i.onpointerdown=e=>{i.setPointerCapture(e.pointerId),a(e)},i.onpointermove=a,i.onlostpointercapture=()=>{this.pad.set(0,0),o.style.transform=""};for(const e of[1,-1]){const s=l(e===1?"#cameraUp":"#cameraDown");s.onpointerdown=n=>{s.setPointerCapture(n.pointerId),this.lift=e},s.onlostpointercapture=()=>{this.lift===e&&(this.lift=0)}}}focus(t,i){this.lens.spot.value.set(t,1-i);const o=l(".focusPoint");o.style.left=t*100+"%",o.style.top=i*100+"%",o.hidden=!1,clearTimeout(this.reticle),this.reticle=window.setTimeout(()=>{o.hidden=!0},1250),this.blur||(this.blur=38),this.sync()}release(){this.keys.clear(),this.pointer=void 0,this.pad.set(0,0),this.lift=0;const t=l("#cameraPad i");t&&(t.style.transform="")}key(t,i){if(!i){this.keys.delete(t.code);return}if(!(t.altKey||t.metaKey||t.ctrlKey)&&!(t.target instanceof HTMLInputElement&&t.code.startsWith("Arrow"))){if(_.includes(t.code)){t.preventDefault(),this.keys.add(t.code);return}if(!t.repeat){if(t.code==="Escape"&&this.hidden)this.hide();else if(t.code==="KeyP"||t.code==="Escape")this.close();else if(t.code==="KeyV")this.nextAngle();else if(t.code==="KeyR")this.reset();else if(t.code==="KeyH")this.hide();else if(t.code==="Enter"&&!(t.target instanceof HTMLButtonElement))this.save();else return;t.preventDefault()}}}hide(){this.release(),l("#cameraMessage").hidden=!0,this.hidden=!this.hidden,this.studio.classList.toggle("cleanFrame",this.hidden),this.resize()}resize(){const t=l("#cameraMat").getBoundingClientRect(),i=this.portrait?9/16:16/9,o=Math.max(1,Math.min(t.height,t.width/i)),a=o*i,e=l("#shotFrame"),s=l("#cameraMat");s.classList.toggle("photoRoomy",t.height-o>225),s.classList.toggle("photoSides",t.width-a>155),s.style.setProperty("--side",Math.min(118,(t.width-a)/2)+"px"),e.style.width=this.canvas.style.width=a+"px",e.style.height=this.canvas.style.height=o+"px",this.canvas.style.left=t.left+(t.width-a)/2+"px",this.canvas.style.top=t.top+(t.height-o)/2+"px";const n=Math.min(1.75,Math.max(1,devicePixelRatio),1200/Math.max(a,o));this.previewWidth=Math.max(1,Math.round(a*n)),this.previewHeight=Math.max(1,Math.round(o*n)),this.host.gl.setDrawingBufferSize(this.previewWidth,this.previewHeight,1),this.dirty=!0}update(t){const i=r=>this.keys.has(r)?1:0,o=i("ArrowLeft")-i("ArrowRight"),a=i("ArrowUp")-i("ArrowDown");let e=i("KeyD")-i("KeyA")+this.pad.x,s=i("KeyS")-i("KeyW")+this.pad.y,n=i("KeyE")-i("KeyQ")+this.lift;if(o||a||e||n||s){l("#cameraMessage").hidden=!0;const r=this.run.room?2.37:6.6,h=i("ShiftLeft")||i("ShiftRight")?this.run.room?1.62:3.8:1,u=t*r*h/Math.max(1,Math.hypot(e,n,s));this.yaw+=t*o*1.55,this.pitch=y(this.pitch+t*a*1.31,-1.53,1.53);const d=Math.sin(this.yaw),m=Math.cos(this.yaw),c=this.cam.position,f=c.x,w=c.z,v=c.y;if(c.x+=(e*m+s*d)*u,c.z+=(s*m-e*d)*u,c.y+=n*u*.76,this.run.room){const g=this.run.room.model.plan.bounds??T;c.x=y(c.x,g.left+.23,g.right-.23),c.z=y(c.z,g.back+.23,6.76),c.y=y(c.y,.28,g.height-.3)}else c.y=y(c.y,.4,69),c.x=y(c.x,-417,290),c.z=y(c.z,-311,361),c.y<12.5&&C(c.x,c.z,.19)&&(v>=12.5?c.y=12.5:(c.x=f,c.z=w));this.dirty=!0}this.dirty&&(this.draw(),this.dirty=!1)}draw(){const t=this.cam,{run:i,host:o}=this,e=this.original.aspect<1===this.portrait?this.original.fov:this.portrait?i.room?88:78:i.room?64:50;t.aspect=this.portrait?9/16:16/9,t.fov=y(360/Math.PI*Math.atan(Math.tan(e*Math.PI/360)*100/this.zoom),16,112),t.rotation.set(this.pitch,this.yaw,0,"YXZ"),t.updateProjectionMatrix(),t.updateMatrixWorld(),i.room?i.room.frameWindows():i.plaza.framePhoto(t,i.elapsed),o.dome.position.copy(t.position),this.lens.set(this.stock,this.minutes,this.blur),o.render()}save(t=!1){const{host:i,canvas:o}=this;let a="";try{const s=document.createElement("canvas"),n=s.width=this.portrait?1080:1920,r=s.height=this.portrait?1920:1080;i.gl.setDrawingBufferSize(n,r,1),this.draw();const h=s.getContext("2d",{alpha:!1});if(h.drawImage(o,0,0),t||(h.font="700 29px Outfit, sans-serif",h.textAlign="right",h.textBaseline="bottom",h.lineJoin="round",h.strokeStyle="#0d15288f",h.lineWidth=4,h.fillStyle="#fffffff3",h.shadowColor="#050b18",h.shadowBlur=7,h.shadowOffsetY=2,h.strokeText("ridgewaysimulator.xyz",n-34,r-30),h.fillText("ridgewaysimulator.xyz",n-34,r-30)),a=t?s.toDataURL("image/jpeg",.94):s.toDataURL("image/png"),a==="data:,")throw Error("Empty frame");s.width=s.height=1}catch{this.message("Photo unavailable. Try again.");return}finally{i.gl.setDrawingBufferSize(this.previewWidth,this.previewHeight,1),this.draw()}if(t){this.close(),this.run.freeze("menu"),X(a,this.place,()=>this.run.close());return}const e=document.createElement("a");e.download="ridgeway-"+(this.portrait?"story":"wide")+"-"+Date.now()+".png",e.href=a,document.body.appendChild(e),e.click(),e.remove(),U("photo_saved"),q(),this.message("Photo ready · "+l("#photoDimensions").textContent)}message(t){clearTimeout(this.notice);const i=l("#cameraMessage");i.textContent=t,i.hidden=!1,this.notice=window.setTimeout(()=>{i.hidden=!0},2400)}close(){if(!this.closed){this.closed=!0,this.release(),clearTimeout(this.reticle),clearTimeout(this.notice),this.run.photo=void 0,delete this.cam.userData.exposure,this.lens.dispose(),this.cam.copy(this.original),this.canvas.style.cssText=this.canvasStyle;for(const[t,i]of this.objects)t.visible=i;document.body.classList.remove("shooting"),D.inert=!1,this.run.close(),this.host.resize(),this.cam.updateMatrixWorld(),this.run.room?this.run.room.frameWindows():this.run.plaza.framePhoto(this.cam,this.run.elapsed,this.run.p),this.host.dome.position.copy(this.cam.position),this.host.render(),l("#photo")?.focus({preventScroll:!0})}}}export{et as PhotoMode};
