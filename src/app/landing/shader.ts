// The drawing of the landing's ring, in GLSL. No library: two small programs,
// one for the tiles and one for the shadows on the ground.
//
// A tile is a thin slab with a rounded corner. Its front and back carry a
// picture of the mark in one material, set in motion by a function of its
// own; its edge is drawn as the thing the tile is made of (paper, glass,
// cloth, mineral, wool). The pictures share one layout, so one distance
// field of the letter (public/landing/letter.bin) tells every material where
// the letter ends and the ground begins.

const tileVertex = `#version 300 es
layout(location=0)in vec3 p;layout(location=1)in vec3 n;layout(location=2)in float rim;
uniform vec4 uPose;uniform vec2 uCam;uniform vec4 uLens;uniform vec4 uB;out vec2 vQ;out vec3 vN,vP,vL;out float vRim;
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float ns(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
void main(){vec3 p=p;float far=step(.2,length(p.xy));vL=p;
 p.xy-=normalize(p.xy+1e-6)*far*uB.y*(ns(p.xy*uB.z+uB.w)*1.3+ns(p.xy*uB.z*2.7+p.z*60.+uB.w)*.7);p.z*=uB.x;float a=uPose.x,s=sin(a),c=cos(a),k=uPose.y;vec3 q=p*k;
 vec3 w=vec3(q.x*c+q.z*s+uPose.z,q.y,-q.x*s+q.z*c+uPose.w);vN=vec3(n.x*c+n.z*s,n.y,-n.x*s+n.z*c);
 float d=w.z; w.y-=d*uCam.x;w.z-=uCam.y;vP=w;vRim=rim;
 vQ=vec2(p.z<0.?-p.x:p.x,-p.y);
 float z=-w.z;gl_Position=vec4(w.x*uLens.x,w.y*uLens.y+uLens.z*z,(z*30.5-30.)/29.5,z);}`

const tileFragment = `#version 300 es
precision highp float;
// One tile of the ring. Its front and back carry the living picture, its rim takes the picture's own edge colour.
out vec4 o;in vec2 vQ;in vec3 vN,vP,vL;in float vRim;uniform vec2 uE;
uniform float T,uS,uK,uZ,uOn;
uniform int uM;uniform sampler2D tA,tD,tG,tW;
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
vec2 G(vec2 u){float e=.0025;return vec2(D(u+vec2(e,0))-D(u-vec2(e,0)),D(u+vec2(0,e))-D(u-vec2(0,e)))/(2.*e);}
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

vec3 mat(int k,vec2 u){
 if(k==0)return sketch(u);
 if(k==1)return leaf(u);
 if(k==2)return riso(u);
 if(k==3)return tv(u);
 if(k==4)return emboss(u);
 if(k==5)return stitch(u);
 if(k==6)return ceramic(u);
 if(k==7)return clouds(u);
 if(k==8)return wool(u);
 if(k==9)return beam(u);
 if(k==10)return ink(u);
 if(k==11)return street(u);
 if(k==12)return frosted(u);
 return mirror(u);}

// The room the gloss reflects: a big softbox up left, a strip light on the right, a pale floor.
float room(vec3 r){float a=atan(r.x,r.z),y=r.y;
 float box=smoothstep(-.16,.20,y-.16-a*.30)*smoothstep(.16,-.16,y-.62-a*.30)*smoothstep(1.5,.9,abs(a+.35));
 float strip=smoothstep(.07,.04,abs(a-1.05+y*.35))*smoothstep(-.5,-.3,y)*smoothstep(.9,.7,y);
 return box*.8+strip*1.1+.10*smoothstep(-.2,-.9,y)+.12*smoothstep(.5,1.,y);}
void main(){
 vec3 n=normalize(vN),v=normalize(-vP);float side=step(.5,vRim);
 if(side<.5){vec2 q=vQ*2.;vec3 t=normalize(vec3(n.z,0.,-n.x));float bx=q.x;n=normalize(n+t*bx*.05+vec3(0,-1,0)*q.y*.05);} // a barely domed face, so the light slides
 float fr=pow(1.-max(dot(n,v),0.),4.),g=room(reflect(-v,n)),lam=.5+.55*max(dot(n,normalize(vec3(-.25,.8,.6))),0.);vec3 c;int k=int(uE.x+.5);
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
  else{float back=smoothstep(-.12,-.2,z);c=mix(vec3(.62,.68,.67)*(.65+.5*smoothstep(.5,0.,abs(z-.15)))+g*.8,vec3(.12,.11,.10)*lam,back);} // mirror: glass, then its dark backing
 }
 else{vec2 u=.5+vQ*uZ;c=mat(uM,u);float lit=.84+.16*clamp(abs(n.z)*1.3,0.,1.);
  if(k==3||k==5){c=c*lit*(1.-.10*fr)+L(c)*pow(1.-max(dot(n,v),0.),2.)*.22;} // cloth and wool catch light in their fuzz
  else c=c*lit*(1.-.25*fr*uE.y)+uE.y*g*(.055+.42*fr);
  if(k==1||k==8||k==7){vec2 q=abs(vQ)-(.5-uK);float d=length(max(q,0.))+min(max(q.x,q.y),0.)-uK;c+=uE.y*.16*smoothstep(-.012,-.005,d)*vec3(.90,1.,.97);}}  // polished arris on the glass
 o=vec4(mix(vec3(.86),c,uOn),1);}`

// Two quads for each tile: a tight line where it touches the ground, and a
// soft shadow that falls straight towards the viewer.
const shadowVertex = `#version 300 es
layout(location=0)in vec2 p;uniform vec4 uPose;uniform vec2 uCam;uniform vec4 uLens;uniform float uK;out vec2 q;
void main(){q=p;float a=uPose.x,s=sin(a),c=cos(a),t=p.y*.5+.5;vec2 e=vec2(c,-s),w2=uPose.zw+e*p.x*uPose.y*(uK<.5?.52:.50)+(uK<.5?vec2(0.,.62)*t:vec2(s,c)*p.y*.075);
 vec3 w=vec3(w2.x,-.5*uPose.y,w2.y);w.y-=w.z*uCam.x;w.z-=uCam.y;float z=-w.z;gl_Position=vec4(w.x*uLens.x,w.y*uLens.y+uLens.z*z,(z*30.5-30.)/29.5,z);}`

const shadowFragment = `#version 300 es
precision highp float;in vec2 q;out vec4 o;uniform float uA,uK;void main(){float t=q.y*.5+.5,b=mix(.16,.55,t),x=abs(q.x);float fall=smoothstep(1.,1.-b,x)*pow(1.-t,1.7)*smoothstep(0.,.03,t);vec2 k=vec2(max(x-.72,0.)/.28,q.y);float touch=pow(max(1.-length(k),0.),1.8);o=vec4(0,0,0,uA*(uK<.5?fall:touch*1.7));}`

export { shadowFragment, shadowVertex, tileFragment, tileVertex }
