# Stimme vorne, Musik DURCHGEHEND leise hörbar (nur sanftes Ducking, geändert 2026-11-29)
D=${1:-57}
ffmpeg -y -loglevel error -i voice.mp3 -i music.mp3 -filter_complex "\
[0]loudnorm=I=-15:TP=-1.5:LRA=11,apad=whole_dur=$D,asplit=2[v][sc];\
[1]atrim=0:$D,loudnorm=I=-20:TP=-2,volume=0.30,afade=t=in:d=0.8,afade=t=out:st=$(echo "$D-2"|bc):d=2[m];\
[m][sc]sidechaincompress=threshold=0.06:ratio=2:attack=40:release=500[md];\
[v][md]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.95" -c:a aac -b:a 192k mix.m4a
