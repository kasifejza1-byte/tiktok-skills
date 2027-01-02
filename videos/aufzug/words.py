# Daniel ohne Beschleunigung + kurze Pausen -> voice.mp3, words.json
import json,re,subprocess,numpy as np
SR=44100;X={"Seil!":.35,"ab?":.25,"nicht!":.2,"mehrere.":.25,"anderen.":.2,"Kraft.":.2,"reißen?":.5,"Trick!":.1,"mit.":.1,"Hebel.":.2,"fest.":.2,"fester!":.3,"durchschlagen.":.35,"Zentimeter!":.3,"Puffer.":.25,"Kabine.":.3,"bleibst?":.1,"aufdrücken!":.25,"warte.":.25,"du?":.1};TAIL=2.2
d=json.load(open("words_raw.json"));d=d.get("words",d) if isinstance(d,dict) else d
ws=[(w["text"],w["start"],w["end"]) for w in d if w.get("type","word")=="word"]
pcm=np.frombuffer(subprocess.run(["ffmpeg","-loglevel","error","-i","voice_raw.mp3","-f","s16le","-ac","1","-ar",str(SR),"-"],capture_output=True,check=True).stdout,np.int16)
out=[];parts=[];last=0;cum=0
for i,(w,s,e) in enumerate(ws):
    out.append({"w":w,"s":round(s+cum,3),"e":round(e+cum,3)})
    if i<len(ws)-1 and re.search(r"[.?!]$",w):
        a=int((e-.06)*SR);b=int((ws[i+1][1]+.02)*SR);k=int(.012*SR);en=np.convolve(np.abs(pcm[a:b].astype(float)),np.ones(k)/k,"same");cut=a+int(en.argmin());x=X.get(w,.05)
        parts+=[pcm[last:cut],np.zeros(int(x*SR),np.int16)];last=cut;cum+=x
parts+=[pcm[last:],np.zeros(int(TAIL*SR),np.int16)];y=np.concatenate(parts)
for a,b in zip(out,out[1:]): a["e"]=max(a["e"],min(b["s"],a["e"]+.35))
out[-1]["e"]+=.4
subprocess.run(["ffmpeg","-y","-loglevel","error","-f","s16le","-ac","1","-ar",str(SR),"-i","-","-b:a","192k","voice.mp3"],input=y.tobytes(),check=True)
for o in out: o["w"]={"achtzehnhundertvierundfünfzig":"1854"}.get(o["w"],o["w"])
json.dump(out,open("words.json","w"),ensure_ascii=False);print(round(len(y)/SR,2)," ".join(f"{o['w']}@{o['s']:.1f}" for o in out))
