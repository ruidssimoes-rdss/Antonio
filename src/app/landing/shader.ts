// The drawing of the landing's film: five pills as solid bodies (a signed
// distance field on the mark's 24 grid) and what each one is made of. One
// fragment shader, no libraries. film.ts says what stands where and when.
const vertex = `#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}`

const fragment = `#version 300 es
precision highp float;
uniform vec2 size;       // canvas, device px
uniform float px;        // device px per CSS px
uniform vec3 bg, tone[5];
uniform float night, T;  // T: seconds, every material moves on it
uniform float pop[5];    // each bar's stretch, a kick that runs through them
uniform int from, to;    // 7 satin (the baseline), 0 ferrofluid, 1 mercury, 2 thermal, 3 amber, 4 velvet, 5 obsidian, 6 the flat logo
uniform float mixes[5];  // how far each bar is through the change: they go one after the other
// Only while the logo divides:
uniform float at[5];     // where each bar stands
uniform float tall[5];   // half the straight part of each, 6 for a bar
uniform float wide[5];   // the radius of each, 4 for a bar
uniform int bars;        // how many there are, the newest one still being born
uniform float neck;      // half the height that still holds the newest and its parent together at the cut
uniform float crease;    // how deep the groove over that neck is, 0 deepest
uniform float apart;     // 0 one body, 1 two bars
uniform float buzz;      // the flutter before a split, strongest at the cut
uniform float seed;      // 1 the graphite drop it all hatches from, 0 satin
uniform float relief;    // 0 the flat logo, 1 lit satin in one tone
out vec4 outColor;
const float PI=3.14159265;

// ---------- The distance field: the logo on its own 24 grid, five pills, each cut 1.2 clear of the one in front.
vec2 mid(int i){return vec2(4.+4.*float(i),12.);}
float pill(vec2 p,int i){vec2 q=p-mid(i);float k=pop[i];q.y-=clamp(q.y,-6.-k,6.+k);return length(q)-4.+k*.1;}
float cut(vec2 p,int i){float d=pill(p,i);return i==0?d:max(d,1.2-pill(p,i-1));}
float unit(){return 40./size.x;}
float ink(float d,float w){return clamp(.5-d/w,0.,1.);}
int owner(vec2 p,out float d){d=1e3;int o=0;for(int i=0;i<5;i++){float c=cut(p,i);if(c<d){d=c;o=i;}}return o;}
// The same field with its creases rounded off, for the surface.
float smax(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return max(a,b)+h*h*k*.25;}
float field(vec2 p,int i){float d=pill(p,i);return i==0?d:smax(d,1.2-pill(p,i-1),1.7);}
// Which way the bevelled surface faces, read from the slope of the field.
vec3 skin(vec2 p,int i){
  const float e=.12;float R=i==0?3.7:1.35;
  vec2 g=vec2(field(p+vec2(e,0),i)-field(p-vec2(e,0),i),field(p+vec2(0,e),i)-field(p-vec2(0,e),i))/(2.*e);
  vec2 n=g*clamp(1.+field(p,i)/R,0.,1.);float l=length(n);if(l>.995)n*=.995/l;
  return vec3(n,sqrt(1.-dot(n,n)));}
// The shade the bar in front throws on this one.
float shade(vec2 p,int i){return i==0?1.:mix(.55,1.,smoothstep(1.1,3.2,pill(p,i-1)));}

// ---------- Noise
float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 hash2(vec2 p){return vec2(hash(p),hash(p+71.7));}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float fbm(vec2 p){return noise(p)*.55+noise(p*2.1+7.)*.3+noise(p*4.3+3.)*.15;}
vec2 flow(vec2 p,float t){return vec2(noise(p+vec2(t,3.)),noise(p+vec2(11.,-t)))-.5;}


vec3 flatLogo(vec2 p,float soft){vec3 c=bg;for(int i=4;i>=0;i--)c=mix(c,tone[i],ink(cut(p,i),soft));return c;}

// ---------- The studio: every material is lit in here. Light is added up in linear, then rolled off like film.
vec3 lin(vec3 c){return pow(c,vec3(2.2));}
vec3 film(vec3 x){x=max(x,0.);vec3 y=mix(x,.78+.22*(1.-exp(-(x-.78)/.22)),step(.78,x));return pow(y,vec3(1./2.2));}
float strip(float az,float at,float w,float soft){float x=abs(mod(az-at+PI,2.*PI)-PI);return smoothstep(w+soft,w-soft,x);}
// Softboxes on stands round the logo, a big one overhead, a dark floor. They travel, so the reflections do.
float studio(vec3 r,float soft){
  soft+=.02;
  float az=atan(r.x,r.z)+T*1.35-.6,el=r.y,tall=smoothstep(.62+soft,.62-soft,abs(el+.04))*smoothstep(-.35,.25,r.z);
  float e=.10+.32*smoothstep(.5,-1.,el);
  e+=tall*(7.5*strip(az,-.95,.24,.03+soft)+4.2*strip(az,.55,.05,.02+soft)+5.*strip(az,2.3,.34,.05+soft)+2.6*strip(az,1.12,.12,.03+soft));
  return e+6.*smoothstep(.70-soft,.78+soft,-el);}
vec3 key(){float a=-2.25+.75*sin(T*2.1);return normalize(vec3(cos(a)*.85,sin(a)*.85,.62));}
float fresnel(float nz){return .04+.96*pow(1.-nz,5.);}
vec3 mirror(vec3 n){return vec3(2.*n.z*n.xy,2.*n.z*n.z-1.);}
// What the logo throws on the page: a contact shadow close in, a soft one below.
float whole(vec2 p){float d=1e3;for(int i=0;i<5;i++)d=min(d,pill(p,i));return d;} // the logo without its gaps
float thrown(vec2 p){float a=1e3,b=1e3;for(int i=0;i<5;i++){a=min(a,pill(p-vec2(0,.5),i));b=min(b,pill(p-vec2(.4,2.6),i));}
  float s=1.-smoothstep(-2.6,4.6,b);return (.55*s*s+.45*pow(1.-smoothstep(-.8,1.5,a),2.))*mix(.28,1.,smoothstep(-1.,.4,whole(p)));} // the gaps stay light
vec3 ground(vec2 p,float much){return bg*(1.-much*(night>.5?1.7:1.)*thrown(p));}
// Liquid flow with no seams: each turn folds the last.
vec2 swirl(vec2 q,float t){for(int j=1;j<6;j++){float f=float(j);q+=vec2(sin(f*q.y*1.15+t*.9+f*1.7),cos(f*q.x*1.05-t*.75+f*2.3))*.62/f;}return q;}

// ---------- 7 Satin, the baseline: one calm, lit body that divides like a cell. Two bars being born are one shape,
// pinched from both ends along the line it will break on until a short neck is left. The neck snaps, and the cut is
// the logo's own gap.
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float bar(vec2 p,int i){vec2 q=p-vec2(at[i],12.);q.y-=clamp(q.y,-tall[i],tall[i]);return length(q)-wide[i];}
float cell(vec2 p,out int o){
  if(bars>1){float x=(p.x-at[bars-2]-4.4)/3.4;p.x+=buzz*sin(p.y*.62+T*150.)*(.12+.88*exp(-x*x));}
  float d=1e3;o=0;int k=bars-1;bool born=apart<1.&&k>0;
  for(int i=0;i<bars;i++){
    if(born&&i==k)break;
    float b=bar(p,i),c=b;int who=i;
    if(born&&i==k-1){
      float n=bar(p,k),loose=1.-apart,y=abs(p.y-12.);
      float open=smoothstep(neck-2.2,neck+3.2,y),groove=mix(-crease,.6,open)-(b<.6?.6-b:(b-.6)*mix(1.,.55,loose*open));
      c=smax(loose>.01?smin(b,n,2.6*loose*(1.-open)+.001):min(b,n),groove,mix(.65,.45,open)*loose+.001);if(b>.6)who=k;}
    if(i>0)c=max(c,1.2-bar(p,i-1));
    if(c<d){d=c;o=who;}}
  return d;}
vec3 satin(vec2 p){
  int o,z;float d=cell(p,o);vec3 col=bg;
  if(relief>0.){float a=cell(p-vec2(0,.5),z),b=cell(p-vec2(.4,2.6),z),s=1.-smoothstep(-2.6,4.6,b);
    col*=1.-relief*.26*(night>.5?1.7:1.)*(.55*s*s+.45*pow(1.-smoothstep(-.8,1.5,a),2.))*smoothstep(-.2,.8,d);}
  if(d>.2)return col;
  const float e=.14;float R=o==0?3.7:o==1&&bars==2?mix(3.7,1.35,apart):1.35;
  vec2 g=vec2(0);for(int j=0;j<4;j++){vec2 a=vec2(j<2?1-2*j:0,j<2?0:5-2*j);g+=a*cell(p+a*e,z);}g/=2.*e;
  vec2 n2=g*clamp(1.+d/R,0.,1.);float l2=length(n2);if(l2>.99)n2*=.99/l2;
  vec3 n=vec3(n2,sqrt(1.-dot(n2,n2))),l=key(),r=mirror(n),base=lin(mix(tone[0],night>.5?tone[2]*.9:tone[0]*.62,seed));
  float wrap=clamp(dot(n,l)*.62+.40,0.,1.);
  vec3 c=base*(.26+.98*wrap)+studio(r,.55)*(.007+.09*fresnel(n.z))+pow(clamp(dot(r,l),0.,1.),9.)*(night>.5?.10:.075);
  if(seed>0.){float rim=pow(1.-n.z,2.2);c+=seed*(studio(r,.1)*(.035+.42*fresnel(n.z))+rim*(night>.5?.75:.30)*(.35+.65*clamp(-n.y+.3,0.,1.)));}
  if(o>0)c*=mix(1.,smoothstep(.6,3.4,bar(p,o-1))*.45+.55,apart);
  return mix(col,mix(mix(tone[o],night>.5?tone[2]:tone[0],seed),film(c),relief),ink(d,unit()));}

// ---------- 0 Ferrofluid: black oil over a moving magnet. Where the pull is strong it stands up in rows of spikes,
// on the face and along the edge; a petrol sheen sits on the slopes.
float along(vec2 p,int i){vec2 q=p-mid(i);const float A=12.,C=4.*PI; // the way round a bar, 0 to 49.13
  if(abs(q.y)<=6.)return q.x>0.?q.y+6.:A+C+(6.-q.y);
  if(q.y>0.)return A+4.*atan(q.y-6.,q.x);
  return 2.*A+C+4.*(atan(q.y+6.,q.x)+PI);}
vec3 bands(float nm,float ct){vec3 a=.5-.5*cos(4.*PI*1.33*nm*ct/vec3(645.,540.,455.));return a*a*(3.-2.*a);}
float pull(vec2 p){vec2 m=vec2(12.+7.*sin(T*3.1),12.+7.5*sin(T*2.3+1.));
  return clamp(.52+.62*exp(-dot(p-m,p-m)*.016)+.16*sin(p.y*.35-T*5.),0.,1.);}
float spikes(vec2 p){ // rows of cones, packed like a honeycomb
  const vec2 s=vec2(1.5,2.598);vec2 a=mod(p,s)-s*.5,b=mod(p+s*.5,s)-s*.5;float r=sqrt(min(dot(a,a),dot(b,b)))/.866;
  float c=max(1.-r,0.);return c*c*(.35+1.35*c);}
vec3 ferro(vec2 p){
  float u=unit();vec3 col=ground(p,.34);
  for(int i=4;i>=0;i--){
    float m=pull(p),own=pill(p,i),tooth=abs(fract(along(p,i)*28./49.133)-.5)*2.;tooth=pow(tooth,2.6);
    float out_=own-(tooth*1.15-.12)*m*smoothstep(-1.2,-.1,own);
    float d=i==0?out_:max(out_,1.25-pill(p,i-1)+.25*m*(noise(vec2(p.y*1.7,T*3.+float(i)))-.3));
    float a=ink(d,u*1.3);if(a<=0.)continue;
    vec3 n=skin(p,i);vec2 q=p-mid(i);
    // Laid round the bar, so the rows crowd at its sides, and leaning out from the middle.
    vec2 g=vec2(i==0?4.4*asin(clamp(q.x/4.4,-1.,1.)):q.x*1.12,q.y);
    float hi=m*smoothstep(.15,-1.1,d);const float H=1.7;const float e=.045;
    vec2 s=g;for(int k=0;k<3;k++)s=g-n.xy*spikes(s)*hi*.75;
    float h=spikes(s);vec2 dh=vec2(spikes(s+vec2(e,0))-spikes(s-vec2(e,0)),spikes(s+vec2(0,e))-spikes(s-vec2(0,e)))/(2.*e);
    vec3 b=normalize(vec3(n.xy*(1.-.3*hi)-dh*H*hi,n.z+.22));
    vec3 r=mirror(b);if(r.z<-.4)r.z=-.4;r=normalize(r);
    float f=fresnel(clamp(b.z,0.,1.)),light=studio(r,.12),slope=1.-b.z;
    vec3 oil=bands(190.+170.*slope+90.*sin(s.y*.35+T*1.6+float(i))+60.*h,.95);
    vec3 c=vec3(.004,.0045,.006)+light*(f*.62+.022)*mix(vec3(1),oil*1.6+.15,.42);
    c+=oil*pow(slope,2.2)*(night>.5?.15:.075)+pow(clamp(dot(r,key()),0.,1.),50.)*1.3;
    c*=mix(.16,1.,smoothstep(.0,.40,h+.9*(1.-hi)));                // dark between the spikes
    if(night>.5)c+=vec3(.42,.5,.62)*smoothstep(.34,.0,abs(d+.10))*.16;
    c*=mix(1.,shade(p,i),.5);
    col=mix(col,film(c),a);}
  return col;}

// ---------- 1 Liquid mercury: heavy, bright and never quite still. Surface tension keeps it round, ripples run
// through it, and one crisp studio light rolls from bar to bar.
vec2 waves(vec2 p){vec2 g=vec2(0);for(int k=0;k<6;k++){float f=float(k),an=f*2.4+.6,w=.55+.17*f;vec2 dir=vec2(cos(an),sin(an));
  g+=dir*cos(dot(p,dir)*w+T*(3.+.5*f)+f*f*1.7)*.52/w;}return g;}
float room(vec3 r,float soft,float roll){ // tall lights and dark walls beside it, a bright ceiling, a dark floor
  float x=r.x+r.y*.10,y=-r.y,e=.055+.20*smoothstep(-.15,-.95,x)+.10*smoothstep(.1,.9,x);
  e+=.62*smoothstep(-.30-soft,-.42,x)*smoothstep(-.86,-.70,x)+.34*smoothstep(.40-soft,.52,x)*smoothstep(.90,.74,x);
  e=mix(e,.95,smoothstep(.30,.72,y)*.88);e=mix(e,.045+.30*smoothstep(-.6,-.98,y),smoothstep(-.28,-.62,y));
  e+=6.*smoothstep(.125+soft,.125-soft,abs(x-roll))*smoothstep(-.4,.2,r.z);                    // the band
  return e+2.*smoothstep(.022+soft,.022-soft,abs(x-roll+.25))*smoothstep(-.4,.2,r.z);}         // and its thin twin
vec3 mercury(vec2 p){
  float u=unit();vec3 col=ground(p,.34);
  for(int i=4;i>=0;i--){
    vec2 w=waves(p+float(i)*2.3);float d=cut(p+w*.11,i),a=ink(d,u*1.3);if(a<=0.)continue;
    vec3 n=skin(p+w*.10,i);n=normalize(vec3(n.xy*.97+w*vec2(.105,.075)*(.25+n.z),n.z+.02));
    float roll=mix(-1.5,1.5,fract(T*.72-float(i)*.085+.35));
    vec3 q=mirror(n);
    vec3 c=vec3(room(normalize(q+vec3(.004,0,0)),.012,roll),room(q,.012,roll),room(normalize(q-vec3(.004,0,0)),.012,roll));
    // It sees its neighbours: a dark line where the next bar stands.
    float rim=1.-n.z;c*=mix(vec3(.80,.835,.88),vec3(1.),fresnel(n.z));
    c*=mix(1.,.38,smoothstep(.55,.95,rim)*(night>.5?.35:.9));
    c*=mix(1.,shade(p,i),.85);
    col=mix(col,film(c*.92),a);}
  return col;}

// ---------- 2 Thermal: what a heat camera sees. Warmth wells up inside the bars, the bands crawl outward, thin
// isotherms ride on them, and the edges bleed into the cold air.
vec3 heat(float t){t=clamp(t,0.,1.);
  vec3 c=mix(vec3(.018,.010,.075),vec3(.20,.015,.42),smoothstep(0.,.20,t));
  c=mix(c,vec3(.66,.03,.47),smoothstep(.17,.40,t));c=mix(c,vec3(.95,.22,.12),smoothstep(.36,.58,t));
  c=mix(c,vec3(1.,.62,.05),smoothstep(.56,.76,t));c=mix(c,vec3(1.,.94,.45),smoothstep(.74,.91,t));return mix(c,vec3(1.,1.,.97),smoothstep(.90,1.,t));}
float warm(vec2 p,int i,float d){
  vec2 q=p*.115+vec2(float(i)*1.1,0);vec2 s=swirl(q,T*1.5);
  float well=.5+.5*sin(s.x*2.2+s.y*1.7-T*1.2),core=smoothstep(.5,i==0?-3.6:-1.4,d);
  float beat=exp(-pow((p.y-(12.+8.*sin(T*2.1-float(i)*.7)))*.20,2.));
  return .10+core*(.24+.44*well+.36*beat);}
vec3 thermal(vec2 p){
  float u=unit(),d;int o=owner(p,d);if(d>6.)return bg;
  // A soft tremble, the air over a hot road.
  vec2 s=p+vec2(noise(vec2(p.y*1.3-T*9.,T))-.5,0)*.22;
  d=field(s,o);float t=warm(s,o,d);
  const float N=11.;float st=t*N,fw=max(length(vec2(warm(s+vec2(.05,0),o,field(s+vec2(.05,0),o))-t,warm(s+vec2(0,.05),o,field(s+vec2(0,.05),o))-t))/.05*N*u,.0005);
  float band=(floor(st)+smoothstep(0.,1.,fract(st))*.55+.2)/N;
  vec3 c=heat(band);
  float line=clamp(1.15-abs(fract(st+.5)-.5)/fw/px*1.1,0.,1.);c=mix(c,c*1.55+.05,line*.50);
  // The sensor: fine rows and a little grain.
  c*=.94+.06*sin(p.y/u/px*PI*.5);c+=(hash(floor(p/(u*px*1.5))+floor(T*24.))-.5)*.035;
  // Still a solid thing under the colours.
  vec3 n=skin(p,o);c*=.80+.28*clamp(dot(n,key())+.45,0.,1.);c*=mix(1.,shade(p,o),.45);
  float a=ink(cut(p,o)+.02,u*2.2),far=max(d,0.);
  float halo=exp(-far*.95)*(.40+.6*t)*smoothstep(-.3,.5,whole(p))*smoothstep(5.8,3.,far);
  vec3 air=night>.5?bg+vec3(.40,.05,.34)*halo*.62+vec3(.6,.16,.05)*halo*halo*.35:bg*mix(vec3(1),vec3(.93,.62,.86),halo*.72);
  return mix(air,c,a);}

// ---------- 3 Amber: old resin with light caught in it. Thin at the edge it glows honey, deep in the middle it goes
// to brown; grain and a few specks hang inside at their own depth.
vec3 amber(vec2 p){
  float u=unit();vec3 col=ground(p,.24),l=key();
  {float b=1e3;for(int i=0;i<5;i++)b=min(b,pill(p-vec2(.5,2.9),i));float g=smoothstep(2.2,-2.4,b)*smoothstep(-.1,.9,whole(p)); // it stains its own shadow
   col=night>.5?col+vec3(.20,.075,.008)*g*.55:col*mix(vec3(1),vec3(1.10,.90,.62),g*.8);}
  for(int i=4;i>=0;i--){
    float d=cut(p,i),a=ink(d,u*1.2);if(a<=0.)continue;
    vec3 n=skin(p,i);float full=i==0?1.:.62,thick=full*(.10+n.z*n.z*1.05);
    vec2 deep=p-n.xy*1.1,s=swirl(deep*.13+float(i)*2.1,T*.62);
    float veil=.5+.5*sin(s.x*2.4+s.y*1.8),strand=pow(.5+.5*sin(s.y*7.+s.x*4.+noise(deep*.8)*3.),5.);
    thick*=.80+.42*veil;
    // Light goes in on the lit side, spreads, and leaves through the thin parts.
    float in_=clamp(dot(n,l)*.5+.55,0.,1.),through=clamp(dot(n.xy,-l.xy)*.75+.45,0.,1.)*(1.-n.z*.72);
    vec3 soak=exp(-vec3(.62,1.62,5.4)*thick*1.22);
    vec3 c=soak*(.50+.70*in_)*vec3(1.06,.84,.42)+vec3(1.,.50,.045)*through*.50*exp(-thick*.8);
    c+=vec3(.90,.36,.03)*strand*.12*(1.-thick*.4);
    // Grain at two depths, sliding against each other.
    float g1=noise(deep*9.+float(i)*7.),g2=noise((p-n.xy*.5)*19.+3.);
    c*=.86+.18*g1+.10*g2;
    vec2 cell=floor(deep*.62+float(i)*3.),h=hash2(cell+5.);vec2 v=fract(deep*.62+float(i)*3.)-.5-(h-.5)*.6;
    float speck=step(.62,hash(cell+1.7))*smoothstep(.115,.03,length(v*vec2(1.,.6+.8*h.x)))*smoothstep(-.3,-1.2,d);c*=1.-.62*speck;
    c+=vec3(1.,.62,.16)*speck*.10;
    vec3 r=mirror(n);
    c+=studio(r,.05)*(fresnel(n.z)*.40+.0055)*vec3(1.,.86,.55)+pow(clamp(dot(r,l),0.,1.),60.)*.55*vec3(1.,.93,.74);
    c+=vec3(1.,.50,.09)*smoothstep(.55,.02,-d)*.20;                                               // the glowing edge
    c*=mix(1.,shade(p,i),.6);
    col=mix(col,film(c),a);}
  return col;}

// ---------- 4 Velvet: crushed cobalt pile. The nap lies this way and that; it is dark where you look into it and
// lights up where you look along it, and a hand keeps stroking it flat.
vec2 nap(vec2 p,int i){vec2 q=p*.21+float(i)*2.3;vec2 s=swirl(q,T*.7);
  float an=s.x*2.6+s.y*1.9+1.3*sin(s.x*3.1-s.y*2.3);float hand=exp(-pow((p.y+p.x*.35-mix(-6.,36.,fract(T*.62)))*.17,2.));
  return mix(vec2(cos(an),sin(an)),vec2(.35,.94),hand*.85);}
vec3 velvet(vec2 p){
  float u=unit();vec3 col=ground(p,.30),l=key();
  for(int i=4;i>=0;i--){
    float pile=noise(p*7.5+float(i)*9.)*.6+noise(p*17.)*.4,d=cut(p,i)-(pile-.5)*.17,a=smoothstep(.07,-.07,d);if(a<=0.)continue;
    vec3 n=skin(p,i);vec2 v=nap(p,i);const float e=.35;
    vec2 vx=nap(p+vec2(e,0),i),vy=nap(p+vec2(0,e),i);float crease=clamp(length(vx-v)+length(vy-v),0.,1.6);
    // Short hairs, drawn out along the nap.
    vec2 s=vec2(dot(p,v),dot(p,vec2(-v.y,v.x)));float hair=noise(p*11.+v*3.)*.45+hash(floor(p*22.))*.30+noise(vec2(s.x*2.2,s.y*13.))*.25;
    vec3 t=normalize(vec3(n.xy*.75+v*.78,n.z*.72+.10+hair*.16));
    float into=clamp(t.z,0.,1.),sheen=pow(1.-into,2.1),wrap=clamp(dot(normalize(n+vec3(v*.55,0)),l)*.62+.42,0.,1.);
    float edge=pow(1.-n.z,2.4),own=pill(p,i),side=smoothstep(-.62,-.06,own)*smoothstep(-.2,.5,n.x*.8-n.y*.35+.35); // a lit seam down each bar's own edge
    vec3 dye=vec3(.012,.045,.52),lit=vec3(.17,.34,1.),pale=vec3(.60,.72,1.);
    vec3 c=dye*(.10+.42*wrap)*(.55+.75*hair)+lit*sheen*wrap*(1.25)*(.45+.95*hair)+pale*edge*(.10+.34*wrap)*(.5+.8*hair);
    float faces=dot(v,normalize(vec2(-.62,-.78)));   // toward the light or away from it
    c*=mix(.30,1.45,smoothstep(-.75,.85,faces));c+=lit*pow(clamp(faces,0.,1.),3.)*wrap*(.10+.34*hair)*n.z;
    c*=1.-.45*smoothstep(.25,1.2,crease);c*=i==0?1.:mix(.16,1.,smoothstep(1.2,2.9,pill(p,i-1)));   // and the bar in front throws a deep one on the next
    c+=(night>.5?vec3(.24,.40,1.):vec3(.20,.34,.95))*side*(.30+.55*hair);
    col=mix(col,film(c),a);}
  return col;}

// ---------- 5 Obsidian: each bar knapped from black glass. The planes are the real faces of one solid, so they meet in
// true edges; a white light sweeps over and every face and edge it lines up with flashes.
vec3 face(int k,int i,out float off){ // three tiers: nearly flat, sloped, steep
  float f=float(k),h=hash(vec2(f,float(i)*3.+1.)),h2=hash(vec2(f+40.,float(i)*5.+2.));float tilt,an;
  if(k<4){tilt=.13+.13*h;an=f*1.571+.5+h2*.9;}else if(k<12){tilt=.44+.13*h;an=(f-4.)*.7854+(h2-.5)*.50;}else{tilt=.76+.10*h;an=(f-12.)*.6283+.3+(h2-.5)*.30;}
  off=4.*(k<4?.86:k<12?.93:1.)+.16*(h2-.5);return vec3(cos(an)*tilt,sin(an)*tilt,sqrt(1.-tilt*tilt));}
vec3 obsidian(vec2 p){
  float u=unit();vec3 col=ground(p,.36);
  float sweep=mix(-7.,80.,fract((T-3.56)*.79));
  for(int i=4;i>=0;i--){
    float d=cut(p,i),a=ink(d,u*1.15);if(a<=0.)continue;
    vec2 q=p-mid(i);float z1=1e3,z2=1e3,o1;vec3 n=vec3(0,0,1),m=n;
    for(int k=0;k<22;k++){vec3 f=face(k,i,o1);float z=(o1-dot(f.xy,q)+6.*abs(f.y))/f.z;
      if(z<z1){z2=z1;m=n;z1=z;n=f;}else if(z<z2){z2=z;m=f;}}
    if(i>0){ // the hollow side is struck off in one long bevel, in lengths
      float e=pill(p,i-1)-1.2,seg=floor((p.y+float(i)*1.7)/4.4);vec2 dir=normalize(vec2(p.x-mid(i-1).x,p.y-clamp(p.y,6.,18.))+vec2(.001,0));
      vec3 f=normalize(vec3(-dir*.70+vec2(0.,(hash(vec2(seg,float(i)))-.5)*.36),.72));float z=2.05+e*1.35;
      if(z<z1){z2=z1;m=n;z1=z;n=f;}else if(z<z2){z2=z;m=f;}}
    vec2 slope=m.xy/m.z-n.xy/n.z;float edge=(z2-z1)/max(length(slope),.05);          // how far to the next face
    vec3 eye=normalize(vec3((p-12.)*.040+(p-mid(i)).x*vec2(.05,0),-1.));
    vec3 flat_=normalize(n+vec3((noise(p*.55+n.xy*9.)-.5)*.05,(noise(p*.55+n.xy*9.+30.)-.5)*.05,0));  // glass is never quite flat
    vec3 r=reflect(eye,flat_);r.z=abs(r.z);
    float f=fresnel(n.z),at=dot(p,vec2(.86,.42))-sweep,pass_=exp(-at*at*.045);
    float glow=studio(r,.05);
    vec3 c=vec3(.0030,.0031,.0037)+glow*(f*.55+.007)*vec3(.94,.97,1.);
    // Every plane sits at its own angle to the lamp, so no two next to each other are the same black.
    float lamp=clamp(dot(n,normalize(vec3(key().xy*1.2,.55))),0.,1.);c+=vec3(.92,.96,1.)*(.085*pow(lamp,5.)+.012*lamp);
    // The sweep: whole faces catch it when they lean the right way, then their edges burn white.
    float lean=smoothstep(.55,.98,dot(normalize(n.xy+1e-4),normalize(vec2(sin(T*3.+float(i)),-.75)))*.5+.5);
    c+=vec3(1.)*pass_*lean*(.03+.44*pow(1.-n.z,1.2));
    vec3 b=normalize(n+m);float catch_=.10+.90*pow(clamp(dot(b,normalize(key()+vec3(0,0,1.))),0.,1.),3.);
    c+=vec3(.95,.98,1.)*smoothstep(.030+u*.5,.0,edge)*(.018*catch_+1.7*pass_*pass_*pass_*(.25+catch_));
    c+=vec3(.9,.95,1.)*smoothstep(.30,.0,edge)*pass_*.10;
    // A thin chip of light round the outline, and smoke where the glass is thin.
    c+=(night>.5?vec3(.16,.175,.20):vec3(.05,.055,.065))*smoothstep(.13,.02,abs(d+.07))*(.40+2.2*pass_);
    c*=mix(1.,shade(p,i),.45);
    col=mix(col,film(c),a);}
  return col;}

vec3 pass(int k,vec2 p){
  if(k==0)return ferro(p);if(k==1)return mercury(p);if(k==2)return thermal(p);if(k==3)return amber(p);
  if(k==4)return velvet(p);if(k==5)return obsidian(p);if(k==6)return flatLogo(p,unit());return satin(p);}

// ---------- Transitions: one front per bar. Ahead of it the old material buckles, behind it the new one stands.
float front(vec2 p,int o){
  float x=(p.x-mid(o).x+4.)/8.;
  if(to==0)return fbm(p*.5)*1.4-.22;                                                         // spikes break out in patches
  if(from==0)return (p.y+1.)/27.*.66+noise(vec2(p.x*.75,2.))*.30+noise(p*.5)*.08;             // runs down over the oil
  if(from==1)return abs(p.y-12.)/11.*.72+fbm(p*.35+3.)*.4-.08;                              // heat spreads from the middle
  if(from==2)return (23.-p.y)/22.*.84+noise(vec2(p.x*.6+T*3.,3.))*.12+noise(p*.7)*.06;       // the resin fills it from the foot
  if(from==3)return (p.y-1.)/22.*.55+clamp(x,0.,1.)*.3+noise(vec2(p.x*3.,p.y*.4))*.18;       // brushed on
  if(from==4){vec2 q=p*.42,c=floor(q);float b=9.,h=0.;for(int a=0;a<9;a++){vec2 k=c+vec2(a%3-1,a/3-1),o2=k+hash2(k)-q;float l=dot(o2,o2);if(l<b){b=l;h=hash(k+3.);}}
    return clamp(x,0.,1.)*.5+h*.5;}                                                         // sets in shards
  return clamp(x,0.,1.)*.8+(p.y-1.)/22.*.2;                                                 // one clean wipe
}
void main(){
  vec2 p=vec2(gl_FragCoord.x,size.y-gl_FragCoord.y)*unit()-8.;
  // Up to three looks at this point, added up by weight. One loop, so every material is compiled once.
  int k[3]=int[3](to,from,to);vec2 at_[3]=vec2[3](p,p,p);float much[3]=float[3](1.,0.,0.),lit=0.;vec3 burn=vec3(0);
  if(from!=to){
    float d;int o=owner(p,d);float mixing=mixes[o];
    // Shadow and glow round the logo fade over as the change travels; only the bars are eaten.
    float air=smoothstep(.05,to==6?.5:1.1,whole(p));much[0]=0.;
    if(air<1.){
      vec2 e=vec2(.25,0.);float f[5];for(int j=0;j<5;j++)f[j]=front(p+(j==1?e.xy:j==2?-e.xy:j==3?e.yx:j==4?-e.yx:vec2(0)),o);
      float gap=mix(-.16,1.16,mixing)-clamp(f[0],0.,1.);        // above 0: the new one is here
      float lip=mixing<=0.||mixing>=1.?0.:exp(-pow(gap*(to==6?30.:13.),2.));
      vec2 g=vec2(f[1]-f[2],f[3]-f[4]);g=length(g)>1e-4?normalize(g):vec2(0);
      k[0]=gap>0.?to:from;much[0]=1.-air;
      at_[0]=p-g*lip*(from==4||to==6?0.:.8);              // both sides pulled into the front
      burn=to==0?vec3(.03):to==1?vec3(.95,.97,1.):to==2?vec3(1.,.75,.25):to==3?vec3(1.,.72,.22):to==4?vec3(.35,.5,1.):to==6?tone[o]:vec3(.9);
      lit=lip*ink(d,unit())*(from==4?.25:.55);}
    if(air>0.){float x=clamp((p.x-4.)/4.,0.,4.);int i=int(min(floor(x),3.));
      float m=smoothstep(.05,.95,mix(mixes[i],mixes[i+1],x-float(i)));much[1]=air*(1.-m);much[2]=air*m;}
  }
  vec3 c=vec3(0);
  for(int j=0;j<3;j++){if(much[j]<=0.)continue;vec3 v=pass(k[j],at_[j]);if(j==0)v=mix(v,burn,lit);c+=v*much[j];}
  outColor=vec4(c,1);
}`

export { fragment, vertex }
