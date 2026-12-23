const usePass=renderer.capabilities.isWebGL2&&renderer.extensions.has('EXT_color_buffer_float')&&matchMedia('(pointer:fine)').matches;
let pass,rt,screenCam;
if(usePass){
 rt=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthTexture:new T.DepthTexture(1,1,T.UnsignedIntType),samples:4});
 sky.material.fragmentShader=sky.material.fragmentShader.replace('vec4(s,1.)','vec4(pow(s,vec3(2.2)),1.)');
 pass=new T.Scene();screenCam=new T.OrthographicCamera(-1,1,1,-1,0,1);
 pass.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({depthTest:false,depthWrite:false,
 uniforms:{beauty:{value:rt.texture},zbuffer:{value:rt.depthTexture},scale:{value:new T.Vector2(1,1)}},
 vertexShader:'varying vec2 st;void main(){st=uv;gl_Position=vec4(position,1.);}',
 fragmentShader:`varying vec2 st;uniform sampler2D beauty,zbuffer;uniform vec2 scale;
 float depth(vec2 u){return .034/(1.-texture2D(zbuffer,u).r*(1.-.034/385.));}
 float horizon(float z,vec2 u,float range,float l){
 float v=z-depth(u);float a=v*inversesqrt(v*v+l*l+.00001);return mix(a,-.28,smoothstep(range*.6,range*2.5,abs(v)));}
 void main(){
 vec3 c=texture2D(beauty,st).rgb;
 float z=depth(st);
 if(z<155.){
 float range=clamp(.46+z*.018,.48,2.55);
 float ao=0.;
 vec2 dir=vec2(.965926,.258819);
 float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 float a=jitter*3.14159265;dir=vec2(cos(a),sin(a));
 for(int k=0;k<10;k++){
 float f=(float(k)+.5)/10.;float r=range*(.081+.91*f*f);
 vec2 d=dir*scale*min(.145,r/z);
 ao+=max(0.,horizon(z,st+d,range,r)+horizon(z,st-d,range,r)-.104);
 dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
 }
 c*=1.-min(.54,.068*ao);
 }
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }` })));
}
function drawScene(){
 if(!usePass){renderer.clear();renderer.render(scene,cam);return}
 const scale=pass.children[0].material.uniforms.scale.value;scale.set(cam.projectionMatrix.elements[0]*.5,cam.projectionMatrix.elements[5]*.5);
 renderer.setRenderTarget(rt);renderer.clear();renderer.render(scene,cam);renderer.setRenderTarget(null);renderer.clear();renderer.render(pass,screenCam)
}

