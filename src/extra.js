// A little striped balloon watched from the telescope
const balloon=group(forest);balloon.position.set(45.43,36.68,54.37);
inGroup(balloon,()=>{
 for(let j=0;j<12;j++){let a=j*PI/6;local(O,a,()=>{
 let shapes=[[.1,1.49],[1.054,2.276],[2.067,3.089],[3.064,3.393],[4.085,3.45],[5.085,3.084],[6.08,2.387],[6.87,1.204]];
 for(let i=0;i<shapes.length;i++){let [y,r]=shapes[i];box(0,y,r,r*.558,1.043,.679,i===5?gold:j%2?0xe94624:W);if(i<6)stud(0,y,r+.344,i===5?gold:j%2?red:W,[PI/2,0,0])}
 })}cyl(0,7.318,0,1.392,.397,red,12);cyl(0,-.545,0,1.428,.386,mahog,12);
 for(let s of [-1,1])for(let k of [-1,1])rod(V(s*.856,-.735,k*.856),V(s*.668,-2.796,k*.668),.069,wood);
 brick(0,-4.086,0,2,1.372,2,tan);box(0,-2.795,0,2.2,.313,2.23,oak)
});
for(let [x,y,z] of [[-12,16.54,7.733],[6.4,19.74,16.565],[1.13,18.73,10.4],[-17.47,16.38,6.18],[16.21,19.84,13.6]]){
 lantern(x,y-1.66,z,1.16);for(let s of [-1,1]){
 let u=x+s*.757;for(let j=0;j<4;j++){let v=u+sin(j*1.84)*.266;rod(V(u,y-.645*j,z),V(v,y-.645*(j+1),z),.078,leaf,7);ell(v+s*.173,y-.645*j-.28,z+.131,.416,.202,.195,j%2?leaf:lime,[.1,.55*j,s*.62]);u=v}
 }}
for(let [x,z] of [[-10.67,8.03],[-15.4,2.15],[7.71,12.92],[12.67,11.2],[14.31,8.99],[3.92,5.73],[-15.72,-2.3]]){
 for(let i=0;i<5;i++){let a=rand(0,TAU);flower(x+sin(a),.124,z+cos(a),pick([white,yellow,red]),rand(.8,1.25))}
}
for(let j=0;j<2;j++)local(V(creek(3+j*2.61),0,3+j*2.61),j*2+.634,()=>{
 ell(0,.378,0,.543,.441,.758,W);ell(0,.808,.489,.37,.398,.379,j?0x1c6535:W);
 box(0,.731,.9,.482,.163,.44,orange);for(let s of [-1,1]){ell(.255*s,.885,.732,.063,.078,.078,black);ell(s*.482,.44,-.081,.173,.286,.484,silver)}});
const studio=new T.Mesh(new T.PlaneGeometry(800,800),new T.MeshLambertMaterial({color:0xc8decc}));
studio.material=new T.ShadowMaterial({opacity:.167});studio.rotation.x=-PI/2;studio.position.y=-1.046;studio.visible=false;studio.receiveShadow=true;scene.add(studio);
for(let j=0;j<25;j++){let a=rand(-PI,PI),r=rand(4.02,8.64);
 if(cos(a)>.47||sin(a)<-.64&&cos(a)>.3)continue;let q=polar(a,r,.094);if(r>5.92)flower(...q.toArray(),pick([red,yellow,W]),rand(.74,1.32));else brick(q.x,.12,q.z,1,.537,1,wood)}

