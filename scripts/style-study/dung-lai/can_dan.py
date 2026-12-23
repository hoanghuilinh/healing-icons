"""hiệu chỉnh dàn đèn của một bộ trên nhiều hình đã có công thức.
  can_dan.py <bộ.kiểu> <vòng> <tên>...            (máy chủ: Gauss-Newton)
  can_dan.py --tho <tệp ứng viên.json> <tên>       (thợ: dựng nhanh từng ứng viên, trả sai số từng điểm)
Tham số: hướng, cỡ 4 đèn, độ rọi 4 đèn (chung cho mọi hình), độ nhám từng nhóm vật liệu (tên vật liệu trước dấu chấm)."""
import sys, os, json, math, time, subprocess
G=(__import__('os').environ.get('HOC', './') + 'goc/')
def dan_den(q):
    r=math.radians; h=lambda lo,la: [math.sin(r(lo))*math.cos(r(la)),math.sin(r(la)),math.cos(r(lo))*math.cos(r(la))]; e=math.exp
    if 'trai_lon' in q: return {k:dict(h=h(q[k+'_lon'],q[k+'_lat']),co=[e(q[k+'_a']),e(q[k+'_b'])],xoay=q.get(k+'_xoay',0.),w=e(q[k+'_w'])) for k in [a[:-4] for a in q if a.endswith('_lon') and a!='ben_lon']}   # mỗi đèn một hướng riêng
    return {'trai':dict(h=h(-90+q['ben_lon'],q['ben_lat']),co=[e(q['ben_a']),e(q['ben_b'])],xoay=0,w=e(q['trai_w'])),'phai':dict(h=h(90-q['ben_lon'],q['ben_lat']),co=[e(q['ben_a']),e(q['ben_b'])],xoay=0,w=e(q['phai_w'])),'tren':dict(h=h(0,q['tren_lat']),co=[e(q['tren_a']),e(q['tren_b'])],xoay=0,w=e(q['tren_w'])),'duoi':dict(h=h(0,q['duoi_lat']),co=[e(q['duoi_a']),e(q['duoi_b'])],xoay=0,w=e(q['duoi_w']))}
Q0=dict(ben_lon=1.,ben_lat=-8.,ben_a=math.log(23),ben_b=math.log(18),trai_w=math.log(22),phai_w=math.log(22),tren_lat=89.,tren_a=math.log(36),tren_b=math.log(33),tren_w=math.log(64),duoi_lat=-89.,duoi_a=math.log(19),duoi_b=math.log(17),duoi_w=math.log(5))
BUOC=dict(lon=4.,lat=4.,a=.18,b=.18,w=.15)
if sys.argv[1]=='--tho':
    uv,ten=json.load(open(sys.argv[2])),sys.argv[3]; sys.argv=['x',ten]; os.environ['DAN']=json.dumps(dan_den(uv[0]))
    sys.path.insert(0,G); sys.path.insert(1,G+'ct'); import io, contextlib, importlib.util
    from lo import *; import lo as LO, numpy as np
    sp=importlib.util.spec_from_file_location('ct',f"{G}ct/{ten.split('.')[0]}.{tach_ten(ten.split('.')[2])[0]}.py"); md=importlib.util.module_from_spec(sp); sp.loader.exec_module(md)
    with contextlib.redirect_stdout(io.StringIO()): L=Lo(ten); md.dung(L)
    vl=L._vl(); goc={m.name:m.node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value for m in vl if m.node_tree.nodes.get('Principled BSDF')}; ra=[]; co=176; vy=S.view_layers[0]
    for k,q in enumerate(uv):
        os.environ['DAN']=json.dumps(dan_den(q))
        for m in vl:
            n=m.name.split('.')[0]; b=m.node_tree.nodes.get('Principled BSDF')
            for a_,b_ in (('nham','Roughness'),('phu','Coat Roughness')):
                v=q.get(f'{a_}_{n}')
                if v is not None and b: 
                    i=b.inputs[b_]
                    if i.is_linked:   # có bản đồ nhám: bỏ dây, dùng số
                        m.node_tree.links.remove(i.links[0])
                    i.default_value=min(max(math.exp(v),.02),.95)
        for o in [o for o in S.objects if o.type=='LIGHT']: l=o.data; bpy.data.objects.remove(o); bpy.data.lights.remove(l)
        for g in list(vy.lightgroups): vy.lightgroups.remove(g)
        LO.GIU_DEN=1e9; L.dam=1.
        with contextlib.redirect_stdout(io.StringIO()): r=L.nhap(co,24,2)
        A=np.asarray(L.a.im.resize((co,co),Image.BOX)).astype(np.float32)/255; T=np.minimum(ve_tuyen(A[...,:3]),60); al=L.lop_.al; l=ve_tuyen(np.clip(r[...,:3],0,.9995)); l=np.minimum(l,60); f=lambda x: np.sqrt(x/(1+x)); e=(f(l)-f(T))*np.where((T>50)&(l>T),0,1); m_=(al>.98)&(A[...,3]>.98); ra.append(np.where(m_[...,None],e,0).astype(np.float32))
    np.save(f'{G}lop/_{ten}.npy',np.stack(ra)); print(ten,'xong',len(uv)); sys.exit()
import numpy as np; from concurrent.futures import ThreadPoolExecutor
bo,vong,T=sys.argv[1],int(sys.argv[2]),sys.argv[3:]; f_=f'{G}den/{bo}.q.json'; q=json.load(open(f_)) if os.path.exists(f_) else {}; q=q if 'trai_lon' in q else {**Q0,**q}
for a in os.environ.get('THEM','').split():   # THEM="nham_crom=.2 phu_go=.35"
    k,v=a.split('='); q.setdefault(k,math.log(float(v)))
K=[k for k in q if k not in os.environ.get('KHOA','').split()]
def chay(uv):
    def mot2(t):
        f=f'{G}lop/_{t}.json'; json.dump(uv,open(f,'w')); r=subprocess.run([sys.executable,G+'can_dan.py','--tho',f,t],capture_output=True,text=True,cwd=G)
        if 'xong' not in r.stdout: print(t,'LỖI',(r.stdout+r.stderr)[-900:]); return None
        return np.load(f'{G}lop/_{t}.npy')
    with ThreadPoolExecutor(2) as ex: return [e for e in ex.map(mot2,T) if e is not None]
def diem(E): return [float(np.sqrt((e**2).sum()/max((np.abs(e).sum(-1)>0).sum(),1)/3)) for e in E]
bc=lambda k: BUOC.get(k.split('_')[1] if k.split('_')[0] in('ben','tren','duoi','trai','phai','sau') else 'a',.18); best=None; mu=.03
for v in range(vong):
    t=time.time(); uv=[q]+[dict(q,**{k:q[k]+bc(k)}) for k in K]; E=chay(uv); d0=[np.sqrt((e[0]**2).mean(-1)) for e in E]; J=0; g=0; tong=0
    for e,d in zip(E,d0):
        n=max((d>0).sum(),1); w=1/(1+(d/.12)**2)/n; r=e[0].reshape(-1,3); W=np.repeat(w.reshape(-1,1),3,1).ravel(); r=r.ravel(); Je=np.stack([(e[i+1]-e[0]).ravel() for i in range(len(K))]); J=J+(Je*W)@Je.T; g=g+(Je*W)@r; tong+=float((.12**2*np.log1p((d/.12)**2)).sum()/n)
    ung=[]
    for m in (.01,.08,.6): dx=-np.linalg.solve(J+m*np.diag(np.diag(J))+1e-6*np.trace(J)/len(K)*np.eye(len(K)),g); ung.append({**q,**{k:q[k]+float(np.clip(x,-2.5,2.5))*bc(k) for k,x in zip(K,dx)}})
    E2=chay(ung); s=[sum(float((.12**2*np.log1p((np.sqrt((e[i]**2).mean(-1))/.12)**2)).sum()/max((e[i].any(-1)).sum(),1)) for e in E2) for i in range(len(ung))]; i=int(np.argmin(s))
    print(f'vòng {v+1}: {tong*1e4:.1f} -> {[round(x*1e4,1) for x in s]}  từng hình {[round(x*100,1) for x in diem([e[i:i+1] for e in E2])]}  {time.time()-t:.0f} giây',flush=True)
    if s[i]<tong*.9995: q=ung[i]
    else: break
    json.dump(q,open(f_,'w'),indent=0)
d=dan_den(q); json.dump(d,open(f'{G}den/{bo}.dan.json','w'),indent=0); print({k:(round(v,1) if 'l' in k.split('_')[-1] else round(math.exp(v),3)) for k,v in q.items()})
