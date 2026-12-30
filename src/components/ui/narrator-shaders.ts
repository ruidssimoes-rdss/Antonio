// The Narrator's drawing, for the graphics card: the soft finish and chalk, on
// the same noise, grain and colour. narrator.tsx fills in the numbers.

const vertexSource = `attribute vec2 p; varying vec2 v; void main(){ v = p; gl_Position = vec4(p, 0., 1.); }`
const precision = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 v;`
// Noise, grain and colour, for both finishes.
const shared = `
vec3 hash(vec3 q){ q = fract(q*vec3(.1031,.11369,.13787)); q += dot(q,q.yxz+19.19); return -1.+2.*fract(vec3(q.x+q.y,q.x+q.z,q.y+q.z)*q.zyx); }
float noise(vec3 p){
  vec3 i=floor(p+(p.x+p.y+p.z)/3.); vec3 a=p-(i-(i.x+i.y+i.z)/6.);
  vec3 e=step(vec3(0.),a-a.yzx); vec3 i1=e*(1.-e.zxy), i2=1.-e.zxy*(1.-e);
  vec3 b=a-(i1-1./6.), c=a-(i2-1./3.), d=a-.5;
  vec4 h=max(.6-vec4(dot(a,a),dot(b,b),dot(c,c),dot(d,d)),0.);
  vec4 n=h*h*h*h*vec4(dot(a,hash(i)),dot(b,hash(i+i1)),dot(c,hash(i+i2)),dot(d,hash(i+1.)));
  return dot(vec4(31.316),n);
}
// Fine grain with no pattern in it: two draws together bunch round the middle.
float speck(vec2 q){ vec3 a=fract(vec3(q.xyx)*.1031); a+=dot(a,a.yzx+33.33); return fract((a.x+a.y)*a.z); }
float dust(vec2 q){ return speck(q)+speck(q+137.7)-1.; }
// Colours are blended the way the eye does it, so no blend passes through grey.
vec3 shown(vec3 c){
  float l=c.x+.3963377774*c.y+.2158037573*c.z, m=c.x-.1055613458*c.y-.0638541728*c.z, s=c.x-.0894841775*c.y-1.291485548*c.z;
  l=l*l*l; m=m*m*m; s=s*s*s;
  vec3 r=clamp(vec3(4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s),0.,1.);
  return mix(12.92*r, 1.055*pow(max(r,vec3(1e-5)),vec3(1./2.4))-.055, step(.0031308,r));
}`
const softSource = `${precision}
uniform float zoom, px, R, F, S, open, still, grain, day;
uniform float H[32];
const float REACH = 1.6;
const float DEPTH = .55;
uniform vec3 core, pale, sky, deep, floor_;
${shared}
// The voice along the stream, x from 0 (being said now) to 1 (a moment ago).
float heard(float x){
  float s=0., w=0.; float at=clamp(x,0.,1.)*31.;
  for (int i=0;i<32;i++){ float d=(float(i)-at)/3.4; float k=exp(-d*d); s+=H[i]*k; w+=k; }
  return s/w;
}
void main(){
  vec2 uv=v*zoom; float len=length(uv);
  float edge=1.-smoothstep(R-px*.75, R+px*.75, len);
  if (edge<=0.) { gl_FragColor=vec4(0.); return; }
  vec2 q=uv/R; float p=min(len/R,1.);
  float dome=sqrt(max(1.-p*p,0.));
  // Wrapped a little, so the stream bends round toward the rim.
  vec2 g=q*(1.+DEPTH*.30*(1.-dome));

  float t=F;
  vec2 w1=vec2(noise(vec3(g*.40,t*.16)),noise(vec3(g*.40+7.3,t*.16+3.)));
  vec2 w2=vec2(noise(vec3(g*.85+w1*.8+2.1,t*.21+9.)),noise(vec3(g*.85+w1*.8+11.7,t*.21+5.)));
  vec2 z=g+w1*.62+w2*.16;
  float tilt=-1.18+.34*sin(t*.09)+.16*sin(t*.057+1.);
  vec2 down=vec2(cos(tilt),sin(tilt)), along=vec2(-down.y,down.x);
  float a=dot(z,down);

  // What was said, passing along the stream from left to right.
  float way=clamp(dot(g,along)*.5+.5,0.,1.);
  float said=heard(way)*(1.-.35*way);
  float swellAt=said*REACH;
  a+=.10*REACH*S+swellAt*.20-.10*still-.04*open;

  const float k=1.06;
  float wide=.05+.05*open+swellAt*.07;
  float up=smoothstep(-wide*.6, -wide*.6-.62*k, a+.22*w1.x);
  float mid=smoothstep(wide*.4-.05*k, wide*.4+.46*k, a);
  float low=smoothstep(.22, .22+.80*k, a);
  float bed=smoothstep(.62, .62+.85*k, a);

  float heart=exp(-pow(a/(.17*k+wide),2.));
  vec3 c=mix(pale,sky,.88*up);
  c=mix(c,sky,mid);
  c=mix(c,deep,low);
  c=mix(c,floor_,bed);
  c=mix(c,core,heart*(.30+.45*clamp(swellAt*1.3,0.,1.)+.22*open));
  // The two pools are never one flat colour.
  c.x+=.030*w2.x*(up+low);
  c=mix(c,vec3(c.x,mix(sky.yz,deep.yz,.55)),.35*up*clamp(.5+w2.y,0.,1.));

  // Roundness: light from above, a little less of it toward the foot, and a
  // thin lift just inside the upper rim.
  float light=q.y*.75-q.x*.25;
  c.x+=DEPTH*(.045*light*(1.-.5*dome)-.030*(1.-dome)*(1.-light));
  float rim=smoothstep(.90,1.,p)*smoothstep(-.15,.95,light);
  c.x+=DEPTH*.075*rim; c.yz*=1.-DEPTH*.25*rim;
  c.yz*=1.-.16*still;
  // By Day the pale stream would melt into the page where it meets the rim, so
  // the last stretch before the edge keeps enough colour to hold the circle.
  float hold=smoothstep(.66,1.,p)*smoothstep(.80,.93,c.x)*day;
  c=mix(c, vec3(.865, mix(pale.yz,sky.yz,.62)), hold*.8);

  c.x+=dust(floor(gl_FragCoord.xy))*grain*(.65+.35*low);
  vec3 o=shown(c);
  // The Night ceiling.
  o=min(o,vec3(mix(.937,1.,day)));
  // Half a step of dust at the end, so slow blends never band.
  o+=dust(gl_FragCoord.xy+51.)*.5/255.;
  gl_FragColor=vec4(clamp(o,0.,1.)*edge,edge);
}`

const chalkSource = `${precision}
uniform sampler2D art;
uniform float zoom, px, dpr, R, F, S, open, still, dusted, day;
uniform vec3 paint, print_;
${shared}
void main(){
  vec2 q=v*zoom/R; float len=length(q);
  // The grain is in CSS px, so it is the same size on every screen.
  vec2 g=gl_FragCoord.xy/dpr;
  // Along the brush.
  vec2 b=mat2(.97,.24,-.24,.97)*q;
  float grain=noise(vec3(g*.42,1.)), tooth=dust(floor(g*1.35));
  float edge=1.-smoothstep(1.-px*1.2,1.+px*1.2,len+.0045*grain+.004*noise(vec3(q*5.,8.)));
  if (edge<=0.) { gl_FragColor=vec4(0.); return; }

  // Slow tides of the same paint, a tone up and a tone down. The voice lifts them.
  vec2 w=vec2(noise(vec3(q*.55,F*.16)),noise(vec3(q*.55+7.3,F*.16+3.)));
  float tide=noise(vec3(q*.62+w*.8+2.,F*.2));
  float band=noise(vec3(b.x*1.1,b.y*8.,3.)), hair=noise(vec3(b.x*2.4,b.y*30.,5.)), patch_=noise(vec3(b.x*1.6,b.y*2.8,9.));
  vec3 c=paint;
  float up=smoothstep(-.55,.65,tide+.22*band+.10*grain);
  c.x+=(.135+.07*S)*(up-.5)+.03*S+.02*open;
  c.yz*=1.-.16*(up-.5);

  // Brush marks, bristles, the paper's tooth, and where the brush ran dry.
  c.x+=.022*band+.012*hair+.017*tooth+.012*grain;
  float dry=smoothstep(.62,1.35,patch_*.75+band*.5+grain*.75+tooth*.45+hair*.3);
  c=mix(c,vec3(.93,.004,.016),dry*.34);
  float pit=smoothstep(.75,1.4,-patch_*.6-band*.4+grain*.8+tooth*.5);
  c.x-=.05*pit;
  // Barely round: matte, with no highlight.
  c.x+=.022*(q.y*.8-q.x*.3)-.035*pow(min(len,1.),5.);
  c.yz*=1.-.14*still;

  // The drawing, broken by the same tooth. It dusts off from the middle.
  float ink=texture2D(art,vec2(q.x*.5+.5,.5-q.y*.5)).a;
  float gone=smoothstep(dusted*1.65-.35,dusted*1.65-.05,len*.75+.22*grain+.18*tooth+.16*patch_+.18);
  ink*=mix(gone,1.,step(dusted,.001));
  ink*=.97-.34*smoothstep(.1,.95,-grain*.7-tooth*.5+patch_*.25);
  c=mix(c,print_+vec3(.02*tooth+.02*S,0.,0.),ink*(.88+.12*S));
  // The Night ceiling.
  vec3 o=min(shown(c),vec3(mix(.937,1.,day)));
  gl_FragColor=vec4(o*edge,edge);
}`

export { chalkSource, softSource, vertexSource }
