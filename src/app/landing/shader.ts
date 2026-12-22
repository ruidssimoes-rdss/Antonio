// The drawing of the landing's film: five pills as solid bodies (a signed
// distance field on the mark's 24 grid), and what each one is made of. A
// material has its own shape, not only its own surface. One fragment shader, no
// libraries. film.ts says what stands where and when.
const vertex = `#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}`

const fragment = `#version 300 es
precision highp float;
uniform vec2 size;       // canvas, device px
uniform float px;        // device px per CSS px
uniform vec3 bg, tone[5];
uniform float night, T;  // T: seconds, every material moves on it
uniform float pop[5];    // each bar's stretch, a kick that runs through them
uniform int uFromState, uToState;    // 7 satin (the baseline), 0 ferrofluid, 1 mercury, 2 thermal, 3 amber, 4 velvet, 5 obsidian, 6 the flat logo
uniform float uMix[5];   // how far each bar is through the change, 0 to 1
uniform float uMorphSeed; // where the change breaks out, another place every time
uniform vec4 uBody[5];    // how much of each bar's shape is mercury's, amber's, velvet's and obsidian's; the rest is the plain bar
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


// ---------- Noise
float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 hash2(vec2 p){return vec2(hash(p),hash(p+71.7));}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float fbm(vec2 p){return noise(p)*.55+noise(p*2.1+7.)*.3+noise(p*4.3+3.)*.15;}
vec2 flow(vec2 p,float t){return vec2(noise(p+vec2(t,3.)),noise(p+vec2(11.,-t)))-.5;}

float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
// ---------- Shapes: no material wears the plain pill. Each one has its own body, and the bar behind is cut to it.
// While one material turns into the next, both are drawn on one body, part way between their two shapes.
int mat=-1;              // the one being drawn
float gone(int i){return smoothstep(0.,1.,uMix[i]);} // how far a bar's body has gone over to the next
bool here(int k){return uFromState==k||uToState==k;}
float share(int k,int i){return (uFromState==k?1.-gone(i):0.)+(uToState==k?gone(i):0.);} // how much of a bar's shape is this material's
float tuft(vec2 p){vec2 q=p-vec2(4.,12.);float a=q.x/4.+q.y/6.4,b=q.y/6.4-q.x/4.;return pow(abs(sin(PI*a)*sin(PI*b))+.0004,.42);}
vec3 knap(int k,int i){ // the planes a shard is struck along: which way each faces, and how far out it sits
  float f=float(k),b=float(i),h=hash(vec2(f*1.7+3.,b*3.1+1.)),h2=hash(vec2(f+20.,b*5.3+2.));
  float an=f*.7854+.22+(h-.5)*.30;vec2 v=vec2(cos(an),sin(an));return vec3(v,3.75+6.*abs(v.y)*(.93+.12*h2)+(h2-.5)*.35);}
vec3 chip(int k,int i){ // the flakes struck off its edges, shallow and wide: middle and radius
  int e=k<8?k:(k==8?0:k==9?4:k==10?7:3);vec3 w=knap(e,i);float f=float(k),b=float(i),h=hash(vec2(f*3.+7.,b+4.)),h2=hash(vec2(f+9.,b*2.+6.)),r=1.3+2.*h2;
  vec2 t=vec2(-w.y,w.x);float side=smoothstep(.75,.15,abs(w.y)),s=6.*sign(w.y)*w.x*(1.-side)+side*(k<8?-3.4:3.4)+(h-.5)*3.6;
  return vec3(w.xy*(w.z+r-.32-.42*h)+t*s,r);}
float body(vec2 p,int i,bool bitten){
  float bar_=pill(p,i),all_=bar_,b=float(i),d,w;vec2 q=p-mid(i);
  if((w=uBody[i].x)>0.){d=bar_; // mercury: it wobbles, and beads pull away from the ends
    d+=.34*sin(q.y*.62-T*7.+b*1.4)*(.5+.5*abs(q.x)/4.)+.16*sin(q.y*1.35+T*9.+b);
    float s=fract((T-1.55)/.95+b*.13),out_=1.-pow(1.-s,2.2),e=(i&1)==0?-1.:1.;
    d=smin(d,length(q-vec2(1.1+.9*sin(b*2.3),e*(8.9+3.3*out_)))-mix(1.5,.82,out_),1.5);
    if(i==0||i==4)d=smin(d,length(q-vec2(i==0?-3.2-2.4*out_:3.2+2.4*out_,-e*4.6+out_))-mix(1.3,.70,out_),1.3);all_+=w*(d-bar_);}
  if((w=uBody[i].y)>0.){d=bar_; // amber: it sags, runs and hangs in drops
    d+=.26*sin(q.y*.55-T*4.+b*1.7)-.42*smoothstep(-7.,7.,q.y);
    float g=smoothstep(-.05,.42,fract((T-2.5)/1.9));
    for(int k=0;k<2;k++){if(k==1&&i>0)break;float h=hash(vec2(b*3.+float(k),8.)),x=k==1?-1.9:1.5+.7*h,l=9.2+(1.8+3.1*h)*g;
      vec2 c=q-vec2(x,clamp(q.y,6.,l));d=smin(d,length(c)-.52,1.9);d=smin(d,length((q-vec2(x,l))*vec2(1.,.86))-(.62+.42*g),.9);}all_+=w*(d-bar_);}
  if((w=uBody[i].z)>0.)all_+=w*(.62-.60*tuft(p)); // velvet: stuffed, and pulled in at every seam
  if((w=uBody[i].w)>0.){ // obsidian: a shard, all straight breaks and bites
    d=-1e3;for(int k=0;k<8;k++){vec3 f=knap(k,i);d=max(d,dot(q,f.xy)-f.z-pop[i]*abs(f.y));}
    if(bitten)for(int k=0;k<12;k++){vec3 c=chip(k,i);d=max(d,c.z-length(q-c.xy));}all_+=w*(d-bar_);}
  return all_;}
float body(vec2 p,int i){return body(p,i,true);}
float hull(vec2 p,int i){return body(p,i,false);} // what the bar behind is cut to
float cut(vec2 p,int i){float d=body(p,i);return i==0?d:max(d,1.2-hull(p,i-1));}
bool away(vec2 p,int i){return pill(p,i)>(here(3)?5.8:here(1)?3.8:3.)||(i>0&&pill(p,i-1)<-2.6);} // this bar cannot reach here
float unit(){return 40./size.x;}
float ink(float d,float w){return clamp(.5-d/w,0.,1.);}
int owner(vec2 p,out float d){d=1e3;int o=0;for(int i=0;i<5;i++){float c=cut(p,i);if(c<d){d=c;o=i;}}return o;}
// The same field with its creases rounded off, for the surface.
float smax(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return max(a,b)+h*h*k*.25;}
float field(vec2 p,int i){float d=body(p,i);return i==0?d:smax(d,1.2-hull(p,i-1),1.7);}
// Which way the bevelled surface faces, read from the slope of the field.
vec3 skin(vec2 p,int i){
  const float e=.12;float R=i==0?3.7:1.35;
  vec2 g=vec2(field(p+vec2(e,0),i)-field(p-vec2(e,0),i),field(p+vec2(0,e),i)-field(p-vec2(0,e),i))/(2.*e);
  vec2 n=g*clamp(1.+field(p,i)/R,0.,1.);float l=length(n);if(l>.995)n*=.995/l;
  return vec3(n,sqrt(1.-dot(n,n)));}
// The shade the bar in front throws on this one.
float shade(vec2 p,int i){return i==0?1.:mix(.55,1.,smoothstep(1.1,3.2,body(p,i-1)));}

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
float whole(vec2 p){float d=1e3;for(int i=0;i<5;i++)d=min(d,here(1)||here(3)?body(p,i):pill(p,i));return d;} // the logo without its gaps
float thrown(vec2 p){float a=1e3,b=1e3;for(int i=0;i<5;i++){a=min(a,here(1)||here(3)?body(p-vec2(0,.5),i):pill(p-vec2(0,.5),i));b=min(b,pill(p-vec2(.4,2.6),i));}
  float s=1.-smoothstep(-2.6,4.6,b);return (.55*s*s+.45*pow(1.-smoothstep(-.8,1.5,a),2.))*mix(.28,1.,smoothstep(-1.,.4,whole(p)));} // the gaps stay light
vec3 ground(vec2 p,float much){vec2 q=abs(p-12.);if(max(q.x,q.y)>19.4)return bg;return bg*(1.-much*(night>.5?1.7:1.)*thrown(p));}
// Liquid flow with no seams: each turn folds the last.
vec2 swirl(vec2 q,float t){for(int j=1;j<6;j++){float f=float(j);q+=vec2(sin(f*q.y*1.15+t*.9+f*1.7),cos(f*q.x*1.05-t*.75+f*2.3))*.62/f;}return q;}

// ---------- 7 Satin, the baseline: one calm, lit body that divides like a cell. Two bars being born are one shape,
// pinched from both ends along the line it will break on until a short neck is left. The neck snaps, and the cut is
// the logo's own gap.
float bar(vec2 p,int i){vec2 q=p-vec2(at[i],12.);float k=pop[i];q.y-=clamp(q.y,-tall[i]-k,tall[i]+k);return length(q)-wide[i]+k*.1;}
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
  for(int i=4;i>=0;i--){if(away(p,i))continue;
    float m=pull(p)*share(mat,i),own=body(p,i),tooth=abs(fract(along(p,i)*28./49.133)-.5)*2.;tooth=pow(tooth,2.6);
    float out_=own-(tooth*1.15-.12)*m*smoothstep(-1.2,-.1,own);
    float d=i==0?out_:max(out_,1.25-hull(p,i-1)+.25*m*(noise(vec2(p.y*1.7,T*3.+float(i)))-.3));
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

// ---------- 1 Liquid mercury: heavy, bright and never quite still. It wobbles, beads break off its ends, and one crisp
// studio light rolls from bar to bar.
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
  for(int i=4;i>=0;i--){if(away(p,i))continue;
    vec2 w=waves(p+float(i)*2.3);float d=cut(p+w*.08,i),a=ink(d,u*1.3);if(a<=0.)continue;
    vec3 n=skin(p+w*.08,i);n=normalize(vec3(n.xy*.97+w*vec2(.105,.075)*(.25+n.z),n.z+.02));
    float roll=mix(-1.5,1.5,fract(T*.72-float(i)*.085+.35));
    vec3 q=mirror(n);
    vec3 c=vec3(room(normalize(q+vec3(.004,0,0)),.012,roll),room(q,.012,roll),room(normalize(q-vec3(.004,0,0)),.012,roll));
    float rim=1.-n.z;c*=mix(vec3(.80,.835,.88),vec3(1.),fresnel(n.z));
    c*=mix(1.,.38,smoothstep(.55,.95,rim)*(night>.5?.35:.9));
    c*=mix(1.,shade(p,i),.85);
    col=mix(col,film(c*.92),a);}
  return col;}

// ---------- 2 Thermal: a heatmap you could pick up. Every reading is a block, the hotter the taller, and warm fronts
// run through the bars and lift them.
vec3 heat(float t){t=clamp(t,0.,1.);
  vec3 c=mix(vec3(.030,.014,.115),vec3(.20,.015,.42),smoothstep(0.,.20,t));
  c=mix(c,vec3(.66,.03,.47),smoothstep(.17,.40,t));c=mix(c,vec3(.95,.20,.10),smoothstep(.36,.58,t));
  c=mix(c,vec3(1.,.55,.04),smoothstep(.56,.76,t));c=mix(c,vec3(1.,.90,.35),smoothstep(.74,.91,t));return mix(c,vec3(1.,1.,.90),smoothstep(.90,1.,t));}
const float CELL=4./3.;
float reading(vec2 id){vec2 p=(id+.5)*CELL;float a=T*4.2,m=0.;
  m+=exp(-dot(p-vec2(5.+4.*sin(a*.7),12.+7.*cos(a*.9)),p-vec2(5.+4.*sin(a*.7),12.+7.*cos(a*.9)))*.045);
  m+=.85*exp(-dot(p-vec2(15.+6.*cos(a*.8),12.-7.*sin(a*.6)),p-vec2(15.+6.*cos(a*.8),12.-7.*sin(a*.6)))*.05);
  m+=.34*(.5+.5*sin(p.y*.62-a*2.+p.x*.35));
  return clamp(m*.80+(hash(id+floor(T*9.)*.37)-.5)*.10+(hash(id)-.5)*.14,.03,1.);}
int blockOf(vec2 id){vec2 c=(id+.5)*CELL;if(abs(c.y-12.)>10.||c.x<0.||c.x>24.)return -1;int i=clamp(int(ceil((c.x-8.)/4.)),0,4);if(cut(c,i)<-.12)return i;return i<4&&cut(c,i+1)<-.12?i+1:-1;}
vec3 thermal(vec2 p){
  float u=unit(),glow=0.;vec3 col=ground(p-vec2(0,.6),.40);if(whole(p)>3.2)return col;
  {vec2 id=floor(p/CELL);for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 k=id+vec2(x,y);if(blockOf(k)<0)continue;float t=reading(k),l=length(p-(k+.5)*CELL);glow+=t*t*exp(-l*l*.55);}}
  col=night>.5?col+vec3(.85,.20,.10)*glow*.16:col*mix(vec3(1),vec3(1.,.66,.60),clamp(glow*.42,0.,1.));
  float cx=floor(p.x/CELL),fx=abs(p.x/CELL-cx-.5)*CELL;
  // Seen a little from above: the block in front hides the foot of the one behind.
  for(int j=2;j>-2;j--){
    float r=floor(p.y/CELL)+float(j);vec2 id=vec2(cx,r);int i=blockOf(id);if(i<0)continue;
    float t=reading(id),rise=2.05*share(mat,i),up=.16+rise*t*t,half_=CELL*.5-.055;
    vec2 q=vec2(fx,p.y-(r+.5)*CELL+up);vec2 b=vec2(half_,half_);
    vec2 k=abs(q)-b+.16;float top=length(max(k,0.))+min(max(k.x,k.y),0.)-.16;
    vec2 q2=vec2(fx,q.y-up*.5),k2=abs(q2)-b-vec2(0,up*.5)+.16;float all_=length(max(k2,0.))+min(max(k2.x,k2.y),0.)-.16;
    float a=ink(all_,u*1.2);if(a<=0.)continue;
    float on=ink(top,u*1.2);vec3 hue=heat(t);
    vec3 lid=hue*(.80+.34*t)+vec3(.10)*smoothstep(half_,-half_,q.y)*(.3+t),wall=heat(t*.86)*(.34+.24*t)*mix(1.,.55,clamp((q.y-half_)/max(up,.01),0.,1.));
    lid+=(hue*.6+.16)*smoothstep(-.20,-.03,top)*smoothstep(.1,-half_,q.y);                        // light along the back edge
    vec3 c=mix(wall,lid,on);
    // A taller neighbour throws its shade across.
    float left=blockOf(id-vec2(1,0))>=0?reading(id-vec2(1,0)):0.;float over=clamp((left*left-t*t)*rise,0.,1.);
    float lx=(p.x/CELL-cx)*CELL;c*=1.-.45*over*smoothstep(.9,.1,lx);
    c=film(lin(c));
    if(a>=.98)return c;
    // The edge of a block shows what stands behind it.
    vec3 back=col;float t3;for(int m=1;m<3;m++){vec2 id3=id-vec2(0,float(m));if(blockOf(id3)<0)continue;t3=reading(id3);float up3=.16+rise*t3*t3;if(p.y>(id3.y)*CELL-up3){back=film(lin(heat(t3*.86)*.22));break;}}
    return mix(back,c,a);}
  return col;}

// ---------- 3 Amber: tree resin. It sags and hangs in drops, light goes in at the top and comes out honey at the foot,
// and there are bubbles in it, and something that did not get out in time.
float seg(vec2 p,vec2 a,vec2 b){vec2 v=b-a,w=p-a;return length(w-v*clamp(dot(w,v)/dot(v,v),0.,1.));}
float ant(vec2 p){ // the lodger, 5 units long
  p=mat2(.88,.47,-.47,.88)*p;vec2 m=vec2(abs(p.x),p.y);
  float d=length(p*vec2(1.,.72)-vec2(0,1.12))-.62;d=min(d,length(p*vec2(1.,.8)-vec2(0,-.28))-.36);d=min(d,length(p-vec2(0,-1.25))-.44);d=min(d,seg(p,vec2(0,-1.),vec2(0,1.))-.12);
  for(int k=0;k<3;k++){float f=float(k)-1.;vec2 a=vec2(.2,-.3+f*.22),b=vec2(1.15,-.45+f*.75),c=vec2(1.65,-.2+f*1.35);d=min(d,min(seg(m,a,b),seg(m,b,c))-.075);}
  return min(d,min(seg(m,vec2(.15,-1.55),vec2(.62,-2.05)),seg(m,vec2(.62,-2.05),vec2(.75,-2.6)))-.06);}
vec3 amber(vec2 p){
  float u=unit();vec3 col=ground(p,.22),l=key();
  {float b=1e3;for(int i=0;i<5;i++)b=min(b,body(p-vec2(.5,2.4),i));float g=smoothstep(1.8,-2.4,b);
   col=night>.5?col+vec3(.26,.095,.008)*g*.6:col*mix(vec3(1),vec3(1.12,.86,.46),g*.85);}
  for(int i=4;i>=0;i--){if(away(p,i))continue;
    float d=cut(p,i),a=ink(d,u*1.2);if(a<=0.)continue;
    vec3 n=skin(p,i);vec2 q=p-mid(i);float full=i==0?1.:.70;
    float thick=full*(.12+1.35*n.z*n.z);
    vec2 deep=p-n.xy*1.3,s=swirl(deep*.11+float(i)*2.1,T*.5);
    float veil=.5+.5*sin(s.x*2.2+s.y*1.6);thick*=.72+.60*veil;
    // Lit from above and behind: dark honey at the head, and the light gathers low down, opposite the lamp.
    float low=smoothstep(-9.,11.,q.y),lens=pow(clamp(dot(n.xy,vec2(.35,.94))*.62+.42,0.,1.),1.6);
    vec3 soak=exp(-vec3(.42,1.75,6.2)*thick*(1.55-.85*low));
    vec3 c=soak*vec3(1.10,.90,.50)*(.42+.95*lens+.35*low)+vec3(1.,.46,.03)*lens*.34;
    c+=vec3(1.,.72,.20)*pow(lens,4.)*(1.-n.z*.5)*.75;                                            // the light it gathers
    c+=vec3(1.,.55,.10)*smoothstep(.50,.0,-d)*.22;
    // Bubbles, each a bright ring with a dark one round it.
    for(int k=0;k<3;k++){float f=float(k),b=float(i);vec2 h=hash2(vec2(f*2.+b*7.,3.+b));float r=.18+.30*h.x;
      vec2 o=vec2(i==0?mix(-2.4,2.6,h.y):mix(1.6,3.1,h.y),mix(8.,-8.,fract(h.x*3.7+f*.33+T*.10)));float e=length(deep-mid(i)-o);
      c*=1.-.40*smoothstep(.09,.0,abs(e-r))*step(d,-.4);c+=vec3(1.,.85,.45)*(smoothstep(r,.0,length(deep-mid(i)-o-vec2(.06,.10)*r))*.35+smoothstep(.10,.0,length(deep-mid(i)-o+r*vec2(.4,.45)))*.9)*step(d,-.4);}
    if(i==0){float b=ant(deep-vec2(3.9,11.3)+.10*vec2(sin(T*1.3),0.)),in_=smoothstep(.10,-.05,b);c=mix(c,vec3(.030,.010,.002)+c*.06,in_*.94);c*=1.-.28*smoothstep(1.1,0.,b);}
    vec3 r=mirror(n);
    c+=studio(r,.02)*(fresnel(n.z)*.55+.010)*vec3(1.,.93,.78)+pow(clamp(dot(r,l),0.,1.),90.)*1.1*vec3(1.,.96,.86);
    c*=mix(1.,shade(p,i),.5);
    col=mix(col,film(c),a);}
  return col;}

// ---------- 4 Velvet: buttoned upholstery. It is stuffed, every seam pulls it in, and the pile does what pile does:
// black where you look into it, bright where it turns away.
vec3 velvet(vec2 p){
  float u=unit();vec3 col=ground(p,.34),l=normalize(vec3(-.55+.5*sin(T*2.),-.75,.42));
  for(int i=4;i>=0;i--){if(away(p,i))continue;
    float fur=noise(p*9.+float(i)*9.)*.55+noise(p*19.)*.45,d=cut(p,i)-(fur-.5)*.20,a=smoothstep(.09,-.07,d);if(a<=0.)continue;
    const float e=.16;float puff=tuft(p);
    vec2 g=vec2(tuft(p+vec2(e,0))-tuft(p-vec2(e,0)),tuft(p+vec2(0,e))-tuft(p-vec2(0,e)))/(2.*e);
    vec3 k=skin(p,i);vec3 n=normalize(vec3(k.xy*1.05-g*1.55*share(mat,i),k.z*.85+.12));
    // The hairs lean downhill, and a slow stroke lays them over.
    float stroke=exp(-pow((p.y*.8+p.x*.5-mix(-8.,34.,fract((T-2.9)*.9)))*.16,2.));
    vec2 lean=(vec2(noise(p*.45+float(i)*3.),noise(p*.45+17.))-.5)*.9+vec2(.10,.30)*stroke;
    float grain=noise(p*vec2(13.,8.)+n.xy*4.)*.5+hash(floor(p*24.))*.5;
    vec3 t=normalize(vec3(n.xy+lean*.42,n.z));
    float away=1.-clamp(t.z,0.,1.),lit=clamp(dot(t,l)*.70+.34,0.,1.);
    float sheen=pow(away,1.7)*(.20+1.25*lit);
    vec3 c=vec3(.0035,.0075,.085)*(.10+.75*lit)*(.6+.8*grain);
    c+=vec3(.045,.115,.86)*sheen*(.35+1.25*grain)*1.30+vec3(.42,.56,1.)*pow(away,3.2)*lit*(.30+1.1*grain)*1.35;
    c*=mix(.10,1.,smoothstep(.02,.52,mix(.6,puff,share(mat,i))));                                                       // the seams go deep
    // The button: the same cloth over a small dome.
    vec2 q=p-vec2(4.,12.),m=vec2(q.x/4.+q.y/6.4,q.y/6.4-q.x/4.),f=m-floor(m+.5);vec2 o=vec2((f.x-f.y)*2.,(f.x+f.y)*3.2);float b=length(o)/.62;
    if(b<1.){vec3 bn=vec3(o/.62,sqrt(1.-b*b));float ba=1.-bn.z,bl=clamp(dot(bn,l)*.7+.35,0.,1.);
      vec3 bc=vec3(.004,.010,.11)*(.5+bl)+(vec3(.05,.13,.9)*pow(ba,1.5)+vec3(.35,.48,1.)*pow(ba,4.))*(.15+1.2*bl)*(.6+.8*grain);c=mix(c,bc,smoothstep(1.,.86,b)*share(mat,i));}
    c*=mix(.25,1.,smoothstep(1.1,2.6,i==0?9.:body(p,i-1)));
    c+=(night>.5?vec3(.10,.19,.80):vec3(.03,.07,.45))*smoothstep(-.55,.0,d)*(.4+.8*grain);        // light caught in the hairs at the outline
    col=mix(col,film(c),a);}
  return col;}

// ---------- 5 Obsidian: volcanic glass, struck off a block. Straight breaks, bites with rings in them, edges like
// blades; a white light sweeps over and whatever it lines up with flashes.
vec3 face(int k,int i,out float off){ // inner planes, nearly flat and sloped
  float f=float(k),h=hash(vec2(f,float(i)*3.+1.)),h2=hash(vec2(f+40.,float(i)*5.+2.));float tilt,an;
  if(k<4){tilt=.13+.13*h;an=f*1.571+.5+h2*.9;}else{tilt=.42+.16*h;an=(f-4.)*1.0472+(h2-.5)*.8;}
  off=4.*(k<4?.80:.84)+.5*(h2-.5);return vec3(cos(an)*tilt,sin(an)*tilt,sqrt(1.-tilt*tilt));}
vec3 obsidian(vec2 p){
  float u=unit();vec3 col=ground(p,.36);
  float sweep=mix(-7.,80.,fract((T-3.56)*.79));
  for(int i=4;i>=0;i--){if(away(p,i))continue;
    float d=cut(p,i),a=ink(d,u*1.1);if(a<=0.)continue;
    vec2 q=p-mid(i);float z1=1e3,z2=1e3,o1,ring=0.;vec3 n=vec3(0,0,1),m=n;
    for(int k=0;k<18;k++){vec3 f;float z;
      if(k<10){f=face(k,i,o1);z=(o1-dot(f.xy,q)+6.*abs(f.y))/f.z;}
      else{vec3 w=knap(k-10,i);float t=.80;f=vec3(w.xy*t,.60);z=(.42+t*(w.z-dot(w.xy,q)))/.60;}                 // the breaks the outline is made of
      if(z<z1){z2=z1;m=n;z1=z;n=f;}else if(z<z2){z2=z;m=f;}}
    for(int k=0;k<12;k++){vec3 c=chip(k,i);vec2 v=q-c.xy;float r=length(v)-c.z; // a flake leaves a hollow with rings in it
      if(r<2.4){float z=.12+r*(.55+.34*r);if(z<z1){z2=z1;m=n;z1=z;ring=1.;n=normalize(vec3(-normalize(v)*(.62+.24*r-.10*sin(r*9.)),.66));}else if(z<z2){z2=z;m=normalize(vec3(-normalize(v)*(.62+.24*r),.66));}}}
    if(i>0){ // the side toward the front bar, struck off in lengths
      float e=hull(p,i-1)-1.2,sg=floor((p.y+float(i)*1.7)/3.6);vec2 dir=normalize(vec2(1.,(hash(vec2(sg,float(i)))-.5)*.5));
      vec3 f=normalize(vec3(-dir*.74,.68));float z=.40+e*1.3;if(z<z1){z2=z1;m=n;z1=z;n=f;ring=0.;}else if(z<z2){z2=z;m=f;}}
    vec2 slope=m.xy/m.z-n.xy/n.z;float edge=(z2-z1)/max(length(slope),.05);
    vec3 eye=normalize(vec3((p-12.)*.040+(p-mid(i))*vec2(.10,.055),-1.));
    vec3 flat_=normalize(n+vec3((noise(p*.55+n.xy*9.*(1.-ring))-.5)*.07,(noise(p*.55+n.xy*9.*(1.-ring)+30.)-.5)*.07,0));
    vec3 r=reflect(eye,flat_);r.z=abs(r.z);
    float f=fresnel(n.z),at=dot(p,vec2(.86,.42))-sweep,pass_=exp(-at*at*.045),glow=studio(r,.05);
    vec3 c=vec3(.0030,.0031,.0037)+glow*(f*.95+.0055)*vec3(.94,.97,1.);
    float lamp=clamp(dot(n,normalize(vec3(key().xy*1.2,.55))),0.,1.);c+=vec3(.92,.96,1.)*(.22*pow(lamp,9.)+.007*lamp);
    float lean=smoothstep(.55,.98,dot(normalize(n.xy+1e-4),normalize(vec2(sin(T*3.+float(i)),-.75)))*.5+.5);
    c+=vec3(1.)*pass_*lean*(.03+.44*pow(1.-n.z,1.2));
    vec3 b=normalize(n+m);float catch_=.10+.90*pow(clamp(dot(b,normalize(key()+vec3(0,0,1.))),0.,1.),3.);
    c+=vec3(.95,.98,1.)*smoothstep(.030+u*.5,.0,edge)*(.022*catch_+1.7*pass_*pass_*pass_*(.25+catch_));
    c+=(night>.5?vec3(.42,.45,.52):vec3(.05,.055,.065))*smoothstep(.13,.02,abs(d+.07))*(.45+2.2*pass_);
    c*=mix(1.,mix(.4,1.,smoothstep(1.,2.6,i==0?9.:hull(p,i-1))),.7);
    col=mix(col,film(c),a);}
  return col;}

vec3 pass(int k,vec2 p){
  vec3 c;
  if(k==0)c=ferro(p);else if(k==1)c=mercury(p);else if(k==2)c=thermal(p);else if(k==3)c=amber(p);
  else if(k==4)c=velvet(p);else if(k==5)c=obsidian(p);else if(k==6)c=flatLogo(p,unit());else c=satin(p);
  return c;}

// ---------- The morph. No edge travels across: the new material breaks out in patches, and the patches grow into each
// other. Both materials stand on the same body under the same lights, and that body bends while it happens.
float simplex(vec2 v){ // -1 to 1
  vec2 i=floor(v+dot(v,vec2(.36602540))),a=v-i+dot(i,vec2(.21132487)),o=a.x>a.y?vec2(1,0):vec2(0,1),b=a-o+.21132487,c=a-.57735027;
  vec3 h=max(.5-vec3(dot(a,a),dot(b,b),dot(c,c)),0.),an=6.2831853*vec3(hash(i),hash(i+o),hash(i+1.));h*=h;h*=h;
  return 99.*dot(h,vec3(dot(a,vec2(cos(an.x),sin(an.x))),dot(b,vec2(cos(an.y),sin(an.y))),dot(c,vec2(cos(an.z),sin(an.z)))));}
vec2 curl(vec2 p){const float e=.05;float n=simplex(p);return vec2(simplex(p+vec2(0,e))-n,n-simplex(p+vec2(e,0)))/e;}
float turn(vec2 p,int o){ // when each point goes, 0 first and 1 last, with no direction to it
  p+=vec2(uMorphSeed*17.3+float(o)*5.1,uMorphSeed*9.7-float(o)*3.3);
  if(uToState==5){ // glass goes in splinters
    vec2 q=p*.5+.25*vec2(simplex(p*.3),simplex(p*.3+9.)),c=floor(q);float b=9.,h=0.,l2=9.;
    for(int a=0;a<9;a++){vec2 k=c+vec2(a%3-1,a/3-1),v=k+hash2(k)-q;float l=dot(v,v);if(l<b){l2=b;b=l;h=hash(k+3.);}else l2=min(l2,l);}
    return h*.72+.28*smoothstep(.5,0.,sqrt(l2)-sqrt(b));}
  float n=simplex(p*.21)+.42*simplex(p*.52+4.);return smoothstep(-.95,.95,n);}
void main(){
  vec2 p=vec2(gl_FragCoord.x,size.y-gl_FragCoord.y)*unit()-8.;
  vec2 q=p,g=vec2(0);float w=1.,rim=0.,d=0.;int o=0;
  if(uFromState!=uToState){
  float x=clamp((p.x-4.)/4.,0.,4.);int i0=int(min(floor(x),3.));float near=mix(uMix[i0],uMix[i0+1],x-float(i0));
  // The body itself is stirred, most at half way: one bend for both materials, so their outlines agree.
  q=p+curl(p*.17+uMorphSeed*7.)*sin(PI*near)*.13;
  o=owner(q,d);float t=uMix[o];
  w=smoothstep(.1,.9,near);
  float air=smoothstep(.1,1.3,d);
  if(air<1.&&t>0.&&t<1.){
    vec2 k=q+curl(q*.3+uMorphSeed*3.+t*.5)*(uToState==5?0.:.10); // its edge is folded, but for glass
    float f=turn(k,o),fx=turn(k+vec2(.2,0),o)-f,fy=turn(k+vec2(0,.2),o)-f,far=length(vec2(fx,fy))/.2;
    float gap=mix(-.10,1.10,t)-f,off=gap/clamp(far,.06,.9); // off: how far this point is from the edge, in grid units
    w=mix(uToState==6?smoothstep(0.,1.,t*1.5-f*.5):smoothstep(-.10,.10,off),w,air); // going flat, the light just drains out
    rim=exp(-off*off*5.)*smoothstep(0.,.12,t)*smoothstep(1.,.88,t)*(1.-air)*(uToState==6?.25:1.);g=vec2(fx,fy)/max(far*.2,1e-4);
  }else if(air<1.)w=mix(t,w,air);}
  // The edge is a lip that bends what lies on both sides of it.
  vec3 c=vec3(0);
  for(int j=0;j<2;j++){
    float much=j==0?1.-w:w;if(much<=.002)continue;
    mat=j==0?uFromState:uToState;
    c+=much*pass(mat,q+g*rim*(j==0?-.55:.55)*smoothstep(0.,-1.,d));}
  vec3 hot=uToState==0?vec3(.02):uToState==1?vec3(.95,.97,1.):uToState==2?vec3(1.,.62,.16):uToState==3?vec3(1.,.70,.20):uToState==4?vec3(.22,.38,1.):uToState==5?vec3(.85,.88,.95):tone[o];
  c=mix(c,hot,rim*rim*.42*ink(d,unit()));
  outColor=vec4(c,1);
}`

export { fragment, vertex }
