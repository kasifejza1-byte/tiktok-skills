# Zahlwörter -> Ziffern für die Untertitel; norm() für die Stichwort-Suche in den Szenen
REP = {
    "acht": "8", "zehntausend": "10.000", "hundert": "100", "fünfzig": "50", "zwei": "2",
    "neunhundert": "900", "zwanzig": "20", "vierhundert": "400", "zehn": "10", "vierzig": "40",
    "tausend": "1.000", "viereinhalbtausend": "4.500", "zweieinhalb": "2,5",
    "neunzehnhundertsiebenundsiebzig": "1977",
}
PUNCT = "„“\"!?.,:;()"

def norm(w):
    return w.strip(PUNCT).lower()

def show(w, prev=""):
    core = w.strip(PUNCT)
    r = REP.get(core.lower())
    if core.lower() == "eins" and prev.strip(PUNCT).lower() == "voyager": r = "1"
    if not r: return w
    pre = w[: len(w) - len(w.lstrip(PUNCT))]
    post = w[len(w.rstrip(PUNCT)):]
    return pre + r + post
