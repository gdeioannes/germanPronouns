# Every check of the book audit (January 2027), on one set of finished builds.
#   bash tool/book3/audit/run.sh <folder that holds <Level[.lang]>/book.html, book.pdf and log.txt>   (the --out folders of build.mjs)
# Read-only, except assets/content/book3/numbers.json, which is rewritten from these builds.
# Needs python with pymupdf, zxing-cpp and numpy (the QR scan), and node.
# What each part answers:
#   keys.py      every exercise has its answer key, numbered 1..N; worked examples, matching and tile tasks agree with it
#   listen.py    a listening task's answers occur in the text of the recording its printed code opens
#                (known false alarms: prices spoken as words, true/false answers, inflected forms)
#   credits2.py  every photo used in a book is named on its credits page
#   trans*.py    the translated editions hold the same exercises and answers as the English one, nothing left in English
#   codes2.py    every printed code leads where its place on the page says: page codes to their own chapter and part,
#                the chapter's listening, speaking and app codes to the exercises the chapter names
#   numbers.mjs  the printed exercise numbers for the app's chapter pages
#   qr.py        every QR code scans, to the address printed beside it (slow: about a minute a book)
A="$(cd "$(dirname "$0")" && pwd)"; export BOOKS="${1%/}/"; export PYTHONIOENCODING=utf-8
cd "$A"
echo "== builds finished?"; n=0; for d in "$BOOKS"*/; do t=$(tail -1 "$d/log.txt" | cut -c1-5); [ "$t" = "wrote" ] && n=$((n+1)) || echo "  NOT FINISHED $(basename $d): $t"; done; echo "  $n wrote"
echo "== answer keys"; python keys.py | tail -3
echo "== listening tasks against their recordings"; python listen.py | head -14
echo "== photo credits"; python credits2.py | head -12
echo "== translated editions against English"; python trans.py | grep -v "^A.\\.. .. {'ex': [0-9]*, 'key text differs': [0-9]*}$" | head -20; python trans2.py | head -10
echo "== every printed code against the chapter that prints it"; python codes2.py | cut -c1-300 | head -30
echo "== printed numbers for the app"; (cd "$A/../../.." && node tool/book3/numbers.mjs --from "${BOOKS%/}" | head -8)
echo "== QR codes"; python qr.py $(ls "$BOOKS") 2>&1 | tail -34
# In the QR line, "unread" compares with the page as written before the fitting pass: a full last page of a chapter may
# drop its third code box ("In der App", build.mjs fit order: .refl, .again, third code, .can). Such a code is not printed
# at all, so it is not a scan failure: look at the page before calling it one (C1.2 ch 1 and 8 in January 2027).
