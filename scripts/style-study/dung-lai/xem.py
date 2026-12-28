"""Xem ảnh mẫu có lưới toạ độ 1024: xem.py <tên> <ra.png> [x0 y0 x1 y1] [bước] [cỡ ra]"""
import sys, warnings; warnings.filterwarnings('ignore')
from PIL import Image, ImageDraw, ImageFont
D=(__import__('os').environ.get('HOC', './') + '')
ten, ra = sys.argv[1:3]; v=[float(a) for a in sys.argv[3:]]; x0,y0,x1,y1=v[:4] if len(v)>=4 else (0,0,1024,1024); b=int(v[4]) if len(v)>4 else (100 if x1-x0>700 else 50 if x1-x0>260 else 20); C=int(v[5]) if len(v)>5 else 1000
sys.path.insert(0,D+'goc'); from khop import tai_mau; q,_=tai_mau(ten); n=q.width; s=n/1024
import os, numpy as _np
if os.environ.get('TP'):   # TP=1: tăng tương phản để thấy ranh giới các mặt
    from PIL import Image as _I; _a=_np.asarray(q.convert('RGBA')).astype(_np.float32).copy(); _m=_a[...,3]>200
    for _c in range(3): _l,_h=_np.percentile(_a[...,_c][_m],[1,99]); _a[...,_c]=_np.clip((_a[...,_c]-_l)/max(_h-_l,1),0,1)*255
    q=_I.fromarray(_a.astype('uint8'),'RGBA')
k=C/(x1-x0); H=round((y1-y0)*k); q=q.crop((round(x0*s),round(y0*s),round(x1*s),round(y1*s))).resize((C,H),Image.LANCZOS); W=Image.new('RGB',(C,H),'white'); W.paste(q,(0,0),q)
L=Image.new('RGBA',(C,H),(0,0,0,0)); d=ImageDraw.Draw(L); f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',13)
for i in range(int(x0//b)*b,int(x1)+1,b):
    X=(i-x0)*k
    if 0<=X<C: d.line([(X,0),(X,H)],fill=(0,160,190,150 if i%(b*2)==0 else 80)); d.rectangle([X+1,0,X+9*len(str(i))+2,15],fill=(255,255,255,220)); d.text((X+2,0),str(i),fill=(0,70,110,255),font=f)
for i in range(int(y0//b)*b,int(y1)+1,b):
    Y=(i-y0)*k
    if 0<Y<H: d.line([(0,Y),(C,Y)],fill=(0,160,190,150 if i%(b*2)==0 else 80)); d.rectangle([0,Y+1,9*len(str(i))+2,Y+15],fill=(255,255,255,220)); d.text((1,Y+1),str(i),fill=(0,70,110,255),font=f)
W.paste(L,(0,0),L); W.save(ra)
