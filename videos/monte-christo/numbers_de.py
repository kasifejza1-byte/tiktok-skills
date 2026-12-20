# Zahlwörter -> Ziffern für die Untertitel; norm() für die Stichwort-Suche in den Szenen
REP = {
    "achtzehnhundertfünfzehn": "1815", "neunzehn": "19", "vierzehn": "14", "zweihundert": "200",
    "achtzehnhundertsieben": "1807", "sieben": "7",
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
