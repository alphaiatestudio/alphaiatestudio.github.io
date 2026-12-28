// Peças comuns aos três modelos: cores, pesos de destaque, sorteio repetível, tubos, texturas e trilhas.
import * as T from 'three';
import {mergeGeometries} from './../vendor/utils/BufferGeometryUtils.js';
import {TEMAS,SUBS,METODOS} from './dados.js';
import {IC} from './icones.js';

export const NM=METODOS.length,NS=SUBS.length,NT=TEMAS.length;
const PAL={'Qualidade':'#f0882b','Operações e processos':'#3f86cf','Produção enxuta':'#93c83d','Consultoria':'#e4e7b4','Gestão e estratégia':'#7f68cc','Produto e serviço':'#f08fb5','Economia e custos':'#f6c62f','Logística':'#dc4f3c','Dados e indústria 4.0':'#22aaa2','Pesquisa operacional':'#79c9ee','Pessoas e prática':'#c67d4e','Trabalho e ergonomia':'#bd62c4','Sustentabilidade':'#2f9450'};
export const COR=TEMAS.map(t=>PAL[t.n]);
export const TINTA=COR.map(c=>{const n=parseInt(c.slice(1),16),l=[n>>16,n>>8&255,n&255].map(v=>{v/=255;return v<.04?v/12.9:((v+.055)/1.055)**2.4});return .2126*l[0]+.7152*l[1]+.0722*l[2]>.2?'#10201c':'#ffffff'});
export const svg=(n,k='')=>`<svg class="ic ${k}" viewBox="0 0 24 24" aria-hidden="true">${IC[n]||''}</svg>`;
export const v3=(x,y,z)=>new T.Vector3(x,y,z);
export const suave=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
export function dado(s){s=s*7919%2147483647||1;const f=()=>(s=s*16807%2147483647)/2147483647;f.e=(a,b)=>a+(b-a)*f();return f}

// Pesos: uma linha de textura com um valor por método, subtema e tema.
// 0 apaga, 1 é o normal e acima de 1 acende. Todos os materiais leem daqui.
const N=NM+NS+NT,dados=new Float32Array(N).fill(1),alvo=new Float32Array(N).fill(1);
export const texPeso=new T.DataTexture(dados,N,1,T.RedFormat,T.FloatType);texPeso.needsUpdate=true;
export const idS=i=>NM+i,idT=i=>NM+NS+i;
export const peso={alvo,agora:dados,passo(dt){let m=0;const k=1-Math.exp(-dt*5);for(let i=0;i<N;i++){const d=alvo[i]-dados[i];if(Math.abs(d)>.002){dados[i]+=d*k;m=1}else dados[i]=alvo[i]}if(m)texPeso.needsUpdate=true}};
export const U={tempo:{value:0},noite:{value:0},peso:{value:texPeso}};

// Liga um material aos pesos. "extra" acrescenta trechos ao vértice (vento, por exemplo).
export function pesavel(mat,{nevoa='#888',brilho=.6,mancha=.45,decl='',vert='',frag='',emis='',normal='',unif={}}={}){
 mat.onBeforeCompile=s=>{Object.assign(s.uniforms,{uPeso:U.peso,uTempo:U.tempo,uNoite:U.noite,uNevoa:{value:new T.Color(nevoa)}},unif);
  s.vertexShader='attribute float aM;uniform sampler2D uPeso;uniform float uTempo;varying float vPeso;\n'+decl+'\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvPeso=texelFetch(uPeso,ivec2(int(aM+.5),0),0).r;\n'+vert);
  s.fragmentShader='uniform vec3 uNevoa;uniform float uTempo;uniform float uNoite;varying float vPeso;\n'+decl.replace(/attribute[^;]*;/g,'')+'\n'+s.fragmentShader
   .replace('#include <color_fragment>',`#include <color_fragment>\n${frag}\n{float k=clamp(vPeso,0.,1.);vec3 g=vec3(dot(diffuseColor.rgb,vec3(.3,.59,.11)));diffuseColor.rgb=mix(mix(g,uNevoa,${mancha.toFixed(2)}),diffuseColor.rgb,k);}`)
   .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*max(0.,vPeso-1.)*${brilho.toFixed(2)};\n${emis}`);
  if(normal){s.vertexShader=s.vertexShader.replace('#include <defaultnormal_vertex>',`vec3 transformedNormal=normalMatrix*${normal};`);
   s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','float faceDirection=1.;vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')}};
 mat.customProgramCacheKey=()=>decl+vert+frag+emis+normal+brilho+mancha;return mat}
export const comM=(g,i)=>{g.setAttribute('aM',new T.BufferAttribute(new Float32Array(g.attributes.position.count).fill(i),1));return g};

// Tubo que afina de r0 para r1 ao longo dos pontos.
export function tubo(p,r0,r1,seg=14,rad=7){const c=new T.CatmullRomCurve3(p),g=new T.TubeGeometry(c,seg,1,rad),a=g.attributes.position,o=v3();
 for(let i=0;i<=seg;i++){const t=i/seg,k=r0+(r1-r0)*t**.8;c.getPointAt(t,o);for(let j=0;j<=rad;j++){const x=i*(rad+1)+j;a.setXYZ(x,o.x+(a.getX(x)-o.x)*k,o.y+(a.getY(x)-o.y)*k,o.z+(a.getZ(x)-o.z)*k)}}
 g.computeVertexNormals();g.userData.curva=c;return g}
export const junta=l=>{const g=mergeGeometries(l);l.forEach(x=>x.dispose());return g};
export function tela(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t}
export const halo=()=>tela(128,128,x=>{const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,'rgba(255,255,255,.4)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128)});

// Ícone (Lucide) desenhado em textura, para usar dentro da cena.
export function icone(n,cor){const t=tela(128,128,()=>{}),x=t.image.getContext('2d'),im=new Image;im.onload=()=>{x.drawImage(im,14,14,100,100);t.needsUpdate=true};
 im.src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="${cor}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${IC[n]}</svg>`);return t}

// Logo do Alphaiate Studio em um plano de largura w. "mat" muda o material (luminoso, com neblina...).
export function logo(w,{forma='vertical',mat={}}={}){const [a,b]=forma==='vertical'?[1024,750]:[1536,255],t=tela(a,b,()=>{}),x=t.image.getContext('2d'),im=new Image;t.anisotropy=8;im.onload=()=>{x.drawImage(im,0,0,a,b);t.needsUpdate=true};im.src=`img/${forma}-ouro.svg`;
 return new T.Mesh(new T.PlaneGeometry(w,w*b/a),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,...mat}))}

// Trilha luminosa da jornada, com traços que correm no sentido do percurso.
export function trilha(pts,{raio=.05,cor='#fff',arco=.12}={}){const l=[];pts.forEach((p,i)=>{l.push(p);const q=pts[i+1];if(q)l.push(p.clone().lerp(q,.5).add(v3(0,p.distanceTo(q)*arco,0)))});
 const c=new T.CatmullRomCurve3(l,false,'centripetal');c.arcLengthDivisions=2000;const len=c.getLength(),g=new T.TubeGeometry(c,Math.min(900,l.length*22),raio,5);
 const m=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uTempo:U.tempo,c:{value:new T.Color(cor)},n:{value:len*1.1}},vertexShader:'varying float v;void main(){v=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform float uTempo,n;uniform vec3 c;varying float v;void main(){float d=fract(v*n-uTempo*.9);float a=smoothstep(.0,.08,d)*smoothstep(.62,.5,d);gl_FragColor=vec4(c,.25+a*.75);\n#include <colorspace_fragment>\n}'});
 const o=new T.Mesh(g,m);o.frustumCulled=false;o.renderOrder=5;return o}
export function limpa(o){o.traverse(x=>{x.geometry?.dispose();for(const m of [].concat(x.material||[])){for(const k in m)if(m[k]?.isTexture)m[k].dispose();m.dispose()}x.dispose?.()})}
