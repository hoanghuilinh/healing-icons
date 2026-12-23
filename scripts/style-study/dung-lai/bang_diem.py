"""bang_diem.py [tiền tố]: điểm bản nháp và bản cuối của các hình đã làm"""
import json, glob, os, sys, time
D=(__import__('os').environ.get('HOC', './') + 'goc/so/'); p=sys.argv[1] if len(sys.argv)>1 else ''; n=0
for f in sorted(glob.glob(D+p+'*.nhap.json')):
    t=os.path.basename(f)[:-10]; q=json.load(open(f)); g=D+t+'.json'; c=json.load(open(g)) if os.path.exists(g) else None; n+=1
    print(f"{t:44s} nháp {q['vien']:5} {q['lech']:5} {q['rgb']:5} {q['net']:5} | "+(f"cuối {c['vien']:5} {c['lech']:5} {c['rgb']:5} {c['net']:5}{'' if c.get('ngay',0)>=q.get('ngay',0) else '  (cũ hơn nháp)'}" if c else ''))
print(n,'hình')
