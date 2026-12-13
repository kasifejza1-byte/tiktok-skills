# Vorläufiges Wort-Timing aus dem Skript (bis die echte Stimme da ist). Schreibt words.json.
import json, re, sys
from numbers_de import show, norm

RATE = 2.5 * 1.1  # Wörter pro Sekunde (Daniel ~2,5 w/s, Tempo 1.1)
GAP = 1.2          # Pause zwischen Kapiteln

txt = open("script.md", encoding="utf-8").read()
chapters = re.findall(r"## (K\d+)[^\n]*\n(.*?)(?=\n## |\Z)", txt, re.S)
out = []; t = 0.4
for ci, (k, body) in enumerate(chapters):
    toks = body.split()
    avg = sum(len(w) for w in toks) / len(toks)
    for w in toks:
        d = (len(w) + 3) / (avg + 3) / RATE
        out.append({"w": show(w), "n": norm(w), "s": round(t, 3), "e": round(t + d, 3), "k": ci})
        t += d
        if w[-1] in ".?!:": t += 0.28
        elif w[-1] in ",;": t += 0.1
    t += GAP
json.dump(out, open("words.json", "w", encoding="utf-8"), ensure_ascii=False)
print(len(out), "Wörter, Ende", round(t, 1), "s")
