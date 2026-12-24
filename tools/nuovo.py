"""Crea o aggiorna meta.json e icon.svg di un gioco. Si usa da altri script: from nuovo import mk, LIV"""
import json, os
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'games')
def liv(*n): return {"id": "livello", "label": "Livello", "values": [[a, b] for a, b in zip(["facile", "medio", "difficile"], n or ("Facile", "Medio", "Difficile"))]}
LIV = [liv()]
def mk(id, order, title, family, tags, blurb, how, icon, options=LIV, muto=True, **k):
    d = os.path.join(R, id); os.makedirs(d, exist_ok=True)
    m = dict(order=order, title=title, family=family, tags=tags, blurb=blurb, how=how, options=options, **k)
    if muto: m['muto'] = True
    json.dump(m, open(os.path.join(d, 'meta.json'), 'w'), ensure_ascii=False)
    open(os.path.join(d, 'icon.svg'), 'w').write("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'>" + icon + "</svg>")
