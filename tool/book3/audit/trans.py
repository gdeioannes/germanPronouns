import keys, re, collections, html
for L in ['A1.1', 'A1.2', 'A2.1', 'A2.2']:
    pe, exe, Ke = keys.load(L)
    enames = [(p[0], p[1]) for p in pe]
    for g in ['tr', 'ar', 'uk', 'fr', 'es']:
        p, ex, K = keys.load(f'{L}.{g}')
        c = collections.Counter(); notes = []
        names = [(x[0], x[1]) for x in p]
        if [n for _, n in names] != [n for _, n in enames]: notes.append(f'page order differs ({len(names)} vs {len(enames)})')
        for ch in exe:
            for n, e in exe[ch].items():
                t = ex.get(ch, {}).get(n); c['ex'] += 1
                if not t: notes.append(f'ch{ch} #{n} missing'); continue
                if t['kind'] != e['kind'] or t['code'] != e['code']: notes.append(f'ch{ch} #{n} kind/code differs {t["kind"]}/{t["code"]} vs {e["kind"]}/{e["code"]}')
                if t['pname'] != e['pname']: c['other page'] += 1
                if e['ins'] and t['ins'] == e['ins'] and re.search(r'\b(the|and|write|each|your|with)\b', e['ins']): c['instruction still English'] += 1; (len(notes) < 40) and notes.append(f'ch{ch} #{n} EN instruction: {e["ins"][:70]}')
                if e['title'] and t['title'] == e['title'] and re.search(r'\b(the|and|or|your|you|what|who|my|in the|is)\b', e['title'].lower()) and not re.search(r'[äöüß]', e['title']): c['title still English'] += 1; (len(notes) < 40) and notes.append(f'ch{ch} #{n} EN title: {e["title"]}')
                ke, kt = Ke[ch].get(n, ''), K.get(ch, {}).get(n, '')
                if ke != kt:
                    c['key text differs'] += 1
                    # German answers must be the same words: compare the German-looking tokens
                    de = lambda s: sorted(w for w in re.findall(r'[A-Za-zÄÖÜäöüß]+', s) if re.search(r'[äöüß]', w))
                    if de(ke) != de(kt): c['key differs in German words'] += 1; (len(notes) < 60) and notes.append(f'ch{ch} #{n} KEY en: {ke[:80]} | {g}: {kt[:80]}')
        print(L, g, dict(c)); [print('   ', x) for x in notes[:12]]
