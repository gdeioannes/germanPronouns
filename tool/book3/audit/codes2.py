# Every code printed in the finished books must lead where its place on the page says. Read-only.
import re, json, os, sys, collections, keys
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
PART = {'pins': 'woerter', 'story': 'lesen', 'rule1': 'grammatik-1', 'rule2': 'grammatik-2', 'doc': 'alltag', 'pa': 'uebungen-1', 'pb': 'uebungen-2', 'pc': 'uebungen-2', 'words': 'mehr', 'write': 'mehr', 'end': 'mehr'}
bad = []; tot = collections.Counter()
for b in (sys.argv[1:] or keys.ALL):
    L = b[:4]; stem = L.lower().replace('.', '_')
    book = json.load(open(f'{R}assets/content/book2/de_cert_a1/{stem}.json', encoding='utf-8')); ch = {c['n']: c for c in book['chapters']}
    h = re.sub(r'<svg.*?</svg>', '<svg/>', open(keys.S + b + '/book.html', encoding='utf-8').read(), flags=re.S)
    for p in re.split(r'(?=<div class="page )', h)[1:]:
        m = re.match(r'<div class="page [^"]*"[^>]*data-p="(\d+)"(?: data-name="([^"]*)")?', p)
        if not m or not m.group(2): continue
        pn, name = m.group(1), m.group(2); mm = re.match(r'(\d+)\.(\w+)$', name)
        for c in re.finditer(r'/b/([a-z0-9]+-[a-z0-9-]+)', p):
            code = c.group(1); l = links.get(code); tot['codes'] += 1
            where = f'{b} p{pn} {name} /b/{code}'
            if not l: bad.append(where + ': no such code'); continue
            if l['kind'] in ('quiz', 'audio') and l['target'] not in Q: bad.append(where + f': exercise {l["target"]} is not in the course'); continue
            if not mm: continue   # appendix pages: checked by the listening check
            c0 = ch[int(mm.group(1))]; kind = mm.group(2)
            before = re.sub(r'<[^>]+>', ' ', p[max(0, c.start() - 500):c.start()])
            if l['kind'] == 'chapter':
                lv, cid, part = (l['target'].split('/') + [''])[:3]; tot['page codes'] += 1
                if lv != L or cid != c0['id']: bad.append(where + f': page code of another chapter ({l["target"]})')
                elif PART.get(kind) != part: bad.append(where + f': page type {kind} opens part {part}')
            elif l['kind'] == 'speak':
                tot['speaking codes (own conversation)'] += 1
                if l['target'] != f'{L}/{c0["id"]}': bad.append(where + f': speaking code of another chapter ({l["target"]})')
                if not (c0.get('speak') or {}).get('focus'): bad.append(where + ': speak code, but the chapter has no conversation of its own')
            else:
                q = Q[l['target']]; t = q['type']
                if kind == 'end':
                    role = 'speak' if re.search(r'Sprechen\s*$|speaking exercise\.?\s*$|Sprechübung[^<]{0,40}$', before.strip()[-60:]) or 'tutor' in p[max(0, c.start() - 300):c.start()] else None
                    tot['end-page codes'] += 1
                    ok = l['target'] in (c0.get('quiz'), c0.get('listenQuiz'), c0.get('speakQuiz'))
                    if not ok: bad.append(where + f': {l["target"]} is none of the chapter\'s three exercises ({c0.get("quiz")}, {c0.get("listenQuiz")}, {c0.get("speakQuiz")})')
                    if l['target'] == c0.get('speakQuiz') and (c0.get('speak') or {}).get('focus'): bad.append(where + ': the chapter has its own conversation, but the page prints the shared exercise code')
                else:
                    tot[f'task codes on {kind} pages'] += 1
                    own = {e.get('listenQuiz') for e in c0.get('practise', [])} | {c0.get('listenQuiz'), c0.get('quiz'), c0.get('speakQuiz')} | {r.get('quiz') for r in c0.get('appQuizzes', []) if isinstance(r, dict)}
                    if l['target'] not in own: bad.append(where + f': {l["target"]} ({t}) is not named by this chapter')
print(dict(tot)); print(len(bad), 'problems')
seen = collections.Counter()
for x in bad:
    k = re.sub(r'^A\d\.\d\.\w\w ', '', x)
    seen[k] += 1
    if seen[k] == 1: print('  ' + x[:300])
