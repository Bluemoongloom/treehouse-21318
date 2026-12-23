'use strict';
const T=THREE, $=s=>document.querySelector(s), {PI,sin,cos,sqrt,pow,hypot,atan2,max,min,floor,abs,round,exp}=Math, TAU=PI*2,
V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),O=V(),Y=V(0,1),X=V(1),Z=V(0,0,1),A=(p,x=0,y=0,z=0)=>V(p.x+x,p.y+y,p.z+z),polar=(a,r,y=0)=>V(sin(a)*r,y,cos(a)*r),mix=(a,b,u)=>a+(b-a)*u,cl=(v,a=0,b=1)=>min(b,max(a,v)),between=(a,b,t=.5)=>a.clone().lerp(b,t),C=c=>new T.Color(c);
let seed=21318;function rand(a=0,b=1){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return mix(a,b,seed/4294967296)}
const pick=a=>a[floor(rand(0,a.length))],col=(c,t=1)=>C(c).multiplyScalar(t);
const W=0xfff5dc,white=0xffffff,black=0x252938,dark=0x41251c,wood=0x854326,mahog=0x5c2b1c,oak=0xac6233,tan=0xd58a4e,honey=0xe7a76b,sand=0xf1cc90,dkblue=0x0d3053,blue=0x154d7d,sea=0x228db5,cyan=0x64c6e5,jade=0x80b8a9,gold=0xeeb040,yellow=0xffce16,red=0xdb3123,orange=0xff7414,leaf=0x348331,lime=0x80b731,green=0x095337,pine=0x186537,rose=0xf17888,grey=0x8e9393,silver=0xc3c9c6;
const scene=new T.Scene(),cam=new T.PerspectiveCamera(72,1,.034,385),renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:true});
let canvas=renderer.domElement;document.body.prepend(canvas);canvas.tabIndex=0;
cam.rotation.order='YXZ';renderer.autoClear=false;renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
scene.background=C(0xa7ddf3);scene.fog=new T.Fog(0xcce7e9,43,124);
const hemi=new T.HemisphereLight(0xfff9ef,0xd0c8bb,1.82);scene.add(hemi);
let sun=new T.DirectionalLight(0xffebc5,2.22);sun.position.set(35,68,39);sun.target.position.y=14;sun.castShadow=true;sun.shadow.mapSize.set(3072,3072);
Object.assign(sun.shadow.camera,{top:42,bottom:-43,left:-41,right:41,near:1,far:150});sun.shadow.camera.updateProjectionMatrix();sun.shadow.bias=-.00016;sun.shadow.normalBias=.033;scene.add(sun,sun.target);
let back=new T.DirectionalLight(0xbde3ff,1.08);back.position.set(-4,6,-9);scene.add(back);
let sky=new T.Mesh(new T.SphereGeometry(278,40,20),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 p;void main(){vec3 v=normalize(p);float y=smoothstep(-.09,.8,v.y);vec3 s=mix(vec3(.96,.98,.91),vec3(.28,.71,.975),pow(y,.53));float h=max(0.,dot(v,normalize(vec3(1.,1.,-.58))));s+=vec3(1.,.77,.38)*(.2*pow(h,34.)+.91*pow(h,1350.));gl_FragColor=vec4(s,1.);}`}));sky.renderOrder=-50;scene.add(sky);
function group(parent=scene){let g=new T.Group;parent.add(g);return g}
const base=group(),highTrunk=group(),foliage=group(),roofs=group(),hands=new T.Scene(),handCam=new T.PerspectiveCamera(64,1,.01,10),handsRig=group(hands),forest=group();
let layer=base,M=new T.Matrix4(),ghost=false;
function inGroup(g,f,identity=false){let prev=layer,mat=M;layer=g;if(identity)M=new T.Matrix4();f();M=mat;layer=prev}
const quat=a=>a?.isQuaternion?a:new T.Quaternion().setFromEuler(new T.Euler(...(Array.isArray(a)?a:[0,a||0,0]),'YXZ'));
function local(p,a,f){let old=M;M=M.clone().multiply(new T.Matrix4().compose(p,quat(a),V(1,1,1)));f();M=old}
const pos=p=>p.clone().applyMatrix4(M);
const plastic=new T.MeshStandardMaterial({roughness:.343,metalness:.025}),china=new T.MeshStandardMaterial({roughness:.22,metalness:.14}),lit=new T.MeshBasicMaterial(),glass=new T.MeshStandardMaterial({roughness:.14,transparent:true,opacity:.19,depthWrite:false,side:T.DoubleSide}),flat=new T.MeshLambertMaterial(),litGlass=new T.MeshStandardMaterial({roughness:.22,emissive:0xffb023,emissiveIntensity:.51});
let batches=new Map(),seasonal=[],allMeshes=[];
function queue(geo,p,s,c,a=0,mat=plastic,alt=null){
 let key=layer.id+'/'+geo.id+'/'+mat.id,b=batches.get(key);
 if(!b){b={geo,mat,layer,items:[],alt:[]};batches.set(key,b)}
 let m=M.clone().multiply(new T.Matrix4().compose(p,quat(a),s));
 b.items.push([m,C(c)]);if(alt!==null)b.alt.push([b.items.length-1,C(c),C(alt)])
}
function flush(){
 for(let b of batches.values()){
 let obj=new T.InstancedMesh(b.geo,b.mat,b.items.length);
 b.items.forEach(([m,c],j)=>{obj.setMatrixAt(j,m);obj.setColorAt(j,c)});
 obj.castShadow=b.mat!==glass&&b.mat!==lit&&b.layer!==forest;obj.receiveShadow=b.layer!==forest;
 obj.computeBoundingSphere();b.layer.add(obj);allMeshes.push(obj);if(b.alt.length)seasonal.push([obj,b.alt])
 }batches.clear()
}
function chamfered(bevels){
 let v=[],n=[],idx=[];
 const dims=[.5,.5,.5],point=(s,active)=>s.map((t,i)=>t*(dims[i]-(active===i?0:bevels[i])));
 function face(ps){let [a,b,c]=ps.map(p=>V(...p));let norm=b.sub(a).cross(c.sub(a)).normalize();if(norm.dot(a)<0){ps.reverse();norm.negate()}
 let start=v.length/3;for(let t of ps){v.push(...t);n.push(...norm.toArray())}for(let j=2;j<ps.length;j++)idx.push(start,start+j-1,start+j)}
 for(let i=0;i<3;i++){
 let j=(i+1)%3,k=(i+2)%3;
 for(let h of [-1,1]){
 let s=[];s[i]=h;
 face([[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,r])=>{s[j]=e;s[k]=r;return point(s,i)}));
 for(let l of [-1,1]){s[j]=l;s[k]=-1;let a=point(s,i),b=point(s,j);s[k]=1;face([a,b,point(s,j),point(s,i)])}
 }}
 for(let x of [-1,1])for(let y of [-1,1])for(let z of [-1,1])face([0,1,2].map(i=>point([x,y,z],i)));
 let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.setAttribute('normal',new T.Float32BufferAttribute(n,3));geo.setIndex(idx);return geo
}
const cube=chamfered([.024,.038,.024]),tileCube=chamfered([.009,.073,.018]),simple=new T.BoxGeometry(1,1,1),ballGeo=new T.SphereGeometry(1,14,9),loBall=new T.SphereGeometry(1,8,5),cache={};
function box(x,y,z,w,h,d,c,a=0,mat=plastic,alt=null){queue(layer===forest?simple:h<.52&&w>=1.5?tileCube:cube,V(x,y,z),V(w,h,d),c,a,mat,alt)}
function ell(x,y,z,w,h,d,c,a=0,mat=plastic,alt=null){queue(w<.26?loBall:ballGeo,V(x,y,z),V(w,h,d),c,a,mat,alt)}
function cylinder(n,top){let key=n+':'+top;return cache[key]??=new T.CylinderGeometry(top,1,1,n)}
function cyl(x,y,z,r,h,c,n=16,top=1,a=0,mat=plastic,alt=null){queue(cylinder(n,top),V(x,y,z),V(r,h,r),c,a,mat,alt)}
function rod(a,b,r,c,n=10,top=1,mat=plastic){let v=b.clone().sub(a),p=between(a,b);cyl(p.x,p.y,p.z,r,v.length(),c,n,top,new T.Quaternion().setFromUnitVectors(Y,v.normalize()),mat)}
function bar(a,b,w,d,c){let v=b.clone().sub(a),p=between(a,b);box(...p.toArray(),w,v.length(),d,c,new T.Quaternion().setFromUnitVectors(Y,v.normalize()))}
function hoop(x,y,z,r,t,c,rot=[PI/2,0,0],mat=plastic){let k='h'+(t/r).toFixed(2),g=cache[k]??=new T.TorusGeometry(1,t/r,7,24);queue(g,V(x,y,z),V(r,r,r),c,rot,mat)}
function lathe(profile,n){return new T.LatheGeometry(profile.map(([r,h])=>new T.Vector2(r,h)),n)}
const studGeo=lathe([[.298,0],[.298,.148],[.284,.171],[0,.171]],14),socket=lathe([[.304,-.072],[.304,.112],[.281,.137],[.204,.137],[.19,.113],[.19,-.072]],12);
function stud(x,y,z,c,a=0,alt=null,r=1){queue(studGeo,V(x,y,z),V(r,r,r),c,a,plastic,alt)}
function brick(x,y,z,w,h,d,c,studs=true,a=0){
 local(V(x,y,z),a,()=>{box(0,h/2,0,w-.018,h-.013,d-.018,c);if(studs)for(let i=.5;i<w;i++)for(let j=.5;j<d;j++)stud(i-w/2,h-.011,j-d/2,c)})
}
let walls=[],floors=[],movingDoors=[],hints=[];
function solid(x,y,z,w,h,d,ang=0){
 let p=pos(V(x,y,z)),v=pos(V(x+cos(ang),y,z-sin(ang))).sub(p);
 walls.push({x:p.x,z:p.z,b:p.y,t:p.y+h,w:w/2,d:d/2,co:v.x,si:-v.z})
}
function light(x,y,z,power,r,c=0xffc47e){let l=new T.PointLight(c,power,r,1.67);l.position.copy(pos(V(x,y,z)));scene.add(l);return l}
function textTile(x,y,z,w,h,str,fg,bg,font='bold 62px Georgia',a=0){
 let tex=document.createElement('canvas');tex.width=768;tex.height=192;let ctx=tex.getContext('2d');if(bg){ctx.fillStyle=bg;ctx.fillRect(0,0,tex.width,tex.height)}ctx.font=font;ctx.textBaseline='middle';ctx.textAlign='center';ctx.fillStyle=fg;ctx.fillText(str,384,99,742);
 let map=new T.CanvasTexture(tex);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
 let m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}));let tr=M.clone().multiply(new T.Matrix4().compose(V(x,y,z),quat(a),V(1,1,1)));tr.decompose(m.position,m.quaternion,m.scale);layer.add(m)
}
let shadeTexture=document.createElement('canvas');shadeTexture.width=shadeTexture.height=128;let con=shadeTexture.getContext('2d'),grad=con.createRadialGradient(64,64,0,64,64,64);for(let [a,b] of [[0,.93],[.49,.67],[.76,.25],[1,0]])grad.addColorStop(a,'rgba(19,7,3,'+b+')');con.fillStyle=grad;con.fillRect(0,0,128,128);let mask=new T.CanvasTexture(shadeTexture);const blobG=new T.PlaneGeometry(1,1);function shade(x,y,z,w,d,k=.49){
 let m=new T.Mesh(blobG,new T.MeshBasicMaterial({map:mask,transparent:true,opacity:k,depthWrite:false}));m.position.copy(pos(V(x,y,z)));m.scale.set(w,d,1);m.rotation.x=-PI/2;layer.add(m)
}
function lantern(x,y,z,k=1){
 local(V(x,y,z),0,()=>{
 cyl(0,0,0,.39*k,.16*k,black,12);cyl(0,.51*k,0,.313*k,.93*k,0xffd356,12,1,0,litGlass);
 for(let j=0;j<4;j++)cyl(cos(j*PI/2)*.308*k,.5*k,sin(j*PI/2)*.308*k,.036*k,.93*k,black,6);
 cyl(0,1.05*k,0,.442*k,.23*k,black,12,.52);hoop(0,1.31*k,0,.176*k,.046*k,black,[0,0,0])})
}
function flower(x,y,z,c,s=1){rod(V(x,y,z),V(x,y+.83*s,z),.065*s,pine,7);for(let a of [0,PI])ell(x+cos(a)*.19*s,y+.373*s,z,.34*s,.09*s,.16*s,leaf,[0,0,.44*cos(a)]);for(let i=0;i<5;i++){let a=TAU*i/5;ell(x+sin(a)*.22*s,y+.823*s,z+cos(a)*.22*s,.175*s,.119*s,.175*s,c)}cyl(x,y+.93*s,z,.131*s,.13*s,yellow,10)}
function fruit(x,y,z,c=red,s=1){ell(x,y+.36*s,z,.41*s,.374*s,.405*s,c);cyl(x,y+.75*s,z,.065*s,.23*s,wood,8);ell(x+.13*s,y+.811*s,z,.194*s,.061*s,.128*s,leaf,[0,.2,.37])}
function mug(x,y,z,c){cyl(x,y+.36,z,.32,.72,c,18);hoop(x+.335,y+.399,z,.216,.062,c,[0,0,0]);cyl(x,y+.721,z,.27,.024,dark,18);hoop(x,y+.729,z,.304,.034,c)}
function pumpkin(x,y,z,r){for(let j=0;j<9;j++)ell(x+sin(j*TAU/9)*r*.51,y+r*.681,z+cos(j*TAU/9)*r*.51,.423*r,.702*r,.43*r,j%2?orange:0xee6513);cyl(x,y+1.33*r,z,.159*r,.459*r,pine,8,.84,[0,0,.26])}
function leafSprig(x,y,z,a,size,bright=true,season=true){
 let c=bright?pick([0x279336,0x369e35,0x5aaf26,0x78b929]):pick([0x075631,0x0a6836,0x127639]),alt=season?(bright?pick([0xf9ad11,0xffc41c,0xe98612]):pick([0xb94c15,0xd8640c,0xc75508])):null;
 local(V(x,y,z),a,()=>{
 function stem(u,v){let d=v.clone().sub(u);queue(cube,between(u,v),V(.285*size,d.length(),.16*size),c,new T.Quaternion().setFromUnitVectors(Y,d.normalize()),plastic,alt)}
 let last=O;for(let j=0;j<3;j++){let p=V(0,0,j*1.18*size);if(j)stem(last,p);last=p;
 for(let s of [-1,1]){let tip=V((1.13-.157*j)*s*size,0,(1.18*j+.52)*size);stem(p,tip);queue(socket,tip,V(1.47*size,1.1*size,1.47*size),c,0,plastic,alt)}}
 let tip=V(0,0,3.52*size);stem(last,tip);queue(socket,tip,V(1.47*size,1.1*size,1.47*size),c,0,plastic,alt);stud(0,0,0,c,0,alt,size);
 })
}
