# Echte Wort-Zeiten (Scribe) -> words.json; baut voice.wav aus den 10 Kapiteln (Tempo 1.1, Pausen dazwischen)
import json, re, subprocess
from numbers_de import show, norm
SPEED = 1.1; LEAD = 0.4; GAP = 1.4; TAIL = 0.35
tr = json.load(open("voice/transcripts.json"))
txt = open("script.md", encoding="utf-8").read()
chapters = [b for k, b in re.findall(r"## (K\d+)[^\n]*\n(.*?)(?=\n## |\Z)", txt, re.S)]
out = []; parts = []; t = LEAD
for ci, body in enumerate(chapters):
    toks = body.split(); ws = tr[str(ci)]
    assert len(toks) == len(ws), (ci, len(toks), len(ws))
    a = max(0, ws[0]["start"] - 0.12); b = ws[-1]["end"] + TAIL
    for ti, (tok, w) in enumerate(zip(toks, ws)):
        out.append({"w": show(tok, toks[ti-1] if ti else ""), "n": norm(tok), "s": round(t + (w["start"] - a) / SPEED, 3), "e": round(t + (w["end"] - a) / SPEED, 3), "k": ci})
    parts.append((ci, a, b, t))
    t += (b - a) / SPEED + GAP
for i in range(len(out) - 1):
    out[i]["e"] = max(out[i]["e"], min(out[i + 1]["s"], out[i]["e"] + 0.3))
json.dump(out, open("words.json", "w", encoding="utf-8"), ensure_ascii=False)
total = t - GAP + 4.0  # Abspann
# Audio: jedes Kapitel schneiden, beschleunigen, an seine Startzeit setzen
inp = []; flt = []
for ci, a, b, st in parts:
    inp += ["-i", f"voice/k{ci+1:02d}.mp3"]
    flt.append(f"[{ci}]atrim={a:.3f}:{b:.3f},asetpts=PTS-STARTPTS,atempo={SPEED},adelay={int(st*1000)}|{int(st*1000)}[c{ci}]")
flt.append("".join(f"[c{i}]" for i in range(len(parts))) + f"amix=inputs={len(parts)}:normalize=0,apad=whole_dur={total:.2f},atrim=0:{total:.2f}[v]")
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", *inp, "-filter_complex", ";".join(flt), "-map", "[v]", "-ac", "1", "-ar", "44100", "voice.wav"], check=True)
json.dump({"total": round(total, 2), "chapters": [round(p[3], 2) for p in parts]}, open("timing.json", "w"))
print(len(out), "Wörter, Gesamtlänge", round(total, 1), "s, Kapitelstarts", [round(p[3], 1) for p in parts])
