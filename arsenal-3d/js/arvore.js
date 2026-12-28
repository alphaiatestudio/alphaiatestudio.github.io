// Modelo 1. Natural: tronco = Engenharia de Produção, galho = tema, subgalho = subtema, tufo e fruto = método.
import * as T from 'three';
import {TEMAS,SUBS,METODOS,ANEL} from './dados.js';
import {COR,v3,dado,pesavel,comM,tubo,junta,tela,halo,trilha,limpa,U,NM,logo} from './kit.js';

export function criar({cena,cam,q,parado}){
 const G=new T.Group(),R=dado(5),M=new T.Matrix4(),Q=new T.Quaternion(),E=new T.Euler(),C=new T.Color();cena.add(G);
 const chao=(x,z)=>{const d=Math.hypot(x,z);return Math.sin(x*.11)*Math.cos(z*.09)*Math.min(3.4,d*.05)+Math.exp(-d*d/20)*.8-.05};
 // céu e luz de fim de tarde
 const sol=v3(-20,15,17).normalize();
 G.add(new T.Mesh(new T.SphereGeometry(190,32,20),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{s:{value:sol}},vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec3 d;uniform vec3 s;void main(){vec3 n=normalize(d);float h=n.y;vec3 c=mix(vec3(1.,.85,.58),vec3(.44,.70,.88),smoothstep(-.02,.30,h));c=mix(c,vec3(.12,.38,.66),smoothstep(.22,.95,h));float k=max(0.,dot(n,s));c+=vec3(1.,.72,.38)*(pow(k,6.)*.28+pow(k,90.)*.7);gl_FragColor=vec4(c,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'})));
 cena.fog=new T.Fog('#e3d5b0',46,150);
 G.add(new T.HemisphereLight('#cfe6ff','#8b7a45',1.75));
 const L=new T.DirectionalLight('#ffdca6',3.7);L.position.copy(sol).multiplyScalar(40);L.castShadow=true;L.shadow.mapSize.setScalar(q?4096:2048);Object.assign(L.shadow.camera,{left:-20,right:20,top:22,bottom:-14,far:90});L.shadow.bias=-.0006;L.shadow.normalBias=.05;G.add(L);
 const contra=new T.DirectionalLight('#9cc8ff',.7);contra.position.set(18,8,-20);G.add(contra);

 // terreno, serras ao longe e capim
 const gr=new T.PlaneGeometry(300,300,150,150).rotateX(-Math.PI/2),gp=gr.attributes.position,gc=[];
 for(let i=0;i<gp.count;i++){const x=gp.getX(i),z=gp.getZ(i);gp.setY(i,chao(x,z));C.set('#7f9a48').lerp(new T.Color('#b7b45e'),.5+.5*Math.sin(x*.07+Math.sin(z*.05)*2)).multiplyScalar(.95);gc.push(C.r,C.g,C.b)}
 gr.setAttribute('color',new T.Float32BufferAttribute(gc,3));gr.computeVertexNormals();
 const solo=new T.Mesh(gr,new T.MeshStandardMaterial({vertexColors:true,roughness:1}));solo.receiveShadow=true;G.add(solo);
 [[78,9,'#a9b68a'],[104,16,'#b6bfa2'],[132,25,'#c3c8b8']].forEach(([r,h,c],k)=>{const g=new T.CylinderGeometry(r,r,1,128,1,true),a=g.attributes.position;for(let i=0;i<a.count;i++){const an=Math.atan2(a.getZ(i),a.getX(i));a.setY(i,a.getY(i)>0?h*(.45+.3*Math.sin(an*5+k*2)+.17*Math.sin(an*11+k)+.1*Math.sin(an*23)):-6)}G.add(new T.Mesh(g,new T.MeshBasicMaterial({color:c,side:T.DoubleSide,fog:false})))});
 {const n=q?46000:15000,g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-.035,0,0,.035,0,0,-.02,.24,.02,.035,0,0,.02,.24,.02,-.02,.24,.02,-.02,.24,.02,.02,.24,.02,0,.5,.09],3));g.setAttribute('normal',new T.Float32BufferAttribute(Array(9).fill([0,1,0]).flat(),3));
  const m=pesavel(new T.MeshStandardMaterial({side:T.DoubleSide,roughness:1}),{normal:'vec3(0.,1.,0.)',decl:'varying float vH;',vert:'vH=position.y*2.;{vec2 w=vec2(instanceMatrix[3][0],instanceMatrix[3][2]);float o=sin(uTempo*1.3+w.x*.35+w.y*.22)+.5*sin(uTempo*2.9+w.x);transformed.x+=o*.09*vH*vH;}',frag:'diffuseColor.rgb*=.55+.75*vH;'});
  const o=new T.InstancedMesh(g,m,n);comM(g,NM);for(let i=0;i<n;i++){const an=R()*6.283,d=1.7+R()**.62*38,x=Math.cos(an)*d,z=Math.sin(an)*d;M.compose(v3(x,chao(x,z)-.03,z),Q.setFromEuler(E.set(R.e(-.25,.25),R()*6.3,R.e(-.25,.25))),v3(1.1,R.e(.55,1.5),1.1));o.setMatrixAt(i,M);o.setColorAt(i,C.setHSL(R.e(.16,.27),R.e(.38,.6),R.e(.32,.5)))}o.receiveShadow=true;o.frustumCulled=false;G.add(o)}
 {const n=q?900:350,g=new T.IcosahedronGeometry(.075,0),o=new T.InstancedMesh(g,new T.MeshStandardMaterial({roughness:.7}),n);for(let i=0;i<n;i++){const b=i%14,an=b*2.4+R.e(-.35,.35),d=R.e(4,26),x=Math.cos(an)*d,z=Math.sin(an)*d;o.setMatrixAt(i,M.compose(v3(x,chao(x,z)+R.e(.35,.6),z),Q.identity(),v3(1,.7,1)));o.setColorAt(i,C.set(['#fff6dc','#ffd35c','#f6a6c1'][b%3]))}G.add(o)}
 {const n=70,g=new T.IcosahedronGeometry(1,1),o=new T.InstancedMesh(g,new T.MeshStandardMaterial({color:'#7d9550',roughness:1}),n);for(let i=0;i<n;i++){const an=R()*6.283,d=R.e(44,74),s=R.e(1.2,3.4),x=Math.cos(an)*d,z=Math.sin(an)*d;o.setMatrixAt(i,M.compose(v3(x,chao(x,z)+s*.5,z),Q.setFromEuler(E.set(0,R()*6,0)),v3(s,s*R.e(.8,1.2),s)))}G.add(o)}

 // casca: textura desenhada em canvas, usada como cor e relevo
 const cas=tela(256,256,(x,w,h)=>{x.fillStyle='#7a5a42';x.fillRect(0,0,w,h);for(let i=0;i<900;i++){const y=R()*h,l=R.e(20,90);x.strokeStyle=['#5c412e','#8f6d50','#4a3324','#a07e60'][i%4];x.globalAlpha=R.e(.2,.6);x.lineWidth=R.e(1,3.4);x.beginPath();const a=R()*w;x.moveTo(a,y);x.bezierCurveTo(a+l*.3,y+R.e(-5,5),a+l*.6,y+R.e(-5,5),a+l,y+R.e(-3,3));x.stroke()}});cas.wrapS=cas.wrapT=T.RepeatWrapping;
 const bark=new T.MeshStandardMaterial({map:cas,bumpMap:cas,bumpScale:2.2,roughness:.95}),uv=(g,a,b)=>{const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*a,u.getY(i)*b);return g},mad=[];
 {const t=tubo([v3(0,-.5,0),v3(.18,2,.1),v3(-.22,4.6,0),v3(.12,7.4,-.1),v3(0,10.6,0)],1.15,.32,56,28),p=t.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),an=Math.atan2(z,x),k=1+.08*Math.sin(an*9+y*.7)+.05*Math.sin(an*17-y)+Math.max(0,1.5-y)**1.5*.42*(1+.45*Math.sin(an*6+.5));p.setXYZ(i,x*k,y,z*k)}t.computeVertexNormals();mad.push(uv(t,5,3))}
 for(let i=0;i<11;i++){const an=i/11*6.283+.3,l=R.e(3.2,5.4),f=(r,a,h)=>{const x=Math.cos(a)*r,z=Math.sin(a)*r;return v3(x,chao(x,z)+h,z)};mad.push(uv(tubo([f(.6,an,.7),f(1.7,an+.06,.2),f(l*.7,an+R.e(-.2,.2),.05),f(l,an+R.e(-.3,.3),-.2)],.42,.05,14,8),2,1))}

 // galhos
 const nos={t:[],s:[],m:[]},fol=[],fru=[];
 ANEL.forEach((t,i)=>{const an=i/13*6.283+.35,k=[0,2,1][i%3],h=4.3+k*2.2,len=8.9-k*1.5,D=v3(Math.cos(an),0,Math.sin(an)),Tg=v3(-D.z,0,D.x),y=h+1.7+k*1.25,su=SUBS.map((s,j)=>[s,j]).filter(s=>s[0].t===t);
  const fim=D.clone().multiplyScalar(len-1.2).setY(y-.5),g=tubo([v3(0,h-.7,0),D.clone().multiplyScalar(len*.28).setY(h+.3),D.clone().multiplyScalar(len*.6).addScaledVector(Tg,R.e(-.4,.4)).setY(h+1.2),fim],.42,.13,22,9);mad.push(uv(g,4,1));
  const n=su.length,Rl=n>4?2.35:2.05,ct=v3();
  su.forEach(([s,j],a)=>{const f=(a+.5)/n,ag=Math.PI*(1.06-1.12*f),c=fim.clone().addScaledVector(Tg,Math.cos(ag)*Rl*1.12).addScaledVector(D,.85-.5*Math.abs(Math.cos(ag))).add(v3(0,Math.sin(ag)*Rl*.8+.15,0)),o=g.userData.curva.getPointAt(.7+.28*(1-Math.abs(f-.5)*2)),r=.62+.055*s.m.length;
   const sg=tubo([o,o.clone().lerp(c,.45).add(v3(0,-.12,0)),c],.12,.05,10,6);mad.push(sg);nos.s[j]={p:c.clone(),r:r+.35,topo:r+.5};ct.add(c);
   s.m.forEach((m,b)=>{const N=s.m.length,yy=1-2*(b+.5)/N,ph=b*2.4+j,w=Math.sqrt(1-yy*yy),dir=v3(0,0,0).addScaledVector(Tg,Math.cos(ph)*w).add(v3(0,yy*.85+.1,0)).addScaledVector(D,Math.sin(ph)*w*.75+.35).normalize(),p=c.clone().addScaledVector(dir,r);
    mad.push(tubo([c,c.clone().lerp(p,.5).add(v3(0,.06,0)),p],.035,.014,4,4));
    const e=METODOS[m].e,pf=p.clone().addScaledVector(dir,.46);nos.m[m]={dir,p:pf,r:.2+.05*e,topo:.22};fru.push([m,pf,.075+.045*e,t]);
    for(let u=q?128:64;u--;){const w=v3(R.e(-1,1),R.e(-1,1),R.e(-1,1)).normalize().multiplyScalar(.56*R()**.4),x=p.clone().add(w);fol.push([x,x.clone().sub(c).normalize().add(w.normalize().multiplyScalar(.5)).normalize(),m,t])}})});
  ct.multiplyScalar(1/n);nos.t[t]={p:ct,r:2.7,topo:.4,D,Tg}});
 const gm=junta(mad.map(g=>{g.userData={};return g})),ob=new T.Mesh(gm,bark);ob.castShadow=ob.receiveShadow=true;G.add(ob);
 {const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([0,0,0,.078,.12,.035,0,.15,-.01,0,.15,-.01,.078,.12,.035,0,.29,.03,0,0,0,0,.15,-.01,-.078,.12,.035,0,.15,-.01,0,.29,.03,-.078,.12,.035],3));g.computeVertexNormals();
  const n=fol.length,aM=new Float32Array(n),aN=new Float32Array(n*3),o=new T.InstancedMesh(g,pesavel(new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.7}),{nevoa:'#c9c3a4',brilho:.32,normal:'aN',decl:'attribute vec3 aN;',vert:'{vec3 w=instanceMatrix[3].xyz;transformed.x+=sin(uTempo*1.7+w.x*1.3+w.y*2.)*.035*position.y*8.;transformed.z+=sin(uTempo*2.3+w.z*1.7)*.025*position.y*8.;transformed*=smoothstep(1.7,3.1,distance(w,cameraPosition));}'}),n),H={};
  fol.forEach(([p,nn,m,t],i)=>{o.setMatrixAt(i,M.compose(p,Q.setFromEuler(E.set(R()*6.3,R()*6.3,R()*6.3)),v3(1,1,1).multiplyScalar(R.e(.75,1.3))));C.set(COR[t]).getHSL(H);C.setHSL(H.h+R.e(-.022,.022),H.s*R.e(.82,1),H.l*R.e(.6,1.08));o.setColorAt(i,C);aM[i]=m;nn.toArray(aN,i*3)});
  g.setAttribute('aM',new T.InstancedBufferAttribute(aM,1));g.setAttribute('aN',new T.InstancedBufferAttribute(aN,3));o.castShadow=o.receiveShadow=true;o.frustumCulled=false;G.add(o)}
 // frutos: um por método, maiores quando o método dá mais trabalho
 {const g=new T.SphereGeometry(1,14,10),n=fru.length,aM=new Float32Array(n),o=new T.InstancedMesh(g,pesavel(new T.MeshStandardMaterial({roughness:.22}),{nevoa:'#b9b395',brilho:.75}),n);fru.forEach(([m,p,r,t],i)=>{o.setMatrixAt(i,M.compose(p,Q.identity(),v3(r,r*1.08,r)));o.setColorAt(i,C.set(COR[t]).lerp(new T.Color('#fff'),.22));aM[i]=m});g.setAttribute('aM',new T.InstancedBufferAttribute(aM,1));o.castShadow=true;G.add(o)}
 // folhas ao vento e pássaros
 const nP=q?160:70,pp=new Float32Array(nP*3),pc=new Float32Array(nP*3);for(let i=0;i<nP;i++){pp.set([R.e(-12,12),R()*14,R.e(-12,12)],i*3);C.set(COR[i%13]).toArray(pc,i*3)}
 const pg=new T.BufferGeometry();pg.setAttribute('position',new T.BufferAttribute(pp,3));pg.setAttribute('color',new T.BufferAttribute(pc,3));
 const pt=new T.Points(pg,new T.ShaderMaterial({transparent:true,vertexColors:true,uniforms:{uTempo:U.tempo},vertexShader:'uniform float uTempo;varying vec3 c;varying float r;void main(){c=color;vec3 p=position;p.y=mod(p.y-uTempo*.5,14.);p.x+=sin(uTempo*.6+position.y*3.)*1.4+uTempo*.0;p.z+=cos(uTempo*.5+position.x*2.)*1.2;r=uTempo*1.5+position.x*9.;vec4 m=modelViewMatrix*vec4(p,1.);gl_PointSize=150./-m.z;gl_Position=projectionMatrix*m;}',fragmentShader:'varying vec3 c;varying float r;void main(){vec2 u=gl_PointCoord-.5;float a=cos(r),b=sin(r);u=mat2(a,-b,b,a)*u;if(abs(u.x)*2.6+abs(u.y)>.42)discard;gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}'}));pt.frustumCulled=false;G.add(pt);
 // placa do Alphaiate Studio no gramado, virada para a chegada
 {const p=new T.Group(),x=-6.2,z=9.6,md=new T.MeshStandardMaterial({color:'#6b4a30',roughness:.9}),cx=(w,h,d,m,X,Y,Z)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(X,Y,Z);o.castShadow=o.receiveShadow=true;p.add(o)};
  cx(.24,3.6,.24,md,-2.1,1.5,0);cx(.24,3.6,.24,md,2.1,1.5,0);cx(5,3.5,.16,md,0,2.6,.1);cx(4.76,3.26,.1,new T.MeshStandardMaterial({color:'#0d322d',roughness:.7}),0,2.6,.17);
  const l=logo(4);l.position.set(0,2.6,.235);p.add(l);p.position.set(x,chao(x,z),z);p.rotation.y=.3;G.add(p)}
 const av=[];for(let i=0;i<7;i++){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([0,0,.14,0,0,-.14,-.6,0,0,0,0,.14,.6,0,0,0,0,-.14],3));const o=new T.Mesh(g,new T.MeshBasicMaterial({color:'#4a4a3c',side:T.DoubleSide}));av.push(o);G.add(o)}
 let tr=null;const alto=v3(0,1,0);
 return{G,nos,exposicao:1.16,d2:15,d3:8.5,fundoIcone:32,lim:[2.2,48,1.62],centro:v3(0,8.6,0),
  visao:{pos:v3(8,10.4,30),alvo:v3(0,8.1,0)},abre:{pos:v3(-20,2.4,34),alvo:v3(0,7,0)},
  vista(n,i){const t=n==='t'?i:n==='s'?SUBS[i].t:METODOS[i].t,{D,Tg}=nos.t[t],p=nos[n][i].p,a={t:10.2,s:5.2,m:3.3}[n],w=n==='m'?nos.m[i].dir.clone().multiplyScalar(1.5).add(D).normalize():D.clone().addScaledVector(Tg,.16).add(v3(0,.13,0));return{alvo:p.clone(),pos:p.clone().addScaledVector(w,a)}},
  mapa:i=>[nos.t[i].p.x,nos.t[i].p.z],
  jornada(l){if(tr){G.remove(tr);limpa(tr);tr=null}if(l){tr=trilha(l.map(m=>nos.m[m].p),{raio:.028,cor:'#fffbe0',arco:.16});G.add(tr)}},
  atualiza(dt,t){if(parado)return;av.forEach((o,i)=>{const a=t*.12+i*.33+(i%2)*.1,r=17+i*1.3;o.position.set(Math.cos(a)*r,15+Math.sin(t*.4+i)*.8+i*.35,Math.sin(a)*r);o.rotation.y=-a;const p=o.geometry.attributes.position,f=Math.sin(t*6+i*1.7)*.28;p.setY(2,f);p.setY(4,f);p.needsUpdate=true})},
  leitura:[['tree-deciduous','O tronco é a Engenharia de Produção. Cada galho é um dos 13 temas.'],['route','Os subgalhos são subtemas. Galhos vizinhos são temas usados juntos nos mesmos clientes.'],['star','Cada fruto é um método. Quanto maior o fruto, mais esforço ele pede.']]}
}
