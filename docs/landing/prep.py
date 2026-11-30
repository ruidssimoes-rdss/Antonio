# Cut Tre Cime out of the Unsplash photo (XECAQbYFb5I, Unsplash licence) and save tone + land mask.
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as ndi
im=Image.open('/mnt/user-data/uploads/landing-tc/tc4-full.jpg').convert('RGB')
W,H=im.size; s=W/480
# crop: towers and slope, no hut, no lit range on the right
x0,y0=0,int(50*s); cw=int(330*s*1180/1400); ch=int(180*s*650/764)
c=im.crop((x0,y0,x0+cw,y0+ch))
c=c.resize((1600,int(1600*ch/cw)),Image.LANCZOS)
a=np.asarray(c).astype(np.float32)/255
g=0.299*a[...,0]+0.587*a[...,1]+0.114*a[...,2]
gb=ndi.gaussian_filter(g,2)
gm=np.hypot(ndi.sobel(gb,0),ndi.sobel(gb,1))
gm=ndi.uniform_filter(gm,9)
h,w=g.shape
sky=np.zeros_like(g,bool)
line=np.zeros(w,int)
for x in range(w):
    col=gm[:,x]
    idx=np.argmax(col>0.035)
    line[x]=idx
line=ndi.median_filter(line,15)
for x in range(w): sky[:line[x],x]=True
np.save('tone.npy',g); np.save('land.npy',~sky)
m=Image.fromarray(((~sky)*255).astype(np.uint8)); m.thumbnail((800,800)); m.save('mask.png')
print(g.shape)
