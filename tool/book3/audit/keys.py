# Answer keys against the exercises, from the built book.html. Read-only.
import re, sys, html, collections, os
S = os.environ['BOOKS']
LEVELS = ['A1.1', 'A1.2', 'A2.1', 'A2.2', 'B1.1', 'B1.2', 'B2.1', 'B2.2', 'C1.1', 'C1.2', 'C2.1', 'C2.2']
ALL = [l + g for l in LEVELS for g in (['', '.tr', '.ar', '.uk', '.fr', '.es'] if l[0] == 'A' else [''])]
txt = lambda s: re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', s))).strip()
norm = lambda s: re.sub(r'[\s.!?,;:…’\'"„“”]+', ' ', s).strip().lower()

def load(book):
    h = open(S + book + '/book.html', encoding='utf-8').read()
    h = re.sub(r'<svg.*?</svg>', '<svg/>', h, flags=re.S)
    pages = []
    for p in re.split(r'(?=<div class="page )', h)[1:]:
        m = re.match(r'<div class="page ([^"]*)"[^>]*data-p="(\d+)"(?: data-name="([^"]*)")?', p)
        if m: pages.append((int(m.group(2)), m.group(3) or '', p))
    ex = collections.defaultdict(dict)   # ch -> n -> dict
    for pn, name, p in pages:
        mm = re.match(r'(\d+)\.(\w+)', name)
        if not mm: continue
        ch = int(mm.group(1))
        for s in re.split(r'(?=<section class="ex )', p)[1:]:
            m = re.match(r'<section class="ex ([^"]*)" data-n="(\d+)"', s)
            if not m: continue
            end = s.find('</section>'); body = s[:end if end > 0 else len(s)]
            n = int(m.group(2))
            if n in ex[ch]: ex[ch][n]['dup'] = True; continue
            t = re.search(r'<span class="t">(.*?)</span>', body)
            ins = re.search(r'<p class="ins">(.*?)</p>', body)
            code = re.search(r'/b/([a-z0-9]+-[a-z0-9-]+)', body)
            ex[ch][n] = dict(kind=m.group(1).split()[0], title=txt(t.group(1)) if t else '', ins=txt(ins.group(1)) if ins else '', page=pn, pname=name, body=body, code=code.group(1) if code else None,
                             eg=[txt(x) for x in re.findall(r'<i class="ln[^"]*\beg\b[^"]*"[^>]*>(.*?)</i>', body)])
    keys = collections.defaultdict(dict)
    for m in re.finditer(r'<div class="key[^"]*" data-ch="(\d+)"[^>]*>(.*?)</div>', h, flags=re.S):
        ch = int(m.group(1))
        for k in re.finditer(r'<span data-n="(\d+)"><b>\d+</b>(.*?)</span>(?= <span data-n|\s*$)', m.group(2), flags=re.S):
            keys[ch].setdefault(int(k.group(1)), txt(k.group(2)))
    return pages, ex, keys

if __name__ == '__main__':
    books = sys.argv[1:] or ALL
    tot = collections.Counter(); out = []
    for b in books:
        pages, ex, keys = load(b)
        for ch in sorted(ex):
            E, K = ex[ch], keys.get(ch, {})
            ns = sorted(E)
            if ns != list(range(1, len(ns) + 1)): out.append(f'{b} ch{ch}: exercise numbers not 1..N: {ns}')
            for n in ns:
                e = E[n]; tot['exercises'] += 1
                if e.get('dup'): out.append(f'{b} ch{ch} #{n}: number printed twice')
                if n not in K: out.append(f'{b} ch{ch} #{n} ({e["kind"]}, p{e["page"]}) "{e["title"]}": NO KEY'); tot['nokey'] += 1; continue
                k = K[n]; parts = [x.strip() for x in k.split(' · ')]
                # the worked example printed in the exercise must be the key's answer at its place
                for g in e['eg']:
                    if g and norm(g) and not any(norm(g) in norm(x) or norm(x) in norm(g) for x in parts) and norm(g) not in norm(k):
                        out.append(f'{b} ch{ch} #{n} ({e["kind"]}, p{e["page"]}): example "{g}" is not in the key: {k[:120]}'); tot['eg'] += 1
                kind = e['kind']; body = e['body']
                if kind == 'k-match':
                    left = len(re.findall(r'<b class="mk">\d+</b>', body)); right = len(re.findall(r'<b class="mk">[a-z]</b>', body))
                    pairs = re.findall(r'(\d+)\s*([a-z])\b', k)
                    if left and (len(pairs) != left or len(set(p[1] for p in pairs)) != len(pairs) or right < left):
                        out.append(f'{b} ch{ch} #{n} match p{e["page"]}: {left} left, {right} right, key {k[:80]}'); tot['match'] += 1
                if kind == 'k-build':
                    rows = re.findall(r'<span class="tl">(.*?)</span>\s*<i class="ln', body, flags=re.S)
                    rows = [sorted(norm(x) for x in re.findall(r'<b>(.*?)</b>', r) if norm(html.unescape(x))) for r in rows]
                    if rows and len(rows) != len(parts): out.append(f'{b} ch{ch} #{n} build p{e["page"]}: {len(rows)} rows, {len(parts)} answers'); tot['build'] += 1
                    else:
                        for r, a in zip(rows, parts):
                            if sorted(norm(a).split()) != sorted(' '.join(r).split()): out.append(f'{b} ch{ch} #{n} build p{e["page"]}: tiles {r} cannot build "{a}"'); tot['build'] += 1
            for n in K:
                if n not in E: out.append(f'{b} ch{ch}: key #{n} has no exercise: {K[n][:60]}'); tot['orphan'] += 1
        tot['books'] += 1
    for o in out: print(o)
    print(dict(tot))
