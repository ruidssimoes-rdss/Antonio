import type { Four } from "@/app/landing/tiles"

// What the tiles come apart into. Each opened tile is taken apart the way the
// real thing would be, front to back: a mirror into steam, glass, silver and
// backing; a rug into tufts, pile, cloth and felt. A tile without a recipe is
// one solid piece and comes forward whole.
//
// In a sheet's GLSL: u is the place on the picture, us where the light through
// the sheet in front lands, d the distance to the letter's outline (positive
// inside), px the size of a screen pixel, uO how far open. It sets c, the
// colour; a, its cover; hi, light on top of it; gl, its gloss; and rim, the
// colour of its cut edge.

type Sheet = {
  thick: number
  glsl: string
  shade?: [from: number, amount: number, shape: number] // the sheet that keeps light off it; 0 a whole square, 1 with the letter cut out, -1 only the letter
  film?: boolean // too thin to have an edge
  lift?: Four // a letter that stands up on its own, as `relief` in tiles.ts
}

type Recipe = {
  gaps: number[] // between one sheet and the next
  sheets: Sheet[]
  volume?: string // the shape of what floats free: public/landing/<volume>
  own?: string // GLSL functions only this tile needs
  under?: string // one more picture, for what the letter covers: public/landing/<under>.webp
}

const petals = `// One layer of blossoms: cover, height and a soft shadow, four layers to a picture.
vec3 petal(vec2 u,float j,float l){vec2 q=clamp((u-.2)/.6,.012,.988);return textureLod(tV,(vec2(mod(j,2.),floor(j*.5))+q)*.5,l).rgb;}
float petals(vec2 u,float j,out vec3 q,out vec3 nt){
 vec2 k=vec2(VT.x,-VT.y)/max(VT.z,.2);float g=.062*uO+.0005,z=g*1.02,dz=g*1.04/18.,l=max(0.,log2((length(dFdx(u))+length(dFdy(u)))*.5*853.)),was=1.,back=0.;q=vec3(u,0.);
 for(int i=0;i<19;i++){vec3 f=petal(u+k*z,j,l);float s=z-f.g*g;if(s*was<=0.){float zh=z+dz*abs(s)/max(abs(s)+abs(was),1e-6);vec2 p=u+k*zh;float m=petal(p,j,l).r;if(m>q.z){q=vec3(p,m);back=was<0.?1.:0.;}if(m>.6)break;}was=s;z-=dz;}
 float e=.004;nt=normalize(vec3((petal(q.xy-vec2(e,0),j,1.).g-petal(q.xy+vec2(e,0),j,1.).g)*g,(petal(q.xy+vec2(0,e),j,1.).g-petal(q.xy-vec2(0,e),j,1.).g)*g,2.*e));return back;}`

const cloud = `float mist(vec3 p,float g){vec2 f=field(p.xy);float w=p.z/g-f.y,m=(f.x-w*w)/.0009;if(m<-1.3)return 0.;vec3 q=p*vec3(1.,1.,1./g)+vec3(T*.004,-T*.003,T*.006);return S(-.1,1.5,m*.9+(n3(q*38.)*.58+n3(q*84.+5.)*.28+n3(q*190.+9.)*.14-.5)*3.);}
vec4 cloud(vec2 u,vec3 l){
 vec2 k=vec2(VT.x,-VT.y)/max(VT.z,.2);float g=max(uO,.05),dz=.20/36.,z=.10-dz*h1(gl_FragCoord.xy),long_=dz*length(vec3(k,1.));vec4 o=vec4(0.);
 for(int i=0;i<36;i++){vec3 p=vec3(u+k*z,z);float m=mist(p,g);if(m>.01){float s=mist(p+l*vec3(1,-1,1)*.013,g)*.6+mist(p+l*vec3(1,-1,1)*.034,g)*.4,lit=exp(-s*1.5);vec3 c=mix(vec3(.60,.50,.57),vec3(1.05,.99,.93),lit);c=mix(c,c*vec3(1.,.86,.78),S(.40,.80,p.y));
   float a=1.-exp(-m*long_*95.);o+=vec4(c*a,a)*(1.-o.a);if(o.a>.98)break;}z-=dz;}
 return o;}`

const lights = `// Points of light at four depths, a quarter of the picture each, added up.
vec3 lights(vec2 u,float deep,float sway){vec3 s=vec3(0.);vec2 k=vec2(VT.x,-VT.y)/max(VT.z,.2);
 for(int i=0;i<4;i++){float j=float(i),z=(1.5-j)*deep*uO;vec2 p=u+k*z+sway*uO*(vec2(n2(u*4.+vec2(T*.11,j*5.)),n2(u*4.+vec2(j*7.,-T*.13)))-.5),q=clamp((p-.1)/.8,.004,.996);float t=.86+.34*sin(T*(1.1+.5*j)+h1(floor(p*60.)+j)*6.28);s+=texture(tV,(vec2(mod(j,2.),floor(j*.5))+q)*.5).rgb*t;}return s;}`

const goo = `// Goo pulled off its slab: the body, and strands that stretch, thin out and break.
float lump(vec3 p,float gap){vec2 f=stirred(p.xy,.004);float w=p.z-f.y*uO,a=f.x-w*w,t=clamp(-p.z/gap,0.,1.),b=-1.;
 const vec2 at[9]=vec2[](vec2(.262,.715),vec2(.318,.560),vec2(.395,.372),vec2(.512,.292),vec2(.628,.420),vec2(.690,.575),vec2(.735,.715),vec2(.600,.655),vec2(.430,.628));
 for(int i=0;i<9;i++){float s=float(i),e=abs(2.*t-1.05),thin=mod(s,3.)<1.5?.0085:-.006;float r=thin+(.020+.010*h1(vec2(s,4.)))*e*e*e;vec2 q=p.xy-at[i]-.012*sin(t*2.6+s*2.)*vec2(1.,.5);if(r>0.)b=max(b,p.z>0.?-1.:(r*r-dot(q,q))*step(-p.z,gap));}
 float k=.00016;return k*log(exp(min(a/k,40.))+exp(min(b/k,40.)));}
float tar(vec2 u,float gap,out vec3 q,out vec3 nt){vec2 k=vec2(VT.x,-VT.y)/max(VT.z,.2);float z=.06,dz=(.06+gap)/64.,best=-1.,zb=0.;bool hit=false;
 for(int i=0;i<64;i++){float m=lump(vec3(u+k*z,z),gap);if(m>best){best=m;zb=z;}if(m>0.){hit=true;break;}z-=dz;}
 if(hit){float a=zb,b=zb+dz;for(int i=0;i<4;i++){float h=(a+b)*.5;if(lump(vec3(u+k*h,h),gap)>0.)a=h;else b=h;}zb=a;}
 vec3 p=vec3(u+k*zb,zb);vec2 e=vec2(.0032,0.);nt=normalize(vec3(lump(p-e.xyy,gap)-lump(p+e.xyy,gap),lump(p+e.yxy,gap)-lump(p-e.yxy,gap),lump(p-e.yyx,gap)-lump(p+e.yyx,gap))+vec3(0.,0.,1e-7));q=p;
 float px=(length(dFdx(u))+length(dFdy(u)))*.5;return hit?1.:S(-px*.014,0.,best);}`

const pile = `// Hair by hair: the ray goes down through the pile until it meets one. side 1 is the letter, -1 the coat round it.
float hair(vec2 u,float tall,float side,out vec2 root,out float up,out float tone){vec2 k=vec2(VT.x,-VT.y)/max(VT.z,.3);float H=tall*(.12+.88*uO),F=205.;root=u;up=0.;tone=.5;
 vec2 g=vec2(n2(u*4.+vec2(-T*.35,0.)),n2(u*4.+vec2(3.,T*.2)))-.5,lock=vec2(n2(u*26.),n2(u*26.+9.))-.5,lay=(vec2(.34,.40)+g*.9+lock*.30)*H*1.25;
 for(int i=0;i<44;i++){float t=1.-(float(i)+h1(gl_FragCoord.xy)*.9)/44.;vec2 p=u+k*t*H-lay*t*t,c=p*F,m=floor(c);float h=h1(m),len=.35+.65*h1(m+31.),d=D((m+.5)/F)*side;
  vec2 b=abs(p-.5)-.384;float in_=length(max(b,0.))+min(max(b.x,b.y),0.)-.116;if(d>0.&&in_<0.&&t<len&&(length(fract(c)-.5-(vec2(h,h1(m+7.))-.5)*.5)<.66*(1.-.62*t/len)||t<.03)){root=(m+.5)/F;up=t;tone=h;return 1.;}}
 return 0.;}`

const haze = `// Light leaving the letter's outline for the wall, seen in the haze it crosses.
vec4 beams(vec2 u,float gap){vec2 k=vec2(VT.x,-VT.y)/max(VT.z,.2);float dz=gap/40.,z=gap*.5-dz*h1(gl_FragCoord.xy);float a=0.,core=0.;
 for(int i=0;i<40;i++){vec3 p=vec3(u+k*z,z);float d=D(p.xy),l=exp(-abs(d)*330.),w=exp(-abs(d)*40.)*.10+S(0.,.01,d)*.05,h=.25+1.5*S(.25,.85,n3(vec3(p.xy*7.+vec2(T*.10,-T*.07),p.z*9.+T*.16))*.7+n3(p*vec3(19.,19.,14.)+T*.12)*.3);a+=(l+w)*h;core+=l*h;z-=dz;}
 return vec4(vec3(1.,.09,.06),1.)*min(a*dz*34.*length(vec3(k,1.))*.62,1.)+vec4(0.,.30,.22,0.)*min(core*dz*16.,1.);}`

const spray = `// The last of the spray, still in the air.
float spray(vec2 u){vec2 k=vec2(VT.x,-VT.y)/max(VT.z,.2);float a=0.;for(int i=0;i<7;i++){float j=float(i),z=(j-1.)*.026*uO;vec2 p=u+k*z,n=vec2(30.+7.*j),q=p*n+j*3.7+vec2(0.,T*.05*(1.+j*.3)),m=floor(q),c=(m+.5-j*3.7-vec2(0.,T*.05*(1.+j*.3)))/n;float h=h1(m+j*17.),r=.07+.20*h1(m+5.)*h1(m+8.);vec2 o=(vec2(h1(m+1.),h1(m+2.))-.5)*.55;float aa=fwidth(q.x)+.02;a=max(a,step(h,.62*S(-.085,.004,D(c)))*S(r+aa,r-aa,length(fract(q)-.5-o)));}return a;}
float paint(vec2 u){vec3 c=P(u);return S(.03,.24,c.b-c.r);}`

const recipes: Record<string, Recipe> = {
  // steam, glass, silver and its backing
  mirror: {
    under: "mirror-room",
    gaps: [0.15, 0.15, 0.22],
    sheets: [
      {
        thick: 0.002, film: true,
        glsl: `vec3 w=P(u),s=Pl(u,4.2);float dt=L(w)-L(s),hole=S(.001,.009,d),wet=clamp(-dt*7.,0.,1.);c=mix(w,vec3(L(w))*vec3(.55,.55,.56)+vec3(.50,.505,.51),.78*uO);a=mix(1.,.84-.70*wet-.10*S(.4,.2,L(s)),uO)*(1.-hole);
    a*=mix(1.,S(-.001,-.022,R0),uO);float bead=S(.035,.12,abs(dt))*hole*S(.05,.004,d);a=max(a,bead*.7);c+=bead*.25;hi=vec3(.05)*S(.012,.0,abs(d-.002));`,
      },
      {
        thick: 0.014, shade: [0, 0.08, 1],
        glsl: `c=vec3(.72,.88,.82);a=.13;gl=1.;rim=vec4(vec3(.47,.66,.60)*(.8+.35*S(.5,.1,abs(z))),.85);`,
      },
      {
        thick: 0.003, shade: [0, 0.22, 1],
        glsl: `vec2 q=u+VT.xy*vec2(1,-1)*.10*uO;c=texture(tB,fold(.5+(q-.5)*.92)).rgb;c=mix(c,vec3(L(c))*vec3(.96,1.,1.05),.30*uO);float sw=S(.55,.0,abs(vQ.x*.9+vQ.y*.35+.62-1.1*(VT.x+.2)))+.5*S(.16,.0,abs(vQ.x*.9+vQ.y*.35+.06-1.1*(VT.x+.2)));c+=vec3(.78,.86,.95)*sw*.24*uO;hi=vec3(.80,.90,1.)*S(-.05,.0,R0)*.12*uO;gl=1.1;rim=vec4(.86,.88,.91,1.);`,
      },
      {
        thick: 0.007, shade: [2, 0.45, 0],
        glsl: `float g=fbm(u*150.),h=n2(u*vec2(9.,60.));c=vec3(.215,.218,.228)*(.86+.22*g+.10*h);rim=vec4(.34,.345,.36,1.);`,
      },
    ],
  },
  // scratch-off foil, varnish, ink, card
  scratch: {
    gaps: [0.075, 0.13, 0.23],
    sheets: [
      {
        thick: 0.0028,
        glsl: `vec3 w=P(u);float q=max(max(w.r-w.b,Pl(u,2.2).r-Pl(u,2.2).b-.10),0.),red=S(.035,.15,q)*S(-.05,-.02,d);red=max(red,S(.004,.012,d)*S(.62,.5,L(w))*S(.02,.08,q));c=mix(w,vec3(L(w))*vec3(.98,.99,1.02),S(.0,.05,q));a=1.-red;c*=1.+.22*exp(-pow((u.x*.8+u.y*.55-.68-.5*sin(T*.42))/.2,2.))*a;gl=.12;rim=vec4(.74,.75,.77,1.);`,
      },
      {
        thick: 0.004,
        glsl: `c=vec3(.93,.95,.97);a=.10;gl=1.;hi=vec3(.95,.98,1.)*(S(.016,.012,abs(vQ.x*.8+vQ.y*.5+.30))*.30+S(.055,.050,abs(vQ.x*.8+vQ.y*.5+.21))*.16)*uO;rim=vec4(.90,.93,.96,.75);`,
      },
      {
        thick: 0.0028, shade: [0, 0.27, 1],
        glsl: `float g=fbm(u*120.);c=vec3(.955,.355,.245)*(.95+.09*g);gl=.10;rim=vec4(.80,.26,.17,1.);`,
      },
      {
        thick: 0.013, shade: [2, 0.46, 0],
        glsl: `float g=fbm(u*vec2(160.,190.)),f=S(.86,.98,n2(u*mat2(.8,.6,-.6,.8)*vec2(60.,300.)));c=vec3(.925,.905,.87)*(.965+.06*g)-f*.035;rim=vec4(vec3(.80,.775,.725)*(.86+.2*n2(vec2(al*140.,z*9.))),1.);`,
      },
    ],
  },
  // paint that clears with warmth, over its base
  heat: {
    gaps: [0.24],
    sheets: [
      {
        thick: 0.004,
        glsl: `float g=fbm(u*170.);c=mix(vec3(.060,.060,.066)*(.9+.2*g),vec3(.93,.50,.64),S(-.030,.006,d)*.92);a=1.-S(-.010,.016,d);gl=.16;rim=vec4(.13,.13,.14,1.);`,
      },
      {
        thick: 0.016, shade: [0, 0.16, 1],
        glsl: `float g=fbm(u*130.);c=vec3(.985,.885,.905)*(.965+.06*g);gl=.10;rim=vec4(vec3(.70,.71,.73)*(.8+.3*n2(vec2(al*4.,z*30.))),1.);`,
      },
    ],
  },
  // film, a pane, the light box
  xray: {
    gaps: [0.12, 0.2],
    sheets: [
      {
        thick: 0.002, film: true,
        glsl: `vec3 w=P(u);float l=L(w);c=vec3(.018,.050,.095)+.10*w*(1.-l);a=1.-.95*S(.05,.95,l);gl=.35;`,
      },
      {
        thick: 0.006, shade: [0, 0.1, 0],
        glsl: `c=vec3(.52,.72,.90);a=.24;gl=1.;rim=vec4(vec3(.42,.62,.82)*(.8+.35*S(.5,.1,abs(z))),.85);`,
      },
      {
        thick: 0.024,
        glsl: `float v=S(.9,.2,length(vQ));c=vec3(.86,.93,.985)*(.93+.10*v);c+=.02*sin(vQ.y*40.);rim=vec4(vec3(.60,.62,.65)*(.85+.25*S(.4,.1,abs(z))),1.);`,
      },
    ],
  },
  // lid, culture, agar, dish
  petri: {
    under: "petri-c",
    gaps: [0.13, 0.1, 0.14],
    sheets: [
      {
        thick: 0.01,
        glsl: `c=vec3(.93,.96,.97);a=.10;gl=1.;rim=vec4(vec3(.80,.86,.88)*(.8+.35*S(.5,.1,abs(z))),.85);`,
      },
      {
        thick: 0.002, film: true, lift: [0.024, 0.04, 0.03, 2],
        glsl: `vec3 w=P(u),b=texture(tB,u).rgb;float df=length(w-b);a=max(S(-.014,.004,d),S(.07,.20,df)*S(-.085,-.035,d)*S(.0,.03,length(u-vec2(.5,.52))-.085));c=w*1.02;`,
      },
      {
        thick: 0.016, shade: [1, 0.26, -1],
        glsl: `c=texture(tB,u).rgb*vec3(1.,.985,.94);a=.93;gl=.55;rim=vec4(.86,.74,.48,.92);`,
      },
      {
        thick: 0.01, shade: [2, 0.16, 0],
        glsl: `c=vec3(.93,.96,.97);a=.16;gl=1.;rim=vec4(vec3(.78,.85,.87)*(.8+.35*S(.5,.1,abs(z))),.85);`,
      },
    ],
  },
  // the letter in tufts, the pile round it, backing cloth, felt
  wool: {
    gaps: [0.2, 0.14, 0.16],
    sheets: [
      {
        thick: 0.002, film: true, lift: [0.032, 0.026, 0.004, 1],
        glsl: `float f=n2(u*260.)-.5;c=P(u);a=S(-.006,.003,d+f*.008);`,
      },
      {
        thick: 0.014, shade: [0, 0.24, -1],
        glsl: `float f=n2(u*240.)-.5;vec3 w=P(u);c=mix(w,vec3(.80,.74,.63)*(L(w)+.35),S(-.05,-.012,d)*.5);a=1.-S(-.012,-.004,d+f*.008);rim=vec4(vec3(.80,.74,.62)*(.75+.45*n2(vec2(al*130.,z*5.))),1.);`,
      },
      {
        thick: 0.004, shade: [1, 0.4, 1],
        glsl: `vec2 q=u*74.;vec2 l=fract(q)-.5;float o=mod(floor(q.x)+floor(q.y),2.),t=mix(cos(l.x*3.1)*(.72+.28*cos(l.y*3.1)),cos(l.y*3.1)*(.72+.28*cos(l.x*3.1)),o);t=mix(t,.6,S(.012,.024,px*1.6));c=vec3(.70,.62,.49)*(.52+.62*t)*(.9+.2*n2(u*vec2(40.,6.)));rim=vec4(.60,.53,.42,1.);`,
      },
      {
        thick: 0.012, shade: [2, 0.44, 0],
        glsl: `float g=fbm(u*95.),f=n2(u*mat2(.8,.6,-.6,.8)*vec2(160.,30.));c=vec3(.52,.53,.53)*(.80+.22*g+.16*f);rim=vec4(vec3(.50,.51,.51)*(.75+.4*n2(vec2(al*110.,z*6.))),1.);`,
      },
    ],
  },
  // a cut glass letter on plaster, and the colours it throws
  prism: {
    gaps: [0.17],
    sheets: [
      {
        thick: 0.003, film: true, lift: [0.06, 0.005, 0.0012, 1],
        glsl: `vec3 w=P(u);float l=L(w),e=S(.018,.003,d),in_=S(-.0015,.0015,d);vec2 g=G(u);c=mix(vec3(.58,.655,.65),w*.80,.62);c*=1.-.50*exp(-pow((d-.004)/.0035,2.));a=in_*clamp(.34+(.92-l)*2.0+.45*e,0.,1.);
    vec3 sp=.5+.5*cos(6.2832*(dot(g,VT.xy)*1.2+d*26.+vec3(0.,.33,.67)));hi=in_*(e*(.32*max(dot(g,vec2(.65,.75)),0.)+(sp-.4)*.20)+S(.90,1.,l)*.45);gl=.9*in_;`,
      },
      {
        thick: 0.014, shade: [0, 0.42, -1],
        glsl: `c=texture(tB,u).rgb*1.01;float dd=D(us);vec3 r=vec3(exp(-pow((dd+.004)/.008,2.)),exp(-pow((dd+.014)/.008,2.)),exp(-pow((dd+.025)/.009,2.)));c+=(r-.33*(r.r+r.g+r.b))*.34*S(-.1,.9,dot(G(us),vec2(-.6,-.8)))*uO;c+=.16*exp(-pow((dd-.020)/.007,2.))*uO;rim=vec4(vec3(.83,.83,.82)*(.93+.1*n2(vec2(al*90.,z*7.))),1.);`,
      },
    ],
  },
  // glass, leaf, and the painted line behind it
  "gold-leaf": {
    gaps: [0.13, 0.11],
    sheets: [
      {
        thick: 0.014,
        glsl: `vec3 r=texture(tB,fold(.5+(u-.5+VT.xy*vec2(.10,-.10))*.9)).rgb;c=vec3(.66,.80,.75);a=.12;hi=r*.42*uO;gl=1.;rim=vec4(vec3(.42,.62,.56)*(.8+.35*S(.5,.1,abs(z))),.88);`,
      },
      {
        thick: 0.002, film: true,
        glsl: `vec3 w=P(u);float k=n2(u*vec2(26.,19.)),s=S(.5,.0,abs(vQ.x*.8+vQ.y*.5+.55-1.3*(VT.x+.25)));c=w*(.96+.10*k)+vec3(1.,.80,.38)*s*.26*uO;a=S(-.0072,-.0052,d);c=mix(c,vec3(.80,.60,.24),S(-.001,-.004,d));gl=.25;`,
      },
      {
        thick: 0.003, film: true,
        glsl: `a=S(-.0105,-.0085,d);c=vec3(.050,.052,.056)*(.9+.3*fbm(u*90.));gl=.9;hi=vec3(.20,.21,.22)*S(.0045,.0,abs(d+.0075))*uO;`,
      },
    ],
  },
  // a glazed letter and the tile it was cut from
  ceramic: {
    under: "ceramic-c",
    gaps: [0.25],
    sheets: [
      {
        thick: 0.003, film: true, lift: [0.036, 0, 0, 0],
        glsl: `c=P(u);a=S(-.0025,.0025,d);gl=1.3*a;`,
      },
      {
        thick: 0.03, shade: [0, 0.34, -1],
        glsl: `vec2 g=G(u);float in_=S(-.003,.003,d),w=exp(-pow((d-.004)/.007,2.));c=texture(tB,u).rgb;c*=1.-.30*in_*uO;c*=1.+w*uO*(.55*dot(g,vec2(-.5,-.75)));c+=.07*uO*exp(-pow((d+.003)/.003,2.))*max(dot(g,vec2(.5,.75)),0.);rim=vec4(vec3(.70,.645,.555)*(.86+.24*n2(vec2(al*120.,z*7.)))-.12*S(.84,.92,n2(vec2(al*70.+3.,z*4.))),1.);`,
      },
    ],
  },
  // glass, the blossoms and petals one by one, paper
  flowers: {
    under: "flowers-c",
    volume: "flowers-v.webp",
    own: petals,
    gaps: [0.15, 0.05, 0.05, 0.05, 0.1],
    sheets: [
      {
        thick: 0.01,
        glsl: `c=vec3(.86,.93,.91);a=.10;gl=1.;rim=vec4(vec3(.55,.72,.67)*(.8+.35*S(.5,.1,abs(z))),.85);`,
      },
      ...[0, 1, 2, 3].map((layer) => ({
        thick: 0.002, film: true,
        glsl: `vec3 nt,q;float back=petals(u,${layer}.,q,nt);a=S(.25,.6,q.z);c=P(q.xy);c*=1.+clamp(1.1*(dot(nt,lt)-lt.z),-.38,.32)-.16*back;c+=c*pow(1.-abs(nt.z),2.)*.35;
          ${layer ? `float sh=petal(us,${layer - 1}.,2.).b;c*=1.-.30*sh*uO;` : ""}`,
      })),
      {
        thick: 0.008,
        glsl: `c=texture(tB,u).rgb;float f=S(.88,.98,n2(u*mat2(.8,.6,-.6,.8)*vec2(40.,220.)));c-=f*.05;float sh=0.;for(int i=0;i<4;i++){float k=float(i);vec2 s=.5+(vQ+lt.xy/max(lt.z,.55)*vec2(1,-1)*(uQ.x+.05*(3.-k)))*uZ;sh=max(sh,petal(s,k,2.).b*(.75+.08*k));}c*=1.-.36*sh*uO;
          rim=vec4(vec3(.86,.83,.76)*(.86+.24*n2(vec2(al*90.,z*5.))),1.);`,
      },
    ],
  },
  // thread, cloth, and the back of the work
  stitched: {
    under: "stitched-c",
    gaps: [0.19, 0.18],
    sheets: [
      {
        thick: 0.002, film: true, lift: [0.028, 0.02, 0.002, 1],
        glsl: `c=P(u);a=S(-.004,.001,d);`,
      },
      {
        thick: 0.007, shade: [0, 0.45, -1],
        glsl: `c=texture(tB,u).rgb*1.12;float hole=S(.0035,.0015,abs(d+.001))*S(.35,.65,fract((u.x+u.y*.7)*95.));c*=1.-.7*hole*uO;rim=vec4(vec3(.17,.17,.19)*(.7+.6*n2(vec2(al*140.,z*3.))),1.);`,
      },
      {
        thick: 0.004, shade: [1, 0.36, 0],
        glsl: `float f=n2(u*mat2(.8,.6,-.6,.8)*vec2(30.,190.)),h=n2(u*mat2(.3,-.95,.95,.3)*vec2(26.,170.));c=vec3(.80,.80,.785)*(.86+.12*f+.12*h);vec2 g=G(u);float n=n2(u*46.),m=S(-.006,.004,d+(n-.5)*.018),t=abs(fract((u.x*.55+u.y)*66.+n*1.5)-.5),l=S(.46,.20,t),kn=S(.80,.90,n2(u*30.+9.))*S(-.02,.0,d);
    c=mix(c,vec3(.93,.90,.83)*(.62+.46*l),m*S(.10,.42,l+.25*n)*uO);c=mix(c,vec3(.95,.92,.86),kn*.7*uO);rim=vec4(.80,.80,.78,1.);`,
      },
    ],
  },
  // two inks and the sheet
  risograph: {
    gaps: [0.14, 0.17],
    sheets: [
      {
        thick: 0.002, film: true,
        glsl: `float m=S(-.0015,.0015,D(u+vec2(.0065,.0062))),g=S(.20,.42,n2(u*300.)+.25*n2(u*37.));c=vec3(.93,.27,.22);a=m*(.72+.22*g);`,
      },
      {
        thick: 0.002, film: true,
        glsl: `float m=S(-.0015,.0015,D(u-vec2(.0050,.0050))),g=S(.20,.42,n2(u*300.+40.)+.25*n2(u*31.));c=vec3(.21,.20,.67);a=m*(.76+.20*g);`,
      },
      {
        thick: 0.008, shade: [1, 0.22, -1],
        glsl: `float g=fbm(u*vec2(150.,170.)),f=S(.86,.98,n2(u*mat2(.8,.6,-.6,.8)*vec2(50.,260.)));c=vec3(.945,.905,.835)*(.965+.06*g)-f*.04;rim=vec4(vec3(.86,.815,.735)*(.88+.18*n2(vec2(al*140.,z*7.))),1.);`,
      },
    ],
  },
  // wing scales, the case, the veins of the wing
  butterfly: {
    gaps: [0.17, 0.18],
    sheets: [
      {
        thick: 0.002, film: true, lift: [0.012, 0.01, 0.002, 1],
        glsl: `c=P(u);float v=dot(VT.xy,vec2(.8,.6));c=mix(c,c.brg*vec3(.6,.9,1.1),S(.15,.6,v)*.25*uO);c*=1.+.55*S(.4,.0,abs(vQ.x*.7-vQ.y*.5+.3-1.2*(VT.x+.2)))*uO;a=S(-.003,.002,d);`,
      },
      {
        thick: 0.004, shade: [0, 0.3, -1],
        glsl: `c=P(u)*1.18;a=1.-S(-.006,.0,d);rim=vec4(.24,.17,.12,1.);`,
      },
      {
        thick: 0.003, shade: [1, 0.18, 1],
        glsl: `vec2 q=u-vec2(-.05,1.02);float r=length(q),t=atan(-q.y,q.x)+.05*sin(r*7.),k=t*5.2+.10*n2(u*5.),id=floor(k),v=abs(fract(k)-.5)*r/5.2,x=abs(fract(r*2.3+h1(vec2(id,3.))+.10*sin(k*6.28))-.5)/2.3,ve=max(S(.0042+px,.0014,v),S(.0030+px,.0008,x)*.75);float g=fbm(u*46.),m=n2(u*190.);c=mix(vec3(.66,.545,.39)*(.88+.22*g+.06*m),vec3(.25,.16,.10),ve);a=mix(.62,.96,ve);hi=(.5+.5*cos(6.2832*(dot(VT.xy,vec2(1.6,1.2))+g*.7+vec3(0.,.33,.67))))*.07*uO;gl=.8;rim=vec4(.40,.28,.18,.95);`,
      },
    ],
  },
  // ink in beads and drops, and the paper it soaked into
  ink: {
    under: "ink-c",
    volume: "ink-v.bin",
    gaps: [0.21],
    sheets: [
      {
        thick: 0.002, film: true,
        glsl: `vec3 q,nt;a=solid(u,.12,.0035,q,nt);vec3 N=X*nt.x+Y*nt.y+Z*nt.z;float f=pow(1.-max(dot(N,v),0.),4.),l=max(dot(nt,lt),0.);c=vec3(.016,.017,.022)+vec3(.020,.022,.030)*l;
          hi=a*(room(reflect(-v,N))*(.17+.75*f)+vec3(1.)*pow(max(dot(N,normalize(L0+v)),0.),130.)*.9+vec3(.10,.11,.14)*pow(1.-max(dot(N,v),0.),2.5));`,
      },
      {
        thick: 0.012,
        glsl: `float w=fbm(u*34.),st=S(-.006,.007,d+(w-.5)*.022),bl=S(-.030,.0,d+(w-.5)*.03);c=texture(tB,u).rgb;c*=1.-.10*bl;c=mix(c,vec3(.47,.475,.50)*(.72+.5*fbm(u*13.+3.)),st*(.62+.3*S(.45,.7,w)));
          float sh=S(-.0009,.0007,field(us).x);c*=1.-.30*sh*uO;rim=vec4(vec3(.90,.89,.86)*(.86+.2*n2(vec2(al*140.,z*8.))),1.);`,
      },
    ],
  },
  // the fluid, still glowing, and the dark plate it lights
  glow: {
    under: "glow-c",
    volume: "glow-v.bin",
    gaps: [0.22],
    sheets: [
      {
        thick: 0.002, film: true,
        glsl: `vec3 q,nt;a=solid(u,.10,.005,q,nt);vec3 N=X*nt.x+Y*nt.y+Z*nt.z;float nv=max(dot(N,v),0.),f=pow(1.-nv,3.);vec2 in_=q.xy-vec2(VT.x,-VT.y)/max(VT.z,.3)*.018*nv;vec3 w=P(in_),w2=P(in_-nt.xy*vec2(.012,-.012));
          c=max(w,w2*.8)*1.15;c=max(c,mix(vec3(.10,.62,.16),vec3(.55,.98,.20),nv)*(.45+.55*nv));c+=vec3(.20,.30,.03)*pow(nv,3.);
          hi=a*(room(reflect(-v,N))*(.05+.45*f)+vec3(.8,1.,.75)*pow(max(dot(N,normalize(L0+v)),0.),120.)*.8)+vec3(.10,.55,.14)*(1.-a)*exp(-max(-q.z,0.)/.016)*.42*uO;`,
      },
      {
        thick: 0.02,
        glsl: `float ds=D(us),g=S(-.0015,.0015,d),p=exp(min(ds,0.)*15.);c=texture(tB,u).rgb*1.1;c*=1.-.55*g;c+=vec3(.05,.50,.11)*p*(.34+.30*g)*uO+vec3(.12,.85,.22)*exp(-abs(d)*260.)*(.25+.5*p)*uO;gl=.9;rim=vec4(vec3(.05,.10,.09)+vec3(.02,.20,.05)*S(.5,.1,abs(z)),1.);`,
      },
    ],
  },
  // a cloud as deep as it is wide, and the sky behind it
  clouds: {
    volume: "clouds-v.bin",
    own: cloud,
    gaps: [0.25],
    sheets: [
      {
        thick: 0.002, film: true,
        glsl: `vec4 k=cloud(u,lt);a=k.a;c=k.rgb/max(k.a,.001);`,
      },
      {
        thick: 0.03,
        glsl: `c=texture(tB,fold(u)).rgb;c*=1.-.16*S(-.05,.03,D(us))*uO;gl=.55;vec3 e=texture(tB,fold(u)).rgb;rim=vec4(e*(.8+.4*S(.1,.5,abs(z)))+.08,1.);`,
      },
    ],
  },
  // glass, the wax afloat, and the liquid lit from below
  lava: {
    under: "lava-c",
    volume: "lava-v.bin",
    gaps: [0.17, 0.2],
    sheets: [
      {
        thick: 0.012,
        glsl: `c=vec3(.95,.82,.88);a=.08;gl=1.;rim=vec4(vec3(.72,.55,.62)*(.8+.35*S(.5,.1,abs(z))),.85);`,
      },
      {
        thick: 0.002, film: true,
        glsl: `vec3 q,nt;a=solid(u,.13,.009,q,nt);vec3 N=X*nt.x+Y*nt.y+Z*nt.z;float nv=max(dot(N,v),0.),f=pow(1.-nv,3.);vec2 in_=q.xy-vec2(VT.x,-VT.y)/max(VT.z,.3)*.022*nv;vec3 w=P(in_),o=mix(vec3(.93,.27,.03),vec3(1.,.55,.06),S(.35,.8,q.y));
          c=mix(o,w,S(.20,.36,w.g))*(.80+.32*nv);c+=vec3(.42,.20,.03)*(pow(1.-nv,2.)*.55+S(.45,.8,q.y)*.18);
          hi=a*(room(reflect(-v,N))*(.07+.5*f)+vec3(1.,.93,.82)*pow(max(dot(N,normalize(L0+v)),0.),90.)*.75)+vec3(.62,.16,.06)*(1.-a)*exp(-max(-q.z,0.)/.020)*.34*uO;`,
      },
      {
        thick: 0.04,
        glsl: `c=texture(tB,u).rgb;float n=S(-.0030,.0012,field(us).x);c*=1.-.20*n*uO;c+=vec3(.42,.13,.03)*n*.35*uO;c*=1.+.35*S(.55,1.,u.y)*uO;gl=.8;vec3 e=Pl(.5+vQ*.97,4.);rim=vec4(e*(.75+.5*S(.1,.5,abs(z)))+.05,1.);`,
      },
    ],
  },
  // stars, near and far, and the dark behind them
  stars: {
    under: "stars-c",
    volume: "stars-v.webp",
    own: lights,
    gaps: [0.24],
    sheets: [
      {
        thick: 0.002, film: true,
        glsl: `hi=lights(u,.07,0.)*1.25;a=0.;c=vec3(0.);`,
      },
      {
        thick: 0.03,
        glsl: `c=texture(tB,u).rgb*.8+texture(tB,fold(.5+(deep_(u,.10)-.5)*.8+.13)).rgb*.45*uO;c+=vec3(.05,.065,.11)*S(-.09,.05,D(us))*uO;gl=.7;rim=vec4(vec3(.045,.055,.095)*(.8+.6*S(.1,.5,abs(z))),1.);`,
      },
    ],
  },
  // dust in the air, and the velvet it lights
  dust: {
    under: "dust-c",
    volume: "dust-v.webp",
    own: lights,
    gaps: [0.22],
    sheets: [
      {
        thick: 0.002, film: true,
        glsl: `vec3 g=lights(u,.062,.030);float s=S(.55,.95,n2(u*120.+floor(T*2.)))*L(g);hi=g*1.5+vec3(1.,.85,.6)*s*.6;a=0.;c=vec3(0.);`,
      },
      {
        thick: 0.026,
        glsl: `float n=fbm(u*170.),e=exp(min(D(us),0.)*17.);c=texture(tB,u).rgb*(.85+.35*n);c+=mix(vec3(.30,.13,.40),vec3(.52,.32,.12),n2(us*6.+T*.05))*e*.42*(.7+.5*n)*uO;rim=vec4(vec3(.085,.07,.13)*(.8+.4*n2(vec2(al*160.,z*7.))),1.);`,
      },
    ],
  },
  // spray in the air, the light line, the blue coat, and bare concrete
  graffiti: {
    under: "graffiti-c",
    own: spray,
    gaps: [0.07, 0.09, 0.15],
    sheets: [
      {
        thick: 0.002, film: true,
        glsl: `a=spray(u)*uO;c=vec3(.04,.33,.72);hi=vec3(.25,.35,.4)*a*.25;`,
      },
      {
        thick: 0.002, film: true,
        glsl: `vec3 w=P(u);a=paint(u)*S(.40,.66,w.g)*S(-.002,.004,d);c=mix(vec3(.45,.86,.90),w,.7);hi=vec3(.10)*a*uO;`,
      },
      {
        thick: 0.002, film: true,
        glsl: `vec3 w=P(u);a=paint(u);vec3 b=vec3(.015,.315,.70)*(.92+.20*fbm(u*9.));float t=S(.36,.56,w.g)*S(-.002,.004,d);c=mix(w,mix(w,b,max(t,S(.50,.25,w.b-w.r))),uO);c*=1.-.14*S(.40,.66,P(us).g)*paint(us)*S(0.,.004,D(us))*uO;gl=.30;`,
      },
      {
        thick: 0.04,
        glsl: `c=texture(tB,u).rgb;float sh=0.;for(int i=0;i<5;i++){float r=float(i)*1.2566;sh+=paint(us+vec2(cos(r),sin(r))*.006)*.2;}c*=1.-.36*sh*uO;float n=fbm(vec2(al*46.,z*2.4)),q=n2(vec2(al*170.,z*9.));rim=vec4(vec3(.60,.585,.55)*(.55+.62*n+.25*(q-.5)),1.);`,
      },
    ],
  },
  // the lit digits, each at its own depth, the dim ones, and the glass they burn on
  binary: {
    own: `const vec2 GRID=vec2(84.07,56.01);
float cell(vec2 u,float j){vec2 i=floor(u*GRID);float at=h1(floor(i/vec2(2.,1.)));return step(-.0012,D(u))*step(j,at*4.)*step(at*4.,j+1.);}`,
    gaps: [0.04, 0.04, 0.04, 0.09, 0.09],
    sheets: [
      {
        thick: 0.002, film: true,
        glsl: `c=P(u);a=cell(u,0.);float g=S(.38,.70,c.r);a*=mix(1.,mix(.48,1.,g),uO);c=mix(c,mix(vec3(.10,.62,.36),vec3(.62,1.,.80),g),uO);hi=c*c*.22*g*a*uO;`,
      },
      {
        thick: 0.002, film: true,
        glsl: `c=P(u);a=cell(u,1.);float g=S(.38,.70,c.r);a*=mix(1.,mix(.48,1.,g),uO);c=mix(c,mix(vec3(.10,.62,.36),vec3(.62,1.,.80),g),uO);hi=c*c*.22*g*a*uO;`,
      },
      {
        thick: 0.002, film: true,
        glsl: `c=P(u);a=cell(u,2.);float g=S(.38,.70,c.r);a*=mix(1.,mix(.48,1.,g),uO);c=mix(c,mix(vec3(.10,.62,.36),vec3(.62,1.,.80),g),uO);hi=c*c*.22*g*a*uO;`,
      },
      {
        thick: 0.002, film: true,
        glsl: `c=P(u);a=cell(u,3.);float g=S(.38,.70,c.r);a*=mix(1.,mix(.48,1.,g),uO);c=mix(c,mix(vec3(.10,.62,.36),vec3(.62,1.,.80),g),uO);hi=c*c*.22*g*a*uO;`,
      },
      {
        thick: 0.002, film: true,
        glsl: `vec2 q=u;if(D(u)>-.055)q.y+=(u.y<.5?1.:-1.)*28./56.01;c=textureGrad(tA,q,dFdx(u),dFdy(u)).rgb;float s=h1(vec2(floor(u.x*84.07),3.)),y=fract(T*(.07+.10*s)+s*7.)*1.5-u.y;c*=1.05+1.9*step(0.,y)*exp(-y*7.);a=S(.10,.34,c.g)*step(R0,-.045);hi=c*.25*a*uO;`,
      },
      {
        thick: 0.018,
        glsl: `float e=exp(min(D(us),0.)*20.);c=vec3(.012,.026,.020)+vec3(.02,.20,.10)*e*.7*uO;c*=.9+.1*sin(u.y*1400.)*S(.004,.001,px);gl=1.;rim=vec4(vec3(.05,.10,.075)*(.7+.6*S(.5,.1,abs(z))),1.);`,
      },
    ],
  },
  // goo pulled off the slab in strings, and what it leaves behind
  goo: {
    under: "goo-c",
    volume: "goo-v.bin",
    own: goo,
    gaps: [0.2],
    sheets: [
      {
        thick: 0.002, film: true,
        glsl: `vec3 q,nt;a=tar(u,max(.2*uO,.012),q,nt);vec3 N=X*nt.x+Y*nt.y+Z*nt.z;float nv=max(dot(N,v),0.),f=pow(1.-nv,4.);c=vec3(.017,.017,.020)+vec3(.018)*max(dot(nt,lt),0.);
          hi=a*(room(reflect(-v,N))*(.24+.7*f)+vec3(1.)*pow(max(dot(N,normalize(L0+v)),0.),90.)*.85+vec3(.10,.105,.12)*pow(1.-nv,2.5));`,
      },
      {
        thick: 0.034,
        glsl: `float w=fbm(u*22.),st=S(-.0002,.0003,field(u).x+(w-.5)*.0006),sh=S(-.0016,.0012,field(us).x);c=texture(tB,u).rgb;c*=1.-.30*S(-.0030,.0002,field(u).x+(w-.5)*.001);c=mix(c,vec3(.035,.035,.04)+.05*w,st*(.72+.22*S(.35,.6,w)));c*=1.-.34*sh*uO*(1.-st);hi=vec3(.75,.78,.82)*st*S(.56,.72,n2(u*vec2(24.,15.)+4.))*.16*uO;
          float n=fbm(vec2(al*46.,z*2.4)),q=n2(vec2(al*170.,z*9.));rim=vec4(vec3(.62,.62,.605)*(.58+.6*n+.25*(q-.5)),1.);`,
      },
    ],
  },
  // the pale fur, the dark coat it was set into, and the hide
  fur: {
    under: "fur-c",
    own: pile,
    gaps: [0.16, 0.15],
    sheets: [
      {
        thick: 0.002, film: true,
        glsl: `vec2 r;float t,h;a=hair(u,.075,1.,r,t,h);vec3 w=P(r);w=mix(vec3(.93,.88,.78),w*1.12,S(.35,.6,L(w)));c=w*(.46+.60*S(0.,.7,t)+.16*(h-.5));`,
      },
      {
        thick: 0.004,
        glsl: `vec2 r;float t,h;a=hair(u,.060,-1.,r,t,h);c=texture(tB,fold(r)).rgb*(.45+1.5*t+.7*h*h)+vec3(.010,.008,.009);rim=vec4(vec3(.10,.085,.08)*(.7+.6*n2(vec2(al*230.,z*6.))),1.);`,
      },
      {
        thick: 0.012,
        glsl: `float n=fbm(u*26.),g=n2(u*210.),cr=S(.05,.0,abs(fbm(u*13.+5.)-.5));c=vec3(.66,.55,.44)*(.86+.20*n+.10*(g-.5)-.07*cr);float sh=S(.03,-.03,D(us));c*=1.-(.18+.22*sh)*uO;rim=vec4(vec3(.58,.47,.37)*(.8+.3*n2(vec2(al*120.,z*5.))),1.);`,
      },
    ],
  },
  // light on its way through the haze, and the wall it lands on
  laser: {
    own: haze,
    gaps: [0.12],
    sheets: [
      {
        thick: 0.002, film: true,
        glsl: `vec4 b=beams(u,.24*uO+.004);vec2 f=u+vec2(VT.x,-VT.y)/max(VT.z,.2)*.12*uO;float o=D(f),e=exp(-pow(o/.0022,2.)),in_=S(0.,.004,o),t=h1(floor(f*300.)+floor(T*9.));vec3 w=P(f);float k=mix(1.,S(0.,-.06,R0),uO);b*=k;e*=k;in_*=k;a=clamp(b.a+e*.9+in_*mix(1.,.30,uO),0.,1.);c=mix(b.rgb/max(b.a,.001),w,in_*mix(1.,.35,uO));c=max(c,vec3(.85,.07,.05)*step(.01,b.a));hi=vec3(1.,.62,.55)*e*.75+vec3(1.,.35,.3)*in_*S(.82,1.,t)*.5+vec3(.0,.25,.2)*b.g*.4;`,
      },
      {
        thick: 0.026,
        glsl: `float n=fbm(u*9.),g=n2(u*240.);c=vec3(.070,.062,.060)*(.75+.5*n+.18*(g-.5));float e=exp(-pow(d/.0035,2.)),in_=S(0.,.004,d);c+=vec3(.95,.07,.05)*(exp(-abs(d)*24.)*.42+in_*.30*(.6+.8*n2(u*330.)))*(.85+.2*n)*mix(.8,1.,uO)+vec3(1.,.50,.42)*e*.85;rim=vec4(vec3(.10,.085,.08)*(.8+.4*n2(vec2(al*90.,z*5.))),1.);`,
      },
    ],
  },
  // the film with its creases, the block, and the tray
  vacuum: {
    under: "vacuum-c",
    volume: "vacuum-v.bin",
    gaps: [0.16, 0.15],
    sheets: [
      {
        thick: 0.002, lift: [0.034, 0.03, 0.022, 1],
        glsl: `vec3 w=P(u),b=texture(tB,u).rgb;float in_=S(-.003,.003,d),up=max(L(w)-L(b),0.)*(1.-in_),dn=max(L(b)-L(w),0.)*(1.-in_),g=max(L(w)-L(Pl(u,3.6)),0.)*in_;a=mix(1.,.07+clamp(up*1.5,0.,.62)+clamp(dn*.5,0.,.22),uO);c=mix(w,mix(vec3(.86,.91,.92),vec3(.42,.48,.50),S(.02,.12,dn)),uO);hi=vec3(.95,.98,1.)*(up*.75+g*2.8+S(.010,.0,abs(d+.014))*.16+S(.006,.0,abs(d-.004))*.12)*uO;gl=2.2;rim=vec4(.88,.92,.93,.5);`,
      },
      {
        thick: 0.002, film: true,
        glsl: `vec3 q,nt;a=solid(u,.05,0.,q,nt);vec3 N=X*nt.x+Y*nt.y+Z*nt.z;c=vec3(.895,.875,.815)*(.60+.46*max(dot(nt,lt),0.)+.06*nt.y)*(.97+.05*n2(q.xy*260.));hi=a*vec3(.06)*pow(max(dot(N,normalize(L0+v)),0.),18.);`,
      },
      {
        thick: 0.014,
        glsl: `c=texture(tB,u).rgb;c*=1.-.32*S(-.00024,.00012,field(us).x)*uO;gl=.25;rim=vec4(vec3(.70,.755,.765)*(.85+.2*S(.1,.5,abs(z))),1.);`,
      },
    ],
  },
  // the raised letter on printed glass
  frosted: {
    gaps: [0.24],
    sheets: [
      {
        thick: 0.003, film: true, lift: [0.012, 0.004, 0.001, 1],
        glsl: `c=vec3(.945,.952,.96)*(.97+.05*fbm(u*160.));a=S(-.0012,.0012,d)*.97;`,
      },
      {
        thick: 0.018, shade: [0, 0.26, -1],
        glsl: `c=texture(tG,fold(u)).rgb;c=mix(vec3(L(c)),c,1.15)+(h1(floor(u*900.))-.5)*.035;a=.95;gl=.18;rim=vec4(vec3(.60,.72,.70)*(.85+.3*S(.5,.1,abs(z))),.95);`,
      },
    ],
  },
  // discs, their frame, the board with its coils
  flipdots: {
    gaps: [0.17, 0.17],
    sheets: [
      {
        thick: 0.003, film: true,
        glsl: `vec2 k=u*28.,l=fract(k)-.5,m=(floor(k)+.5)/28.;float r=length(l),aa=px*28.,yes=S(.35,.5,textureLod(tA,m,3.).g)*S(-.02,.0,D(m)),p=S(.02,.05,abs(abs(l.x)-.40)+max(abs(l.y)-.05,0.));c=mix(vec3(.165,.17,.18),vec3(.90,.82,.22),yes)*(.92+.30*dot(l,vec2(-.5,-.8)));a=S(.41+aa,.41-aa,r);gl=.10;`,
      },
      {
        thick: 0.016, shade: [0, 0.2, 0],
        glsl: `vec2 k=u*28.,l=fract(k)-.5;float r=length(l),aa=px*28.,w=S(.45+aa,.45-aa,r);c=vec3(.115,.117,.124)*(1.+.25*(l.x-l.y)*0.);c=mix(c,vec3(.020)+.10*S(.30,.46,r)*S(-.2,.8,dot(l,vec2(.7,.8))*2.),w);c=mix(c,vec3(.32),S(.055+aa,.055-aa,abs(abs(l.x)-.41)+abs(l.y)*.6));rim=vec4(.16,.163,.172,1.);`,
      },
      {
        thick: 0.008, shade: [1, 0.4, 0],
        glsl: `vec2 k=u*28.,l=fract(k)-.5;float r=length(l),aa=px*28.,co=S(.34+aa,.34-aa,r)*S(.14-aa,.14+aa,r),ri=mix(.75+.25*sin(r*95.),.75,S(.05,.12,aa));c=vec3(.045,.17,.125)*(.92+.16*n2(u*90.));c=mix(c,vec3(.55,.42,.15),S(.03+aa,.03-aa,abs(l.y-.46))*.7);c=mix(c,vec3(.80,.43,.20)*ri,co);c=mix(c,vec3(.72,.73,.75),S(.13+aa,.13-aa,r));gl=.15;rim=vec4(.12,.30,.23,1.);`,
      },
    ],
  },
  // the ridged lens and the striped print under it
  lenticular: {
    gaps: [0.24],
    sheets: [
      {
        thick: 0.01,
        glsl: `float x=fract(u.x*50.875-.67)-.5,f=clamp(1.5-px*50.875*2.,0.,1.);c=vec3(.86,.92,.95);a=.13+.30*S(.36,.5,abs(x))*f;hi=vec3(1.)*(S(.14,.0,abs(x+.20-.5*VT.x))*.34*f+.03);gl=.7;rim=vec4(.74,.84,.87,.8);`,
      },
      {
        thick: 0.004, shade: [0, 0.1, 0],
        glsl: `float w=50.875,cell=floor(u.x*w-.67),x=fract(u.x*w-.67),k=S(.5-px*w,.5+px*w,x);vec2 q=vec2((cell+.67+1.-x)/w,u.y);vec3 sun=texture(tB,fold(q)).rgb,blue=mix(vec3(.93,.60,.27),vec3(.075,.20,.58),S(-.004,.004,D(q)));c=mix(sun,blue,k);rim=vec4(.80,.62,.42,1.);`,
      },
    ],
  },
  // the rainbow film, foil, card
  hologram: {
    gaps: [0.17, 0.18],
    sheets: [
      {
        thick: 0.004,
        glsl: `float in_=S(-.0015,.0015,d);vec3 w=P(u);float ph=dot(u,vec2(3.1,1.7))+dot(VT.xy,vec2(1.5,1.1))+.35*fbm(u*7.)+.05*sin(length(u-.5)*170.);vec3 sp=.55+.45*cos(6.2832*(ph+vec3(0.,.33,.67)));c=mix(vec3(.88,.91,.95),mix(w,sp,.34)*1.05,in_);a=mix(.12,.80,in_);hi=sp*(.05+.16*in_)*uO;gl=1.;rim=vec4(.84,.88,.93,.75);`,
      },
      {
        thick: 0.003, shade: [0, 0.1, 1],
        glsl: `float b=S(.6,.0,abs(vQ.x*.9+vQ.y*.4+.5-1.2*(VT.x+.25)))+.6*S(.18,.0,abs(vQ.x*.9+vQ.y*.4-.10-1.2*(VT.x+.25)));c=vec3(.60,.62,.655)+vec3(.36,.37,.38)*b+(n2(u*vec2(3.,240.))-.5)*.035;gl=1.;rim=vec4(.84,.86,.89,1.);`,
      },
      {
        thick: 0.014, shade: [1, 0.38, 0],
        glsl: `c=vec3(.80,.808,.825)*(.96+.07*fbm(u*150.));rim=vec4(vec3(.74,.745,.755)*(.9+.16*n2(vec2(al*140.,z*8.))),1.);`,
      },
    ],
  },
  // glass, phosphor, shadow mask, the tube
  television: {
    gaps: [0.18, 0.15, 0.2],
    sheets: [
      {
        thick: 0.034,
        glsl: `c=vec3(.30,.36,.38);a=.20;gl=1.5;hi=vec3(.85,.92,1.)*S(.30,.0,length((vQ-vec2(-.25,-.26))*vec2(1.,1.5)))*.12*uO;rim=vec4(vec3(.38,.47,.48)*(.75+.5*S(.5,.0,abs(z))),.90);`,
      },
      {
        thick: 0.002,
        glsl: `float n=54.;vec2 q=vec2(u.x*n,u.y*n*.75);float row=floor(q.y);q.x+=.5*mod(row,2.);float s=fract(q.x)*3.,id=floor(s);vec2 l=vec2(fract(s)-.5,(fract(q.y)-.5)*1.7);float aa=px*n*2.4,dot_=S(.42+aa,.42-aa,length(l));vec3 rgb=vec3(id<.5,id>.5&&id<1.5,id>1.5);
    float lit=S(-.006,.008,d),sp=.30*exp(min(d,0.)*34.);vec3 on=rgb*vec3(1.,.95,1.)*1.55,off=mix(vec3(.13,.135,.14),rgb*.30,.45);vec3 far=mix(vec3(.10,.13,.17),vec3(.93,.97,1.),lit)+sp*vec3(.30,.40,.55)*(1.-lit),near=mix(vec3(.040),mix(off,on,lit)+rgb*sp,dot_);near=mix(near,vec3(.97,.99,1.),lit*.62);c=mix(near,far,S(.12,.55,aa));c*=.97+.03*sin(T*9.);hi=vec3(.55,.70,1.)*exp(min(d,0.)*42.)*.16*uO;rim=vec4(.12,.125,.135,1.);`,
      },
      {
        thick: 0.003, shade: [1, 0.3, 0],
        glsl: `float n=54.;vec2 q=vec2(u.x*n,u.y*n*.75);q.x+=.5*mod(floor(q.y),2.);vec2 l=(fract(q)-.5)*vec2(1.,1.33);float aa=px*n,h=S(.25+aa,.25-aa,length(l));c=vec3(.36,.37,.385)*(.9+.25*S(.7,.0,abs(vQ.x+vQ.y*.4+.2-VT.x)));c=mix(c,vec3(.10),h*.55);a=1.-h*.86;rim=vec4(.52,.53,.55,1.);`,
      },
      {
        thick: 0.03, shade: [2, 0.4, 0],
        glsl: `float r=length(vQ);c=mix(vec3(.17,.175,.185),vec3(.050,.052,.058),S(.62,.08,r));c+=vec3(1.,.55,.22)*(exp(-r*r*900.)*.9+exp(-r*r*70.)*.16);c+=.05*S(.010,.0,abs(r-.085));rim=vec4(.24,.245,.26,1.);`,
      },
    ],
  },
  // six contours of a hill, one card each
  relief: {
    gaps: [0.095, 0.095, 0.095, 0.095, 0.095],
    sheets: [0, 1, 2, 3, 4, 5].map((level) => ({
      thick: level < 5 ? 0.004 : 0.02,
      film: level < 5,
      glsl: `float lv=${5 - level}.,h=hill(u),e=.03+fwidth(h)*.7,m=${level < 5 ? "S(lv-e,lv+e,h)" : "1."};c=vec3(.945,.945,.935)*(.965+.06*fbm(u*170.));
    float s1=hill(us);c*=1.-.30*uO*S(-.25,.45,s1-lv-1.);c*=1.-.16*S(.10+e,.0,abs(h-lv-.5));${level < 5 ? `
    float w=0.,wd=1.;for(int i=1;i<=5;i++){float t=.010*float(i);float q=S(lv-e,lv+e,hill(deep_(u,t*uO)));if(q>w){w=q;wd=float(i);}}vec2 g=normalize(vec2(dFdx(h),-dFdy(h))+1e-6);
    c=mix(vec3(.70,.70,.685)*(.80+.24*dot(g,vec2(.62,-.62)))*(1.-.035*wd),c,m);a=max(m,w)*S(.004,-.001,R0);` : ""}rim=vec4(vec3(.82,.82,.80),1.);`,
    })),
  },
  // a cut screen, the beam with its dust, the wall
  light: {
    under: "light-c",
    gaps: [0.12, 0.13],
    sheets: [
      {
        thick: 0.006,
        glsl: `float g=fbm(u*130.);c=vec3(.115,.112,.110)*(.9+.24*g);c+=vec3(1.,.66,.30)*.55*exp(-abs(d)*170.)*uO;a=1.-S(-.001,.0015,d);rim=vec4(vec3(.26,.25,.24),1.);`,
      },
      {
        thick: 0.002, film: true,
        glsl: `float b=S(-.035,.045,d),m=0.;for(int i=0;i<3;i++){vec2 q=u*(26.+float(i)*17.)+vec2(T*.10,-T*.16)*(1.+float(i)*.4)+float(i)*7.,f=fract(q)-.5;float r=h1(floor(q)+float(i)*13.);m+=S(.16*r+.03,.0,length(f-(vec2(h1(floor(q)+3.),h1(floor(q)+8.))-.5)*.6))*step(.62,r);}c=vec3(1.,.80,.50);a=.20*b;hi=vec3(1.,.74,.40)*b*.10+vec3(1.,.88,.66)*m*S(-.02,.02,d)*.75;`,
      },
      {
        thick: 0.016,
        glsl: `vec3 w=texture(tB,u).rgb;float b=S(-.010,.010,d),sp=exp(min(d,0.)*20.);c=w*1.16+w*vec3(1.35,1.0,.62)*sp*.50+vec3(1.,.77,.45)*b*(.40+.75*L(w));rim=vec4(vec3(.50,.42,.33)*(.8+.3*n2(vec2(al*70.,z*5.))),1.);`,
      },
    ],
  },
  // window, picture, paper, the black back
  instant: {
    gaps: [0.13, 0.14, 0.16],
    sheets: [
      {
        thick: 0.006,
        glsl: `c=vec3(.90,.95,.97);a=.10;gl=1.;rim=vec4(vec3(.72,.80,.84)*(.8+.35*S(.5,.1,abs(z))),.85);`,
      },
      {
        thick: 0.003, shade: [0, 0.05, 0],
        glsl: `c=P(u);a=.97;gl=.45;rim=vec4(.52,.60,.68,1.);`,
      },
      {
        thick: 0.004, shade: [1, 0.34, 0],
        glsl: `c=vec3(.955,.955,.945)*(.975+.04*fbm(u*40.));rim=vec4(.90,.90,.885,1.);`,
      },
      {
        thick: 0.006, shade: [2, 0.4, 0],
        glsl: `c=vec3(.085,.087,.095)*(.9+.22*fbm(u*120.));gl=.35;rim=vec4(.20,.205,.215,1.);`,
      },
    ],
  },
  // two sheets of lines that make the letter only together
  moire: {
    gaps: [0.16],
    sheets: [
      {
        thick: 0.006,
        glsl: `float n=84.,ph=.5*S(-.0006,.0006,d),x=fract(u.y*n+ph),aa=max(px*n,.02),m=S(.25+aa,.25-aa,abs(x-.5));m=mix(m,.5,S(.35,.8,aa));c=mix(vec3(.90,.93,.94),vec3(.10,.10,.105),S(.0,.35,m));a=max(.07,m*.97);gl=.7;rim=vec4(.80,.84,.86,.8);`,
      },
      {
        thick: 0.006,
        glsl: `float n=84.,x=fract(u.y*n),aa=max(px*n,.02),m=S(.25+aa,.25-aa,abs(x-.5));m=mix(m,.5,S(.35,.8,aa));c=mix(vec3(.925,.93,.93),vec3(.10,.10,.105),m);rim=vec4(.82,.83,.84,1.);`,
      },
    ],
  },
  // glass, capsules, the circuit, the back
  epaper: {
    gaps: [0.13, 0.15, 0.18],
    sheets: [
      {
        thick: 0.006,
        glsl: `c=vec3(.86,.90,.87);a=.12;gl=1.;rim=vec4(vec3(.70,.77,.73)*(.8+.35*S(.5,.1,abs(z))),.85);`,
      },
      {
        thick: 0.006,
        glsl: `vec2 q=u*58.;vec2 i=floor(q),f=fract(q);float m=9.,id=0.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 o=vec2(x,y),p=o+.5+(vec2(h1(i+o),h1(i+o+31.))-.5)*.42-f;float r=dot(p,p);if(r<m){m=r;id=h1(i+o+77.);}}float s=S(.62,.30,sqrt(m)),fa=S(.35,.9,px*58.),dk=S(-.004,.004,d);s=mix(s,.8,fa);c=mix(vec3(.80,.815,.785),vec3(.40,.415,.405),dk*(.80+.25*(id-.5)))*(.90+.12*s)+(id-.5)*.045*(1.-fa);gl=.12;rim=vec4(.72,.735,.70,1.);`,
      },
      {
        thick: 0.004, shade: [1, 0.36, 0],
        glsl: `vec2 q=fract(u*40.),e=min(q,1.-q);float aa=px*40.,g=S(.055+aa,.055-aa,min(e.x,e.y)),t=S(.15+aa,.15-aa,max(abs(q.x-.20),abs(q.y-.20)));c=vec3(.115,.15,.15);c=mix(c,vec3(.66,.52,.27),g*.85);c=mix(c,vec3(.40,.44,.43),t*.8);gl=.35;rim=vec4(.36,.40,.39,1.);`,
      },
      {
        thick: 0.01, shade: [2, 0.4, 0],
        glsl: `c=vec3(.40,.41,.405)*(.93+.12*fbm(u*140.));rim=vec4(.44,.45,.445,1.);`,
      },
    ],
  },
}

// The program for one opened tile: its sheets' own code, chosen by uL, and the
// shade, gloss and relief they share. It takes the place of main in
// tileFragment, so a sheet can use every function there.
const sheetMain = ({ sheets, own = "" }: Recipe) => `vec2 deep_(vec2 u,float z){return u-VT.xy/max(VT.z,.38)*z*uZ*vec2(1,-1);}
float hill(vec2 u){float d=D(u),t=S(-.108,.010,d),n=fbm(u*2.7+4.);return 5.75*t*(.93+.07*n)+(1.-t)*min(1.7*max(n-.34,0.)*S(.03,.16,-d),.86);}
// What floats free of its sheet. A solid is a field over the picture: half its
// thickness squared, below 0 outside it, and the height of its middle. A ray
// is followed through it; q is where it lands, nt the way the surface faces.
uniform highp sampler2D tV;
vec2 field(vec2 u){vec2 f=texture(tV,(u-.2)/.6).rg;f.x-=.05*length(max(abs(u-.5)-.296,0.));return f;}
vec2 stirred(vec2 u,float by){vec2 f=field(u+by*sin(u.yx*vec2(19.,23.)+T*vec2(.8,.65)));f.y+=by*1.6*sin(T*.9+u.x*13.+u.y*9.);return f;}
float solid(vec2 u,float reach,float by,out vec3 q,out vec3 nt){
 vec2 k=vec2(VT.x,-VT.y)/max(VT.z,.2);float g=max(uO,.03),z=reach,dz=reach/22.,best=-1.,zb=0.;bool hit=false;
 for(int i=0;i<44;i++){vec2 f=stirred(u+k*z,by);float w=z/g-f.y,m=f.x-w*w;if(m>best){best=m;zb=z;}if(m>0.){hit=true;break;}z-=dz;}
 if(hit){float a=zb,b=zb+dz;for(int i=0;i<5;i++){float h=(a+b)*.5;vec2 f=stirred(u+k*h,by);float w=h/g-f.y;if(f.x-w*w>0.)a=h;else b=h;}zb=a;}
 vec2 p=u+k*zb;float e=.0032;vec2 f=stirred(p,by),fx=stirred(p+vec2(e,0),by)-stirred(p-vec2(e,0),by),fy=stirred(p+vec2(0,e),by)-stirred(p-vec2(0,e),by);float w=zb/g-f.y;
 nt=normalize(vec3(-(fx.x+2.*w*fx.y),fy.x+2.*w*fy.y,4.*e*w/g)+vec3(0.,0.,1e-7));q=vec3(p,hit?0.:-sqrt(max(-best,0.)));
 float px=(length(dFdx(u))+length(dFdy(u)))*.5;return hit?1.:S(-px*.018,0.,best);}
float n3(vec3 p){float i=floor(p.z),f=p.z-i;f=f*f*(3.-2.*f);return mix(n2(p.xy+i*17.3),n2(p.xy+i*17.3+17.3),f);}
${own}
void main(){vec3 n=normalize(vN),v=normalize(-vP);vec2 u=.5+vQ*uZ;float d=D(u),px=(length(dFdx(vQ))+length(dFdy(vQ)))*.5*uZ;vec3 X=uR[0],Y=uR[1],Z=uR[2],L0=normalize(vec3(-.52,.62,.62)),lt=vec3(dot(L0,X),dot(L0,Y),dot(L0,Z));VT=vec3(dot(v,X),dot(v,Y),dot(v,Z));
 vec3 c=vec3(0),hi=vec3(0);float a=1.,gl=0.,z=vL.z/.046,al=abs(vL.x)>abs(vL.y)?vL.y:vL.x;vec4 rim=vec4(1);
 vec2 ab=abs(vQ)-(.5-uK);float R0=length(max(ab,0.))+min(max(ab.x,ab.y),0.)-uK;vec2 ql=vQ+lt.xy/max(lt.z,.55)*vec2(1,-1)*uQ.x,us=.5+ql*uZ;
 ${sheets.map(({ glsl }, i) => `${i ? "else " : ""}if(uL==${i}){${glsl}}`).join("\n ")}
 if(vRim>.5){float lam=.62+.5*max(dot(n,normalize(vec3(-.25,.8,.6))),0.);c=rim.rgb*lam;a=rim.a;hi=vec3(.32)*pow(max(dot(n,normalize(L0+v)),0.),40.);}
 else{
  // the sheet in front keeps the light off this one, except where the letter lets it through
  if(uQ.y>0.){float s=.012+uQ.x*.16;vec2 b=abs(ql)-(.5-uK);float r=length(max(b,0.))+min(max(b.x,b.y),0.)-uK,A_=S(-s*.8,s*.8,D(us)),sh=uQ.z<-.5?A_:S(s,-s,r)*(1.-uQ.z*A_);c*=1.-uQ.y*sh*uO;}
  float fr=pow(1.-max(dot(n,v),0.),4.),g=room(reflect(-v,n));
  if(uH.x!=0.){float e=.0016,s=shape(u,d);vec3 nt=vec3(-(shape(u+vec2(e,0),D(u+vec2(e,0)))-shape(u-vec2(e,0),D(u-vec2(e,0)))),(shape(u+vec2(0,e),D(u+vec2(0,e)))-shape(u-vec2(0,e),D(u-vec2(0,e)))),0.)/(2.*e)*uH.x*uZ;nt.xy*=min(1.,2.2/max(length(nt.xy),1e-4));nt.z=1.;nt=normalize(nt);vec3 N=X*nt.x+Y*nt.y+Z*nt.z;
   c*=1.+clamp(.55*(max(dot(nt,lt),0.)-lt.z),-.42,.16);g=room(reflect(-v,N));hi+=gl*a*(g*.16+pow(max(dot(N,normalize(L0+v)),0.),160.)*.8)*uO;gl=0.;}
  float band=S(.10,.0,abs(vQ.x*.8+vQ.y*.5+.18+.25*lt.x))*.5+S(.035,.0,abs(vQ.x*.8+vQ.y*.5-.03+.25*lt.x))*.35;
  hi+=gl*(g*(.05+.5*fr)+band*.10)*uO*(uQ.w>.5?a:1.);
  if(uQ.w<.5)hi+=gl*.30*S(-.012,-.004,R0)*uO;
  c*=.88+.12*clamp(n.z*1.3,0.,1.);}
 a*=uF;o=vec4(c*a+hi*uF,min(1.,a+L(hi)*uF));}`

export { recipes, sheetMain }
export type { Recipe, Sheet }
