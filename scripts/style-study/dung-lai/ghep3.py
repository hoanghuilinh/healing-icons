import sys; from PIL import Image
D=(__import__('os').environ.get('HOC', './') + 'goc/'); c=int(sys.argv[2]); T=sys.argv[3:]; W=Image.new('RGB',(3*c,len(T)*c),'white')
for i,t in enumerate(T):
    a=Image.open(f'{D}ra/{t}.nhap.png').convert('RGB'); n=a.height; k=a.width//4
    for j in range(3): W.paste(a.crop(((0,1,3)[j]*k,0,(0,1,3)[j]*k+k,n)).resize((c,c),Image.LANCZOS),(j*c,i*c))
W.save(D+sys.argv[1])
