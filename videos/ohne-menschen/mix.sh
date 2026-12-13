# Musik auf Gesamtlänge schleifen (Crossfade 6 s), Stimme vorne, Musik leise durchgehend
D=$(python3 -c "import json;print(json.load(open('timing.json'))['total'])")
M=$(ffprobe -v error -show_entries format=duration -of csv=p=0 music.mp3)
N=$(python3 -c "import math;print(math.ceil($D/($M-6))+1)")
ARGS=""; F=""; for i in $(seq 0 $((N-1))); do ARGS="$ARGS -i music.mp3"; done
F="[0]anull[a0];"; for i in $(seq 1 $((N-1))); do F="$F[a$((i-1))][$i]acrossfade=d=6:c1=tri:c2=tri[a$i];"; done
ffmpeg -y -loglevel error $ARGS -filter_complex "${F%;}" -map "[a$((N-1))]" music_long.wav
ffmpeg -y -loglevel error -i voice.wav -i music_long.wav -filter_complex "\
[0]loudnorm=I=-15:TP=-1.5:LRA=11,apad=whole_dur=$D,asplit=2[v][sc];\
[1]atrim=0:$D,loudnorm=I=-20:TP=-2,volume=0.28,afade=t=in:d=1.5,afade=t=out:st=$(echo "$D-4"|bc):d=4[m];\
[m][sc]sidechaincompress=threshold=0.06:ratio=2:attack=40:release=500[md];\
[v][md]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.95" -c:a aac -b:a 192k mix.m4a
