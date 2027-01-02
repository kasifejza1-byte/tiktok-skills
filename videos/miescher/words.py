# Wort-Zeiten aus dem TTS-Alignment + Pausen (Satz +0,25 s, Abschnitt +0,5 s) -> voice.mp3, words.json. Tempo 1,0.
import json,subprocess,numpy as np
RAW="""Watson 0 .383|und .441 .511|Crick .569 .801|haben .871 1.103|die 1.126 1.219|DNA 1.265 1.776|entdeckt. 1.858 2.415|Das 2.473 2.624|stimmt 2.647 2.972|nicht. 3.019 3.413|Du 3.529 3.646|kennst 3.692 3.936|die 3.959 4.029|beiden 4.075 4.331|aus 4.365 4.47|der 4.516 4.609|Schule. 4.667 5.201|Aber 5.41 5.619|die 5.654 5.735|DNA 5.793 6.339|wurde 6.432 6.653|schon 6.676 6.885|1869 6.978 8.626|entdeckt. 8.684 9.242|In 9.311 9.439|Eiter! 9.509 10.043|Friedrich 10.426 10.797|Miescher 10.844 11.134|holt 11.192 11.389|sich 11.413 11.54|gebrauchte 11.587 12.005|Verbände 12.051 12.469|aus 12.516 12.655|einer 12.725 12.911|Klinik. 12.957 13.491|Sein 13.538 13.77|Labor: 13.828 14.315|eine 14.385 14.594|Schlossküche 14.617 15.256|in 15.314 15.384|Tübingen. 15.453 16.15|Im 16.324 16.463|Eiter 16.545 16.858|sind 16.904 17.079|weiße 17.137 17.462|Blutkörperchen. 17.508 18.611|In 18.727 18.867|ihren 18.913 19.11|Kernen 19.157 19.528|findet 19.911 20.248|er 20.295 20.376|einen 20.434 20.608|unbekannten 20.724 21.27|Stoff. 21.305 21.839|Er 21.955 22.071|nennt 22.106 22.338|ihn 22.431 22.675|Nuklein. 23.058 23.859|Was 24.103 24.288|kann 24.358 24.521|dieser 24.555 24.776|Stoff? 24.822 25.333|Erst 25.612 25.844|75 25.902 26.692|Jahre 26.715 26.947|später 26.982 27.446|zeigt 27.516 27.806|ein 27.864 27.957|Experiment: 28.026 28.897|Er 29.222 29.327|trägt 29.373 29.791|unser 30 30.325|Erbgut. 30.383 30.999|Und 31.115 31.277|Watson 31.393 31.811|und 31.904 31.997|Crick? 32.044 32.38|Die 32.705 32.845|entschlüsseln 32.891 33.425|1953 33.506 34.911|seinen 34.934 35.155|Aufbau. 35.213 35.689|Der 35.817 35.968|Bauplan 36.026 36.479|des 36.513 36.629|Lebens. 36.699 37.013|Gefunden 37.047 37.582|in 37.64 37.709|alten 37.779 38.046|Verbänden. 38.092 38.963"""
ws=[(a,float(b),float(c)) for a,b,c in (r.split() for r in RAW.split("|"))]
SEC={"nicht.","Eiter!","Tübingen.","Nuklein.","Erbgut.","Aufbau."}
SR=44100
pcm=np.frombuffer(subprocess.run(["ffmpeg","-loglevel","error","-i","take1.mp3","-f","s16le","-ac","1","-ar",str(SR),"-"],capture_output=True).stdout,np.int16)
def cutpos(a,b): # leiseste Stelle in der Wortlücke
    a=int((a-.03)*SR);b=int((b+.03)*SR);w=int(.012*SR);e=np.convolve(np.abs(pcm[a:b].astype(float)),np.ones(w)/w,"same");return a+int(e.argmin()),e.min()
parts=[];last=0;cum=0;out=[]
for i,(w,s,e) in enumerate(ws):
    out.append({"w":w,"s":round(s+cum,3),"e":round(e+cum,3)})
    if i<len(ws)-1 and w[-1] in ".?!:":
        x=.5 if w in SEC else .25;c,lv=cutpos(e,ws[i+1][1]);print(w,round(lv))
        seg=pcm[last:c].copy();f=int(.006*SR);seg[-f:]=seg[-f:]*np.linspace(1,0,f);parts+=[seg,np.zeros(int(x*SR),np.int16)];last=c;cum+=x
parts.append(pcm[last:]);a=np.concatenate(parts)
for i in range(len(out)-1): out[i]["e"]=max(out[i]["e"],min(out[i+1]["s"],out[i]["e"]+.35))
out[-1]["e"]+=.3
subprocess.run(["ffmpeg","-y","-loglevel","error","-f","s16le","-ac","1","-ar",str(SR),"-i","-","-b:a","192k","voice.mp3"],input=a.tobytes())
json.dump(out,open("words.json","w"),ensure_ascii=False);print("Dauer",len(a)/SR,"Pausen",cum)
