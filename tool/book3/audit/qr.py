import fitz, zxingcpp, numpy as np, sys, re, os
B = os.environ['BOOKS']
# every QR code printed in a book must decode, and to the address printed beside it
for name in sys.argv[1:]:
    doc = fitz.open(f'{B}{name}/book.pdf'); got = set(); n = 0
    html = open(f'{B}{name}/book.html', encoding='utf-8').read()
    want = set('https://languagequiz.org/b/' + c for c in re.findall(r'languagequiz\.org(?:<br>)?/b/([a-z0-9-]+)', html))
    svgs = html.count('class="qr"'); stroked = html.count('<path stroke="#000000"')
    for pg in doc:
        best = set(); cnt = 0
        for z in (4, 6):
            pm = pg.get_pixmap(matrix=fitz.Matrix(z, z), alpha=False)
            img = np.frombuffer(pm.samples, np.uint8).reshape(pm.h, pm.w, 3)
            r = [b.text for b in zxingcpp.read_barcodes(img, formats=zxingcpp.BarcodeFormat.QRCode)]
            if len(r) > cnt: cnt = len(r)
            best |= set(r)
        n += cnt; got |= best
    other = sorted(t for t in got - want if 'languagequiz.org/b/' in t)
    print(name, 'codes drawn', svgs, 'read', n, '| addresses printed', len(want), 'unread', sorted(c.split('/b/')[1] for c in want - got), 'wrong', other, 'stroked', stroked, flush=True)
