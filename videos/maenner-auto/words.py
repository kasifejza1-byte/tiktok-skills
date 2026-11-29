import json
raw=[w for w in json.load(open("words_raw.json"))["words"] if w["type"]=="word"]
out=[{"w":w["text"],"s":w["start"],"e":w["end"]} for w in raw]
for i in range(len(out)-1): out[i]["e"]=max(out[i]["e"],min(out[i+1]["s"],out[i]["e"]+0.35))
out[-1]["e"]=36.0
json.dump(out,open("words.json","w"),ensure_ascii=False); print(len(out),"words")
