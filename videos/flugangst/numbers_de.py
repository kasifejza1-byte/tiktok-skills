# Zahlwörter -> Ziffern für die Untertitel; norm() für die Stichwort-Suche in den Szenen
import re
REP = {
    "hunderttausend": "100.000", "zehntausend": "10.000", "zweitausendfünfundzwanzig": "2025",
    "achtunddreißig": "38", "acht": "8", "fünfeinhalb": "5,5", "siebentausend": "7.000",
    "zweitausendachthundert": "2.800", "fünf": "5", "vierhundert": "400", "zehn": "10",
    "dreieinhalb": "3,5", "elf": "11", "hundert": "100", "zweitausendeins": "2001",
    "zwanzig": "20", "dreihundertsechs": "306", "zweitausendneun": "2009",
    "hundertfünfundfünfzig": "155", "vier": "4", "sechs": "6",
}
PUNCT = "„“\"!?.,:;()"

def norm(w):
    return w.strip(PUNCT).lower()

def show(w):
    core = w.strip(PUNCT)
    r = REP.get(core.lower())
    if not r: return w
    pre = w[: len(w) - len(w.lstrip(PUNCT))]
    post = w[len(w.rstrip(PUNCT)):]
    return pre + r + post
