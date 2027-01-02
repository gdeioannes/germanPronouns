import os
import re, json, keys, html
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..')).replace('\\', '/') + '/'
P = json.load(open(R + 'assets/content/book2/de_cert_a1/_photos.json', encoding='utf-8'))
own = json.load(open(R + 'assets/rights/own.json', encoding='utf-8'))['files']
n = lambda s: re.sub(r'[\W_]+', '', html.unescape(s).lower())
gaps = {}; tot = 0
for b in keys.ALL:
    h = open(keys.S + b + '/book.html', encoding='utf-8').read()
    i = h.find('data-name="credits"'); body = h[:i]; cred = n(keys.txt(h[i:]))
    used = set(re.findall(r'static/img/photo/(?:wide|web)/([A-Za-z0-9_]+)\.jpg', body)); tot += len(used)
    for u in sorted(used):
        p = P.get(u)
        if p:
            if n(re.sub(r'\.(jpe?g|png|tiff?|webp|svg)$', '', p['title'], flags=re.I)) not in cred: gaps.setdefault((u, 'photo not on the credits page: ' + p['title']), []).append(b)
        else:
            o = [x for x in own if any(re.search(x['pattern'], f'static/img/photo/{d}/{u}.jpg') for d in ('web', 'wide'))]
            gaps.setdefault((u, 'no Commons credit; own register: ' + (o[0]['note'][:90] if o else 'NOT REGISTERED')), []).append(b)
print(tot, 'photo uses checked in', len(keys.ALL), 'books')
for (u, why), bs in sorted(gaps.items()): print(u, '|', why, '|', len(bs), 'books:', bs[0])
