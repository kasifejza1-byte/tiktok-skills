# Stimme (Daniel, ohne Beschleunigung) + kurze Pausen -> voice.mp3, words.json (Wort-Zeiten aus dem TTS-Alignment)
import json,re,subprocess,numpy as np
RAW="""Ein 0 .163|Flugzeug .232 .801|besteht .859 1.138|aus 1.196 1.324|rund 1.416 1.591|dreihundertvierzigtausend 1.614 2.902|Teilen. 2.949 3.518|Und 3.692 3.808|am 3.866 3.947|Ende 4.029 4.377|hebt 4.656 4.957|alles 5.074 5.329|zusammen 5.41 5.782|ab. 5.828 6.2|Wie 6.327 6.478|baut 6.513 6.711|man 6.757 6.861|so 6.896 6.989|etwas? 7.047 7.686|Alles 7.895 8.185|beginnt 8.255 8.568|mit 8.615 8.719|dem 8.742 8.847|Rumpf. 8.928 9.52|Riesige 9.764 10.228|Ringe 10.286 10.507|werden 10.553 10.797|zusammengeschoben 10.844 11.726|und 12.051 12.283|vernietet. 12.353 13.212|Das 13.386 13.56|Verrückte: 13.607 14.292|Viele 14.536 14.849|Teile 14.907 15.476|kommen 15.651 15.906|selbst 15.929 16.208|mit 16.254 16.347|dem 16.37 16.463|Flugzeug. 16.521 17.183|Dieser 17.276 17.508|Frachter 17.555 17.903|heißt 17.938 18.123|Beluga, 18.205 18.855|wie 18.913 19.041|der 19.064 19.168|Wal. 19.215 19.726|Er 19.9 20.004|schluckt 20.039 20.387|ganze 20.445 20.747|Flügel. 20.794 21.363|Jetzt 21.49 21.862|kommt 21.978 22.222|der 22.245 22.326|wichtigste 22.373 22.791|Moment. 22.837 23.406|Die 23.917 24.068|Flügel 24.126 24.462|müssen 24.521 24.788|an 24.846 24.915|den 24.939 25.043|Rumpf, 25.101 25.589|auf 25.658 25.786|den 25.844 25.949|Millimeter 25.983 26.448|genau. 26.483 27.052|Aber 27.179 27.4|halten 27.446 27.713|die 27.748 27.841|auch? 27.899 28.305|Ein 28.747 28.874|Testflugzeug 28.92 29.652|muss 29.71 29.849|leiden. 29.919 30.43|Seine 30.674 30.929|Flügel 30.987 31.335|werden 31.393 31.626|nach 31.649 31.823|oben 31.904 32.148|gebogen. 32.183 32.787|Über 32.961 33.216|fünf 33.297 33.646|Meter! 33.762 34.412|Höher 34.621 34.934|als 35.016 35.26|ein 35.329 35.457|Doppeldeckerbus. 35.573 36.699|Und 37.024 37.175|sie 37.198 37.303|halten. 37.349 37.883|Ab 38.162 38.313|jetzt 38.383 38.557|geht 38.58 38.719|es 38.754 38.801|schnell: 38.824 39.253|Leitwerk 39.346 39.787|drauf. 39.834 40.356|Fahrwerk 40.681 41.146|dran. 41.192 41.599|Triebwerke 41.726 42.33|dran. 42.365 42.771|Sitze 42.887 43.259|rein. 43.317 43.781|Farbe 43.897 44.246|drauf. 44.269 44.815|Und 45.059 45.233|der 45.279 45.384|erste 45.454 45.802|Start! 45.848 46.44|Vom 46.765 46.94|ersten 47.033 47.346|Teil 47.404 47.683|bis 47.752 47.892|zur 47.95 48.077|Auslieferung 48.112 48.797|dauert 48.867 49.146|es 49.204 49.262|etwa 49.331 49.575|ein 49.656 49.842|Jahr. 49.912 50.214|Und 50.388 50.515|wohin 50.562 50.852|würdest 50.91 51.2|du 51.224 51.305|damit 51.351 51.595|zuerst 51.642 52.002|fliegen? 52.06 52.756"""
EXTRA={"etwas?":.5,"vernietet.":.6,"Flügel.":.6,"genau.":.5,"auch?":.2,"halten.":.6,"drauf.":.35,"dran.":.35,"rein.":.35,"Start!":1.5,"Jahr.":.6}
SR=44100
pcm=np.frombuffer(subprocess.run(["ffmpeg","-loglevel","error","-i","take1.mp3","-f","s16le","-ac","1","-ar",str(SR),"-"],capture_output=True,check=True).stdout,np.int16)
ws=[(a,float(b),float(c)) for a,b,c in (i.split() for i in RAW.split("|"))]
rep={"dreihundertvierzigtausend":"340.000"}
parts=[];cum=0;last=0;out=[]
for i,(w,s,e) in enumerate(ws):
    out.append({"w":rep.get(w,w),"s":round(s+cum,3),"e":round(e+cum,3)})
    if i<len(ws)-1 and re.search(r"[.?:!]$",w):
        a=int((e-.08)*SR);b=int((ws[i+1][1]+.03)*SR);k=int(.012*SR)
        en=np.convolve(np.abs(pcm[a:b].astype(float)),np.ones(k)/k,"same");cut=a+int(en.argmin())
        x=EXTRA.get(w,.25);parts+=[pcm[last:cut],np.zeros(int(x*SR),np.int16)];last=cut;cum+=x
parts.append(pcm[last:]);y=np.concatenate(parts)
for a,b in zip(out,out[1:]): a["e"]=max(a["e"],min(b["s"],a["e"]+.35))
out[-1]["e"]+=.6
subprocess.run(["ffmpeg","-y","-loglevel","error","-f","s16le","-ac","1","-ar",str(SR),"-i","-","-b:a","192k","voice.mp3"],input=y.tobytes(),check=True)
json.dump(out,open("words.json","w"),ensure_ascii=False)
print(len(y)/SR); print(" ".join(f"{o['w']}@{o['s']:.2f}" for o in out))
