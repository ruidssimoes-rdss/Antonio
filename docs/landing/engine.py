# Today's landing engine (continuous lines, width = shade, light on a surface, snow = no line),
# fed the Tre Cime shape instead of noise. Sky left hollow.
import numpy as np, sys
from PIL import Image, ImageDraw
from scipy import ndimage as ndi
sys.argv=['x']; import render3 as r
v,land=r.v,r.land; h,w=v.shape
MIX=0.7
Q=np.array([0,0.14,0.3,0.48,0.66,0.84])
def fbm(shape,seed=21779,octaves=5,base=48):
    g=np.random.default_rng(seed); out=np.zeros(shape); a=0.5; s=base; n=0
    for i in range(octaves):
        z=ndi.gaussian_filter(g.standard_normal(shape),s); z/=z.std()+1e-9
        out+=a*z; n+=a; a*=0.5; s/=2.1
    return out/n
def field(W=1920,H=1020,P=3.2,R=2.0,k=1600/1340,photo=0.55,relief=6.0):
    mw=w/k; mh=h/k; oy=H-mh
    top=np.argmax(land.any(1)); cx=np.mean(np.where(land[top])[0]); ox=W/2-cx/k
    cols=int(W/P)+1; rows=int(H/R)+1
    ys=(np.arange(rows)*R+R/2-oy)*k; xs=(np.arange(cols)*P+P/2-ox)*k
    inside=((ys>=0)&(ys<h))[:,None]&((xs>=0)&(xs<w))[None,:]
    yi=np.clip(ys.astype(int),0,h-1); xi=np.clip(xs.astype(int),0,w-1)
    L=land[yi[:,None],xi[None,:]]&inside
    lum=ndi.gaussian_filter(v,5)[yi[:,None],xi[None,:]]
    # surface: rock relief from noise (as today) plus the photo's light and shade as shape
    z=(1-photo)*fbm((rows,cols))*0.5+photo*lum
    dzx=ndi.sobel(z,1)/8*relief*cols/120; dzy=ndi.sobel(z,0)/8*relief*rows/120
    m=np.sqrt(dzx**2+dzy**2+1); nx,ny,nz=-dzx/m,-dzy/m,1/m
    # snow and pale scree: the brightest rock in the photo, no line (as today's snow)
    snow=(ndi.gaussian_filter(v,3)[yi[:,None],xi[None,:]]>0.86)&L
    snow=ndi.binary_opening(snow,iterations=1)
    pdk=1-ndi.gaussian_filter(v,7)[yi[:,None],xi[None,:]]
    vpos=(np.arange(rows)*R/H)[:,None]
    return dict(pdk=pdk,W=W,H=H,P=P,R=R,cols=cols,rows=rows,L=L,nx=nx,ny=ny,nz=nz,snow=snow,vpos=vpos)
def frame(f,lightT=0.0,theme='night',scale=2,card=True):
    lx=np.sin(lightT)*0.85; ly=-0.35; lz=0.55; lm=np.sqrt(lx*lx+ly*ly+lz*lz); lx,ly,lz=lx/lm,ly/lm,lz/lm
    lam=np.maximum(0,f['nx']*lx+f['ny']*ly+f['nz']*lz)
    shade=0.62*(1.3-0.95*lam)
    tone=np.clip(MIX*f['pdk']*1.15+(1-MIX)*shade,0,1)
    tone=np.where(f['snow'],0,tone)
    thin=0.62 if theme=='night' else 1.0
    wpx=Q[np.minimum(5,np.round(tone*5.6).astype(int))]*f['P']*thin
    wpx[~f['L']]=0
    bg={'night':(32,31,29),'day':(244,242,238)}[theme]
    ink=np.array({'night':(150,145,136),'day':(52,50,47)}[theme],float)
    W,H,P,R=f['W'],f['H'],f['P'],f['R']
    X=np.arange(W*scale)/scale; Y=np.arange(H*scale)/scale
    ci=np.minimum((X/P).astype(int),f['cols']-1); dx=X-ci*P   # left-aligned like today's fillRect
    ri=np.minimum((Y/R).astype(int),f['rows']-1)
    wp=wpx[ri[:,None],ci[None,:]]
    a=np.clip((wp-dx[None,:])*scale,0,1); a[wp<=0]=0
    img=np.array(bg,float)*(1-a[...,None])+ink*a[...,None]
    im=Image.fromarray(img.astype(np.uint8)).resize((W,H),Image.LANCZOS)
    if card:
        d=ImageDraw.Draw(im); c=(27,26,24) if theme=='night' else (250,249,246); e=(54,52,49) if theme=='night' else (222,219,213)
        d.rounded_rectangle((80,690,510,940),12,fill=c,outline=e)
    return im
if __name__=='__main__':
    f=field()
    ims=[frame(f,0.0,'night'),frame(f,0.0,'day'),frame(f,-0.7,'night'),frame(f,0.7,'night')]
    for i,im in enumerate(ims): im.save(f'H{i}.png')
    s=Image.new('RGB',(1920*2+40,1020*2+40),(255,255,255))
    for i,im in enumerate(ims): s.paste(im,((i%2)*1960,(i//2)*1060))
    s.resize((2000,int(s.height*2000/s.width)),Image.LANCZOS).save('tre-cime-H.png')
