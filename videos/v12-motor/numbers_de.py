# Zahlwörter -> Ziffern für die Untertitel; norm() für die Stichwort-Suche in den Szenen
REP = {
    "zwölf": "12", "v-zwölf": "V12", "achthundert": "800", "achttausend": "8.000", "hundertdreißig": "130",
    "sechs": "6", "sechzig": "60", "achtundvierzig": "48", "siebenhundertzwanzig": "720", "hundertachtzig": "180",
    "achtundvierzigtausend": "48.000", "sechseinhalb": "6,5", "zwei": "2", "vier": "4", "drei": "3",
}
PUNCT = "„“\"!?.,:;()"

def norm(w):
    return w.strip(PUNCT).lower()

def show(w, prev=""):
    core = w.strip(PUNCT)
    r = REP.get(core.lower())
    if not r: return w
    pre = w[: len(w) - len(w.lstrip(PUNCT))]
    post = w[len(w.rstrip(PUNCT)):]
    return pre + r + post
