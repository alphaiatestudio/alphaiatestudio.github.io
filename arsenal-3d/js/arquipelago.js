// Modelo 3. Arquipélago: um mar em que a distância entre ilhas é a afinidade entre temas.
// Ilha = tema, com um marco próprio. Vila = subtema. Prédio = método, mais alto quando dá mais trabalho.
import * as T from 'three';
import {TEMAS,SUBS,METODOS,AFIN,SITUACOES} from './dados.js';
import {COR,v3,dado,suave,pesavel,junta,halo,limpa,U,idT,NM,logo} from './kit.js';

// ---------- peças de baixo polígono, com cor por vértice; tinta 1 = cor do tema, 2 = janela que acende ----------
const cc=new T.Color;
function pz(g,cor,x=0,y=0,z=0,o={}){g=g.index?g.toNonIndexed():g;const m=new T.Matrix4().compose(v3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(o.rx||0,o.ry||0,o.rz||0)),v3(o.sx||1,o.sy||1,o.sz||1));g.applyMatrix4(m);g.computeVertexNormals();
 const n=g.attributes.position.count,c=new Float32Array(n*3),a=new Float32Array(n).fill(o.t||0);cc.set(cor);for(let i=0;i<n;i++)cc.toArray(c,i*3);g.setAttribute('color',new T.BufferAttribute(c,3));g.setAttribute('aT',new T.BufferAttribute(a,1));g.deleteAttribute('uv');return g}
const cx=(w,h,d)=>new T.BoxGeometry(w,h,d),cl=(a,b,h,s=12)=>new T.CylinderGeometry(a,b,h,s),es=(r,d=2)=>new T.IcosahedronGeometry(r,d),tr=(r,t,a=6,b=24)=>new T.TorusGeometry(r,t,a,b);
const telhado=(w,h,d)=>new T.CylinderGeometry(.001,w*.7071,h,4,1).rotateY(Math.PI/4).scale(1,1,d/w);
const PAR='#fbf3e2',MAD='#8a5a3a',PED='#cfc8b8',ESC='#33424c';

export function criar({cena,cam,q,parado,st}){
 const G=new T.Group(),R=dado(21),M=new T.Matrix4(),Q=new T.Quaternion(),E=new T.Euler(),C=new T.Color(),nos={t:[],s:[],m:[]};cena.add(G);
 // ---------- planta do mar ----------
 const I=TEMAS.map((t,i)=>{const su=SUBS.map((s,j)=>({j,n:s.m.length})).filter(x=>SUBS[x.j].t===i);su.forEach(s=>s.r=.62*Math.sqrt(s.n)+.42);const mx=Math.max(...su.map(s=>s.r)),so=su.reduce((a,s)=>a+2*s.r+.25,0),d=Math.max(1.55+mx,so/6.283);let a=.6+i;su.forEach(s=>{const w=(2*s.r+.25)/so*6.283;a+=w/2;s.a=a;a+=w/2;s.x=Math.cos(s.a)*d;s.z=Math.sin(s.a)*d});return{i,su,R:d+mx+.75,x:t.p2[0]*62,z:t.p2[1]*46,f:R()*6}});
 for(let k=0;k<700;k++)for(let a=0;a<13;a++)for(let b=a+1;b<13;b++){const A=I[a],B=I[b],dx=A.x-B.x,dz=A.z-B.z,l=Math.hypot(dx,dz)||1,f=A.R+B.R+3.5;if(l<f){const e=(f-l)/l*.3;A.x+=dx*e;A.z+=dz*e;B.x-=dx*e;B.z-=dz*e}else{const e=.0006*AFIN[a][b];A.x-=dx*e;A.z-=dz*e;B.x+=dx*e;B.z+=dz*e}}
 {const xs=I.flatMap(o=>[o.x-o.R,o.x+o.R]),zs=I.flatMap(o=>[o.z-o.R,o.z+o.R]),mx=(Math.min(...xs)+Math.max(...xs))/2,mz=(Math.min(...zs)+Math.max(...zs))/2;I.forEach(o=>{o.x-=mx;o.z-=mz})}
 const LX=Math.max(...I.map(o=>Math.abs(o.x)+o.R)),LZ=Math.max(...I.map(o=>Math.abs(o.z)+o.R));
 const costa=(o,a)=>o.R*(1+.05*Math.sin(3*a+o.f)+.035*Math.sin(5*a+o.f*2)+.02*Math.sin(11*a+o.f)),
  alt=(o,x,z)=>{const r=Math.hypot(x,z),e=costa(o,Math.atan2(z,x))-r;let h=-1.5+suave(-1.7,.35,e)*1.72+suave(.45,1.05,e)*.5;for(const s of o.su)h+=.2*suave(s.r+.12,s.r-.06,Math.hypot(x-s.x,z-s.z));return h+.42*suave(1.75,1.5,r)};
 // cais: do lado com mais mar livre
 I.forEach(o=>{let b=-1;for(let k=0;k<48;k++){const a=k/48*6.283,x=o.x+Math.cos(a)*(o.R+1.7),z=o.z+Math.sin(a)*(o.R+1.7),d=Math.min(...I.filter(p=>p!==o).map(p=>Math.hypot(p.x-x,p.z-z)-p.R))+Math.sin(a)*1.1;if(d>b){b=d;o.ca=a}}o.cais=v3(o.x+Math.cos(o.ca)*(o.R+2),0,o.z+Math.sin(o.ca)*(o.R+2))});

 // ---------- céu, luz e mar ----------
 const sol=v3(-.55,.62,.42).normalize();
 const ceu=new T.Mesh(new T.SphereGeometry(300,32,20),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{uNoite:U.noite,s:{value:sol}},vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec3 d;uniform float uNoite;uniform vec3 s;float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}void main(){vec3 n=normalize(d);float y=n.y;vec3 a=mix(vec3(.80,.93,.94),vec3(.22,.55,.80),smoothstep(0.,.6,y));a+=vec3(1.,.85,.6)*pow(max(0.,dot(n,s)),40.)*.5;vec3 b=mix(vec3(.32,.20,.30),vec3(.02,.05,.14),smoothstep(-.02,.35,y));vec3 g=floor(n*140.);b+=step(.9965,h(g))*smoothstep(.05,.4,y)*.8;gl_FragColor=vec4(mix(a,b,uNoite),1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'}));G.add(ceu);
 cena.fog=new T.Fog('#c9e6ea',170,380);const F0=new T.Color('#c9e6ea'),F1=new T.Color('#2a2440');
 const hemi=new T.HemisphereLight('#e2f4ff','#7f9a86',1.45),L=new T.DirectionalLight('#fff0d2',3.3);L.position.copy(sol).multiplyScalar(90);L.castShadow=true;L.shadow.mapSize.setScalar(q?4096:2048);const m=Math.max(LX,LZ)+3;Object.assign(L.shadow.camera,{left:-m,right:m,top:m*.86,bottom:-m*.86,near:10,far:170});L.shadow.bias=-.0008;L.shadow.normalBias=.05;G.add(hemi,L);
 const L0=new T.Color('#fff0d2'),L1=new T.Color('#8fa8ff');
 const pares=[];TEMAS.forEach((t,a)=>t.viz.slice(0,2).forEach(b=>{const k=a<b?[a,b]:[b,a];if(!pares.some(p=>p[0]===k[0]&&p[1]===k[1]))pares.push(k)}));
 const NP=pares.length;
 const mar=new T.Mesh(new T.CircleGeometry(290,96).rotateX(-Math.PI/2),new T.ShaderMaterial({fog:false,uniforms:{uTempo:U.tempo,uNoite:U.noite,uPeso:U.peso,s:{value:sol},il:{value:I.map(o=>v3(o.x,o.z,o.R))},pr:{value:pares.map(([a,b])=>new T.Vector4(I[a].x,I[a].z,I[b].x,I[b].z))},pf:{value:pares.map(([a,b])=>new T.Vector2(idT(a),idT(b)))}},
  vertexShader:'varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
  fragmentShader:`varying vec3 w;uniform float uTempo,uNoite;uniform vec3 s;uniform vec3 il[13];uniform vec4 pr[${NP}];uniform vec2 pf[${NP}];uniform sampler2D uPeso;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float al(vec2 p){return n(p*.55+uTempo*vec2(.13,.09))*.55+n(p*1.3-uTempo*vec2(.17,-.12))*.3+n(p*3.1+uTempo*.25)*.15;}
void main(){vec2 p=w.xz;float D=1e3;for(int i=0;i<13;i++)D=min(D,length(p-il[i].xy)-il[i].z);float dist=length(cameraPosition-w);
 float e=.12,a=al(p);float am=.42*smoothstep(190.,20.,dist);vec3 N=normalize(vec3((a-al(p+vec2(e,0)))/e*am,1.,(a-al(p+vec2(0,e)))/e*am));vec3 V=normalize(cameraPosition-w);
 float raso=exp(-max(0.,D)*.36);vec3 dia=mix(vec3(.012,.215,.36),vec3(.10,.62,.66),raso);dia=mix(dia,vec3(.02,.30,.44),n(p*.045+uTempo*.02)*.6*(1.-raso));vec3 noi=mix(vec3(.008,.025,.075),vec3(.02,.14,.20),raso);vec3 c=mix(dia,noi,uNoite);
 // correntes claras ligam temas com afinidade
 float cor=0.;for(int i=0;i<${NP};i++){vec2 A=pr[i].xy,B=pr[i].zw,ab=B-A;float L=length(ab),t=clamp(dot(p-A,ab)/(L*L),0.,1.);float dd=length(p-A-ab*t)+(a-.5)*.9;float k=min(texelFetch(uPeso,ivec2(int(pf[i].x),0),0).r,texelFetch(uPeso,ivec2(int(pf[i].y),0),0).r);float f=smoothstep(1.15,.2,dd);float g=.45+.55*smoothstep(.35,.9,sin(t*L*1.1-uTempo*1.3+a*3.));cor=max(cor,f*g*clamp(k,0.,1.));}
 c+=mix(vec3(.17,.33,.32),vec3(.02,.11,.13),uNoite)*cor*(1.-raso*.7);
 float fr=pow(1.-max(0.,dot(N,V)),4.);c=mix(c,mix(vec3(.62,.86,.93),vec3(.20,.15,.27),uNoite),fr*.62);
 vec3 H=normalize(V+s);float g=pow(max(0.,dot(N,H)),260.);c+=mix(vec3(1.,.93,.75)*1.6,vec3(.55,.65,1.)*.7,uNoite)*g;
 float on=D+(n(p*1.6+uTempo*.2)-.5)*.55;float esp=smoothstep(.34,.12,abs(on-.12))+.55*smoothstep(.16,.02,abs(on-.75-.28*sin(uTempo*.7+n(p*.3)*6.)));c=mix(c,mix(vec3(.95,1.,.98),vec3(.42,.52,.66),uNoite),clamp(esp,0.,1.)*.8*step(-.6,D));
 c=mix(c,mix(vec3(.72,.89,.91),vec3(.11,.08,.17),uNoite),smoothstep(130.,300.,dist));gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));G.add(mar);

 // ---------- terreno das ilhas ----------
 const na=q?80:52,nr=q?40:26,ger=[];
 I.forEach((o,i)=>{const P=[],K=[],X=[],AM=[],tm=new T.Color(COR[i]),W=o.R+2.6,ar=new T.Color('#f0dcab'),gm=new T.Color('#8fb85c').lerp(tm,.14),pi=new T.Color('#efe6d2').lerp(tm,.3),fu=new T.Color('#4aa39c');
  for(let r=0;r<=nr;r++)for(let a=0;a<na;a++){const an=a/na*6.283185,rr=W*(r/nr),x=Math.cos(an)*rr,z=Math.sin(an)*rr;P.push(o.x+x,alt(o,x,z),o.z+z);const e=costa(o,an)-rr;C.copy(fu).lerp(ar,suave(-.9,.05,e)).lerp(gm,suave(.55,1.0,e));let u=suave(1.75,1.55,rr);for(const s of o.su)u=Math.max(u,suave(s.r+.1,s.r-.1,Math.hypot(x-s.x,z-s.z)));C.lerp(pi,u).multiplyScalar(R.e(.965,1.03));K.push(C.r,C.g,C.b);AM.push(idT(i))}
  for(let r=0;r<nr;r++)for(let a=0;a<na;a++){const b=(a+1)%na,A=r*na+a,B=r*na+b,c=A+na,d=B+na;X.push(A,B,c,B,d,c)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(K,3));g.setAttribute('aM',new T.Float32BufferAttribute(AM,1));g.setIndex(X);g.computeVertexNormals();ger.push(g)});
 const chao=new T.Mesh(junta(ger),pesavel(new T.MeshStandardMaterial({vertexColors:true,roughness:.95}),{nevoa:'#9fb7b5',mancha:.35,brilho:0}));chao.receiveShadow=chao.castShadow=true;G.add(chao);

 // ---------- material das construções ----------
 const mt=()=>pesavel(new T.MeshStandardMaterial({vertexColors:true,roughness:.72}),{nevoa:'#a9bcbc',mancha:.4,brilho:.22,decl:'attribute float aT;attribute vec3 aK;varying float vT;varying vec3 vK;',vert:'vT=aT;vK=aK;',frag:'if(vT>.5&&vT<1.5)diffuseColor.rgb*=vK;',emis:'totalEmissiveRadiance+=mix(diffuseColor.rgb,vec3(1.,.7,.35),.35)*uNoite*.95*clamp(vPeso-1.2,0.,1.);if(vT>1.5)totalEmissiveRadiance+=vec3(1.,.62,.22)*uNoite*(.05+2.6*clamp(vPeso-.75,0.,1.));'});
 const inst=(g,l)=>{const n=l.length,o=new T.InstancedMesh(g,mt(),n),aM=new Float32Array(n),aK=new Float32Array(n*3);l.forEach((b,i)=>{o.setMatrixAt(i,M.compose(v3(b.x,b.y,b.z),Q.setFromEuler(E.set(0,b.ry||0,0)),v3(b.s||1,b.sy||b.s||1,b.s||1)));aM[i]=b.m;C.set(b.k||'#fff').toArray(aK,i*3)});g.setAttribute('aM',new T.InstancedBufferAttribute(aM,1));g.setAttribute('aK',new T.InstancedBufferAttribute(aK,3));o.castShadow=o.receiveShadow=true;o.frustumCulled=false;G.add(o);return o};
 const jan=(l,w,h,z)=>l.flatMap(([x,y])=>[pz(cx(w,h,.03),'#4b6a78',x,y,z,{t:2}),pz(cx(w,h,.03),'#4b6a78',x,y,-z,{t:2}),pz(cx(.03,h,w),'#4b6a78',z,y,x,{t:2}),pz(cx(.03,h,w),'#4b6a78',-z,y,x,{t:2})]);
 const TIPO=[null,
  ()=>junta([pz(cx(.72,.5,.72),PAR,0,.25,0),pz(telhado(.92,.42,.92),'#fff',0,.71,0,{t:1}),pz(cx(.16,.28,.04),MAD,0,.14,.36),pz(cx(.1,.26,.1),PED,.2,.82,-.12),...jan([[-.22,.3],[.22,.3]],.13,.15,.362)]),
  ()=>junta([pz(cx(.7,.95,.7),PAR,0,.475,0),pz(cx(.8,.07,.8),'#fff',0,.52,0,{t:1}),pz(telhado(.94,.4,.94),'#fff',0,1.15,0,{t:1}),pz(cx(.34,.42,.3),PAR,.42,.21,.18),pz(cx(.42,.07,.38),'#fff',.42,.45,.18,{t:1}),pz(cx(.16,.28,.04),MAD,-.08,.14,.36),...jan([[-.2,.74],[.03,.74],[.23,.74],[-.24,.33]],.12,.16,.352)]),
  ()=>junta([pz(cx(.8,.34,.8),PED,0,.17,0),pz(cx(.64,1.45,.64),PAR,0,1.0,0),pz(cx(.74,.08,.74),'#fff',0,.68,0,{t:1}),pz(cx(.74,.08,.74),'#fff',0,1.2,0,{t:1}),pz(cx(.78,.12,.78),'#fff',0,1.76,0,{t:1}),pz(cx(.4,.3,.4),PAR,0,1.95,0),pz(telhado(.54,.34,.54),'#fff',0,2.26,0,{t:1}),pz(cl(.015,.015,.4,5),ESC,0,2.55,0),pz(cx(.24,.13,.02),'#fff',.12,2.68,0,{t:1}),...jan([[-.18,.95],[.02,.95],[.2,.95],[-.18,1.47],[.02,1.47],[.2,1.47],[0,.48]],.1,.2,.325)])];
 const ALT=[0,.95,1.4,2.5],pre=[[],[],[],[]];
 I.forEach((o,i)=>{const base=v3(o.x,alt(o,0,0),o.z);nos.t[i]={p:v3(o.x,1,o.z),r:o.R*.92,topo:4.1};
  o.su.forEach(s=>{const c=v3(o.x+s.x,alt(o,s.x,s.z),o.z+s.z),ms=SUBS[s.j].m,N=ms.length,nc=N>6?1:0,ra=s.r-.62;nos.s[s.j]={p:c,r:s.r,topo:2.5};
   ms.forEach((mi,k)=>{const e=METODOS[mi].e,a=k<nc?0:(k-nc)/(N-nc)*6.283+s.a+.35,rr=k<nc?0:ra,x=c.x+Math.cos(a)*rr,z=c.z+Math.sin(a)*rr,sc=N>7?.84:.94;pre[e].push({x,y:c.y-.02,z,ry:Math.round(R()*3)*.12-.18,s:sc,m:mi,k:COR[i]});nos.m[mi]={p:v3(x,c.y+ALT[e]*sc*.5,z),r:.55,topo:ALT[e]*sc*.5+.22}})})});
 [1,2,3].forEach(e=>pre[e].length&&inst(TIPO[e](),pre[e]));

 // ---------- verde, pedras e cais ----------
 {const pal=junta([...[0,1,2].map(i=>pz(cl(.05-.008*i,.065-.008*i,.42,6),'#a57c52',.05*i*i,.2+.38*i,0,{rz:-.1*i})),...Array.from({length:7},(_,i)=>pz(new T.ConeGeometry(.13,.8,3),i%2?'#4f9a4a':'#3f8741',.2+Math.cos(i/7*6.283)*.34,1.17,Math.sin(i/7*6.283)*.34,{rz:-Math.cos(i/7*6.283)*1.85,rx:Math.sin(i/7*6.283)*1.85,sz:1}))]),
  arv=junta([pz(cl(.05,.07,.3,6),'#7a5236',0,.15,0),pz(es(.33,1),'#5f9f4c',0,.52,0),pz(es(.24,1),'#74b055',.16,.74,.05)]),ped=pz(es(.3,0),'#b9b2a2',0,.05,0,{sy:.7}),lp=[],la=[],lr=[];
  I.forEach((o,i)=>{for(let k=0,t=0;k<(q?20:11)&&t<300;t++){const a=R()*6.283,r=o.R*Math.sqrt(R()),x=Math.cos(a)*r,z=Math.sin(a)*r,e=costa(o,a)-r;if(e<.35||r<2||o.su.some(s=>Math.hypot(x-s.x,z-s.z)<s.r+.22)||Math.abs(Math.atan2(Math.sin(a-o.ca),Math.cos(a-o.ca)))<.12)continue;(e<1.2?lp:la).push({x:o.x+x,y:alt(o,x,z)-.03,z:o.z+z,ry:R()*6,s:R.e(.75,1.2),m:idT(i)});k++}
   for(let k=0;k<5;k++){const a=R()*6.283,r=costa(o,a)+R.e(.1,.7);lr.push({x:o.x+Math.cos(a)*r,y:-.05,z:o.z+Math.sin(a)*r,ry:R()*6,s:R.e(.6,1.5),m:idT(i)})}});
  inst(pal,lp);inst(arv,la);inst(ped,lr);
  const ca=junta([pz(cx(2.2,.07,.5),'#b98a5c',0,.27,0),...[-.9,-.2,.5,1].flatMap(x=>[pz(cl(.05,.05,.9,6),MAD,x,-.05,.22),pz(cl(.05,.05,.9,6),MAD,x,-.05,-.22)])]);inst(ca,I.map((o,i)=>({x:o.x+Math.cos(o.ca)*(o.R+.15),y:0,z:o.z+Math.sin(o.ca)*(o.R+.15),ry:-o.ca,m:idT(i)})))}

 // ---------- marcos: a silhueta diz qual é o tema ----------
 const PM=[],mexe=[],T0=n=>TEMAS.findIndex(t=>t.n===n),poe=(n,l)=>{const i=T0(n),o=I[i],y=alt(o,0,0);l.forEach(g=>{const k=g.attributes.position.count;g.setAttribute('aM',new T.BufferAttribute(new Float32Array(k).fill(idT(i)),1));const ak=new Float32Array(k*3);C.set(COR[i]);for(let j=0;j<k;j++)C.toArray(ak,j*3);g.setAttribute('aK',new T.BufferAttribute(ak,3));g.translate(o.x,y,o.z);PM.push(g)});return{i,o,y}},
  solto=(n,l,x,y,z,f)=>{const i=T0(n),o=I[i],y0=alt(o,0,0);l.forEach(g=>{const k=g.attributes.position.count;g.setAttribute('aM',new T.BufferAttribute(new Float32Array(k).fill(idT(i)),1));const ak=new Float32Array(k*3);C.set(COR[i]);for(let j=0;j<k;j++)C.toArray(ak,j*3);g.setAttribute('aK',new T.BufferAttribute(ak,3))});const e=new T.Mesh(junta(l),mu);e.castShadow=true;e.position.set(o.x+x,y0+y,o.z+z);G.add(e);mexe.push(t=>f(e,t));return e},mu=mt();
 const dente=(r,h,n)=>[pz(cl(r,r,h,20),'#fff',0,0,0,{t:1}),...Array.from({length:n},(_,i)=>pz(cx(r*.3,h,r*.34),'#fff',Math.cos(i/n*6.283)*r*1.08,0,Math.sin(i/n*6.283)*r*1.08,{ry:-i/n*6.283,t:1})),pz(cl(r*.35,r*.35,h*1.1,12),ESC)].map(g=>g.rotateX(Math.PI/2));
 poe('Consultoria',[pz(cl(1.1,1.25,.3,16),PED,0,.15,0),...[0,1,2,3,4].map(i=>pz(cl(.5-.05*i,.55-.05*i,.55,16),i%2?'#d8573f':'#fffaf0',0,.57+.55*i,0)),pz(cl(.45,.45,.08,16),ESC,0,3.08,0),pz(cl(.24,.24,.42,10),'#ffe9a8',0,3.3,0,{t:2}),pz(new T.ConeGeometry(.38,.36,16),'#d8573f',0,3.7,0)]);
 poe('Operações e processos',[pz(cx(2.3,.95,1.5),PAR,0,.47,0),...[-.76,0,.76].map(x=>pz(new T.CylinderGeometry(.44,.44,1.5,3).rotateX(Math.PI/2),'#fff',x,1.1,0,{t:1})),pz(cl(.15,.2,1.9,12),'#c96a4a',-.8,1.9,-.45),pz(cl(.15,.2,1.5,12),'#c96a4a',-.25,1.7,-.45),pz(cl(.17,.17,.12,12),'#fff',-.8,2.86,-.45),...[-.8,-.3,.2,.7].map(x=>pz(cx(.28,.3,.04),'#4b6a78',x,.5,.76,{t:2}))]);
 solto('Operações e processos',dente(.55,.2,10),1.0,2.0,.3,(e,t)=>{e.rotation.z=t*.5});solto('Operações e processos',dente(.34,.18,8),.28,2.42,.3,(e,t)=>{e.rotation.z=-t*.8+.2});
 poe('Produção enxuta',[pz(cl(1.35,1.45,.22,28),PED,0,.11,0),pz(tr(1.0,.2,5,32).rotateX(Math.PI/2),ESC,0,.45,0,{sy:.5}),pz(cl(.32,.4,1.1,14),PAR,0,.75,0),pz(cl(.42,.42,.1,14),'#fff',0,1.33,0,{t:1}),...[0,1,2].flatMap(i=>[pz(cx(.14,.62,.16),'#fff',-.4+.38*i,2.12,0,{rz:.75,t:1}),pz(cx(.14,.62,.16),'#fff',-.4+.38*i,1.74,0,{rz:-.75,t:1})])]);
 solto('Produção enxuta',Array.from({length:6},(_,i)=>pz(cx(.3,.26,.3),i%2?'#e3b777':'#fff',Math.cos(i/6*6.283),0,Math.sin(i/6*6.283),{ry:-i/6*6.283,t:i%2?0:1})),0,.72,0,(e,t)=>{e.rotation.y=-t*.45});
 poe('Logística',[pz(cx(2.4,.12,1.7),PED,0,.06,0),...[-.85,.85].flatMap(x=>[-.55,.55].map(z=>pz(cx(.13,2.6,.13),'#f2b632',x,1.35,z))),pz(cx(2.6,.2,.16),'#f2b632',.2,2.6,.55),pz(cx(2.6,.2,.16),'#f2b632',.2,2.6,-.55),pz(cx(.16,.2,1.1),'#f2b632',-.85,2.6,0),pz(cx(.16,.2,1.1),'#f2b632',.85,2.6,0),...[['#fff',-.4,.32,-.2,1],['#3f86cf',-.4,.72,-.2],['#22aaa2',.35,.32,-.25],['#fff',.35,.32,.25,1],['#f6c62f',-.4,.32,.26]].map(([c,x,y,z,t])=>pz(cx(.7,.38,.4),c,x,y,z,{t}))]);
 solto('Logística',[pz(cx(.34,.2,1.3),ESC,0,.1,0),pz(cl(.02,.02,1,5),ESC,0,-.45,0),pz(cx(.7,.38,.4),'#fff',0,-1.05,0,{t:1})],0,2.72,0,(e,t)=>{e.position.x=I[T0('Logística')].x+.25+Math.sin(t*.35)*.55});
 poe('Pesquisa operacional',[pz(cl(1.2,1.35,.24,6),PED,0,.12,0),pz(cx(1.15,1.15,1.15),'#fff',-.18,.82,0,{ry:.3,t:1}),pz(cx(.82,.82,.82),PAR,.1,1.82,.05,{ry:-.5}),...[[-.28,-.28],[.28,.28],[0,0],[-.28,.28],[.28,-.28]].map(([a,b])=>pz(cl(.1,.1,.05,10).rotateX(Math.PI/2),'#1c3a4a',-.18+a*Math.cos(.3)+.585*Math.sin(.3),.82+b,-a*Math.sin(.3)+.585*Math.cos(.3),{ry:.3})),...[[-.2,-.2],[0,0],[.2,.2]].map(([a,b])=>pz(cl(.08,.08,.05,10).rotateX(Math.PI/2),'#dc4f3c',.1+a*Math.cos(.5)-.415*Math.sin(.5),1.82+b,.05+a*Math.sin(.5)+.415*Math.cos(.5),{ry:-.5})),pz(cl(.1,.1,.04,10),'#dc4f3c',.1,2.24,.05)]);
 poe('Qualidade',[pz(cl(1.0,1.2,.35,16),PED,0,.17,0),pz(cl(.16,.26,.8,10),PAR,0,.7,0)]);
 solto('Qualidade',[pz(cl(.98,.98,.22,14).rotateX(Math.PI/2),'#fff',0,0,0,{t:1}),pz(tr(.98,.13,6,14),'#ffd873'),...[.13,-.13].flatMap(z=>[pz(cx(.2,.56,.08),'#fff',-.29,-.1,z,{rz:.78*Math.sign(z)*Math.sign(z)}),pz(cx(.2,1.0,.08),'#fff',.17,.06,z,{rz:-.72})])],0,2.02,0,(e,t)=>{e.rotation.y=Math.sin(t*.5)*.55});
 poe('Produto e serviço',[pz(cl(.95,1.1,.25,16),PED,0,.12,0),...[0,1,2,3].map(i=>pz(cl(.4+.03*i,.38+.03*i,.17,14),i%2?'#8fa0a8':'#b9c6cc',0,.36+.18*i,0)),pz(es(.92,3),'#fff3b8',0,2.0,0,{t:2}),pz(cl(.62,.46,.5,16),'#fff3b8',0,1.28,0,{t:2}),...Array.from({length:8},(_,i)=>pz(cx(.09,.42,.09),'#fff',Math.cos(i/8*6.283)*1.3,2.0+Math.sin(i/8*6.283)*1.3,0,{rz:i/8*6.283+1.571,t:1}))]);
 poe('Gestão e estratégia',[pz(new T.ConeGeometry(1.35,1.7,7),'#a99fc0',0,.85,0),pz(new T.ConeGeometry(.9,2.6,6),'#bdb4d2',.15,1.3,-.1),pz(new T.ConeGeometry(.33,.95,6),'#ffffff',.15,2.14,-.1),pz(cl(.035,.035,1.6,6),ESC,.15,3.2,-.1)]);
 solto('Gestão e estratégia',Array.from({length:5},(_,i)=>pz(cx(.2,.52,.04),'#fff',.1+.2*i,0,0,{t:1})),.17,3.7,-.1,(e,t)=>{e.rotation.y=Math.sin(t*1.3)*.3;e.scale.x=.94+.06*Math.sin(t*4)});
 poe('Economia e custos',[pz(cx(2.2,.14,1.5),PED,0,.07,0),pz(cx(2.0,.14,1.3),PED,0,.21,0),pz(cx(1.3,1.0,.8),PAR,0,.78,-.1),...[-.75,-.25,.25,.75].map(x=>pz(cl(.1,.12,1.05,10),'#fffaf0',x,.8,.5)),pz(cx(2.0,.16,1.3),PAR,0,1.4,0),pz(new T.CylinderGeometry(.62,.62,1.3,3).rotateX(Math.PI/2),'#fff',0,1.72,0,{sx:1.7,sy:.62,t:1}),...[[1.35,.5,5],[1.35,-.2,3],[-1.35,.35,4]].flatMap(([x,z,n])=>Array.from({length:n},(_,i)=>pz(cl(.24,.24,.09,16),i%2?'#ffd24a':'#f0b320',x,.06+.1*i,z)))]);
 solto('Economia e custos',[pz(cl(.42,.42,.1,22).rotateX(Math.PI/2),'#ffd24a'),pz(tr(.42,.06,6,22),'#e2a416'),pz(cx(.1,.44,.14),'#b97f08')],0,2.72,0,(e,t)=>{e.rotation.y=t*.9});
 {const cp=(r,c,t)=>pz(new T.SphereGeometry(r,20,8,0,6.2832,0,1.571),c,0,.75,0,{t});poe('Trabalho e ergonomia',[pz(cl(1.05,1.2,.6,16),PED,0,.3,0),cp(1.12,'#f6c62f'),pz(cl(1.42,1.42,.09,24),'#f6c62f',0,.74,.12),pz(tr(1.12,.11,5,20).rotateY(Math.PI/2),'#fff',0,.75,0,{t:1}),pz(cx(.44,.34,.1),'#fff',0,1.15,1.08,{rx:-.35,t:1}),pz(cx(.1,.24,.12),PAR,0,1.15,1.12,{rx:-.35}),pz(cx(.24,.1,.12),PAR,0,1.15,1.12,{rx:-.35})])}
 {const tb=[[-.7,0,3.0],[.75,.35,2.5],[.3,-.75,3.4]];poe('Sustentabilidade',[pz(cl(1.45,1.5,.12,20),'#7fb45a',0,.06,0),...tb.flatMap(([x,z,h])=>[pz(cl(.05,.1,h,10),'#fffaf0',x,h/2,z),pz(es(.13,1),'#dfe7ea',x,h,z+.08)]),...[[0,.5],[-.2,-.5],[1,-.3],[-1.1,.6]].flatMap(([x,z])=>[pz(cl(.05,.07,.3,6),MAD,x,.2,z),pz(new T.ConeGeometry(.3,.8,7),'#fff',x,.72,z,{t:1})])]);
 tb.forEach(([x,z,h],k)=>solto('Sustentabilidade',[0,1,2].map(i=>pz(cx(.12,1.0,.03).translate(0,.52,0),'#ffffff',0,0,0,{rz:i*2.0944})),x,h,z+.2,(e,t)=>{e.rotation.z=t*(1.1+k*.25)+k}))}
 poe('Dados e indústria 4.0',[pz(cx(2.3,.14,1.5),ESC,0,.07,0),...[[-.75,1.7],[-.1,2.3],[.55,1.4]].flatMap(([x,h])=>[pz(cx(.52,h,.6),'#2b3b47',x,h/2+.14,-.1),pz(cx(.56,.07,.64),'#fff',x,h+.16,-.1,{t:1}),...Array.from({length:Math.floor(h/.24)},(_,i)=>pz(cx(.36,.05,.02),i%3?'#5ff0df':'#ffd35c',x,.38+i*.23,.21,{t:i%2?2:1}))])]);
 solto('Dados e indústria 4.0',[pz(cl(.05,.08,.5,8),PAR,0,-.25,0),pz(cl(.52,.1,.24,18),PAR,0,.16,.06,{rx:.95}),pz(cl(.02,.02,.5,5),ESC,0,.32,.28,{rx:1.0})],.6,2.05,-.1,(e,t)=>{e.rotation.y=t*.35});
 poe('Pessoas e prática',[pz(cl(1.1,1.2,.2,16),PED,0,.1,0),...[['#fff',1.7,1.2,.1,1],['#3f86cf',1.55,1.1,-.25],['#f6c62f',1.4,1.0,.3]].flatMap(([c,w,d,r,t],i)=>[pz(cx(w,.34,d),c,0,.4+.38*i,0,{ry:r,t}),pz(cx(w*.96,.24,d*.96),'#fffaf0',.05,.4+.38*i,.05,{ry:r})]),pz(cl(.42,.48,.36,14),ESC,0,1.55,0),pz(cx(1.25,.08,1.25),ESC,0,1.76,0,{ry:.785}),pz(es(.07,1),'#f6c62f',0,1.83,0),pz(cx(.04,.5,.04),'#f6c62f',.68,1.52,0)]);
 {const g=new T.Mesh(junta(PM),mu);g.castShadow=g.receiveShadow=true;G.add(g)}
 // facho do farol e fumaça
 const fa=I[T0('Consultoria')],facho=new T.Mesh(new T.ConeGeometry(2.6,16,20,1,true).translate(0,-8,0).rotateZ(Math.PI/2),new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{uNoite:U.noite},vertexShader:'varying float x;void main(){x=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying float x;uniform float uNoite;void main(){gl_FragColor=vec4(1.,.9,.6,x*x*x*.34*uNoite);}'}));facho.position.set(fa.x,alt(fa,0,0)+3.3,fa.z);G.add(facho);
 const fum=new T.InstancedMesh(es(.2,1),new T.MeshStandardMaterial({color:'#ffffff',transparent:true,opacity:.75,roughness:1}),12);fum.frustumCulled=false;G.add(fum);const fo=I[T0('Operações e processos')],fy=alt(fo,0,0);

 // ---------- iate Alphaiate ----------
 const casco=new T.Shape();casco.moveTo(-1.5,-.42);casco.lineTo(.5,-.42);casco.quadraticCurveTo(1.35,-.34,1.95,0);casco.quadraticCurveTo(1.35,.34,.5,.42);casco.lineTo(-1.5,.42);casco.closePath();
 const ext=(s,d)=>new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:10}).rotateX(-Math.PI/2);
 const ig=junta([pz(ext(casco,.2),'#0d322d',0,-.08,0,{sx:.93,sz:.9}),pz(ext(casco,.24),'#ffffff',0,.12,0),pz(ext(casco,.03),'#d9a566',0,.36,0,{sx:.95,sz:.9}),pz(cx(1.55,.27,.58),'#ffffff',-.2,.52,0),pz(cx(1.5,.13,.6),'#1d3a48',-.18,.54,0,{t:2}),pz(cx(1.0,.24,.5),'#ffffff',-.35,.78,0),pz(cx(.96,.12,.52),'#1d3a48',-.32,.8,0,{t:2}),pz(cx(.72,.05,.54),'#ffffff',-.42,.96,0),pz(cl(.02,.03,.5,6),'#ffffff',-.5,1.2,0),pz(cl(.12,.12,.05,12),'#ffffff',-.5,1.32,0),pz(cx(.3,.17,.02),'#e4603f',-1.45,.82,0),pz(cl(.015,.015,.5,5),ESC,-1.6,.66,0)]);
 {const k=ig.attributes.position.count;ig.setAttribute('aM',new T.BufferAttribute(new Float32Array(k).fill(NM),1));ig.setAttribute('aK',new T.BufferAttribute(new Float32Array(k*3).fill(1),3))}
 const iate=new T.Group(),icasco=new T.Mesh(ig,new T.MeshStandardMaterial({vertexColors:true,roughness:.35}));icasco.castShadow=false;iate.add(icasco);iate.scale.setScalar(1.45);
 // logo do Alphaiate Studio: nos dois lados do casco e grande sobre o mar
 for(const s of[1,-1]){const l=logo(1.5,{forma:'horizontal',mat:{polygonOffset:true,polygonOffsetFactor:-2}});l.position.set(-.55,.24,s*.425);if(s<0)l.rotation.y=Math.PI;iate.add(l)}
 {const l=logo(11,{mat:{fog:false,opacity:.9}});l.rotation.x=-Math.PI/2;l.position.set(37.5,.6,6);l.renderOrder=1;G.add(l)}
 const est=new T.Mesh(new T.PlaneGeometry(7,3,1,1).rotateX(-Math.PI/2).translate(-4.4,.05,0),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uTempo:U.tempo,v:{value:0}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;uniform float uTempo,v;void main(){float x=1.-u.x,y=abs(u.y-.5)*2.;float b=smoothstep(.16,.0,abs(y-(.22+x*.7)))+.5*smoothstep(.3,.0,y)*(1.-x);b*=.6+.4*sin(x*30.+uTempo*9.);gl_FragColor=vec4(1.,1.,1.,b*(1.-x)*(1.-x)*v*.8);}'}));iate.add(est);G.add(iate);
 // rota pelo mar: linha reta que se afasta das ilhas
 const rota=(a,b)=>{const n=34,p=Array.from({length:n+1},(_,i)=>a.clone().lerp(b,i/n));for(let k=0;k<260;k++){for(let i=1;i<n;i++){const c=p[i];for(const o of I){const dx=c.x-o.x,dz=c.z-o.z,l=Math.hypot(dx,dz)||.01,f=o.R+1.6;if(l<f){c.x+=dx/l*(f-l)*.6;c.z+=dz/l*(f-l)*.6}}}for(let i=1;i<n;i++){p[i].x+=((p[i-1].x+p[i+1].x)/2-p[i].x)*.5;p[i].z+=((p[i-1].z+p[i+1].z)/2-p[i].z)*.5}}return p};
 let nav=null,aqui=T0('Consultoria');iate.position.copy(I[aqui].cais);iate.rotation.y=-I[aqui].ca+1.57;
 const ruma=t=>{if(t===aqui&&!nav)return;aqui=t;const c=new T.CatmullRomCurve3(rota(iate.position.clone().setY(0),I[t].cais)),l=c.getLength();if(l<.5)return;nav={c,l,x:0,dur:Math.min(6.5,1.6+l*.11)}};
 let linha=null;
 // brilho sobre cada prédio aceso, à noite
 {const n=NM,p=new Float32Array(n*3),a=new Float32Array(n);nos.m.forEach((o,i)=>{o.p.toArray(p,i*3);p[i*3+1]+=.35;a[i]=i});const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('aM',new T.BufferAttribute(a,1));
  const o=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,depthTest:false,blending:T.AdditiveBlending,uniforms:{uPeso:U.peso,uNoite:U.noite,h:{value:900}},vertexShader:'attribute float aM;uniform sampler2D uPeso;uniform float uNoite,h;varying float a;void main(){float w=texelFetch(uPeso,ivec2(int(aM+.5),0),0).r;a=clamp((w-1.2)*1.6,0.,1.)*uNoite;vec4 m=modelViewMatrix*vec4(position,1.);a*=smoothstep(4.,22.,-m.z)*.75+.12;gl_PointSize=a>.001?min(170.,h*(3.2+.035*-m.z)/-m.z):0.;gl_Position=projectionMatrix*m;}',fragmentShader:'varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;gl_FragColor=vec4(1.,.72,.34,a*(pow(1.-d,3.)+.35*pow(1.-d,1.4)));\n#include <colorspace_fragment>\n}'}));o.frustumCulled=false;o.renderOrder=4;o.onBeforeRender=r=>{o.material.uniforms.h.value=r.domElement.height};G.add(o)}
 // gaivotas e nuvens
 const av=[];for(let i=0;i<9;i++){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([0,0,.1,0,0,-.1,-.5,0,0,0,0,.1,.5,0,0,0,0,-.1],3));const o=new T.Mesh(g,new T.MeshBasicMaterial({color:'#ffffff',side:T.DoubleSide}));av.push(o);G.add(o)}
 const nuv=new T.InstancedMesh(es(1,2),new T.MeshStandardMaterial({color:'#ffffff',roughness:1,transparent:true,opacity:.93}),70);{let i=0;for(let k=0,t=0;k<14&&t<900;t++){const x=R.e(-2.3,2.3)*LX,z=R.e(-2.4,1.15)*LZ,y=R.e(4,9);if([0,y*.95].some(d=>I.some(o=>Math.hypot(o.x-x,o.z-(z-d))<o.R+9.5)))continue;k++;for(let j=0;j<5;j++)nuv.setMatrixAt(i++,M.compose(v3(x+(j-2)*R.e(1.5,2.3),y+R.e(-.3,.6),z+R.e(-1,1)),Q.identity(),v3(R.e(1.6,2.9),R.e(.9,1.7),R.e(1.3,2.1))))}}nuv.frustumCulled=false;G.add(nuv);
 const alv=Math.max(LX*.98,LZ*1.35);
 return{G,nos,exposicao:1,d2:17,d3:9,retrato:1.86,lim:[2.6,170,1.4],centro:v3(0,0,0),
  visao:{pos:v3(0,alv*1.32,alv*1.36),alvo:v3(0,0,1.2)},abre:{pos:v3(I[aqui].cais.x+7,2.2,I[aqui].cais.z+15),alvo:v3(I[aqui].x,2,I[aqui].z)},
  vista(n,i){const p=nos[n][i].p,r=n==='t'?I[i].R:0,d=n==='t'?v3(0,r*1.7,r*2.2):n==='s'?v3(.5,5.3,7.1):v3(.7,2.5,4.0);return{alvo:p.clone().add(v3(0,n==='t'?.6:n==='s'?.5:.1,0)),pos:p.clone().add(d)}},
  mapa:i=>[I[i].x,I[i].z],raioMapa:i=>I[i].R,
  jornada(l){if(linha){G.remove(linha);limpa(linha);linha=null}if(!l)return;const il=l.map(m=>METODOS[m].t).filter((t,i,a)=>t!==a[i-1]);let p=[];il.slice(1).forEach((t,i)=>{const r=rota(I[il[i]].cais,I[t].cais);p=p.concat(i?r.slice(1):r)});if(p.length<2)return;
   const c=new T.CatmullRomCurve3(p.map(x=>x.clone().setY(.09)));c.arcLengthDivisions=3000;const len=c.getLength(),g=new T.TubeGeometry(c,Math.min(1600,Math.round(len*4)),.13,4).scale(1,.35,1).translate(0,.06,0);
   linha=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uTempo:U.tempo,uNoite:U.noite,n:{value:len*.62}},vertexShader:'varying float v;void main(){v=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying float v;uniform float uTempo,uNoite,n;void main(){float d=fract(v*n-uTempo*.45);gl_FragColor=vec4(mix(vec3(1.),vec3(1.,.8,.42),uNoite),smoothstep(0.,.06,d)*smoothstep(.58,.5,d)*.95);}'}));linha.frustumCulled=false;G.add(linha)},
  atualiza(dt,t){const k=1-Math.exp(-dt*1.5);U.noite.value+=((st.sit!=null?1:0)-U.noite.value)*(parado?1:k);const n=U.noite.value;cena.fog.color.lerpColors(F0,F1,n);L.color.lerpColors(L0,L1,n);L.intensity=3.3-2.55*n;hemi.intensity=1.45-.8*n;
   if(st.t!=null&&st.t!==aqui)ruma(st.t);let vel=0;
   if(nav){nav.x=parado?1:Math.min(1,nav.x+dt/nav.dur);const x=nav.x,e=x*x*(3-2*x),p=nav.c.getPointAt(e),g=nav.c.getTangentAt(Math.min(.999,Math.max(.001,e)));iate.position.set(p.x,0,p.z);const a=Math.atan2(-g.z,g.x);let d=a-iate.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));iate.rotation.y+=d*(parado?1:1-Math.exp(-dt*5));icasco.rotation.x=T.MathUtils.clamp(d*1.2,-.22,.22);vel=6*x*(1-x)/1.5;if(x>=1)nav=null}
   est.material.uniforms.v.value=Math.min(1,vel*1.3);icasco.position.y=Math.sin(t*1.4)*.035;icasco.rotation.z=Math.sin(t*1.1)*.018+vel*.05;
   mexe.forEach(f=>f(t));facho.rotation.y=t*.55;facho.visible=n>.05;
   for(let i=0;i<12;i++){const c=i%2,x=(t*.16+i/12)%1,o=c?-.25:-.8;fum.setMatrixAt(i,M.compose(v3(fo.x+o+x*.9+Math.sin(i+x*4)*.1,fy+(c?2.5:2.95)+x*1.9,fo.z-.45),Q.identity(),v3(1,1,1).multiplyScalar(Math.sin(Math.min(1,x*1.05)*Math.PI)*(.7+x))))}fum.instanceMatrix.needsUpdate=true;
   av.forEach((o,i)=>{const s=I[(i*4)%13],a=t*(.22+i*.013)+i*2,r=3.5+i*.35;o.position.set(s.x+Math.cos(a)*r,5.5+Math.sin(t*.5+i)*.5+i*.12,s.z+Math.sin(a)*r);o.rotation.y=-a;const p=o.geometry.attributes.position,f=Math.sin(t*7+i*1.7)*.2+.08;p.setY(2,f);p.setY(4,f);p.needsUpdate=true});nuv.position.x=Math.sin(t*.02)*4},
  leitura:[['sailboat','Cada ilha é um tema. O marco no alto (farol, fábrica, capacete, livros) mostra qual é.'],['link','Ilhas próximas têm afinidade, e as correntes claras no mar ligam os temas mais parecidos.'],['house','Cada vila é um subtema e cada prédio é um método. Prédio mais alto pede mais esforço.'],['route','Na jornada do cliente anoitece: só acendem as janelas dos métodos que servem, e o iate Alphaiate faz a rota.']]}
}
