# Listening tasks in the built books: does the key's answer occur in what the code's recording says? Read-only.
import json, re, sys, os, keys
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..')).replace('\\', '/') + '/'
links = {l['code']: l for l in json.load(open(R + 'assets/content/booklinks.json', encoding='utf-8'))['links'] if not l.get('course')}
course = json.load(open(R + 'assets/content/courses/de_cert_a1.json', encoding='utf-8'))
Q = {}
def walk(o):
    if isinstance(o, dict):
        if str(o.get('id', '')).startswith('quest_') and 'type' in o: Q[o['id']] = o
        for v in o.values(): walk(v)
    elif isinstance(o, list):
        for v in o: walk(v)
walk(course)
def heard(q):
    s = [q.get('passage', ''), q.get('passageTitle', '')]
    def w(o):
        if isinstance(o, str): s.append(o)
        elif isinstance(o, dict):
            for k, v in o.items():
                if k not in ('help', 'covers', 'image', 'imageDescription') and 'Translation' not in k and k not in ('en',): w(v)
        elif isinstance(o, list):
            for v in o: w(v)
    if q['type'] == 'dictation': w(q.get('items'))
    return ' '.join(s)
tok = lambda s: re.findall(r'[a-zäöüß0-9]+', s.lower())
NUM = {'null':0,'eins':1,'ein':1,'zwei':2,'drei':3,'vier':4,'fünf':5,'sechs':6,'sieben':7,'acht':8,'neun':9,'zehn':10,'elf':11,'zwölf':12,'zwanzig':20,'dreißig':30}
STOP = set('der die das den dem des ein eine einen einem einer und oder in im an am auf zu zum zur mit von vom für ist sind er sie es ich du wir ihr nicht r f richtig falsch for example top to bottom row by a b c um uhr euro'.split())
out = []; n_tasks = 0
for b in (sys.argv[1:] or keys.LEVELS):
    pages, ex, K = keys.load(b)
    for ch in sorted(ex):
        for n, e in sorted(ex[ch].items()):
            if not e['code'] or 'ic-ear' not in e['body']: continue
            n_tasks += 1
            l = links.get(e['code']); q = Q.get(l['target']) if l else None
            head = f'{b} ch{ch} #{n} p{e["page"]} "{e["title"]}" /b/{e["code"]} -> {l["kind"] + ":" + l["target"] if l else "NO LINK"}'
            if not q: out.append(head + '  !! target is not an exercise of the course'); continue
            if q['type'] not in ('listening', 'dictation', 'reading'): out.append(head + f'  !! target is a {q["type"]} exercise, nothing to hear'); continue
            text = heard(q); T = set(tok(text)); key = K[ch].get(n, '')
            miss = []
            for part in key.split(' · '):
                ws = [w for w in tok(part) if w not in STOP and len(w) > 1]
                if not ws: continue
                bad = [w for w in ws if w not in T and not any(t.startswith(w[:max(4, len(w) - 2)]) for t in T if len(w) > 4) and str(NUM.get(w, w)) not in T]
                if len(bad) >= max(1, (len(ws) + 1) // 2): miss.append(part)
            if miss: out.append(head + f' [{q["type"]}]  answers not heard: {miss}  | title of recording: {q.get("passageTitle") or q.get("title")}')
print(n_tasks, 'listening tasks;', len(out), 'flagged')
for o in out: print(o[:420])
