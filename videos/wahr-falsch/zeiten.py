import json,sys
W=json.load(open('words.json'))
out=[]
for a in sys.argv[1].split():
    w,_,r=a.partition('|');n,_,d=r.partition('|');out.append(f"{[o['s'] for o in W if o['w']==w][int(n or 0)]+float(d or 0):.2f}")
print(",".join(out))
