# Pass 3: one line weight only. Tone comes from breaks in each line (like the print), not from widths.
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as ndi
g=np.load('tone.npy'); land=ndi.binary_erosion(np.load('land.npy'),iterations=2,border_value=1)
v=g.copy(); vals=np.sort(v[land]); v=np.searchsorted(vals,v)/len(vals); v[~land]=1
h,w=v.shape
PAD=900; PADR=700; SL=170
ev=np.ones((h,PAD+w+PADR)); el=np.zeros((h,PAD+w+PADR),bool); ev[:,PAD:PAD+w]=v; el[:,PAD:PAD+w]=land
def fill(x,src,d):
    sh=int(round(d*0.10)); ev[sh:,x]=v[:h-sh,src]; el[sh:,x]=land[:h-sh,src]
for x in range(PAD):
    d=PAD-x; k=d%(2*SL); fill(x,(k if k<SL else 2*SL-1-k),d)
for i in range(PADR):
    d=i+1; k=d%(2*SL); fill(PAD+w+i,w-1-(k if k<SL else 2*SL-1-k),d)
ev=ndi.gaussian_filter(ev,(0,6))*(1)+0  # soften seams sideways only
v,land=ev,ndi.binary_closing(el,iterations=3,border_value=1); h,w=v.shape
lab,n=ndi.label(land); land=lab==(np.argmax(np.bincount(lab.ravel())[1:])+1)
STEP=22; LEVELS=4
def render(P=4.8,R=1.0,lw=0.42,theme='night',scale=2,W=1920,H=1020,k=1600/1340,SM=2.5,gamma=1.25,card=True,seed=3):
    bg={'night':(32,31,29),'day':(244,242,238)}[theme]
    ink=np.array({'night':(158,153,144),'day':(40,38,35)}[theme],float)
    mw=w/k; mh=h/k; oy=H-mh
    top=np.argmax(land.any(1)); cx=np.mean(np.where(land[top])[0])
    ox=W/2-cx/k
    cols=int(W/P)+1; rows=int(H/R)+1
    ys=(np.arange(rows)*R+R/2-oy)*k; xs=(np.arange(cols)*P+P/2-ox)*k
    inside=((ys>=0)&(ys<h))[:,None]&((xs>=0)&(xs<w))[None,:]
    yi=np.clip(ys.astype(int),0,h-1); xi=np.clip(xs.astype(int),0,w-1)
    vb=ndi.gaussian_filter(v,SM)
    dark=np.clip(1-vb[yi[:,None],xi[None,:]],0,1); dark=np.clip((dark-0.28)/0.44,0,1); dark=dark*dark*(3-2*dark)
    L=land[yi[:,None],xi[None,:]]&inside
    # keep the outline: a band just inside the skyline is always lined; lit rock keeps short dashes
    band=L & ~ndi.binary_erosion(L,structure=np.ones((int(14/R),1)),border_value=1)
    dark[band]=np.maximum(dark[band],0.9)
    dark[~L]=0
    # each column is cut into cells of S rows; a dash fills dark*S of each cell (one weight, tone = breaks)
    S=STEP; ph=(np.random.default_rng(seed).random(cols)*S).astype(int)
    rr=np.arange(rows)[:,None]+ph[None,:]
    cell=rr//S; pos=rr%S
    cell_c=np.clip(cell*S-ph[None,:]+S//2,0,rows-1)
    dc=np.take_along_axis(dark,cell_c,0)
    dc=np.round(dc*LEVELS)/LEVELS
    on=((pos< np.round(dc*S))&L)|band
    Ws,Hs=W*scale,H*scale; X=np.arange(Ws)/scale; Y=np.arange(Hs)/scale
    ci=np.minimum((X/P).astype(int),cols-1); dx=np.abs(X-(ci+0.5)*P); ri=np.minimum((Y/R).astype(int),rows-1)
    a=np.clip((lw*P/2-dx)*scale+0.5,0,1)[None,:]*on[ri[:,None],ci[None,:]]
    img=np.array(bg,float)*(1-a[...,None])+ink*a[...,None]
    im=Image.fromarray(img.astype(np.uint8)).resize((W,H),Image.LANCZOS)
    if card:
        d=ImageDraw.Draw(im); c=(27,26,24) if theme=='night' else (250,249,246); e=(54,52,49) if theme=='night' else (222,219,213)
        d.rounded_rectangle((80,690,510,940),12,fill=c,outline=e)
    return im
if __name__=='__main__':
    out=[]
    for name,kw in [('C','{}'),('C-day',"dict(theme='day')")]:
        im=render(**eval(kw)); im.save(f'{name}.png'); out.append(im)
    s=Image.new('RGB',(1920,1020*2+40),(255,255,255))
    for i,im in enumerate(out): s.paste(im,(0,i*1040))
    s.resize((1600,int(s.height*1600/1920)),Image.LANCZOS).save('tre-cime-pass3.png')
