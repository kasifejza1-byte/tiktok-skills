# Stimme (Daniel, ohne Beschleunigung) + kurze Pausen -> voice.mp3, words.json (Wort-Zeiten aus dem TTS-Alignment)
import json,re,subprocess,numpy as np
RAW="""Ein 0 .151|Auto .209 .395|besteht .441 .743|aus .801 .94|rund 1.033 1.265|zehntausend 1.335 2.043|Teilen. 2.113 2.659|Und 2.752 2.891|trotzdem 2.914 3.437|ist 3.506 3.646|es 3.692 3.762|in 3.808 3.855|etwa 3.913 4.156|einem 4.238 4.505|Tag 4.586 4.818|gebaut. 4.853 5.492|Wie 5.77 5.921|geht 5.968 6.142|das? 6.165 6.676|Alles 6.92 7.187|beginnt 7.245 7.523|mit 7.57 7.686|flachem 7.732 8.069|Blech. 8.104 8.603|Eine 9.044 9.265|riesige 9.3 9.636|Presse 9.683 10.031|formt 10.112 10.379|daraus 10.403 10.704|Motorhaube, 10.774 11.436|Dach 11.471 11.668|und 11.738 11.831|Türen. 11.865 12.353|Dann 12.504 12.725|kommen 12.794 13.038|die 13.061 13.154|Roboter. 13.201 13.897|Mit 14.28 14.431|rund 14.477 14.651|fünftausend 14.71 15.36|Schweißpunkten 15.406 16.138|verbinden 16.196 16.567|sie 16.602 16.706|alles 16.776 17.09|zur 17.159 17.299|Karosserie. 17.345 18.088|Danach 18.262 18.727|wird 18.796 18.959|lackiert. 19.017 19.679|Mehrere 20.12 20.561|Schichten, 20.607 21.304|zusammen 21.478 21.896|nur 22.14 22.302|etwa 22.337 22.569|so 22.628 22.802|dick 22.871 23.034|wie 23.092 23.196|ein 23.231 23.359|Haar. 23.429 23.858|Jetzt 24.067 24.346|kommt 24.415 24.636|der 24.659 24.764|wichtigste 24.822 25.275|Moment. 25.321 25.855|Und 26.134 26.273|der 26.308 26.447|heißt 26.505 26.726|wirklich: 26.795 27.411|die 27.655 27.771|Hochzeit. 27.817 28.491|Von 29.001 29.187|unten 29.245 29.605|kommen 29.883 30.139|Motor, 30.174 30.812|Getriebe 30.928 31.509|und 31.718 31.938|Achsen. 32.054 32.6|Von 32.774 32.972|oben 33.065 33.355|kommt 33.68 33.97|die 33.993 34.086|Karosserie. 34.133 34.864|Festschrauben. 34.992 35.874|Verheiratet! 35.99 36.849|Ab 37.174 37.325|jetzt 37.395 37.569|geht 37.604 37.755|es 37.801 37.859|schnell: 37.894 38.254|Cockpit 38.37 38.8|rein. 38.858 39.125|Sitze 39.148 39.438|rein. 39.508 39.798|Scheiben 39.833 40.216|drauf. 40.251 40.646|Räder 40.681 40.983|dran. 41.006 41.284|Licht 41.319 41.609|an. 41.702 41.981|Und 42.225 42.445|der 42.492 42.573|erste 42.643 42.91|Start! 42.956 43.397|In 43.781 43.92|großen 43.978 44.384|Werken 44.442 44.779|rollt 44.837 45.046|so 45.069 45.174|fast 45.255 45.511|jede 45.604 45.824|Minute 45.871 46.323|ein 46.381 46.486|neues 46.556 46.869|Auto 46.962 47.229|vom 47.299 47.461|Band. 47.519 47.856|Und 47.926 48.03|in 48.1 48.158|welcher 48.204 48.483|Farbe 48.564 48.878|würdest 48.924 49.226|du 49.249 49.307|deins 49.365 49.597|bauen? 49.655 50.248"""
EXTRA={"das?":.5,"Türen.":.6,"Karosserie.":.5,"Haar.":.6,"Hochzeit.":.6,"Verheiratet!":.6,"rein.":.35,"drauf.":.35,"dran.":.6,"an.":.25,"Start!":1.0,"Band.":.6}
SR=44100
pcm=np.frombuffer(subprocess.run(["ffmpeg","-loglevel","error","-i","take1.mp3","-f","s16le","-ac","1","-ar",str(SR),"-"],capture_output=True,check=True).stdout,np.int16)
ws=[(a,float(b),float(c)) for a,b,c in (i.split() for i in RAW.split("|"))]
rep={"zehntausend":"10.000","fünftausend":"5.000"}
parts=[];cum=0;last=0;out=[]
for i,(w,s,e) in enumerate(ws):
    out.append({"w":rep.get(w,w),"s":round(s+cum,3),"e":round(e+cum,3)})
    if i<len(ws)-1 and re.search(r"[.?:!]$",w):
        # leiseste Stelle rund um die Satzluecke suchen, damit kein Wort angeschnitten wird
        a=int((e-.08)*SR);b=int((ws[i+1][1]+.03)*SR);k=int(.012*SR)
        en=np.convolve(np.abs(pcm[a:b].astype(float)),np.ones(k)/k,"same");cut=a+int(en.argmin())
        x=EXTRA.get(w,.25);parts+=[pcm[last:cut],np.zeros(int(x*SR),np.int16)];last=cut;cum+=x
parts.append(pcm[last:]);y=np.concatenate(parts)
for a,b in zip(out,out[1:]): a["e"]=max(a["e"],min(b["s"],a["e"]+.35))
out[-1]["e"]+=.6
subprocess.run(["ffmpeg","-y","-loglevel","error","-f","s16le","-ac","1","-ar",str(SR),"-i","-","-b:a","192k","voice.mp3"],input=y.tobytes(),check=True)
json.dump(out,open("words.json","w"),ensure_ascii=False)
print(len(y)/SR); print(" ".join(f"{o['w']}@{o['s']:.2f}" for o in out))
