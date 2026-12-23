"""chuẩn bị mẫu của các bộ mới: cắt vuông quanh tâm khung (giữ nguyên tâm phối cảnh), lưu mau/<bộ>.<kiểu>.<tên>.png 1024 và tỉ lệ cắt vào mau/_cat.json
Ảnh không có nền trong: tách nền bằng loang từ mép ảnh."""
import json, os, sys, numpy as np, concurrent.futures as cf
from PIL import Image, ImageDraw
R=(__import__('os').environ.get('HOC', './') + ''); Z=R+'z2/'; ds=json.load(open(Z+'ds.json')); os.makedirs(R+'mau2',exist_ok=True)
def lam(d):
    im=Image.open(f"{Z}{d['bo']}/{d['kieu']}/{d['ten']}.png"); ten=f"{d['bo']}.{d['kieu']}.{d['ten']}"
    if not d['alpha']:
        im=im.convert('RGB'); a=np.asarray(im).astype(int); nen=np.median(np.r_[a[0],a[-1],a[:,0],a[:,-1]],0); m=Image.fromarray(((np.abs(a-nen).max(-1)>5)*255).astype(np.uint8)); f=m.convert('L')
        for p in ((0,0),(im.width-1,0),(0,im.height-1),(im.width-1,im.height-1)): ImageDraw.floodfill(f,p,128)
        al=(np.asarray(f)!=128); q=im.convert('RGBA'); q.putalpha(Image.fromarray((al*255).astype(np.uint8))); im=q
    im=im.convert('RGBA'); n=im.width; b=im.getchannel('A').point(lambda v:255 if v>40 else 0).getbbox(); s=min(n, 2*max(abs(x-n/2) for x in b)*1.03); c=(n-s)/2; k=im.crop((round(c),round(c),round(c+s),round(c+s))); q=k.resize((1024,1024),Image.LANCZOS); q.save(f'{R}goc/mau/{ten}.png'); k.resize((2048,2048),Image.LANCZOS).save(f'{R}mau2/{ten}.png',compress_level=2) if d['kieu']=='real' else None
    return ten, k.width/n
if __name__=='__main__':
    f=R+'goc/mau/_cat.json'; r=json.load(open(f)) if os.path.exists(f) else {}; loc=sys.argv[1] if len(sys.argv)>1 else ''
    with cf.ProcessPoolExecutor(4) as ex: r.update(ex.map(lam,[d for d in ds if f"{d['bo']}.{d['kieu']}.{d['ten']}".startswith(loc)],chunksize=2))
    json.dump(r,open(R+'goc/mau/_cat.json','w'),indent=0); print(len(r),'mẫu; tỉ lệ cắt',min(r.values()),max(r.values()))
