// The drawing of the landing's ribbon, in GLSL, without a library.
//
// A tile is a thin slab with rounded corners. Its face carries a picture of
// the mark in one material, set in motion by a function of its own; its letter
// stands up from the face or sinks into it, with real walls, light and shadow;
// its rim is drawn as the edge of the thing it is made of. The pictures share
// one layout, so one map of the letter (public/landing/letter.bin: distance to
// the outline, height of a cushion, and the way out) serves every material.
//
// tileFragment holds every material, which is more than a graphics card should
// have to build for one tile. `programFor` cuts it down to what one tile uses.

const tileVertex = `#version 300 es
layout(location=0)in vec3 p;layout(location=1)in vec3 n;layout(location=2)in float rim;
uniform mat3 uR;uniform vec4 uPos;uniform vec3 uLens;uniform vec4 uB;centroid out vec2 vQ;centroid out vec3 vN,vP,vL;out float vRim;
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float ns(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
const float U=349.57;uniform sampler2D tD;uniform vec4 uH;uniform float uZ,uFace;
float D(vec2 u){vec2 q=(u-.4998)*U;float e=max(max(abs(q.x),abs(q.y))-126.,0.);return (texture(tD,clamp(q/256.+.5,.004,.996)).r-e)/U;}
// The shape of a tile's face. uH: height, width of the slope, where it starts outside the outline, kind (0 filled like a cushion, 1 a cut edge, 2 a hill).
float shape(vec2 u,float d){if(uH.w<.5)return sqrt(max(texture(tD,clamp((u-.4998)*U/256.+.5,.004,.996)).g,0.));
 float t=clamp((d+uH.z)/uH.y,0.,1.);if(uH.w<1.5)return sqrt(max(1.-(1.-t)*(1.-t),0.));return t*t*(3.-2.*t);}
void main(){vec3 p=p,n=n;float b=1.;vL=p;
 if(uFace!=0.){vec2 q=abs(p.xy)-.375;float s=length(max(q,0.))+min(max(q.x,q.y),0.)-.116;b=step(-.004,s);vQ=vec2(p.x,-p.y);vec2 u=.5+vQ*uZ;p.z=.5*.046*uB.x;
  if(b<.5&&uH.x!=0.)p.z+=uH.x*shape(u,D(u));n=vec3(0.,0.,1.);
  if(b>.5)p.xy-=normalize(p.xy)*uB.y*(ns(p.xy*uB.z+uB.w)*1.3+ns(p.xy*uB.z*2.7+uB.w)*.7);}
 else{p.xy-=normalize(p.xy)*uB.y*(ns(p.xy*uB.z+uB.w)*1.3+ns(p.xy*uB.z*2.7+uB.w)*.7);p.z*=uB.x;vQ=vec2(p.x,-p.y);}
 vec3 w=uR*(p*uPos.w)+uPos.xyz;vN=uR*n;w.z-=uLens.z;vP=w;vRim=uFace==0.?1.:0.;float z=-w.z;gl_Position=vec4(w.x*uLens.x,w.y*uLens.y,(z*30.5-30.)/29.5,z);}`

const tileFragment = `#version 300 es
precision highp float;
// One tile of the ribbon. Its face carries the living picture, its rim is the edge of the thing it is made of.
out vec4 o;centroid in vec2 vQ;centroid in vec3 vN,vP,vL;in float vRim;uniform vec2 uE;uniform mat3 uR;uniform vec4 uH,uN;uniform sampler2D tB;vec3 VT;
uniform float uF,T,uS,uK,uZ;
/*CONSTANTS*/uniform sampler2D tA,tD,tG,tW;
const float U=349.57;
float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n2(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return s/.9375;}
float S(float a,float b,float x){return smoothstep(a,b,x);}
float L(vec3 c){return dot(c,vec3(.3,.59,.11));}
// past its edge the picture carries on as its own reflection
vec2 fold(vec2 u){u=mod(u-.02,1.92);return .02+min(u,1.92-u);}
vec3 P(vec2 u){u=fold(u);return texture(tA,u).rgb;}
vec3 Pl(vec2 u,float l){u=fold(u);return textureLod(tA,u,max(l-1.4,0.)).rgb;}
float D(vec2 u){vec2 q=(u-.4998)*U;float e=max(max(abs(q.x),abs(q.y))-126.,0.);return (texture(tD,clamp(q/256.+.5,.004,.996)).r-e)/U;} // inside is positive
vec2 G(vec2 u){return texture(tD,clamp((u-.4998)*U/256.+.5,.004,.996)).ba;}
// sun through leaves: 0 lit, 1 shaded
float leaves(vec2 u,float t){vec2 w=vec2(sin(t*.7)+.5*sin(t*1.3+u.y*3.),cos(t*.55+u.x*2.))*.012;u+=w;u=mat2(.86,.5,-.5,.86)*u;
 float a=fbm(u*vec2(5.,2.6)+vec2(t*.03,0.)),b=fbm(u*vec2(9.,5.)+vec2(4.,t*.04)+w*20.);return S(.42,.66,a*.65+b*.35);}
// how much the grain of a surface faces the light
float relief(vec2 u,vec2 l,float e){return L(P(u+l*e))-L(P(u-l*e));}

vec3 mirror(vec2 u){
 float d=D(u),in_=S(.006,.018,d);vec2 q=u;
 q.x+=in_*.010*sin(T*.45);q.y+=in_*.003*sin(T*.31+1.);
 vec3 c=mix(P(u),P(q),in_);
 float br=S(.40,.74,fbm(u*vec2(4.,3.)+vec2(T*.05,-T*.07)));
 vec2 out_=abs(u-.5);c=mix(c,Pl(u,6.6),.88*S(.40,.52,max(out_.x,out_.y*.97)));
 vec3 fog=Pl(u,6.6)*1.12+.05;c=mix(c,fog+(c-Pl(u,3.))*.5,br*.36*S(-.002,.012,d));
 float glow=S(.55,.95,c.r)*S(.12,.35,c.r-c.b);c*=1.+glow*.16*sin(T*1.7+2.*sin(T*.9));
 float o1=fbm(u*vec2(3.,2.)+vec2(9.,-T*.045));c*=1.+(1.-S(-.01,.0,d))*.13*(o1-.5);
 for(int i=0;i<3;i++){float f=float(i),x=i==0?.3022:i==1?.7071:.2395,per=8.+f*2.7,k=fract(T/per+f*.37+.2),st=k*k*.55+k*.45+.018*sin(k*38.+f);
  float y=(i==2?.70:.735)+st*.55;vec2 z=u-vec2(x+.0012*sin(y*70.+f),y);float r=.0050+.0012*sin(f*3.);z.y*=z.y<0.?.42:.86;float m=length(z)/r;
  if(m<1.){float b=sqrt(1.-m*m);vec3 e=Pl(u-z*4.5*b+vec2(0.,-.05),2.5);e*=.72+.5*S(-.6,.9,z.y/r);e+=.65*S(.32,.05,length(z/r-vec2(-.3,-.42)));c=mix(c,e,S(1.,.8,m)*S(0.,.06,k));}}
 return c;}

vec3 emboss(vec2 u){
 vec3 c=P(u);float d=D(u);vec2 g=G(u);float a=T*.32;vec2 l0=normalize(vec2(-.75,-.66)),l=normalize(vec2(-.75+.85*sin(a),-.66+.35*sin(a*.7)));
 float e=exp(-pow((d+.001)/.0058,2.));c*=1.+e*.20*(dot(g,l0)-dot(g,l));
 c*=1.+1.5*relief(u,l-l0,.0011);
 float sh=leaves(u*.9,T);return c*mix(vec3(1.035,1.02,.99),vec3(.80,.815,.84),sh*.85);}

vec3 frosted(vec2 u){
 vec3 c=P(u);float d=D(u);vec2 f=fold(u);
 vec2 w=(vec2(fbm(u*1.6+vec2(T*.09,3.)),fbm(u*1.6+vec2(8.,-T*.08)))-.5)*.95+vec2(.10*sin(T*.21),.08*cos(T*.17));
 vec3 a=texture(tG,f).rgb,b=texture(tG,fold(u+w)).rgb;b=mix(vec3(L(b)),b,1.35);
 float in_=S(-.001,.001,d);c+=(b-a)*mix(1.,.34,in_);
 return c+(h1(gl_FragCoord.xy+floor(T*10.)*7.)-.5)*.012;}

vec3 stitch(vec2 u){
 float t=T*.8,e=.02;
 #define CL(q) (n2((q)*vec2(2.3,1.7)+vec2(-t*.30,t*.12))*.75+n2((q)*vec2(3.7,4.1)+vec2(-t*.42,4.))*.25)
 float h=CL(u);vec2 k=vec2(CL(u+vec2(e,0))-h,CL(u+vec2(0,e))-h)/e;
 float d=D(u);vec3 c=P(u+k*.0011);c*=1.+clamp(dot(k,vec2(.20,.16)),-.30,.34);
 float in_=S(0.,.006,d),v=u.x*.8+u.y*.6-.7+.12*k.x;float b=exp(-pow((v-.42*sin(t*.55))/.13,2.));
 float th=S(-.02,.10,L(c)-L(Pl(u,3.)));return c*(1.+in_*b*.10)+in_*b*th*vec3(.10,.095,.08);}

vec3 beam(vec2 u){
 vec3 c=P(u);float d=D(u);float a=S(-.007,.006,d),halo=exp(-max(-d,0.)/.035)*(1.-a);
 float sh=leaves(u*1.25+vec2(1.7,.4),T*1.15),br=1.+.05*sin(T*.6)+.03*sin(T*1.1+1.);
 sh=S(.35,1.,sh);vec3 dim=vec3(.58,.53,.49);c*=mix(vec3(1.),mix(vec3(br),dim,sh*.92),a);
 c*=1.+halo*(.22*sin(T*.6)*.4-.24*sh);
 return c*(1.+.05*sin(T*.6)*(1.-a));}

vec3 ceramic(vec2 u){
 vec3 c=P(u);float d=D(u);vec2 g=G(u);float in_=S(.001,.004,d),a=T*.42;
 float dome=1.-S(0.,.040,d);vec3 n=normalize(vec3(-g*dome*1.25,.75));
 n.xy+=(vec2(n2(u*9.),n2(u*9.+4.))-.5)*.07;
 vec3 l=normalize(vec3(.62*cos(a),-.50+.22*sin(a*.8),.62)),r=vec3(2.*n.z*n.xy,2.*n.z*n.z-1.);
 float q=dot(normalize(r),l),sp=S(.945,.975,q)*.42+pow(max(q,0.),14.)*.12;
 float dp=fbm(u*5.+vec2(T*.12,-T*.09));vec3 m=c*(1.+.55*(dp-.5)*S(.008,.03,d))+vec3(.80,.88,1.)*sp;
 vec2 k=vec2(cos(a),-.6);float sh=S(.95,.1,length(u-vec2(.5,.45)-k*.45));
 return mix(c*(.90+.16*sh),m,in_);}

// The sketch starts as blue guides on bare paper; the pencil then follows the line round.
vec3 sketch(vec2 u){
 float k=floor(T*7.);vec2 j=(vec2(n2(u*9.+k*3.1),n2(u*9.+k*5.3+40.))-.5)*.0016;vec3 c=P(u+j);
 vec3 w=texture(tW,fold(u)).rgb;float age=uS;
 float ink=max(L(w)-L(c),0.),blue=0.;{vec3 b=Pl(u+j,1.);blue=S(.015,.06,b.b-b.r);}
 vec3 flat_=texture(tW,.5+clamp(fold(u)-.5,-.37,.37)).rgb-w;
 vec2 q=u-vec2(.487,.52);float an=fract(atan(q.x,-q.y)/6.2832+.62),d=D(u);
 float line=exp(-pow(d/.006,2.));
 float at=mix(1.7+an*2.3,.5+an*2.0,line)+.35*(fbm(u*vec2(30.,30.)*mat2(.8,.6,-.6,.8))-.5);
 float zone=S(.34,.30,abs(u.x-.5))*S(.36,.33,abs(u.y-.5));
 float star=step(.0,-.02-d)*S(.40,.385,u.y)*zone;at=mix(at,3.9+n2(floor(u*9.)+3.)*.9,star);
 float on=mix(1.,S(at,at+.22,age),zone*(1.-blue));
 c=mix(w+(c-w)*S(.05,.0,ink)*.6,c,on);
 float tw=star*S(.03,.12,ink);c=mix(c,w,tw*S(.45,.85,n2(floor(u*vec2(11.,13.))+floor(T*2.2)*.37))*.75);
 return c+flat_;}

// Two copies of the cloud drift along slow eddies and take turns, so it keeps rolling without ever leaving the letter.
vec3 clouds(vec2 u){
 #define PS(q) (n2((q)*7.+vec2(T*.05,0.))+.45*n2((q)*17.-vec2(0.,T*.07)))
 float e=.004,h=PS(u);vec2 v=vec2(PS(u+vec2(0,e))-h,-(PS(u+vec2(e,0))-h))/e*.0042+vec2(.006,-.004);
 float a=fract(T*.13),b=fract(a+.5);vec3 x=P(u-v*(a-.5)),y=P(u-v*(b-.5));vec3 c=mix(x,y,abs(2.*a-1.));
 float cl=S(.02,.16,L(c)-L(Pl(u,7.))+.06);float lit=n2(u*4.+vec2(-T*.16,T*.05));
 c*=1.+cl*(lit-.5)*.22;return c*(1.+vec3(.05,.0,-.04)*sin(T*.3));}

vec3 tv(vec2 u){
 vec2 p=u;
 float age=uS,f=floor(T*24.),row=floor(p.y*210.);
 float burst=exp(-age*2.6),g=step(.965,h1(vec2(floor(T*3.),9.)))*step(.4,h1(vec2(f,2.)));
 float band=S(.035,.0,abs(p.y-h1(vec2(floor(T*3.),4.))))*g;
 float sx=(h1(vec2(row,f))-.5)*(.0011+.022*band+.03*burst*step(.6,h1(vec2(row,f+3.))));
 float sp=.0011+.0010*sin(T*2.1)+.006*band+.004*burst;
 vec3 c=vec3(P(p+vec2(sx-sp,0)).r,P(p+vec2(sx,0)).g,P(p+vec2(sx+sp,0)).b);
 float in_=S(-.002,.002,D(p)),glass=S(.5,.485,abs(p.x-.5))*S(.5,.485,abs(p.y-.5));
 float hum=exp(-pow((fract(p.y+T*.11)-.5)/.13,2.));
 float nz=h1(floor(p*vec2(420.,420.))+f*1.7);
 c+=glass*(1.-in_)*(nz-.42)*vec3(.075,.095,.115)*(1.+hum*.9+burst*6.);
 c*=1.+glass*(hum*.16-.04+.035*(h1(vec2(f,7.))-.5)*2.);
 c+=glass*exp(-max(-D(p),0.)/.045)*(1.-in_)*vec3(.05,.10,.14)*(.6+.4*sin(T*5.)*sin(T*3.1)+burst);
 return c*(1.-.35*burst*in_*nz);}

vec3 riso(vec2 u){
 vec2 a=vec2(sin(T*.8),cos(T*.63+.6))*.0052;float k=floor(T*5.);
 vec3 c=vec3(P(u+a).r,P(u-a).gb);return c*(1.+.05*(h1(floor(u*380.)+k)-.5));}

vec3 wool(vec2 u){
 float t=T*.7,h=n2(u*vec2(2.6,2.)+vec2(-t*.6,t*.25)),g=n2((u+.03)*vec2(2.6,2.)+vec2(-t*.6,t*.25))-h;
 vec3 c=P(u+vec2(g,-g)*.020);return c*(1.+clamp(g*2.6,-.24,.26));}

vec3 street(vec2 u){
 float a=T*.5;vec2 l=vec2(.5+.62*sin(a),.35+.25*cos(a*.8));float b=exp(-dot(u-l,u-l)/.085);vec3 c=P(u);float in_=S(-.002,.004,D(u));
 float f=max(L(c)-L(Pl(u,3.2)),0.);vec3 warm=vec3(1.,.74,.42);
 c*=mix(vec3(.88),vec3(1.)+warm*.75,b*(1.-in_*.72));return c+warm*f*b*2.2*(1.-in_)*(.6+.4*sin(T*3.+h1(floor(u*160.))*40.));}

vec3 leaf(vec2 u){
 float d=D(u),out_=S(-.012,-.05,d);vec2 q=u+vec2(.020*sin(T*.4),.004*sin(T*.7))*out_;vec3 c=P(q);
 float a=T*.45,in_=S(0.,.003,d),v=(u.x-.5)*.8+(u.y-.5)*.5+.06*(n2(u*6.)-.5),b=exp(-pow((v-.42*sin(a))/.09,2.));
 float br=.7+2.*max(L(c)-L(Pl(u,3.)),-.2);c=mix(c,c*(.86+.55*b)+vec3(1.,.84,.5)*b*.26*br,in_);
 float car=exp(-pow((u.x-fract(T*.11)*2.6+.8)/.16,2.))*S(.5,.95,u.y);return c+car*(1.-in_)*vec3(.16,.15,.11);}

vec3 ink(vec2 u){
 float k=floor(T*5.);vec2 j=(vec2(n2(u*16.+k*3.7),n2(u*16.+k*7.1+20.))-.5)*.0052;vec3 c=P(u+j);float in_=S(0.,.01,D(u));
 return c+in_*vec3(.10,.10,.11)*S(.55,.85,fbm(u*4.+vec2(T*.16,-T*.1)));}

vec2 gx,gy;float PX,TI;
vec3 Pg(vec2 u){return textureGrad(tA,fold(u),gx,gy).rgb;} // for pictures cut in cells, where the plain read would blur at the joints
vec3 hue(vec3 c,float a){float k=cos(a);vec3 g=vec3(.57735);return c*k+cross(g,c)*sin(a)+g*dot(g,c)*(1.-k);}
vec2 curl(vec2 q){float e=.02,h=n2(q)+.5*n2(q*2.3+4.);return vec2(n2(q+vec2(0,e))+.5*n2((q+vec2(0,e))*2.3+4.)-h,-(n2(q+vec2(e,0))+.5*n2((q+vec2(e,0))*2.3+4.)-h))/e;}
vec3 drift(vec2 u,vec2 v,float s){float a=fract(T*s),b=fract(a+.5);return mix(P(u-v*(a-.5)),P(u-v*(b-.5)),abs(2.*a-1.));}
// a pulse runs out from the heart of the shell
vec3 xray(vec2 u){vec3 c=P(u);float d=D(u),r=length(u-vec2(.405,.562)),k=fract(T*.13),b=exp(-pow((r-k*.62)/.055,2.))*S(1.,.7,k)*S(0.,.12,k);
 c+=max(c-vec3(.03,.06,.10),0.)*S(.004,-.01,d)*b*1.25;return c*(1.+.03*sin(T*1.1)+.012*sin(T*7.3));}
vec3 holo(vec2 u){vec3 c=P(u);float d=D(u),in_=S(0.,.004,d),a=T*.55+(u.x*.8+u.y)*2.6+TI*5.;
 vec3 h=max(hue(c,1.5*sin(a)),0.);float b=exp(-pow((u.x*.7+u.y*.6-.65-.45*sin(T*.5+TI*2.))/.11,2.));h=mix(h,h*1.2+.14,b);
 float v=(u.x+u.y*.6-.8)+.02*n2(u*7.),s=exp(-pow((v-.6*sin(T*.32+TI))/.22,2.));return mix(c*(.95+.13*s),h,in_);}
vec3 prism(vec2 u){vec3 c=P(u);vec2 s=vec2(.8,.6)*(.020*sin(T*.5)+.006*sin(T*1.3));vec3 q=P(u+s),h=q-L(q),h0=c-L(c);h0*=S(.02,.05,length(h0));h*=S(.02,.05,length(h));
 c+=h*(1.25+.45*sin(T*.8))-h0;return c*mix(1.,.86,S(.45,.70,fbm(u*1.3+vec2(T*.07,3.))));}
// two sheets of lines, one sliding over the other; the bands are worked out, so they hold at any size
vec3 moire(vec2 u){vec3 c=P(u);float in_=S(-PX*.6,PX*.6,D(u)),q=(u.y*2048.-52.)/13.67,w=30.*u.x+3.2*sin(u.x*8.+u.y*5.+T*.22)+T*.42;
 float px=PX*150.,o=abs(fract(w+.5)-.5),mean=.32+.5-clamp(.41-o,0.,.32),e=max(px,.04);
 float a=S(.16+e*.5,.16-e*.5,abs(fract(q+.5)-.5)),b=S(.25+e*.5,.25-e*.5,abs(fract(q+w+.5)-.5));
 float k=mix(max(a,b),mean,S(.35,.8,px));return mix(c,mix(vec3(.90),vec3(.085,.085,.08),k),in_);}
vec3 lenticular(vec2 u){float n=floor(u.x*50.875-.67),a=T*.75-n*.21+TI*6.;vec2 v=vec2(0.,.013*sin(a));vec3 c=Pg(u+v);
 float glow=exp(-pow((u.y-.5-.42*sin(T*.24))/.17,2.));return c*(.93+.20*glow+.07*sin(a+1.));}
vec3 instant(vec2 u){float d=D(u);vec3 c=drift(u,curl(u*3.2+T*.02)*mix(.017,.006,S(-.02,.01,d)),.10);float k=S(.35,.75,fbm(u*2.2+vec2(T*.06,-T*.04)));
 return mix(c,Pl(u,6.)*1.03+.02,.42*k*S(-.02,.02,d))*(1.+.10*(k-.5)*S(.02,-.02,d));}
vec3 heat(vec2 u){float n=n2(u*4.+vec2(T*.14,-T*.1)),z=n2(u*2.4+vec2(-T*.2,T*.13));vec3 c=P(u-G(u)*.010*(n-.55)*S(.05,.0,abs(D(u))));float d=D(u),in_=S(-.004,.012,d);
 c=mix(c,c*mix(vec3(1.03),vec3(.98,.60,.68),S(.38,.78,z)),in_);return c+vec3(.50,.17,.24)*exp(-max(-d,0.)/.028)*(1.-in_)*(.18+.30*(.5-z)+.10*sin(T*.7));}
vec3 scratch(vec2 u){vec3 c=P(u);float red=S(.12,.3,c.r-c.b),v=(u.x*.8+u.y*.55-.68)+.03*(n2(u*8.)-.5),b=exp(-pow((v-.55*sin(T*.42+TI))/.15,2.));
 vec2 l=vec2(cos(T*.6),sin(T*.6)*.7);c*=1.+(1.-red)*(b*.26-.05)+clamp(.9*relief(u,l,.0014),-.12,.2);return c;}
vec3 glow(vec2 u){float d=D(u);vec3 c=drift(u,curl(u*6.+vec2(T*.03,0.))*mix(.006,.013,S(-.02,.02,d)),.22);float p=n2(u*3.5+vec2(T*.25,-T*.18));
 c*=.90+.42*p*S(-.06,.0,d)+.05*sin(T*1.1);float s=n2(u*150.+floor(T*1.5)*3.);return c+vec3(.35,.6,.15)*S(.965,1.,s)*S(-.09,.0,d)*.5;}
vec3 blown(vec2 u){float d=D(u);vec2 g=G(u);float r=length(u-.5),a=T*.5;vec2 w=vec2(sin(u.y*14.+a*2.),cos(u.x*12.-a*1.7))*.0024*S(-.03,.02,d)+(u-.5)/max(r,.05)*sin(r*46.-T*1.5)*.0011;
 vec3 c=P(u+w);vec2 l=normalize(vec2(cos(a),sin(a)*.8-.3));float e=exp(-pow((d-.012)/.007,2.));c+=e*S(.35,1.,-dot(g,l))*.38;return c*(1.+.05*sin(r*20.-T*1.1)*S(0.,-.05,d));}
vec3 reliefmap(vec2 u){vec3 c=P(u);float s=S(.44,.66,fbm(u*1.7+vec2(T*.075,T*.03)));vec2 l=vec2(cos(T*.35),sin(T*.35))*.8;
 c*=1.+clamp(1.1*relief(u,l,.0016),-.13,.13);return c*mix(vec3(1.03,1.02,1.),vec3(.76,.785,.82),s);}
// the page blinks black, then white, and leaves the last letter behind
vec3 epaper(vec2 u){vec3 c=P(u);float t=mod(T+3.,11.),in_=S(-PX,PX,D(u)),gr=L(c)-L(Pl(u,4.5));float a=S(0.,.16,t)*S(.62,.46,t),b=S(.46,.62,t)*S(1.5,1.1,t);
 c=mix(c,vec3(.19,.19,.185)+gr+in_*.42,a);c=mix(c,vec3(.80,.81,.785)+gr-in_*.56,b);return c-in_*.30*S(.9,1.3,t)*exp(-max(t-1.3,0.)*.55);}
// a disc turns on its two pins, now and then
vec3 flipdots(vec2 u){vec3 c=Pg(u);vec2 k=u*28.,i=floor(k),l=fract(k)-.5;vec2 m=(i+.5)/28.;float d=D(m),yes=step(.012,d),no=step(d,-.045);if(yes+no<.5)return c;
 vec3 yc=textureLod(tA,m,3.).rgb;if(yes>.5&&yc.g<.55)return c;float per=mix(23.,6.5,yes),x=fract(T/per+h1(i+3.)+.06*n2(i*.4)),a=S(0.,.55/per*2.,x)*6.2832;if(a<=0.||a>=6.283)return c;
 float co=cos(a),y=l.y/max(abs(co),.02),r=length(vec2(l.x,y)),aa=PX*28.,in_=S(.392+aa,.392-aa,r),well=S(.415+aa,.40-aa,length(l));
 vec2 cell=(co>0.)==(yes>.5)?vec2(-1.):vec2(2.);vec3 f=(co>0.)==(yes>.5)?vec3(.86,.80,.25):vec3(.155,.158,.17);f*=.62+.42*abs(co)+.16*sin(a);
 float pin=S(.05,.03,abs(abs(l.x)-.40)+max(abs(l.y)-.05,0.));return mix(c,mix(mix(vec3(.018),c,pin),f,in_*(1.-pin)),well);}
vec3 flowers(vec2 u){vec3 c=P(u);float s=leaves(u*.8+vec2(.6,2.),T*.9),d=D(u);vec2 w=vec2(n2(u*13.+T*.25),n2(u*13.-T*.22+7.))-.5;c=mix(c,P(u+w*.0045),S(-.01,.01,d));
 float v=u.x*.9+u.y*.35-.6,b=exp(-pow((v-.85*sin(T*.23))/.10,2.))+.6*exp(-pow((v-.2-.85*sin(T*.23))/.035,2.));return c*mix(vec3(1.02,1.01,.99),vec3(.86,.865,.875),s*.75)+b*.07;}
vec3 petri(vec2 u){float d=D(u);vec2 g=G(u);float near_=S(.10,.0,abs(d+.02)),b=sin(T*.7+n2(u*4.)*5.);vec2 w=(vec2(n2(u*22.+T*.35),n2(u*22.-T*.3+5.))-.5)*.0042;
 vec3 c=P(u+g*near_*.0042*b+w*S(-.14,-.02,d));float p=S(.03,.14,c.r-c.g);return c*(1.+.10*p*sin(T*.5+n2(u*5.)*6.)*vec3(1.,.8,.75));}
vec3 butterfly(vec2 u){vec3 c=P(u);float m=S(.04,.2,c.b-c.r),a=T*.6+u.x*4.+u.y*3.+TI*9.+1.2*n2(u*26.);
 vec3 h=max(hue(c,.36*sin(a)+.05),0.)*(1.+.28*sin(a*.7+1.));return mix(c,h,m)*(1.+.10*sin(T*.4+u.y*5.));}
vec3 lichen(vec2 u){vec3 c=P(u);vec2 l=vec2(cos(T*.4),sin(T*.4));float s=leaves(u*.95+vec2(3.,1.),T);c*=1.+clamp(1.0*relief(u,l,.0018),-.16,.18);
 return c*mix(vec3(1.10,1.06,.98),vec3(.70,.73,.78),s);}

// how far a point stands out from its surroundings: a star, a grain, a glint
float spark(vec2 u,float l){return max(L(P(u))-L(Pl(u,l)),0.);}
// warm wax turns over slowly in its liquid while small bubbles climb past it
vec3 lava(vec2 u){vec2 w=vec2(n2(u*4.5+vec2(0.,T*.32)),n2(u*3.8+vec2(7.,T*.26)))-.5;vec3 c=P(u+w*vec2(.016,.024));float wax=S(.16,.34,c.g);c*=1.+wax*(.13*sin(T*.7+u.y*7.+w.x*5.)+.05);
 for(int i=0;i<4;i++){float f=float(i),k=fract(T*(.030+.008*f)+f*.31),r=.006+.004*fract(f*.62);vec2 z=u-vec2(.13+.24*f+.012*sin(T*.8+f*2.),1.06-1.12*k);float m=length(z)/r;if(m<1.){float e=S(.55,1.,m)*S(1.,.9,m);c=mix(c,c*1.12+vec3(.20,.09,.05)*e+vec3(.7,.5,.4)*S(.35,.05,length(z/r-vec2(-.35,-.45))),S(1.,.85,m)*(1.-wax));}}
 return c;}
vec3 dust(vec2 u){vec3 c=drift(u,curl(u*5.+T*.02)*.011,.17);float f=spark(u,2.4),t=.5+.5*sin(T*(2.+3.*h1(floor(u*170.)))+h1(floor(u*170.)+7.)*6.28);c+=c*f*3.2*t;return c*(1.+.10*sin(T*.8+u.x*6.+u.y*4.));}
// a street lamp swings past; wet paint shines, and a bead runs down each drip
vec3 graffiti(vec2 u){vec3 c=P(u);float a=T*.45,wet=S(.10,.30,c.b-c.r);vec2 l=vec2(cos(a),sin(a)*.7);c*=1.+clamp(.9*relief(u,l,.0015),-.14,.16);
 float v=u.x*.8+u.y*.5-.65,b=exp(-pow((v-.6*sin(a))/.13,2.));c*=.93+.17*b;c+=wet*b*vec3(.08,.13,.16);float k=fract(T*.16+floor(u.x*22.)*.37);return c+wet*S(.725,.75,u.y)*exp(-pow((u.y-.72-.24*k)/.008,2.))*vec3(.35,.5,.6);}
// digits turn over where they stand, and light falls down the columns
vec3 binary(vec2 u){vec2 N=vec2(84.07,56.01),i=floor(u*N),m=(i+.5)/N;float d=D(m),k=floor(T*1.7+h1(i+5.)*11.),r=h1(i+k*1.37);vec2 q=u;
 if(r>.90&&abs(d)>.016){vec2 o=vec2(r>.95?1.:-1.,0.);if(D(m+o/N)*d>0.)q+=o/N;}vec3 c=textureGrad(tA,fold(q),gx,gy).rgb;
 float s=h1(vec2(i.x,3.)),y=fract(T*(.07+.10*s)+s*7.)*1.5-m.y;float tail=step(0.,y)*exp(-y*7.);return c*(.88+(d>0.?.22:1.7)*tail);}
// thick and slow: it swells, and the shine slides over it
vec3 goo(vec2 u){float m=S(.50,.30,L(Pl(u,3.4)));vec2 w=vec2(n2(u*8.+vec2(T*.22,0.)),n2(u*8.+vec2(4.,-T*.2)))-.5;vec3 c=P(u+w*.017*m);float v=(u.x+u.y*.7-.85)+.10*w.x,b=exp(-pow((v-.6*sin(T*.38))/.12,2.));return c+m*(c*b*.8+vec3(.055,.06,.07)*b*S(.45,.8,n2(u*vec2(26.,17.)+w*4.)));}
vec3 stars(vec2 u){vec3 c=P(u);vec2 i=floor(u*46.);float t=sin(T*(1.2+2.4*h1(i))+h1(i+9.)*6.28);c+=c*spark(u,3.)*2.2*t;
 float k=fract(T/9.+.4),n=floor(T/9.+.4);vec2 a=vec2(.15+.5*h1(vec2(n,1.)),.06+.18*h1(vec2(n,2.))),e=normalize(vec2(.86,.40)),z=u-a-e*k*3.2;float x=dot(z,e),y=dot(z,vec2(-e.y,e.x));
 return c+vec3(.8,.9,1.)*S(.0,-.004,x)*exp(x*14.)*S(.0016+PX,.0004,abs(y))*S(.30,.22,k)*S(0.,.03,k);}
// a hand of wind goes over the pile
vec3 fur(vec2 u){vec2 q=u*2.4+vec2(-T*.42,T*.13);float g=n2(q)*.7+n2(q*2.3+3.)*.3-.5;vec2 f=vec2(n2(u*34.+T*.7),n2(u*34.-T*.6+8.))-.5;return P(u+vec2(.8,.55)*.020*g+f*.0024)*(1.+.62*g);}
vec3 laser(vec2 u){float d=D(u),an=atan(u.x-.49,.52-u.y)/6.2832,e=exp(-pow(d/.006,2.));vec3 c=mix(P(u),drift(u,curl(u*3.4+2.)*.020,.14),S(-.02,-.07,d));
 float p=pow(.5+.5*cos(6.2832*(an*2.-T*.32)),10.),t=h1(floor(u*260.)+floor(T*9.));c*=1.+e*p*.7+S(-.015,-.09,d)*(.38*S(.20,.36,length(u-vec2(.49,.52)))*sin(an*44.+T*1.1)*sin(an*19.-T*.7)+.10*sin(T*9.)*sin(T*5.3));return c+c*spark(u,2.4)*3.*S(.0,.006,d)*(t-.3);}
// the film is drawn in and lets go again, and light runs along its creases
vec3 vacuum(vec2 u){float d=D(u),a=T*.5;vec2 o=(u-.5)/max(length(u-.5),.05);vec3 c=P(u-o*.0035*sin(T*1.1)*S(.0,-.05,d));float f=max(L(c)-L(Pl(u,5.)),0.),an=atan(o.y,o.x);return c+c*f*(1.1*sin(an*3.+T*.9)-.15)+vec3(.05)*exp(-pow((u.x*.8+u.y*.5-.65-.7*sin(a))/.12,2.));}

// The shape of a tile's face. uH: height, width of the slope, where it starts outside the outline, kind (0 filled like a cushion, 1 a cut edge, 2 a hill).
float shape(vec2 u,float d){if(KIND<.5)return sqrt(max(texture(tD,clamp((u-.4998)*U/256.+.5,.004,.996)).g,0.));
 float t=clamp((d+uH.z)/uH.y,0.,1.);if(KIND<1.5)return sqrt(max(1.-(1.-t)*(1.-t),0.));return t*t*(3.-2.*t);}
// what lies z below the surface is seen shifted by the angle you look from
vec2 deep(vec2 u,float z){return u-VT.xy/max(VT.z,.38)*z*uZ*vec2(1,-1);}
vec3 B(vec2 u){return texture(tB,fold(u)).rgb;}
float A(vec2 u,float s){return S(-s,s,D(u));}
// letter printed on the front of the glass, the garden far behind it
vec3 frosted3(vec2 u){vec2 w=(vec2(fbm(u*1.6+vec2(T*.09,3.)),fbm(u*1.6+vec2(8.,-T*.08)))-.5)*.5;
 vec3 b=texture(tG,fold(.5+(deep(u,.16)-.5)*.8+w)).rgb;b=mix(vec3(L(b)),b,1.25);vec3 a=texture(tG,fold(u)).rgb;float in_=A(u,.0012),sh=A(deep(u,.022)+vec2(-.004,-.008),.012);
 return mix(b*(1.-.16*sh),b*.34+(P(u)-a)+a*.66,in_)+(h1(gl_FragCoord.xy)-.5)*.012;}
vec3 leaf3(vec2 u){float d=D(u),in_=S(-.0075,-.0055,d);vec2 q=deep(u,.13)+vec2(.012*sin(T*.4),.003*sin(T*.7));vec3 st=B(.5+(q-.5)*.86);
 float car=exp(-pow((q.x-fract(T*.11)*2.6+.8)/.16,2.))*S(.5,.95,q.y);st+=car*vec3(.16,.15,.11);st*=1.-.45*A(deep(u,.03)+vec2(-.006,-.010),.014);
 vec3 c=leaf(u);return mix(st,c,in_);}
vec3 clouds3(vec2 u){vec3 c=vec3(0);float a=0.;vec2 q=deep(u,.05);vec3 s=B(deep(u,.12)),x=clouds(q);float k=S(.015,.11,length(x-B(q)));return mix(s,x+(s-B(q))*(1.-k),k);}
// clear block on a white table: the table is seen bent through it, its cut edges catch the light
vec3 prism3(vec2 u){float d=D(u);vec2 g=G(u);float in_=S(-.0012,.0012,d),ed=S(.017,.004,d)*in_,z=.038;
 vec2 sh=vec2(-.030,-.040);float s0=A(u+sh,.012),s1=A(u+sh*.5,.007),co=exp(-pow((D(u+sh)-.012)/.006,2.));
 vec3 t=B(u);vec2 w=vec2(.8,.6)*(.012*sin(T*.5));vec3 r=vec3(exp(-pow((D(u+sh+w)+.004)/.006,2.)),exp(-pow((D(u+sh+w)+.010)/.006,2.)),exp(-pow((D(u+sh+w)+.017)/.007,2.)));
 vec3 table=t*(1.-.30*max(s0,s1)*(1.-in_))+co*.22*(1.-in_)+(r-.33*(r.r+r.g+r.b))*.20*S(.1,.9,dot(G(u+sh),normalize(vec2(-.6,-.8))))*(1.-in_);
 vec2 b=deep(u,z*.62)-g*ed*.035;float gh=A(b+sh,.010),wall=exp(-pow(D(b)/.0045,2.));
 vec3 gl=B(b)*(.93-.10*gh)*vec3(.985,1.,.995);gl*=1.-.42*wall;gl+=ed*(.30*dot(g,normalize(vec2(.7,.8)))-.08);gl=mix(gl,gl*.62,exp(-pow((d-.0015)/.0022,2.)));
 vec3 sp=.5+.5*cos(6.2832*(dot(g,VT.xy)*1.2+d*26.+vec3(0.,.33,.67)+T*.06));gl+=(sp-.5)*ed*.13;return mix(table,gl,in_);}
// fog sits on the glass with the letter wiped out of it; the room is far behind and slides as you move
vec3 mirror3(vec2 u){float d=D(u),in_=S(.004,.013,d);vec3 c=mirror(u);vec2 q=deep(u,.17)+vec2(.006*sin(T*.45),.002*sin(T*.31+1.));vec3 r=B(q);
 r*=.86+.10*sin(T*1.7)*S(.5,.9,r.r);float rim=exp(-pow((d-.007)/.004,2.));vec3 w=P(u);float bead=S(.05,.16,abs(L(w)-L(Pl(u,2.6))));
 return mix(c,mix(r*(1.-.25*rim),c,max(bead*.8,rim*.5)),in_);}
// under each rib lie two pictures; the angle picks one
vec3 lenticular3(vec2 u){float x=fract(u.x*50.875-.67)-.5,a=VT.x/max(VT.z,.3)+.10*sin(T*.7)+.05*(u.x-.5);float k=S(.10,.34,abs(fract(a*.72+.87)-.5)*1.+x*.05);
 vec3 c=lenticular(u),b=B(u);float glow_=exp(-pow((u.y-.5-.42*sin(T*.24))/.17,2.));b*=.93+.20*glow_;return mix(c,b,k);}
vec3 moire3(vec2 u){vec3 c=P(u);float in_=S(-PX*.6,PX*.6,D(u)),q=(u.y*2048.-52.)/13.67,w=30.*u.x+3.2*sin(u.x*8.+u.y*5.+T*.22)+T*.42+(deep(u,.03).y-u.y)*150.+(deep(u,.03).x-u.x)*30.;
 float px=PX*150.,o=abs(fract(w+.5)-.5),mean=.32+.5-clamp(.41-o,0.,.32),e=max(px,.04);float a=S(.16+e*.5,.16-e*.5,abs(fract(q+.5)-.5)),b=S(.25+e*.5,.25-e*.5,abs(fract(q+w+.5)-.5));
 float k=mix(max(a,b),mean,S(.35,.8,px));return mix(c*(1.-.22*A(u+vec2(-.007,-.012),.010)),mix(vec3(.90),vec3(.085,.085,.08),k),in_);}
// discs lie in wells: the wall of the well shows on the far side
vec3 flipdots3(vec2 u){vec2 k=u*28.,l=fract(k)-.5,m=(floor(k)+.5)/28.;vec2 s=deep(u,.011)-u;float r=length(l),d=D(m);
 vec2 q=u+s;q=clamp(q,(floor(k)+.02)/28.,(floor(k)+.98)/28.);vec3 c=flipdots(q);vec2 lq=fract(q*28.)-.5;float aa=PX*28.,in_=S(.45+aa,.45-aa,r),disc=S(.40+aa,.38-aa,length(lq));
 float yes=step(.012,d);vec3 f=mix(vec3(.012),c,disc);f*=.80+.34*dot(lq,vec2(-.5,-.8))+.0;f+=yes*disc*.16*S(.10,.0,abs(length(lq)-.33))*dot(normalize(lq+1e-4),vec2(-.6,-.8));return mix(Pg(u),f,in_);}
vec3 tv3(vec2 u){vec2 q=(u-.5)*2.;float edge=S(.97,.60,max(abs(q.x),abs(q.y)));return tv(mix(u,deep(u,.055*(1.-.5*dot(q,q))),edge));}
vec3 face(vec2 u){/*FACE*/}
// The room the gloss reflects: a big softbox up left, a strip light on the right, a pale floor.
float room(vec3 r){float a=atan(r.x,r.z),y=r.y;
 float box=smoothstep(-.16,.20,y-.16-a*.30)*smoothstep(.16,-.16,y-.62-a*.30)*smoothstep(1.5,.9,abs(a+.35));
 float strip=smoothstep(.07,.04,abs(a-1.05+y*.35))*smoothstep(-.5,-.3,y)*smoothstep(.9,.7,y);
 return box*.8+strip*1.1+.10*smoothstep(-.2,-.9,y)+.12*smoothstep(.5,1.,y);}
void main(){
 gx=dFdx(vQ)*uZ;gy=dFdy(vQ)*uZ;PX=min(length(gx),length(gy))*.5+max(length(gx),length(gy))*.5;TI=normalize(vN).x*.5;
 vec3 n=normalize(vN),v=normalize(-vP);float side=step(.5,vRim);
 if(side<.5){vec2 q=vQ*2.;vec3 t=normalize(vec3(n.z,0.,-n.x));float bx=q.x;n=normalize(n+t*bx*.05+vec3(0,-1,0)*q.y*.05);} // a barely domed face, so the light slides
 float fr=pow(1.-max(dot(n,v),0.),4.),g=room(reflect(-v,n)),lam=.5+.55*max(dot(n,normalize(vec3(-.25,.8,.6))),0.);vec3 c;const int k=EDGE;
 if(side>.5){g=mix(g,.22,clamp(length(fwidth(n))*1.6,0.,1.));
  vec3 pic=Pl(.5+vQ*uZ*.97,5.4),avg=Pl(.5+vQ*uZ*.9,8.2);float along=abs(vN.y)>.7?vL.x:vL.y,z=vL.z/.046;
  float fine=clamp(1.-fwidth(along)*110.,0.,1.);
  if(k==0){float s=mix(.5,sin(z*64.+n2(vec2(along*9.,z*2.))*3.)*.5+.5,clamp(1.6-fwidth(z)*22.,0.,1.));c=mix(avg,vec3(L(avg)),.3)*1.04*lam*(.80+.20*s)*(.93+.14*n2(vec2(along*160.,z*5.)));} // a stack of sheets
  else if(k==1){float d=smoothstep(.5,.0,abs(z));c=mix(vec3(.63,.72,.69),vec3(.20,.31,.28),d*.85)*(.75+.5*n2(vec2(along*5.,z)))*mix(1.,L(avg)+.45,.6)*(.6+.5*lam)+g*(.55+.4*fr);} // green glass edge
  else if(k==2){float seam=smoothstep(.05,.02,abs(z+.12));c=vec3(.085,.088,.095)*lam*(.92+.16*h1(floor(vQ*900.)))*(1.-.6*seam)+g*.16;} // moulded casing with a seam
  else if(k==3){vec2 w=vec2(along*150.,z*9.);float t=.5+.5*sin(w.x*3.14)*sin(w.y*3.14),st=smoothstep(.34,.5,abs(fract(along*22.)-.5))*smoothstep(.16,.06,abs(z-.0));c=avg*lam*mix(1.,.55+.8*t,fine*.8);c=mix(c,vec3(.72,.70,.64)*lam,st*.8);}  // hem with a running stitch
  else if(k==4){float t=fbm(vec2(along*46.,z*2.4+vN.x*3.)),q=n2(vec2(along*170.,z*9.));c=pic*lam*(.50+.72*t+.34*(q-.5)*fine);c+=smoothstep(.80,.95,q)*fine*L(avg)*.35;} // broken mineral edge
  else if(k==5){float t=n2(vec2(along*210.+z*3.,z*7.+n2(vec2(along*30.,2.))*2.)),q=n2(vec2(along*70.,z*5.));c=avg*lam*(.72+.30*t+.24*q);} // pile, end on
  else if(k==6){c=mix(avg,vec3(L(avg)),.15)*lam*1.05+g*(.38+.3*fr);} // glaze runs over the edge
  else if(k==7){float d=abs(z)*2.;c=pic*(.62+.55*d)*(.7+.4*lam)+vec3(.10)+g*(.42+.4*fr);} // clear acrylic carries the sky through
  else if(k==9){float s=n2(vec2(along*4.,z*26.));c=mix(vec3(L(avg)),avg,.5)*lam*(.75+.35*s)+g*.55;} // sheet metal, brushed
  else{float back=smoothstep(-.12,-.2,z);c=mix(vec3(.62,.68,.67)*(.65+.5*smoothstep(.5,0.,abs(z-.15)))+g*.8,vec3(.12,.11,.10)*lam,back);} // mirror: glass, then its dark backing
 }
 else{vec2 u=.5+vQ*uZ;vec3 X=uR[0],Y=uR[1],Z=uR[2],L0=normalize(vec3(-.52,.62,.62)),lt=vec3(dot(L0,X),dot(L0,Y),dot(L0,Z));VT=vec3(dot(v,X),dot(v,Y),dot(v,Z));
  c=face(u);float d=D(u);vec2 gd=G(u);float in_=0.,ao=0.,sh=0.;vec3 nt=vec3(0,0,1);
  if(HIGH&&d>-.16){float e=.0016,s=shape(u,d);vec2 q;if(KIND>.5){float t=clamp((d+uH.z)/uH.y,0.,1.),k=KIND<1.5?(1.-t)/max(s,.05):6.*t*(1.-t);q=gd*k/uH.y*step(.0001,t)*step(t,.9999)*uH.x*uZ;}else q=vec2(shape(u+vec2(e,0),D(u+vec2(e,0)))-shape(u-vec2(e,0),D(u-vec2(e,0))),shape(u+vec2(0,e),D(u+vec2(0,e)))-shape(u-vec2(0,e),D(u-vec2(0,e))))/(2.*e)*uH.x*uZ;
   float l=length(q);q*=min(1.,2.6/max(l,1e-4));nt.xy-=q*vec2(1,-1);
   in_=S(-.0015,.0025,d+(KIND<.5?0.:uH.z));if(uH.x>0.)ao=exp(min(d+uH.z*.5,0.)/(uH.x*.45+.002))*(1.-in_)*min(uH.x*9.,.34)*(uM==23||uM==16?.35:1.);
   if(lt.z>.08&&uN.w>0.){float z0=uH.x*s;vec2 st=lt.xy/lt.z*uZ*vec2(1,-1);for(int i=1;i<=5;i++){float z=abs(uH.x)*float(i)/5.;vec2 q=u+st*z;sh=max(sh,S(.0,.35*abs(uH.x)+.002,uH.x*shape(q,D(q))-z0-z+.0004));}sh*=S(.08,.3,lt.z)*uN.w;}}
  if(ROUGH){float e=.0018;vec2 q=vec2(relief(u,vec2(1,0),e),relief(u,vec2(0,1),e));nt.xy-=clamp(q*uN.x,-.8,.8)*vec2(1,-1);}
  if(uM==18){float x=fract(u.x*50.875-.67)-.5;nt.x+=x*1.5*clamp(1.4-PX*50.875*2.2,0.,1.);}
  if(uM==3){nt.xy+=vQ*.55;}
  nt=normalize(nt);vec3 N=X*nt.x+Y*nt.y+Z*nt.z;float df=max(dot(nt,lt),0.)-max(lt.z,0.);
  c*=(1.+uN.z*df)*(1.-ao)*(1.-sh);
  if(uE.y>0.||uN.y>0.){float gl=mix(uE.y,max(uE.y,uN.y),in_),f2=pow(1.-max(dot(N,v),0.),4.),g2=mix(room(reflect(-v,N)),.22,clamp(length(fwidth(nt.xy))*.8,0.,1.));
   vec3 hv=normalize(L0+v);float hot=pow(max(dot(N,hv),0.),220.)*uN.y*in_;c=c*(1.-.25*f2*gl)+gl*g2*(.055+.42*f2+.10*in_*uN.y)+hot*.9;}
  float lit=.84+.16*clamp(mix(n.z,N.z,.75)*1.3,0.,1.);c*=lit;if(k==3||k==5)c+=L(c)*pow(1.-max(dot(n,v),0.),2.)*.22;
  if(k==1||k==8||k==7){vec2 q=abs(vQ)-(.5-uK);float d=length(max(q,0.))+min(max(q.x,q.y),0.)-uK;c+=uE.y*.16*smoothstep(-.012,-.005,d)*vec3(.90,1.,.97);}}
 o=vec4(c,1)*uF;}`

// A tile before its own program is ready: its picture, flat.
const plainFragment = `#version 300 es
precision highp float;centroid in vec2 vQ;centroid in vec3 vN,vP,vL;in float vRim;out vec4 o;uniform sampler2D tA;uniform float uZ;
void main(){vec3 n=normalize(vN);vec2 u=.5+vQ*uZ;float l=vRim>.5?.55+.5*max(dot(n,normalize(vec3(-.25,.8,.6))),0.):.84+.16*clamp(n.z*1.3,0.,1.);o=vec4((vRim>.5?textureLod(tA,.5+vQ*uZ*.95,5.).rgb:texture(tA,u).rgb)*l,1);}`

// tileFragment in pieces: its functions by name, and what stands between them.
const pieces: { name?: string; text: string }[] = []
{
  const source = tileFragment.replace(/\/\/[^\n]*/g, "")
  const opening = /^ *(?:vec[234]|float|void) (\w+)\([^)]*\)\{/gm
  let from = 0
  for (let found = opening.exec(source); found; found = opening.exec(source)) {
    let depth = 1
    let end = opening.lastIndex
    for (; depth; end++) depth += source[end] === "{" ? 1 : source[end] === "}" ? -1 : 0
    pieces.push({ text: source.slice(from, found.index) }, { name: found[1], text: source.slice(found.index, end) })
    from = opening.lastIndex = end
  }
  pieces.push({ text: source.slice(from) })
}

// The fragment program for one face, with only the functions it calls.
function programFor(face: string, constants: string, main?: string) {
  const own = new Map(pieces.flatMap(({ name, text }) => (name ? [[name, name === "face" ? text.replace("/*FACE*/", face) : name === "main" ? (main ?? text) : text] as const] : [])))
  const used = new Set<string>()
  const take = (name: string) => {
    used.add(name)
    for (const [word] of own.get(name)?.matchAll(/\w+/g) ?? []) if (own.has(word) && !used.has(word)) take(word)
  }
  take("main")
  return pieces.map(({ name, text }) => (!name ? text : used.has(name) ? own.get(name) : "")).join("").replace("/*CONSTANTS*/", constants)
}

export { plainFragment, programFor, tileVertex }
