# Stimme ab 0,3 s, Musik etwas lauter als bei Erklärvideos (Werbung), mit Ducking
D=15
ffmpeg -y -loglevel error -i voice.mp3 -i music.mp3 -filter_complex "\
[0]loudnorm=I=-15:TP=-1.5:LRA=11,adelay=300|300,apad=whole_dur=$D,asplit=2[v][sc];\
[1]atrim=0:$D,volume=0.30,afade=t=in:d=0.3,afade=t=out:st=13.8:d=1.2[m];\
[m][sc]sidechaincompress=threshold=0.03:ratio=4:attack=20:release=350[md];\
[v][md]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.95" -c:a aac -b:a 192k mix.m4a
