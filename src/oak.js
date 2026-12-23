// Meadow and stepped base
function creek(z){return -18+2.22*sin(z*.224+.5)+.048*z}
inGroup(forest,()=>{
 box(0,-1.22,0,380,.78,380,0x6d9b4a,0,flat);
 for(let i=0;i<120;i++){
 let a=rand(0,TAU),r=rand(61,160),x=sin(a)*r,z=cos(a)*r,h=rand(4,24);
 for(let j=0;j<4;j++)box(x,h*(j-3)/4,z,rand(16,27)-j*3,h*.5,rand(15,24)-j*3,pick([0x51864c,0x588b66,0x769a52]),a,flat);
 }
 for(let i=0;i<150;i++){
 let a=rand(0,TAU),r=rand(47,109),x=sin(a)*r,z=cos(a)*r,h=rand(9,42);
 if(cos(a)>.25&&r<54)continue;
 box(x,h*.30,z,2.1,h*.69,2.1,wood,0,flat);
 for(let j=0;j<6;j++){let w=h*(.405-j*.055);box(x,h*(.36+.105*j),z,w,h*.123,w*.8,pick([0x166844,0x2d7748,0x497e39,0x378257]),a+j*.62,flat)}
 }
 for(let j=0;j<20;j++){let a=j*2.4;for(let i=0;i<4;i++)box(132*sin(a)+i*6,rand(38,45),132*cos(a),rand(9,21),rand(2,5),8,0xfffaff,0,lit)}
});
let pathColor=[0xe0b273,0xe1b676,0xd1975a,0xdca268],grassColors=[0x306b34,0x26743c,0x347e34,0x24713a,0x368645,0x478333];
let outer=group();
for(let z=-37;z<=43;z+=2)for(let x=-39;x<=39;x+=2){
 let inside=hypot(x/27,z/23)<1||abs(x)<8&&z>19,stream=abs(x-creek(z))<2.48;
 layer=(abs(x)<=25&&abs(z)<=21&&abs(x)+abs(z)<=37)?base:outer;
 let c=pick(inside?grassColors:[0x629632,0x70a63c,0x78a63c,0x6d9f3a]),way=(z>=15&&abs(x-((z<28)?(28-z)*.72:0))<3.15)||(z>9&&z<=15&&x<12&&x>-13);
 if(way)c=pick(pathColor);
 if(stream)c=pick([0x149ac5,0x219fc9,0x1e89bb,0x24adca]);
 let y=stream?-.21:0;box(x,y-.471,z,1.989,.928,1.987,c);
 if(inside||Math.abs(z)<32&&Math.abs(x)<12){
 for(let i of [-.5,.5])for(let j of [-.5,.5]){
 if(stream){cyl(x+i,-.104,z+j,.414,.181,pick([0x86ddec,0x4fc4dd,0x1ab3dd,0x51c4e0]),10)}
 else if((!way||rand()<.14)&&rand()<.94)stud(x+i,-.018,z+j,c)}
 }
 if(!way&&!stream&&abs(x-creek(z))<4.15&&rand()<.76){let r=rand(.43,1.03);cyl(x,.23,z,r,rand(.55,1.16),pick([0x827e71,grey,0xaca590]),6,.68);stud(x,.624,z,grey)}
 if(!way&&!stream&&hypot(x,z)>7&&rand()<(inside?.105:.33)){
 let f=pick([yellow,white,red,0xff9cb8,0xa379db]);for(let i=0;i<3;i++)flower(x+rand(-.65,.65),.084,z+rand(-.66,.66),f,rand(.59,1.45))}
 if(!inside&&!stream&&rand()<.047)brick(x,0,z,2,rand(.48,1.3),2,pick(grassColors));
}
layer=base;
for(let j=0;j<6;j++)brick(creek(9)+(j-2.5)*1.25,.063,9,1.25,.36,3.3,oak,false);
for(let j=0;j<5;j++){let s=rand(.54,1);pumpkin(-7+rand(-2,2),.125,-8+rand(-2,2),s)}
for(let i=0;i<44;i++){let a=rand(0,TAU),r=rand(21,32);if(r>22.5||cos(a)>.51||abs(r*sin(a)-creek(r*cos(a)))<3)continue;leafSprig(r*sin(a),.25,r*cos(a),[-.4,rand(0,6),.26],rand(.52,.95),true,false)}
// Main trunk with segmented bark, knots and flaring roots
let bark=[wood,0x74391e,0x653017,0x844427,0x8a4725,0x703119];
function tree(){
 solid(0,-1,0,7.1,38,7.1);
 for(let [low,hi,r] of [[0,3.6,4.46],[3.6,8.4,4.01],[8.4,15.6,3.83],[15.6,25.2,3.57],[25.2,33.6,3.05],[33.6,40.8,2.47],[40.8,45,1.46]]){
 layer=low>=25?highTrunk:base;cyl(0,(low+hi)/2,0,r-.19,hi-low,dark,12);
 for(let j=0;j<12;j++)local(O,j*PI/6,()=>{
 let w=r*.534;
 for(let s of [-1,1]){
 let y=low;while(y<hi-.08){let h=min(hi-y,pick([1.2,2.4,3.6,4.8]));let c=pick(bark),z=r+rand(-.13,.135);box(s*w*.25,y+h/2,z,w*.505,h-.014,.587,c);
 if(rand()<.6)for(let t=.54;t<h;t+=1.02)stud(s*w*.25,y+t,z+.288,c,[PI/2,0,0]);
 y+=h}}
 if(low===0){let l=rand(1.5,3.59);bar(V(0,3.9,r-.29),V(0,.326,r+l),1.35,1.27,pick(bark));brick(0,0,r+l,2,.71,1.87,pick(bark))}
 if(low===8.4&&j%3===1){rod(V(.15,11.27,r),V(.15,11.81,r+.84),.67,mahog,10);rod(V(.15,11.8,r+.83),V(.15,11.85,r+.925),.56,tan,10)}
 })}
 layer=base;shade(0,.177,0,23,22,.48);
 for(let i=0;i<12;i++){let a=i*PI/6+.09,low=polar(a,3.11,10.35+rand(0,2)),up=polar(a,8.019,15.954+(cos(a)>.53&&sin(a)>0?2.9:0));bar(low,up,1.34,1.56,pick(bark))}
 inGroup(foliage,()=>{
 for(let j=0;j<17;j++){
 let a=j*2.399,b=j<9?33.55:j<15?38.5:42.6,r=j<9?rand(17.9,23.5):j<15?rand(14.1,19):11;
 let start=polar(a,1.2,b-2.18),joint=polar(a,r*.547,b+1.17),tip=polar(a+.09,r,b+rand(1.6,3.54));
 bar(start,joint,1.78,1.64,pick(bark));bar(joint,tip,1.28,1.05,pick(bark));
 for(let k=0;k<6;k++){let p=between(joint,tip,k/5);let angle=a+(k%2?1:-1)*rand(.7,1.54),q=p.clone().add(polar(angle,rand(3.61,6.87),rand(-.95,1.68)));
 bar(p,q,.757,.64,pick(bark));
 for(let l=-1;l<=1;l++){let v=l<0?between(p,q,.53):q;let rot=angle+l*1.22;leafSprig(v.x,v.y+.452,v.z,[rand(-.24,.26),rot,rand(-.24,.22)],rand(1.08,1.61),rand()<.55)}
 }}
 for(let i=0;i<38;i++){let a=i*2.3999;let r=rand(3,16),p=polar(a,r,rand(37.9,43.8));let q=polar(a,1.7,p.y-2.24);bar(q,p,.73,.75,wood);for(let j=0;j<3;j++)leafSprig(p.x,p.y+j*.18,p.z,[-.09,a+j*2.09,-.102],1.37,j>0)}
 for(let j=0;j<10;j++)leafSprig(0,45,0,[-.14,j*TAU/10,0],1.47,j%2===0);
 });
 // small round canopy clusters beneath the floors
 for(let [x,y,z] of [[-15,16.6,6],[-7,15.55,3],[9,18.87,13],[13,18.87,11],[4.3,18.53,12],[-4,15,-14],[10,15.87,-11],[-13,16,-7]]){
 for(let j=0;j<4;j++)leafSprig(x,y+rand(-.31,.31),z,[rand(-.27,.23),j*PI*.5,.2],1.18,j%2>0)}
}
tree();
local(V(0,6.7,4.5),0,()=>{
 box(0,0,0,4.1,1.04,.319,tan);textTile(0,0,.171,3.83,.98,'Build your dreams   K.F.','#482617',null,'italic bold 59px Georgia')
});
local(V(3.43,10.815,3.5),.598,()=>{
 brick(0,0,0,2,.31,2,wood);box(0,1.075,0,1.639,1.62,1.33,tan);
 for(let s of [-1,1])box(s*.554,2.116,0,1.5,.268,1.93,mahog,[0,0,-s*.496]);
 cyl(0,1.274,.672,.402,.065,black,22,1,[PI/2,0,0]);rod(V(0,.691,.62),V(0,.691,1.64),.097,wood);
 ell(.29,1.016,1.231,.43,.394,.31,W);ell(.606,1.36,1.286,.27,.28,.26,W);ell(.68,1.415,1.528,.047,.049,.048,black);rod(V(.777,1.36,1.36),V(1.081,1.332,1.36),.121,orange,7,.04)
});
function picnic(){
 local(V(3,0,8),-.21,()=>{
 solid(0,0,0,7,2.5,3.7);shade(0,.179,0,11,7);
 for(let x of [-2.54,2.54]){for(let z of [-1.18,1.18])box(x,1,z,.75,2,.76,wood);box(x,.49,0,.65,.59,6.57,wood)}
 for(let i=0;i<4;i++)brick(0,2.1,i-1.5,7.9,.4,1,i%2?honey:tan,false);
 for(let z of [-2.88,2.88]){brick(0,1.01,z,7,.42,1.4,oak,false);solid(0,0,z,7,1.43,1.36)}
 mug(-2.62,2.5,.85,white);mug(2.74,2.5,-.76,sea);
 cyl(.21,2.687,.47,1.12,.36,0xffb409,20,1.27);cyl(.21,2.882,.47,1.195,.054,0xf39213,20);
 for(let j=0;j<4;j++)fruit(.19+cos(j*1.571)*.661,2.831,.47+sin(j*1.571)*.661,j%2?red:lime,.86);
 for(let j=-1;j<=1;j++){
 cyl(-1.51+j*.591,3.838-.187*abs(j),-.86,.118,1.13,W,12);ell(-1.51+j*.591,4.568-.187*abs(j),-.86,.106,.24,.106,gold,0,litGlass)}
 bar(V(-2.12,3.21,-.86),V(-.903,3.21,-.86),.152,.191,grey);cyl(-1.51,2.922,-.86,.11,.854,grey);cyl(-1.51,2.613,-.86,.44,.21,grey,12,.68)
 });
 local(V(-6.72,0,7.87),.31,()=>{
 shade(0,.181,0,6.2,6.2);solid(0,0,0,3.7,4.21,3.7);
 for(let j=0;j<11;j++)cyl(2*cos(j*TAU/11),.296,2*sin(j*TAU/11),.565,.527,pick([grey,silver,0x6a6b6a]),8,.83);
 for(let j=0;j<3;j++){let a=j*TAU/3;bar(polar(a,2.15,.11),polar(a+PI,.361,5.23),.241,.24,wood);
 let p=polar(a,.6,.563);bar(A(p,-.7),A(p,.8,.3),.459,.39,wood)}
 for(let j=0;j<8;j++)cyl(rand(-.68,.68),1.17,rand(-.57,.57),.307,rand(.77,1.74),j%2?0xffbe05:0xff590c,8,.074,[.19,.23,.25],litGlass);
 cyl(0,2.31,0,.917,1.157,black,22,1.274);hoop(0,2.91,0,1.159,.123,grey);cyl(0,2.93,0,1.07,.04,0x9f4319);
 rod(V(0,4.76),V(0,3.91),.052,black);
 for(let i of [-1,1])rod(V(0,3.91),V(1.165*i,2.923),.064,black);
 });
}
picnic();
const swing=group();swing.position.set(-11.55,15.81,8.7);
bar(V(-12,15.81,3.93),V(-12,15.81,9.13),.78,.86,mahog);bar(V(-14,15.81,8.7),V(-9.1,15.81,8.7),.81,.749,wood);
inGroup(swing,()=>{for(let i of [-1,1]){for(let j=0;j<26;j++)hoop(1.675*i,-j*.536-.34,0,.324,.073,0x464a4c,j%2?[0,PI/2,0]:[0,0,0],china)}
 brick(0,-14.295,0,4,.45,1.93,tan);box(0,-13.846,-.92,3.92,.48,.31,wood)});

const rooms=[{x:2,z:-14,y:17.6,a:PI/4,n:'主卧'},{x:-13,z:0,y:17.6,a:PI/4,n:'浴室'},{x:9.5,z:9.5,y:20.8,a:-PI/2,n:'儿童房'}],D=8.85,ap=5.56,corners=.41421356;
const pathDefs=[
 [V(10.83,0,15.73),V(15,0,13.12),V(18.31,0,7.34),V(18.32,0,.57),V(16.17,0,-5.62),V(12,0,-9.46),V(9.5,0,-11.37)],
 [V(-3.08,0,-8.15),V(-5.297,0,-6.776),V(-7.48,0,-5.01)],
 [V(-7.99,0,5.40),V(-5.17,0,7.48),V(-1.79,0,8.77),V(1.824,0,9.55)]
],routes=[];
function road(i){
 let curve=new T.CatmullRomCurve3(pathDefs[i]),n=[29,6,10][i],width=[4.65,4.02,4.38][i],low=i?17.6:0,high=i===2?20.8:17.6,step=(high-low)/n;
 const at=(t,off=0,dy=0)=>{let s=cl(t),p=curve.getPointAt(s),tan=curve.getTangentAt(s);p.y=mix(low,high,t)+dy-(i===2?.394*sin(PI*t):0);p.x+=tan.z*off;p.z-=tan.x*off;return p};
 let line=Array.from({length:n+1},(_,j)=>at(j/n));
 routes.push({line,width,at});
 for(let j=0;j<n;j++){
 let a=line[j],b=line[j+1],mid=between(a,b),ang=atan2(b.x-a.x,b.z-a.z),len=hypot(a.x-b.x,a.z-b.z);
 local(V(mid.x,b.y,mid.z),ang,()=>{
 box(0,-.237,0,width+.04,.447,len+.118,j%3?tan:honey);
 box(0,-.568,0,width-.219,.297,len-.009,wood);
 for(let s of [-1,1])stud(s*(width/2-.45),-.016,.055,oak);
 });
 }
 for(let s of [-1,1]){
 let x=s*(width/2-.247),last=0;
 for(let j=0;j<=n;j++){
 let t=j/n;
 if(j){bar(at((j-1)/n,x*.83,-.78),at(t,x*.83,-.78),.379,.547,mahog)}
 if(j%(i===0?3:2)===0||j===n){
 let p=at(t,x);box(p.x,p.y+1.09,p.z,.355,3.16,.355,wood);cyl(p.x,p.y+2.772,p.z,.27,.22,tan,12);stud(p.x,p.y+2.88,p.z,tan);
 if(j){for(let h of [1.18,2.448])rod(at(last,x,h),at(t,x,h),h>2?.151:.092,i===2?0xbb8950:oak,10)}
 if(!i&&j>0&&j<n&&j%6===0){cyl(p.x,p.y/2-.12,p.z,.331,p.y+.18,wood,10);cyl(p.x,p.y-.9,p.z,.475,.349,mahog,10)}
 if(j===0&&!i||!i&&j===12&&s===-1||i===2&&j===4&&s===1)lantern(p.x,p.y+3.08,p.z,1.035);
 last=t}
 }}
}
for(let i=0;i<3;i++)road(i);
function oct(r,h,y,c){cyl(0,y,0,r/cos(PI/8),h,c,8,1,PI/8)}
function clearance(p){for(let {line,width} of routes)for(let v of line)if(abs(v.y-p.y)<2.31&&hypot(v.x-p.x,v.z-p.z)<width*.576+.43)return false;return true}
function platform(r,id){
 local(V(r.x,r.y,r.z),0,()=>{
 oct(D,.43,-.658,mahog);oct(D+.07,.279,-.312,oak);oct(D,.21,-.12,tan);
 for(let i=0;i<18;i++){
 let z=(i-8.5)*.976,w=min(D,D*sqrt(2)-abs(z)-.4);
 box(0,-.049,z,w*2,.119,.956,pick([tan,0xd59156,0xe09959,0xcb8047]));
 for(let s of [-1,1]){if(i%2===0)stud(s*(w-.58),.011,z,oak)}
 }
 for(let j=0;j<8;j++)local(O,PI/4*j,()=>{
 let w=2*D*corners;box(0,-.502,D,w,.681,.277,wood);box(0,-.104,D,w,.202,.31,honey);
 let last=false;for(let k=0;k<=6;k++){
 let x=w*(k/6-.5),ok=clearance(pos(V(x,0,D)));
 if(id===2&&j===0&&k>3)ok=false;
 if(ok&&k<6){
 let long=k%2===0;box(x,1.159,D-.176,long?.326:.216,2.387,long?.326:.22,wood);
 if(long){box(x,2.516,D-.176,.53,.218,.53,mahog);stud(x,2.62,D-.176,oak)}}
 if(k&&ok&&last){box(x-w/12,2.279,D-.176,w/6+.03,.289,.358,oak);box(x-w/12,.411,D-.176,w/6+.036,.188,.268,wood)}
 last=ok}
 });
 shade(0,.027,0,16,16,.72)
 });
 for(let j of [-.43,.43]){let a=atan2(r.x,r.z)+j;let p=polar(a,3.5,r.y-7.8),q=V(r.x+cos(a)*j*8,r.y-.97,r.z-sin(a)*j*8);
 bar(p,q,1.3,1.26,wood);bar(A(p,0,3.34),A(q,0,-.24),1.09,1.03,mahog)}
}
function windowPanel(s,roundWindow=false){
 let w=ap*corners*2;
 function plank(x,y,z,width,height,depth=.73){box(x,y,z,width,height-.021,depth,pick([tan,tan,0xd28c53,0xc67f46,honey]))}
 if(roundWindow){
 for(let k=0;k<6;k++)plank(0,k*1.1+.55,0,w,1.1);
 for(let f of [-1,1]){
 cyl(0,3.7,.42*f,1.08,.237,mahog,24,1,[PI/2,0,0]);cyl(0,3.7,.55*f,.896,.062,sea,24,1,[PI/2,0,0]);hoop(0,3.7,.588*f,.88,.107,gold,[0,0,0]);for(let a of [0,PI/2])box(0,3.7,.591*f,1.76,.132,.116,wood,[0,0,a])}
 return}
 if(s===0){
 for(let j of [-1,1]){for(let k=0;k<5;k++)plank(j*(w+3.16)/4,.6+k*1.2,0,(w-3.16)/2,1.2);
 box(1.609*j,3,0,.21,6,.94,mahog);solid(j*(w+3.12)/4,0,0,(w-3.12)/2,6.2,.68)}
 box(0,6.282,0,w,.648,.94,oak);
 let hinge=pos(V(-1.504,.061,.02)),g=group(),d=group(g);g.position.copy(hinge);g.quaternion.setFromRotationMatrix(M);movingDoors.push({g:d,p:pos(V(0,0,0)),open:0});
 inGroup(d,()=>{
 for(let j=0;j<5;j++)box(.308+.597*j,1.185,0,.59,2.264,.39,j%2?wood:oak);
 for(let j of [0,1])box(.211+j*2.582,2.935,0,.364,5.842,.416,wood);
 for(let y of [.23,2.28,5.531])box(1.504,y,0,2.979,.414,.477,mahog);
 for(let f of [-1,1]){cyl(2.531,2.488,f*.324,.197,.29,gold,14,1,[PI/2,0,0]);box(1.521,3.938,.01,2.27,2.81,.043,cyan,0,glass)}
 for(let i=-1;i<=1;i++)box(1.499+i*.589,3.908,0,.094,2.917,.217,wood);box(1.498,3.956,0,2.336,.134,.225,wood)
 },true);lantern(2.031,3.806,.914,.878);box(2.023,5.088,.666,.374,.17,1.11,black);return
 }
 solid(0,0,0,w,6.655,.72);
 if(s===4||s===5){for(let j=0;j<6;j++)plank(0,j*1.1+.545,0,w,1.1);return}
 for(let j=0;j<2;j++){plank(0,.574+j*1.127,0,w,1.129);plank(0,5.703+j*.608,0,w,.608)}
 for(let i of [-1,1]){for(let k=0;k<3;k++)plank(i*(w+2.723)/4,2.766+1.035*k,0,(w-2.723)/2,1.051);
 box(1.317*i,3.849,0,.189,3.158,.651,wood);box(0,3.835+1.488*i,.004,2.823,.206,.713,wood)}
 box(0,3.821,0,2.47,2.896,.067,cyan,0,glass);box(0,3.826,0,.109,2.988,.34,wood);box(0,3.994,0,2.589,.132,.356,wood);
 box(0,2.249,-.083,3.43,.299,1.362,mahog);box(0,5.467,0,3.125,.216,.924,oak);
 if(s===1||s===6){
 box(0,1.942,.724,3.11,.648,.83,wood);for(let j=-1;j<=1;j++)flower(j,2.229,.786,pick([white,yellow,red]),.96)}
}
function roof(id){
 inGroup(roofs,()=>{
 oct(5.96,.33,6.643,mahog);oct(5.75,.12,6.871,dkblue);
 for(let j=0;j<8;j++)local(O,j*PI/4,()=>{
 for(let k=0;k<6;k++){
 let u=6.78-k*1.093,z=u-.318,w=(u+.31)*corners*2;
 box(0,7.018+k*.383,z,w,.395,1.633,pick([dkblue,dkblue,0x12395f,blue]),[.261,0,0]);
 for(let i=0;i<floor(w);i++){let x=(i-(floor(w)-1)*.5)*.994;stud(x,7.23+k*.383,z-.077,k%2?dkblue:blue,[.261,0,0])}
 if(k===0){box(0,6.774,6.641,5.71,.213,.436,dkblue);box(.94,6.739,6.863,1.21,.228,.256,sea)}
 }
 });
 oct(1.218,.45,9.367,dkblue);brick(0,9.578,0,2,.273,2,blue)
 });
 inGroup(roofs,()=>{for(let j=0;j<4;j++)box(0,6.312,0,.192,.314,11.13,wood,j*PI/4);lantern(0,5.044,0,.961)})
}
function cabin(r,i){
 platform(r,i);
 local(V(r.x,r.y,r.z),r.a,()=>{
 if(i===1){oct(5.46,.094,.068,jade);for(let j=-5;j<=5;j++)for(let k=-5;k<=5;k++)if(abs(j)+abs(k)<7)box(j,.125,k,.976,.068,.976,pick([jade,0x81bcac,0x92c4ad]))}
 for(let j=0;j<8;j++)local(O,j*PI/4,()=>local(V(0,0,ap),0,()=>{
 let roundWindow=(i===1&&j===2)||(i===0&&j===6);
 if(roundWindow)solid(0,0,0,ap*corners*2,6.6,.73);windowPanel(j,roundWindow);
 let x=ap*corners;box(x,3.297,0,.52,6.596,.927,wood);
 for(let y of [.43,5.994]){box(x,y,0,.601,.317,1.026,mahog);stud(x,y,.509,oak,[PI/2,0,0])}
 if(j!==0)box(0,.275,0,4.67,.463,.864,oak);
 box(0,6.514,0,4.71,.283,.913,mahog)
 }));
 roof(i);light(0,5.072,.421,19,10.7,0xffdc98);
 if(!i)bedroom();else if(i===1)bath();else nursery()
 })
}

function dial(x,y,z,r,c=mahog,compass=false){
 local(V(x,y,z),0,()=>{
 cyl(0,0,0,r,.183,c,32,1,[PI/2,0,0]);cyl(0,0,.098,r*.849,.048,W,32,1,[PI/2,0,0]);
 hoop(0,0,.143,r*.891,.049,gold,[0,0,0]);
 for(let i=0;i<12;i++){let a=i*PI/6;box(r*.673*sin(a),r*.673*cos(a),.128,.05,r*.17,.052,black,[0,0,-a])}
 bar(V(0,0,.16),V(.516*r,.31*r,.165),.067,.075,compass?red:black);bar(V(0,0,.174),V(-.35*r,.156*r,.17),.082,.08,black);ell(0,0,.212,.078,.078,.04,gold)
 })
}
function books(x,y,z,n){for(let j=0;j<n;j++){let h=rand(.79,1.36),c=pick([dkblue,red,sea,green,yellow,orange,rose]);box(x+j*.342,y+h/2,z,.315,h,.828,c);for(let v of [.18,h-.169])box(x+j*.342,y+v,z+.419,.313,.049,.036,gold)}}
function bed(x,y,z,w,l,c1,c2,bunk=false){
 local(V(x,y,z),0,()=>{
 box(0,.65,0,w,.51,l,wood);box(0,1.07,0,w-.162,.33,l-.1,W);
 for(let i=0;i<5;i++)box(0,1.374,-l*.175+i*.814,w-.051,.367,.826,i===0||i===4?c1:c2);
 for(let i of bunk?[0]:[-1,1]){box(i*.872,1.462,-l/2+.881,bunk?2.23:1.678,.48,1.355,white);box(i*.872,1.716,-l/2+.881,bunk?1.996:1.426,.065,1.08,W)}
 box(0,1.502,-l/2,w+.08,1.49,.365,oak);box(0,.839,l/2,w+.115,.768,.28,tan);
 for(let xx of [-1,1])for(let zz of [-1,1]){
 let px=w*xx/2,pz=l*zz/2;box(px,.956,pz,.367,1.84,.367,wood);cyl(px,1.938,pz,.254,.188,mahog,12);stud(px,2.025,pz,oak,.05,null,.67)}
 if(y<1){shade(0,.058,0,w*1.6,l*1.5);solid(0,0,0,w+.24,2,l+.36)}
 })
}
function bottle(x,y,z){cyl(x,y+.364,z,.225,.709,green,14);cyl(x,y+.767,z,.225,.156,green,14,.51);cyl(x,y+.936,z,.109,.232,green);cyl(x,y+1.062,z,.14,.117,tan);cyl(x,y+.418,z,.233,.276,W)}
function cabinet(x,z,w,h,d){
 solid(x,0,z,w,h,d);box(x,h/2,z,w,h,d,wood);box(x,h-.037,z,w+.173,.168,d+.176,tan);shade(x,.035,z,w*1.52,d*2.15);
 for(let y of [.252,.71]){box(x,y*h,z+d/2,w-.161,h*.408,.127,oak);for(let s of [-1,1])ell(x+s*w*.259,y*h,z+d/2+.109,.106,.086,.088,gold)}
}
function bedroom(){
 bed(-2.53,.01,-.497,3.64,5.588,sea,dkblue);
 cabinet(2.88,-1.257,2.69,2.036,2.413);
 dial(0,4.56,-5.048,.965);
 box(0,2.339,-4.688,3.284,.17,.89,wood);box(0,2.568,-4.713,2.556,.28,.708,mahog);
 local(V(0,3.295,-4.648),0,()=>{
 cyl(0,0,0,.552,2.126,cyan,20,1,[0,0,PI/2],glass);ell(-1.019,0,0,.35,.54,.54,cyan,0,glass);ell(.974,0,0,.365,.533,.521,cyan,0,glass);rod(V(1.147),V(1.651),.222,sea);rod(V(1.593),V(1.755),.21,tan);
 box(-.105,-.161,0,1.435,.177,.338,wood);for(let x of [-.43,.133]){cyl(x,.115,0,.026,.663,mahog,7);box(x+.11,.163,0,.326,.393,.059,W,[0,0,-.2])}
 });
 dial(3.135,2.594,-.735,.499,gold,true);bottle(2.086,2.093,-1.744);
 box(2.54,2.119,-.619,.974,.059,.692,W,.29);box(2.54,2.156,-.619,.17,.031,.17,red,.34);
 for(let j of [-1,1]){hoop(-2.341+j*.203,.29,2.762,.205,.056,grey);bar(V(-2.341+j*.146,.29,2.855),V(-2.341-j*.176,.29,3.512),.088,.063,silver)}
 local(V(3.516,0,2.876),-.86,()=>{cyl(0,.3,0,.627,.29,mahog);cyl(0,2.35,0,.129,4.31,wood);bar(V(-.64,4.162),V(.615,3.69),.137,.189,wood);
 cyl(-.378,4.367,0,.962,.162,0xb47a3e,24);cyl(-.378,4.684,0,.644,.866,tan,18,.84);cyl(-.378,4.518,0,.644,.216,mahog)});
}
function bath(){
 local(V(-2.351,.164,-1.136),0,()=>{
 solid(0,0,0,3.69,2.02,4.55);box(0,.499,0,3.56,.871,4.479,wood);box(0,1.143,0,3.43,.566,4.202,cyan);
 for(let s of [-1,1]){box(s*1.773,1.19,0,.421,1.54,4.66,mahog);box(s*1.761,1.99,0,.54,.212,4.656,tan);box(0,1.19,s*2.184,3.506,1.49,.446,wood);box(0,1.988,s*2.193,3.474,.213,.534,tan)}
 box(.995,2.234,2.204,.927,.243,.382,sea);cyl(-.061,3.343,-2.238,.119,4.21,silver);rod(V(-.061,5.414,-2.23),V(-.061,5.414,-.953),.121,silver);
 cyl(-.061,5.226,-.953,.54,.3,grey,16,.348);cyl(-.061,5.047,-.953,.546,.088,silver,16);
 for(let j=0;j<8;j++)cyl(-.061+.334*cos(j*PI/4),4.99,-.953+.334*sin(j*PI/4),.048,.048,black,7)
 });
 local(V(2.61,.17,-2.528),-.54,()=>{
 solid(0,0,0,2.26,2.98,2.42);box(0,1.55,-.979,2.27,2.86,.847,wood);box(0,3.04,-.99,2.31,.236,.922,tan);stud(.47,3.169,-.991,silver);
 cyl(0,.81,0,.841,1.272,mahog,16,1.259);cyl(0,1.472,.09,1.123,.222,tan,20);cyl(0,1.602,.09,.801,.035,0x574434,20);hoop(0,1.679,.09,.967,.147,W);
 rod(V(1.022,2.147,-.689),V(1.918,2.147,-.689),.359,W,14)
 });
 local(V(3.348,.123,1.799),-2.116,()=>{
 solid(0,0,0,2.35,2.73,1.66);box(0,1.27,0,2.28,2.45,1.539,wood);
 box(0,2.539,0,2.719,.249,1.859,tan);cyl(0,2.738,.099,.732,.338,W,20,1.186);cyl(0,2.924,.099,.655,.04,sea,22);
 cyl(0,3.138,-.693,.091,.974,silver);rod(V(0,3.606,-.689),V(0,3.606,-.184),.09,silver);
 box(0,4.67,-1.024,2.075,2.416,.211,mahog);box(0,4.66,-.904,1.833,2.11,.107,0x9bd8e0,0,china);box(.345,5.014,-.839,.105,1.174,.031,W,[0,0,-.43])
 })
}
function nursery(){
 for(let y of [0,2.676])bed(-2.946,y,-.56,2.745,5.406,y?orange:yellow,y?red:sea,true);
 for(let x of [-4.316,-1.574])for(let z of [-3.323,2.154]){cyl(x,2.563,z,.141,5.057,wood,10);ell(x,5.17,z,.192,.427,.131,oak)}
 for(let z of [-1.588,1.62])cyl(-1.377,2.72,z,.107,4.113,oak);
 for(let i=0;i<6;i++)rod(V(-1.291,.65+i*.658,.519),V(-1.291,.65+i*.658,1.864),.091,oak);
 for(let z of [.533,1.867])cyl(-1.283,2.368,z,.117,4.438,wood);
 for(let y of [4.351,4.813])rod(V(-1.514,y,-3.18),V(-1.514,y,.579),.089,wood);
 cabinet(2.844,-.313,2.657,2.13,3.731);
 local(V(2.69,2.21,.267),-1.05,()=>{
 box(0,.132,0,1.062,.218,1.218,black);box(0,.703,-.353,.211,1.278,.253,grey);
 box(0,.77,.013,1,.139,.87,black);box(.079,.863,.093,.6,.057,.454,cyan);
 rod(V(0,1.095,.2),V(0,1.818,-.292),.213,W);rod(V(0,1.771,-.301),V(0,2.016,-.518),.197,black);rod(V(0,1.561,-.177),V(.424,1.561,-.177),.184,grey)
 });
 local(V(2.68,2.201,-1.618),0,()=>{
 cyl(0,.107,0,.594,.163,tan);flower(0,.128,0,rose,1.33);cyl(0,.85,0,.552,1.448,cyan,24,1,0,glass);ell(0,1.539,0,.552,.415,.552,cyan,0,glass);stud(0,1.959,0,gold,0,null,.6)});
 box(0,1.951,-4.472,3.34,3.75,.894,oak);
 for(let i=0;i<3;i++){box(0,i*1.399+.365,-4.223,3.412,.174,1.313,mahog);books(-1.297,.473+i*1.396,-4.139,8)}
 box(0,4.466,-4.448,1.514,1.097,.963,sand);for(let s of [-1,1])box(s*.425,5.168,-4.443,1.168,.22,1.179,red,[0,0,-s*.556]);box(0,4.388,-3.939,.387,.687,.068,sea);
}
rooms.forEach(cabin);
const crane=group(),scope=group();crane.position.set(-20.55,2.12,7.05);
inGroup(crane,()=>{brick(0,0,0,3,.36,2,wood);for(let s of [-1,1]){
 for(let j=0;j<3;j++){box(0,.51+j*.413,s*.934,3.168,.34,.19,oak);box(s*1.474,.51+j*.413,0,.19,.34,1.884,tan)}
 for(let k of [-1,1])rod(V(1.436*s,1.625,.842*k),V(0,3.136,0),.061,black)}
 for(let i=0;i<4;i++)fruit(rand(-1,1),1.19,rand(-.52,.52),[red,orange,lime,red][i]);
 hoop(0,3.268,0,.252,.061,grey,[0,0,0])});
const winchCable=new T.Mesh(cylinder(9,1),new T.MeshStandardMaterial({color:0x392f25}));scene.add(winchCable);
bar(V(-18.364,17.666,5.597),V(-18.364,22.528,5.597),.489,.482,wood);
bar(V(-18.364,19.489,5.597),V(-20.55,23.1,7.05),.296,.281,wood);bar(V(-18.364,22.528,5.597),V(-20.55,23.1,7.05),.354,.374,wood);
cyl(-20.55,23.1,7.05,.461,.481,black,14,1,[PI/2,0,0]);cyl(-18.364,20.533,5.597,.646,.801,mahog,18,1,[PI/2,0,0]);
local(V(12.394,20.8,16.782),.72,()=>{
 for(let j=0;j<3;j++)rod(polar(j*2.094,1.031),V(0,3.246,0),.109,wood);
 cyl(0,3.248,0,.381,.543,black,12);
 local(V(0,3.762,0),[-.246,0,0],()=>{
 for(let [z,l,r,c] of [[-.514,1,.226,black],[.21,.857,.297,gold],[1.08,1.08,.409,0xd59432],[2.042,1.031,.505,gold],[2.559,.23,.585,mahog],[2.704,.086,.46,cyan]])cyl(0,0,z,r,l,c,22,1,[PI/2,0,0],china)
 })});
local(V(-6.954,17.661,-3.21),0,()=>{cyl(0,1.374,0,1.038,2.737,wood,16);for(let y of [.33,2.281])hoop(0,y,0,1.037,.085,black);cyl(0,2.76,0,.978,.07,sea,16)});

// View model, shaped grip and sleeves
let grip=new T.Shape(),a0=PI*.731,a1=PI*2.269;
grip.absarc(0,0,.164,a0,a1,false);grip.lineTo(.099*cos(a1),.099*sin(a1));grip.absarc(0,0,.099,a1,a0,true);grip.closePath();
const gripGeo=new T.ExtrudeGeometry(grip,{depth:.117,bevelEnabled:true,bevelThickness:.008,bevelSize:.008,bevelSegments:3,curveSegments:24});
gripGeo.translate(0,0,-.0585);
let arms=[];
for(let s of [-1,1]){
 let g=group(handsRig);g.scale.setScalar(.813);arms.push(g);
 inGroup(g,()=>{
 local(O,[-.595,-s*.902,s*.371],()=>{
 queue(gripGeo,O,V(1,1,1),yellow);
 cyl(0,-.193,0,.086,.157,yellow,24);
 cyl(0,-.269,0,.118,.044,0xf6a917,24);
 });
 rod(V(.139*s,-.484,.376),V(.041*s,-.201,.16),.159,0x117676,28,.896);
 rod(V(.062*s,-.248,.201),V(.045*s,-.207,.165),.147,0x0a5059,28,.993);
 },true)
}
hands.add(new T.HemisphereLight(0xfff8e9,0xffe0b1,1.95));let lamp=new T.DirectionalLight(0xfff9d4,2.29);lamp.position.set(-4,5,2);hands.add(lamp);
flush();
let keys={},p=V(),ground=0,viewY=0,yaw=0,pitch=0,jump=0,vel=0,pace=0,sway=0,t=0,orbit=false,autumn=false,opened=false,panX=.22,panY=.29,dist=76,drag=null,active=null,winch=0,winchUp=false,seat=false,scoping=false,seatTime=0,action=null,mouseOK=true,cut=false,saved=null;
const eye=4.06,menu=$('#menu'),hud=$('#location'),eventBar=$('#event'),notice=$('#notice'),cursor=$('#dot');
let places=[
 ['林间入口',V(-1.2,0,40.7),V(0,21.22,0)],
 ['弯梯起点',V(9.9,0,16.6),V(16.45,5.45,11.44)],
 ['主卧',V(7.286,17.6,-8.69),V(1.45,20.3,-13.4)],
 ['浴室',V(-7.766,17.6,5.22),V(-13,20.161,-.11)],
 ['儿童房',V(2.081,20.8,9.43),V(9.6,23.73,9.36)],
 ['观星露台',V(8.953,20.8,16.917),V(13.37,24.45,17.48)],
 ['链条秋千',V(-11.59,0,13.443),V(-11.6,3,8.5)],
 ['升降吊篮',V(-19.932,17.6,1.818),V(-20.191,19.99,6.281)]
];
let noteTimer;
function toast(s){notice.textContent=s;notice.classList.add('on');clearTimeout(noteTimer);noteTimer=setTimeout(()=>notice.classList.remove('on'),2350)}
function updateView(target){let d=target.clone().sub(A(p,0,eye));pitch=atan2(d.y,hypot(d.x,d.z));yaw=atan2(-d.x,-d.z)}
function dismiss(){if(document.pointerLockElement===canvas)document.exitPointerLock();keys={};drag=null}
function toggleMenu(b){opened=b;menu.hidden=!b;if(b)dismiss();$('#help').setAttribute('aria-expanded',b)}
function normal(){seat=false;scoping=false;$('#lens').hidden=true;cam.fov=75;cam.updateProjectionMatrix()}
function visit(i){auto=0;
 normal();if(orbit)overview(false);toggleMenu(false);let q=places[i];p.copy(q[1]);ground=viewY=p.y;jump=vel=0;updateView(q[2]);keys={};
 if(i>1&&i<5){let door=movingDoors[i-2];door.open=1;door.g.rotation.y=1.57}
}
function overview(b){
 normal();orbit=b;body.classList.toggle('orbit',b);$('#orbit').setAttribute('aria-pressed',b);$('#orbitLabel').textContent=b?'返回人仔':'整树预览';
 forest.visible=outer.visible=!b;studio.visible=b;scene.fog.near=b?104:43;scene.fog.far=b?177:124;sky.visible=!b;
 if(b){dismiss();panX=.168;panY=.221;dist=91}else{cut=false;roofs.visible=foliage.visible=highTrunk.visible=true;$('#cut').setAttribute('aria-pressed',false)}
 cam.fov=b?44:75;cam.updateProjectionMatrix();renderer.shadowMap.needsUpdate=true
}
function season(){
 autumn=!autumn;$('#season').setAttribute('aria-pressed',autumn);$('#seasonName').textContent=autumn?'换回夏叶':'换成秋叶';
 for(let [m,list] of seasonal){for(let [i,c,a] of list)m.setColorAt(i,autumn?a:c);m.instanceColor.needsUpdate=true}
 hemi.color.set(autumn?0xffe6be:0xfff9ef);scene.fog.color.set(autumn?0xf4dfbf:0xbfe4e8);toast(autumn?'秋日 · 琥珀色树冠':'盛夏 · 翠绿树冠')
}
function cutRoof(){if(!orbit)return;cut=!cut;roofs.visible=foliage.visible=highTrunk.visible=!cut;$('#cut').setAttribute('aria-pressed',cut);panY=cut?1.376:.221;dist=cut?73:91;renderer.shadowMap.needsUpdate=true}
const body=document.body;
$('#season').onclick=season;$('#orbit').onclick=()=>overview(!orbit);$('#help').onclick=()=>toggleMenu(!opened);$('#back').onclick=()=>toggleMenu(false);$('#cut').onclick=cutRoof;
$('#go').onclick=()=>visit(1);$('#brand').onclick=()=>toggleMenu(!opened);$('#full').onclick=()=>{if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.()};
places.forEach((q,j)=>{let b=document.createElement('button');b.innerHTML='<kbd>'+(j+1)+'</kbd>'+q[0];b.onclick=()=>visit(j);$('#list').appendChild(b)});
function blocked(x,y,z){
 for(let a of walls){
 if(y+4.5<a.b||y>a.t-.05)continue;
 let dx=x-a.x,dz=z-a.z,px=abs(dx*a.co-dz*a.si)-a.w,pz=abs(dx*a.si+dz*a.co)-a.d;
 if(px<.565&&pz<.565&&hypot(max(px,0),max(pz,0))<.565)return true
 }
 if(y<15&&hypot(x,z)<4.815||y<31&&hypot(x,z)<4.02)return true;
 
 if(y>19&&hypot(x-12.394,z-16.782)<1.058)return true;
 if(y>16&&hypot(x+6.954,z+3.21)<1.521)return true;
 if(y>16&&hypot(x+18.364,z-5.597)<.736)return true;
 return false
}
function elevation(x,z,current){
 let h=0;
 for(let r of rooms){
 let a=abs(x-r.x),b=abs(z-r.z);if(max(a,b)<D-.42&&a+b<(D-.43)*sqrt(2)&&abs(r.y-current)<1.03)h=r.y}
 for(let route of routes){
 let line=route.line,best=1e5,e=-99;
 for(let i=1;i<line.length;i++){
 let u=line[i-1],v=line[i],dx=v.x-u.x,dz=v.z-u.z,k=cl(((x-u.x)*dx+(z-u.z)*dz)/(dx*dx+dz*dz)),distance=(x-u.x-k*dx)**2+(z-u.z-k*dz)**2;
 if(distance<best){best=distance;e=mix(u.y,v.y,k)}}
 if(best<(route.width*.5-.484)**2&&abs(e-current)<1.01)h=max(h,e)
 }
 return h
}
function move(dx,dz){let x=p.x+dx,z=p.z+dz;if(abs(x)>34||z>41||z< -33)return false;
 let y=elevation(x,z,ground);if(abs(y-ground)>1.034||blocked(x,y,z))return false;p.set(x,y,z);ground=y;return true}
function ctxAction(){
 if(orbit)return null;
 if(seat)return ['离开秋千','stand'];
 if(scoping)return ['放下望远镜','unzoom'];
 if(ground<1.6&&hypot(p.x+11.55,p.z-8.7)<5.23)return ['坐上秋千','swing'];
 if(ground>19&&hypot(p.x-12.394,p.z-16.782)<4.48)return ['使用望远镜','zoom'];
 if(ground>15&&hypot(p.x+18.364,p.z-5.597)<5.1||ground<1&&hypot(p.x+20.55,p.z-7.05)<5.61)return [winchUp?'放下吊篮':'升起吊篮','winch'];
 if(ground<1&&hypot(p.x-10.83,p.z-15.73)<4.6)return ['沿弯梯上树','ascend'];
 if(ground>16&&hypot(p.x-9.5,p.z+11.37)<2.52)return ['沿弯梯下树','descend'];
 return null
}
let auto=0,progress=0;
function interact(){
 if(auto){auto=0;return}let q=ctxAction();if(!q)return;
 switch(q[1]){
 case 'stand':case 'unzoom':normal();yaw=saved.yaw;pitch=saved.pitch;break;
 case 'swing':saved={yaw,pitch};seat=true;seatTime=t;yaw=PI;pitch=-.06;break;
 case 'zoom':saved={yaw,pitch};scoping=true;pitch=.17;yaw=PI+.72;pitch=.285;cam.fov=23;cam.updateProjectionMatrix();$('#lens').hidden=false;break;
 case 'winch':winchUp=!winchUp;break;
 case 'ascend':case 'descend':auto=q[1]==='ascend'?1:-1;progress=auto===1?0:1;break
 }}
$('#event').onclick=interact;
function turn(dx,dy){if(orbit){panX-=dx*.006;panY=cl(panY+dy*.005,-.12,1.48)}else{let s=scoping?.00073:.00263;yaw-=dx*s;pitch=cl(pitch-dy*s,-1.47,1.47)}}
function locked(){return document.pointerLockElement===canvas}
canvas.addEventListener('pointerdown',e=>{
 if(opened){toggleMenu(false);return}if(e.pointerType==='touch'&&e.clientX<innerWidth*.38&&!orbit){joy={id:e.pointerId,x:e.clientX,y:e.clientY,a:0,b:0};canvas.setPointerCapture(e.pointerId);return}
 drag={x:e.clientX,y:e.clientY,id:e.pointerId,moved:0,time:performance.now()};if(!locked())canvas.setPointerCapture(e.pointerId)
});
let joy=null;
canvas.addEventListener('pointermove',e=>{
 if(joy&&e.pointerId===joy.id){joy.a=cl((e.clientX-joy.x)/52,-1,1);joy.b=cl((e.clientY-joy.y)/52,-1,1);return}
 if(locked()||!drag||drag.id!==e.pointerId)return;let dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.moved+=hypot(dx,dy);drag.x=e.clientX;drag.y=e.clientY;turn(dx*1.72,dy*1.72)
});
canvas.addEventListener('pointerup',e=>{if(joy&&joy.id===e.pointerId){joy=null;return}
 if(!drag)return;
 if(!orbit&&!locked()&&drag.moved<5&&e.pointerType==='mouse'&&mouseOK&&canvas.requestPointerLock){
 try{canvas.requestPointerLock()?.catch(()=>{mouseOK=false;toast('按住拖动环顾 · 方向键也能转向')})}catch{mouseOK=false}}
 drag=null});
canvas.onpointercancel=()=>{drag=joy=null};
document.addEventListener('mousemove',e=>{if(locked())turn(e.movementX,e.movementY)});
document.addEventListener('pointerlockchange',()=>{keys={};body.classList.toggle('playing',locked());if(!locked())auto=0});
document.addEventListener('pointerlockerror',()=>{mouseOK=false;toast('按住拖动环顾 · 方向键也能转向')});
canvas.addEventListener('wheel',e=>{if(orbit)dist=cl(dist*exp(e.deltaY*.00084),29,162);else if(scoping){cam.fov=cl(cam.fov+e.deltaY*.047,10,39);cam.updateProjectionMatrix()}},{passive:true});
window.onblur=()=>{keys={};drag=joy=null;auto=0};
window.onkeydown=e=>{
 let k=e.code;if(e.ctrlKey||e.metaKey||e.altKey)return;
 if(['Space','ArrowDown','ArrowUp','ArrowLeft','ArrowRight'].includes(k))e.preventDefault();
 keys[k]=1;if(e.repeat)return;
 if(k==='Escape'){toggleMenu(false);auto=0;if(seat||scoping)interact()}
 if(k==='KeyM')toggleMenu(!opened);
 if(/^Digit[1-8]$/.test(k)){auto=0;visit(Number(k.slice(5))-1)}
 if(opened)return;
 if(k==='KeyE')interact();if(k==='KeyT')season();if(k==='KeyV'){auto=0;overview(!orbit)}if(k==='KeyB')cutRoof();
 if(k==='KeyH')body.classList.toggle('hide');
 if(k==='Space'&&jump<=0&&!seat&&!auto&&!orbit&&!scoping)vel=6.01;
 if(k==='KeyR'){auto=0;visit(0)}
};
window.onkeyup=e=>keys[e.code]=0;
function resize(){
 let a=innerWidth/innerHeight;cam.aspect=a;handCam.aspect=a;cam.updateProjectionMatrix();handCam.updateProjectionMatrix();
 renderer.setPixelRatio(min(1.65,devicePixelRatio,2240/innerWidth));renderer.setSize(innerWidth,innerHeight);if(usePass)rt.setSize(canvas.width,canvas.height);
}
addEventListener('resize',resize);resize();
function tickPlayer(dt){
 if(!opened)turn(((keys.ArrowRight||0)-(keys.ArrowLeft||0))*dt*674,((keys.ArrowDown||0)-(keys.ArrowUp||0))*dt*511);
 if(orbit){
 let center=V(0,cut?18:20,0);cam.position.copy(polar(panX,dist*cos(panY)/min(1,cam.aspect/1.12),dist*sin(panY)/min(1,cam.aspect/1.12))).add(center);
 cam.lookAt(center);return
 }
 let a=(keys.KeyD||0)-(keys.KeyA||0)+(joy?.a||0),b=(keys.KeyS||0)-(keys.KeyW||0)+(joy?.b||0),d=max(1,hypot(a,b)),speed=(keys.ShiftLeft||keys.ShiftRight?10.25:6.89)*dt/d;
 let walking=!opened&&!seat&&!scoping&&(a||b);
 if(walking){auto=0;let dx=(a*cos(yaw)+b*sin(yaw))*speed,dz=(b*cos(yaw)-a*sin(yaw))*speed;
 let count=Math.ceil(hypot(dx,dz)/.139);for(let i=0;i<count;i++)if(!move(dx/count,dz/count)){move(dx/count,0);move(0,dz/count)}
 }
 if(auto&&!opened){
 progress=cl(progress+auto*dt/5.63);let route=routes[0],s=auto<0?progress:cl(progress/.862),v=route.at(s),fwd=route.at(cl(s+auto*.085));
 if(auto>0&&progress>.862){let u=cl((progress-.862)/.138);v.lerp(places[2][1],u*u*(3-2*u));fwd=V(5.937,17.6,-10.072)}
 p.copy(v);ground=p.y;
 let ang=atan2(p.x-fwd.x,p.z-fwd.z);
 let arrival=auto>0?cl((progress-.76)/.102):cl((.15-progress)/.15);
 let face=auto>0?atan2(p.x-5.937,p.z+10.072):atan2(p.x,p.z-4);
 ang+=atan2(sin(face-ang),cos(face-ang))*arrival;
 yaw+=atan2(sin(ang-yaw),cos(ang-yaw))*min(1,dt*11);
 pitch=mix(pitch,mix(auto>0?.217:-.581,-.135,arrival),min(1,dt*9));
 if(progress===0||progress===1){auto=0;if(progress===1)toast('主卧平台 · 沿木廊可去浴室和儿童房')}
 }
 vel-=18*dt;jump+=vel*dt;if(jump<0)jump=vel=0;viewY=mix(viewY,ground,1-exp(-dt*22));
 let motion=walking||auto;pace+=dt*(motion?(keys.ShiftLeft?12:8.77):1.77);sway=mix(sway,motion?1:.02,1-exp(-dt*10));
 cam.position.set(p.x,viewY+eye+jump+sin(pace*2)*.049*sway,p.z);
 if(seat){let a=swing.rotation.x;cam.position.set(-11.55,15.81-10.87*cos(a),8.7-10.87*sin(a))}
 if(scoping)cam.position.set(14.4,25.45,19.02);
 cam.rotation.set(pitch+(seat?swing.rotation.x*.52:0),yaw,0,'YXZ');
 for(let i=0;i<2;i++){let s=i?1:-1,arm=arms[i];
 arm.position.set(s*(min(.82,handCam.aspect*.45)+.013*cos(pace)),-.555+s*.047*sin(pace)*sway+.008*sin(2*t)+.061*cl(-pitch),-1.134+s*.048*cos(pace)*sway);arm.rotation.set(.041*cos(pace),0,s*(.042*sin(t*1.64)+.05*sway))}
}
function updateObjects(dt){
 balloon.position.y=36.68+.39*sin(t*.67);balloon.rotation.y=t*.08;
 swing.rotation.x=seat?.383*sin((t-seatTime)*1.81)*min(1,(t-seatTime)*1.18):mix(swing.rotation.x,.014*sin(t*1.4),min(1,dt*3.1));
 winch+=cl(+winchUp-winch,-dt*.29,dt*.29);crane.position.y=mix(.77,17.27,winch);
 let bottom=crane.position.y+3.43;winchCable.position.set(-20.55,(bottom+23.096)*.5,7.05);winchCable.scale.set(.051,23.096-bottom,.051);
 for(let door of movingDoors){let near=!orbit&&door.p.distanceTo(p)<4.28||cut;
 let prev=door.open;door.open+=cl(+near-door.open,-dt*2.25,dt*3.8);door.g.rotation.y=1.586*door.open;if(door.open!==prev&&(door.open===0||door.open===1))renderer.shadowMap.needsUpdate=true}
}
let lastName,lastAction;
function ui(){
 scene.background.set(autumn?0xf4dfbf:0xbfe4e8);
 if(orbit)scene.background.copy(scene.fog.color);
 let loc=ground<.95?(p.z>23?'林间入口':p.x< -15?'溪流':'树下花园'):ground<16.89?'弯梯':'空中木桥';
 for(let q of rooms)if(hypot(p.x-q.x,p.z-q.z)<9.5&&abs(q.y-ground)<1)loc=q.n+(hypot(p.x-q.x,p.z-q.z)>5.26?'平台':'');
 if(ground>19&&hypot(p.x-12.394,p.z-16.782)<4.48)loc='观星露台';if(orbit)loc=cut?'俯看内饰':'整树预览';if(ground<1&&hypot(p.x-10.83,p.z-15.73)<4.6)loc="弯梯起点";if(seat)loc='链条秋千';if(scoping)loc='观星露台';
 if(loc!==lastName){hud.textContent=loc;lastName=loc}$('#go').hidden=loc!=='林间入口';
 let txt=auto?'停止自动行走':ctxAction()?.[0]||'';if(txt!==lastAction){eventBar.hidden=!txt;$('#eventName').textContent=txt;lastAction=txt}
}
$('#touchUp').onclick=()=>{if(!jump)vel=6};
let last=0,frames=0;
function render(now){if(now-last<15.5||document.hidden){requestAnimationFrame(render);return}let dt=min(.067,max(0,(now-last)/1000));last=now;t+=dt;
 tickPlayer(dt);updateObjects(dt);ui();sky.position.copy(cam.position);drawScene();if(!orbit&&!scoping){renderer.clearDepth();renderer.render(hands,handCam)}frames++;
 if(frames===1){$('#loading').remove();document.body.classList.add('ready')}
 requestAnimationFrame(render)
}
visit(0);requestAnimationFrame(render);

