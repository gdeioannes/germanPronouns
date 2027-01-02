import keys, re, collections
G = ['tr', 'ar', 'uk', 'fr', 'es']
for L in ['A1.1', 'A1.2', 'A2.1', 'A2.2']:
    pe, exe, Ke = keys.load(L); T = {g: keys.load(f'{L}.{g}') for g in G}
    for ch in exe:
        for n, e in exe[ch].items():
            ke = Ke[ch].get(n, ''); ks = {g: T[g][2].get(ch, {}).get(n, '') for g in G}
            diff = [g for g in G if ks[g] != ke]
            if 0 < len(diff) < 5: print(f'{L} ch{ch} #{n} key differs only in {diff}: en "{ke[:90]}" | {diff[0]} "{ks[diff[0]][:90]}"')
            # same number of answers everywhere
            cnt = {g: ks[g].count(' · ') for g in G}
            if len(set(cnt.values()) | {ke.count(' · ')}) > 1: print(f'{L} ch{ch} #{n} number of answers differs: en {ke.count(" · ")+1} {cnt} | en "{ke[:70]}"')
            # instruction equal to English in some languages
            same = [g for g in G if T[g][1].get(ch, {}).get(n, {}).get('ins') == e['ins'] and e['ins']]
            if same and not re.fullmatch(r'[^a-z]*', e['ins']): print(f'{L} ch{ch} #{n} instruction not translated in {same}: {e["ins"][:80]}')
            samet = [g for g in G if T[g][1].get(ch, {}).get(n, {}).get('title') == e['title']]
            if 0 < len(samet) < 5: print(f'{L} ch{ch} #{n} title same as English only in {samet}: {e["title"]}')
