#!/bin/bash
# Kontaktbogen: ./sheet.sh "1,2,3" datei.jpg spalten  (4 Browser parallel)
rm -rf prev; IFS=, read -ra T <<< "$1"; for j in 0 1 2 3; do L=""; for ((i=j;i<${#T[@]};i+=4)); do L+="${T[i]},"; done; [ -n "$L" ] && node render.js stills "${L%,}" | grep -v ' ms$' & done; wait
ffmpeg -y -loglevel error -pattern_type glob -i 'prev/f_*.jpg' -vf "scale=${4:-300}:-1,tile=${3:-8}x$(( (${#T[@]}+${3:-8}-1)/${3:-8} ))" -frames:v 1 "$2"
