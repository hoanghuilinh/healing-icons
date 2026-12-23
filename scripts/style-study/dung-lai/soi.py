"""soi.py <tên> x0 y0 x1 y1 [n|c] [ra.png]: phóng to cùng một vùng của mẫu (trái) và bản dựng (phải) trên nền ca rô; n: bản nháp, c: bản cuối"""
from PIL import Image; import numpy as np, sys
D=(__import__('os').environ.get('HOC', './') + 'goc/'); t=sys.argv[1]; b=tuple(map(float,sys.argv[2:6])); kq=sys.argv[6] if len(sys.argv)>6 else 'n'; ra=sys.argv[7] if len(sys.argv)>7 else D+f'ra/{t}.soi.png'; W_=720; H_=int(W_*(b[3]-b[1])/(b[2]-b[0])); g=np.indices((H_,W_)).sum(0)//16%2; W=Image.new('RGB',(2*W_,H_))
for i,f in enumerate((D+f'mau/{t}.png', D+(f'ra/{t}.n.png' if kq=='n' else f'ra/{t}.png'))):
    x=Image.open(f).convert('RGBA'); k=x.width/1024; x=x.crop(tuple(int(a*k) for a in b)).resize((W_,H_),Image.LANCZOS); bg=Image.fromarray((235-g*22).astype(np.uint8)).convert('RGB'); bg.paste(x,(0,0),x); W.paste(bg,(i*W_,0))
W.save(ra)
