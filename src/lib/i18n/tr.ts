// Turkish interface strings, keyed by the exact English that t() is given.
// Placeholders in braces ({n}) must come back unchanged. German words that
// the interface shows stay German.
//
// Grouped by screen. `node tool/turkish/ui-keys.mjs` lists English keys used
// in the code but missing here (and --unused the ones nothing uses any more).
//
// Written by an AI, not yet checked by a native speaker (docs/turkish_review.md).

export const TR: Record<string, string> = {
	// ── Shell, navigation, footer ────────────────────────────
	'Language': 'Dil',
	'Skip to content': 'İçeriğe geç',
	'This page is not in your language yet': 'Bu sayfa henüz Türkçe değil',
	'In your language, the course covers levels A1 and A2. This part of the site is only in English for now.':
		'Türkçe kurs A1 ve A2 seviyelerini kapsıyor. Sitenin bu bölümü şimdilik yalnızca İngilizce.',
	"In your language, the course covers every level, A1 to C2. This part of the site is only in English for now.":
		"Türkçe kurs A1’den C2’ye kadar tüm seviyeleri kapsıyor. Sitenin bu bölümü şimdilik yalnızca İngilizce.",
	'Back to the course': 'Kursa dön',
	'Show it in English': 'İngilizce göster',
	'The books': 'Kitaplar',
	'Your level': 'Seviyen',
	About: 'Hakkında',
	Contact: 'İletişim',
	Account: 'Hesap',
	'Sign in': 'Giriş yap',
	'Open the course': 'Kursu aç',
	'Open course app': 'Uygulamayı aç',
	'new updates': 'yeni güncellemeler',
	Library: 'Kitaplık',
	Menu: 'Menü',
	Main: 'Ana menü',
	Settings: 'Ayarlar',
	Home: 'Ana sayfa',
	'Your deck': 'Desten',
	Back: 'Geri',
	'Language Quiz is an independent study aid, not affiliated with or endorsed by any examination body.':
		'Language Quiz bağımsız bir çalışma aracıdır; hiçbir sınav kurumuyla bağlantısı yoktur ve hiçbir sınav kurumu tarafından onaylanmamıştır.',
	'Part of': 'Parçası olduğu site:',
	'Imprint and privacy notice': 'Künye ve gizlilik bildirimi',
	'Content version {version}.': 'İçerik sürümü {version}.',
	Footer: 'Alt bilgi',
	Learn: 'Öğren',
	'The course': 'Kurs',
	Read: 'Oku',
	Site: 'Site',
	Accessibility: 'Erişilebilirlik',
	'Legal & privacy': 'Yasal bilgiler ve gizlilik',

	// ── Settings ─────────────────────────────────────────────
	"The language the site explains German in. Every level is open in every language; under each name you see which levels are explained in it.":
		"Sitenin Almancayı açıkladığı dil. Her dilde tüm seviyeler açık; her dilin adının altında hangi seviyelerin o dilde açıklandığını görürsün.",

	// ── Home page ────────────────────────────────────────────
	'Friends at an outdoor café on a summer evening in Berlin-Kreuzberg':
		'Berlin-Kreuzberg’de bir yaz akşamı, açık hava kafesinde arkadaşlar',
	'German from A1 to C2 · up to A2 in your language': 'Almanca A1’den C2’ye · A2’ye kadar Türkçe',
	'Learn German. Live better in Germany.': 'Almanca öğren. Almanya’da daha rahat yaşa.',
	'The German you need for the café, the flat, the doctor and the neighbours.':
		'Kafede, evde, doktorda ve komşularla ihtiyacın olan Almanca.',
	tree: 'ağaç',
	café: 'kafe',
	friends: 'arkadaşlar',
	'Blue beach chairs on the Baltic beach at Rostock': 'Rostock’ta Baltık kıyısında mavi plaj koltukları',
	'Start at your level.': 'Kendi seviyenden başla.',
	'Find my level': 'Seviyemi bul',
	'Fruit and vegetables piled high at the Viktualienmarkt in Munich': 'Münih’teki Viktualienmarkt’ta yığın yığın meyve ve sebze',
	'Learn the rule, then use it': 'Kuralı öğren, sonra kullan',
	'Every mistake explained.': 'Her hatanın açıklaması var.',
	'Short lessons, then practice. A wrong answer is never just red: you see the right one and why.':
		'Kısa dersler, ardından alıştırma. Yanlış bir cevap asla sadece kırmızı değildir: doğrusunu ve nedenini görürsün.',
	'Try an exercise': 'Bir alıştırma dene',
	'The old registry office in Bad Honnef, a half-timbered house': 'Bad Honnef’teki eski nikâh dairesi, yarı ahşap bir ev',
	'On paper too': 'Kâğıt üzerinde de',
	'A book for every level.': 'Her seviye için bir kitap.',
	'See the books': 'Kitapları gör',
	'Women and men in traditional dress at the Oktoberfest parade in Munich':
		'Münih’te Oktoberfest geçidinde geleneksel kıyafetli kadınlar ve erkekler',
	'Listening and speaking': 'Dinleme ve konuşma',
	'Hear it. Say it.': 'Dinle. Söyle.',
	'Every sentence read aloud, as often as you need, and speaking practice in every chapter.':
		'Her cümle sesli okunur, istediğin kadar dinlersin; her bölümde konuşma alıştırması var.',
	'A jetty on the Chiemsee with the Alps behind': 'Arkasında Alpler, Chiemsee’de bir iskele',
	'Your pace, your order': 'Senin hızın, senin sıran',
	'Open to everyone.': 'Herkese açık.',
	'Five minutes a day or a whole Sunday. Skip what you know, repeat what you don’t.':
		'Günde beş dakika ya da koca bir pazar günü. Bildiğini atla, bilmediğini tekrar et.',
	'Life in Germany': 'Almanya’da hayat',
	'{i} of {n}': '{i} / {n}',
	'Keep learning': 'Öğrenmeye devam et',
	'your level': 'seviyen',
	'Why:': 'Neden:',
	'where you go → accusative.': 'gidilen yer → Akkusativ (-e hâli gibi).',
	'Scan a page': 'Bir sayfayı tara',
	'checked · read aloud · flashcards': 'kontrol edilir · sesli okunur · kelime kartları',
	Listen: 'Dinle',
	'Excuse me, is this seat free?': 'Affedersiniz, burası boş mu?',
	'Every level open from day one': 'Her seviye ilk günden açık',
	'No account needed': 'Hesap gerekmez',
	'Your first lesson takes five minutes': 'İlk dersin beş dakika sürer',
	Previous: 'Önceki',
	Next: 'İleri',
	'Slide {i}: {title}': 'Slayt {i}: {title}',
	'Start learning German': 'Almanca öğrenmeye başla',
	'Continue learning': 'Öğrenmeye devam et',
	'repeat aloud': 'sesli tekrar',
	'free PDFs': 'ücretsiz PDF’ler',
	'Swipe until something catches you': 'İlgini çeken bir şey bulana kadar kaydır',
	'pick a mission': 'bir görev seç',
	'The deck deals one card at a time. Not in the mood? Swipe left. Curious? Swipe right.':
		'Deste her seferinde bir kart verir. Canın istemiyor mu? Sola kaydır. Merak mı ettin? Sağa kaydır.',
	'Read the rule, or jump straight in': 'Kuralı oku ya da doğrudan başla',
	'lesson + quiz': 'ders + test',
	'Every card has a short lesson and a quiz. Hear any sentence spoken, as often as you like.':
		'Her kartın kısa bir dersi ve bir testi var. İstediğin cümleyi istediğin kadar dinle.',
	'Move on, and come back when you want': 'Devam et, istediğin zaman geri gel',
	'Nothing is locked and nothing is lost. Repeat what feels shaky, skip what you already know, collect medals on the way.':
		'Hiçbir şey kilitli değil, hiçbir şey kaybolmaz. Emin olmadığını tekrar et, bildiğini atla, yol boyunca madalya topla.',
	'Already learning on another device?': 'Başka bir cihazda mı öğreniyorsun?',
	'How it works': 'Nasıl çalışır',
	'Your course, your order': 'Senin kursun, senin sıran',
	'Try it': 'Dene',
	'New · the book · free PDF': 'Yeni · kitap · ücretsiz PDF',
	'Twelve chapters, each one a real place in Germany: words first, a photo, a story, two rules, a real document, and the practice. A code on every page opens that chapter in the app: check your answers, learn the words as flashcards, hear the texts. 171 pages.':
		'On iki bölüm, her biri Almanya’da gerçek bir yer: önce kelimeler, bir fotoğraf, bir hikâye, iki kural, gerçek bir belge ve alıştırmalar. Her sayfadaki kod o bölümü uygulamada açar: cevaplarını kontrol et, kelimeleri kartlarla öğren, metinleri dinle. 171 sayfa.',
	'Download the PDF · {mb} MB': 'PDF’yi indir · {mb} MB',
	'Look inside first': 'Önce içine göz at',
	'Each one has twelve new places, twelve stories and real German documents. All free, about 170 pages each.':
		'Her birinde on iki yeni yer, on iki hikâye ve gerçek Almanca belgeler var. Hepsi ücretsiz, her biri yaklaşık 170 sayfa.',
	'Look inside': 'İçine göz at',
	FAQ: 'SSS',
	'Good to know': 'Bilmekte fayda var',
	'More on the About page.': 'Ayrıntılar Hakkında sayfasında.',
	'Your first German lesson takes five minutes.': 'İlk Almanca dersin beş dakika sürer.',
	'No account, no download, nothing to pay. Just open it and start.':
		'Hesap yok, indirme yok, ödeme yok. Aç ve başla.',
	'Is it really free?': 'Gerçekten ücretsiz mi?',
	'Yes. Every exercise is open — no paywall, no trial, no account. Your progress is saved in your own browser.':
		'Evet. Her alıştırma açık: ödeme duvarı yok, deneme süresi yok, hesap yok. İlerlemen kendi tarayıcına kaydedilir.',
	'Do I need an account?': 'Hesap gerekiyor mu?',
	'No. If you want your progress on more than one device, sign in with just your email address — no password, nothing else asked.':
		'Hayır. İlerlemeni birden fazla cihazda istiyorsan yalnızca e-posta adresinle giriş yap: şifre yok, başka bir şey sorulmaz.',
	'I already speak some German — must I start at A1?': 'Biraz Almanca biliyorum, A1’den mi başlamalıyım?',
	'Does it work on my phone?': 'Telefonumda çalışır mı?',
	'Yes. It is a website, so it runs in any browser on a phone, tablet or computer, with nothing to install.':
		'Evet. Bir web sitesi olduğu için telefonda, tablette ya da bilgisayarda her tarayıcıda çalışır, bir şey kurman gerekmez.',
	'Does it prepare me for an exam?': 'Beni bir sınava hazırlar mı?',
	'How is AI used?': 'Yapay zekâ nasıl kullanılıyor?',
	"Illustrations and the audio voices are generated, and the lessons, exercises and books are written and checked with AI (Anthropic's Claude). Nothing you do is sent to an AI. More on the About page.":
		'Resimler ve ses kayıtlarındaki sesler yapay zekâyla üretilir; dersler, alıştırmalar ve kitaplar da yapay zekâyla (Anthropic’in Claude modelleri) yazılır ve kontrol edilir. Türkçe açıklamalar yapay zekâyla çevrildi. Yaptığın hiçbir şey bir yapay zekâya gönderilmez. Ayrıntılar Hakkında sayfasında.',

	// ── Start ────────────────────────────────────────────────
	'Before your first card': 'İlk kartından önce',
	'Where do you start?': 'Nereden başlıyorsun?',
	'I’m new to German': 'Almancada yeniyim',
	'Start with the very first lesson: numbers, hello, your name.': 'En baştaki dersle başla: sayılar, merhaba, adın.',
	'I know some German: find my level': 'Biraz Almanca biliyorum: seviyemi bul',
	'A ten-minute placement test: words, grammar, reading and listening. You start where it puts you, and you can skip out and pick a level at any point.':
		'On dakikalık bir seviye testi: kelimeler, dilbilgisi, okuma ve dinleme. Testin seni yerleştirdiği yerden başlarsın; istediğin an çıkıp kendin bir seviye seçebilirsin.',
	'I know my level': 'Seviyemi biliyorum',
	'Nothing is locked, whatever you choose. You can change the level any time from your deck, or retake the test under':
		'Ne seçersen seç, hiçbir şey kilitli değil. Seviyeyi istediğin zaman destenden değiştirebilir ya da testi yeniden yapabilirsin:',
	// LEVEL_MEANING (domain/wordCheck), A levels only
	'You are at the very start: greetings, numbers, family and the words around the house. Every new word counts double here.':
		'Henüz en baştasın: selamlaşma, sayılar, aile ve evdeki kelimeler. Burada her yeni kelime iki kat değerli.',
	'You know the first basics. Next come the words for a day: shopping, getting around town, the time, the weather and how you feel.':
		'İlk temelleri biliyorsun. Sırada günlük hayatın kelimeleri var: alışveriş, şehirde dolaşmak, saat, hava durumu ve nasıl hissettiğin.',
	'Everyday life works in simple sentences. The gaps are in travel, health, clothes and shopping: the words for sorting things out.':
		'Günlük hayatı basit cümlelerle idare ediyorsun. Eksikler yolculuk, sağlık, kıyafet ve alışverişte: işleri halletmenin kelimeleri.',
	'You handle everyday topics well. Words for work, home, plans and opinions are where your gaps are.':
		'Günlük konularda iyisin. Eksiklerin iş, ev, planlar ve görüşlerle ilgili kelimelerde.',

	// ── Level check and placement test ───────────────────────
	'Find out where you stand, whenever you like. Nothing here is marked or counted: it tells you your level and sets up your deck to match.':
		'Nerede olduğunu istediğin zaman öğren. Burada hiçbir şey notlanmaz ya da sayılmaz: sana seviyeni söyler ve desteni ona göre ayarlar.',
	'Placement test · about 10 minutes': 'Seviye testi · yaklaşık 10 dakika',
	'Which level should I start at?': 'Hangi seviyeden başlamalıyım?',
	'Words, grammar, reading and listening, each part adapting as you go. You get the sub-level to start at, and one tap sets your deck there.':
		'Kelimeler, dilbilgisi, okuma ve dinleme; her bölüm sen ilerledikçe sana uyum sağlar. Başlaman gereken alt seviyeyi öğrenirsin ve tek dokunuşla desten oraya ayarlanır.',
	'Take the test': 'Testi yap',
	'{n} new words.': '{n} yeni kelime.',
	'Your level: {level}.': 'Seviyen: {level}.',
	'Test progress': 'Test ilerlemesi',
	'Hovering around': 'Şu an civarında:',
	'{part} · part {i} of 4 · about {min} min left': '{part} · bölüm {i}/4 · yaklaşık {min} dk kaldı',
	'Next: {part}': 'Sıradaki: {part}',
	'tap to continue': 'devam etmek için dokun',
	'Find your level': 'Seviyeni bul',
	"Four short parts, each a little harder when you do well and easier when you don't. At the end you get your level, and the course starts you there.":
		'Dört kısa bölüm: iyi gittiğinde biraz zorlaşır, gitmediğinde kolaylaşır. Sonunda seviyeni öğrenirsin ve kurs seni oradan başlatır.',
	Words: 'Kelimeler',
	'Tap the German words you know. Some are made up: leave those.':
		'Bildiğin Almanca kelimelere dokun. Bazıları uydurma: onlara dokunma.',
	Grammar: 'Dilbilgisi',
	'Twelve sentences with a gap. Pick the word that fits.': 'Boşluklu on iki cümle. Uyan kelimeyi seç.',
	Reading: 'Okuma',
	'One short text and three questions.': 'Kısa bir metin ve üç soru.',
	Listening: 'Dinleme',
	'One recording, up to three plays, three questions.': 'Bir kayıt, en fazla üç dinleme, üç soru.',
	'Not sure? Choose “I don’t know” rather than guessing: a lucky guess puts you on a level that is too hard. Nothing is marked, and you can skip out at any point and pick a level yourself.':
		'Emin değil misin? Tahmin etmek yerine “Bilmiyorum”u seç: şanslı bir tahmin seni fazla zor bir seviyeye koyar. Hiçbir şey notlanmaz; istediğin an çıkıp seviyeni kendin seçebilirsin.',
	'Start the test': 'Teste başla',
	'screen {n}': 'ekran {n}',
	'Tap the words you know': 'Bildiğin kelimelere dokun',
	'Only the ones you are sure about. Some of these words do not exist.':
		'Yalnızca emin olduklarına. Bu kelimelerin bazıları aslında yok.',
	'Fill the gap': 'Boşluğu doldur',
	gap: 'boşluk',
	'I don’t know': 'Bilmiyorum',
	'Read the text': 'Metni oku',
	'Listen to the recording': 'Kaydı dinle',
	'Playing…': 'Çalıyor…',
	'Play the recording': 'Kaydı çal',
	'Play again': 'Tekrar çal',
	'{n} of {max} plays left': '{max} dinlemeden {n} kaldı',
	'Listen first, then answer. The text is not shown: that is the test.':
		'Önce dinle, sonra cevapla. Metin gösterilmez: test bu.',
	'Next: listening': 'Sıradaki: dinleme',
	'See my level': 'Seviyemi gör',
	'Our best guess so far': 'Şimdilik en iyi tahminimiz',
	'Your result': 'Sonucun',
	Maybe: 'Belki',
	'Start at': 'Başla:',
	'You skipped part of the test, so this is rough. Pick the level that feels right: nothing is locked.':
		'Testin bir kısmını atladın, bu yüzden bu kaba bir tahmin. Sana doğru gelen seviyeyi seç: hiçbir şey kilitli değil.',
	'{a} of {b}': '{b} sorudan {a}',
	'Each step is one sub-level higher.': 'Her basamak bir alt seviye yukarısı.',
	'Feel it is too easy or too hard? Pick another level: you can change it any time in your deck.':
		'Fazla kolay ya da fazla zor mu geliyor? Başka bir seviye seç: destende istediğin zaman değiştirebilirsin.',
	'Level to start at': 'Başlangıç seviyesi',
	'Start learning at {level}': '{level} seviyesinden başla',
	'Take the full test': 'Testin tamamını yap',
	'Take the test again': 'Testi tekrar yap',
	'In a hurry?': 'Acelen mi var?',
	'Skip the rest and pick your level': 'Gerisini atla ve seviyeni seç',

	// ── Course home and deck ─────────────────────────────────
	'{line}. {percent}% complete, {done} of {total}. Open your progress':
		'{line}. %{percent} tamamlandı, {total} alıştırmadan {done}. İlerlemeni aç',
	'Your progress': 'İlerlemen',
	'Every exercise in your language is complete.': 'Türkçedeki bütün alıştırmaları bitirdin.',
	'All {n} exercises': '{n} alıştırmanın hepsi',
	'Exercise library': 'Alıştırma kitaplığı',
	'First in order': 'Sıradaki ilk alıştırma',
	'Next in order': 'Sıradaki alıştırma',
	'By level': 'Seviyeye göre',
	'Read the {level} book online': '{level} kitabını çevrimiçi oku',
	Book: 'Kitap',
	'Kept. Swipe it away when you are ready.': 'Tutuldu. Hazır olduğunda kaydırarak geç.',
	'Released.': 'Bırakıldı.',
	'Skipped. Next: {title}, card {i} of {n}.': 'Atlandı. Sıradaki: {title}, kart {i}/{n}.',
	'Skipped. Nothing left to deal.': 'Atlandı. Dağıtılacak kart kalmadı.',
	'Your next exercise': 'Sıradaki alıştırman',
	'Nothing left to deal.': 'Dağıtılacak kart kalmadı.',
	'Every exercise around {level} is done.': '{level} civarındaki bütün alıştırmalar bitti.',
	'Change your deck': 'Desteni değiştir',
	'{title}. {kind}, card {i} of {n}, {level}, {flavour}{started}. {reason} Press Enter to start, or the left arrow to skip.':
		'{title}. {kind}, kart {i}/{n}, {level}, {flavour}{started}. {reason} Başlamak için Enter’a, atlamak için sol oka bas.',
	', in progress': ', devam ediyor',
	'Card {i} of {n}': 'Kart {i}/{n}',
	'Listen first, then answer. Play it as often as you like.': 'Önce dinle, sonra cevapla. İstediğin kadar çalabilirsin.',
	'Hear it, say it, compare. Nobody else hears you.': 'Dinle, söyle, karşılaştır. Seni başka kimse duymaz.',
	lately: 'son zamanlarda',
	'Swipe the card': 'Kartı kaydır',
	'Skip it': 'Atla',
	'Start it': 'Başla',
	'… or use the buttons below': '… ya da aşağıdaki düğmeleri kullan',
	'Swipe it away when you are ready': 'Hazır olduğunda kaydırarak geç',
	'Swipe for your cards': 'Kartların için kaydır',
	'putting your cards together': 'kartların hazırlanıyor',
	'Skip this exercise': 'Bu alıştırmayı atla',
	'Skip (←)': 'Atla (←)',
	Skip: 'Atla',
	'Start this exercise': 'Bu alıştırmaya başla',
	"Let's go (→)": 'Haydi (→)',
	"Let's go": 'Haydi',
	'See all exercises': 'Bütün alıştırmaları gör',
	'How do you want to learn?': 'Nasıl öğrenmek istiyorsun?',
	Pace: 'Hız',
	'Where are you?': 'Neredesin?',
	'Work it out from my progress': 'İlerlememe göre belirle',
	'Pick a level and the deck centres there. “Work it out” uses the furthest level you have finished anything in.':
		'Bir seviye seç, deste onun etrafında dağıtsın. “İlerlememe göre belirle”, bir şey bitirdiğin en ileri seviyeyi kullanır.',
	'Deal {n} cards': '{n} kart dağıt',
	'You left this one part-way. Swipe right to pick up where you stopped.':
		'Bunu yarıda bırakmıştın. Kaldığın yerden devam etmek için sağa kaydır.',
	// Deck labels (domain/deck)
	Continue: 'Devam et',
	Practise: 'Alıştırma',
	Review: 'Tekrar',
	'Learn next': 'Sıradaki konu',
	'Mix it up': 'Karışık',
	'Something new': 'Yeni bir şey',
	'Story time': 'Hikâye zamanı',
	'Surprise!': 'Sürpriz!',
	Wortblöcke: 'Wortblöcke',
	'Slow & steady': 'Yavaş ve istikrarlı',
	'Your own level, with regular review.': 'Kendi seviyen, düzenli tekrarla.',
	'Fast learner': 'Hızlı öğrenen',
	'Mostly new, pushing a level ahead.': 'Çoğunlukla yeni konular, bir seviye ileriye doğru.',
	Adventurous: 'Maceracı',
	'A wide spread, two levels either way.': 'Geniş bir yelpaze, iki seviye aşağı ve yukarı.',
	'Polish up': 'Pekiştir',
	'Weak spots and due reviews first.': 'Önce zayıf noktalar ve zamanı gelen tekrarlar.',
	'grammar drill': 'dilbilgisi alıştırması',
	reading: 'okuma',
	listening: 'dinleme',
	dictation: 'dikte',
	speaking: 'konuşma',
	writing: 'yazma',
	flashcards: 'kelime kartları',
	'picture hunt': 'resim avı',
	Dictation: 'Dikte',
	Speaking: 'Konuşma',
	Writing: 'Yazma',
	'A stretch: {level}, two steps up from where you are.': 'Biraz zorlanacaksın: {level}, bulunduğun yerden iki basamak yukarıda.',
	'A peek at {level}, one step up from where you are.': '{level} seviyesine bir bakış, bulunduğun yerden bir basamak yukarıda.',
	'Back at {level} — a quick one to keep it warm.': 'Yeniden {level}: unutmamak için kısa bir tur.',
	"Step {n} of {total} to get started: the course begins here.":
		"Başlamak için {total} adımdan {n}. adım: kurs burada başlıyor.",
	'Your first {level} exercise — a taste of the level.': 'İlk {level} alıştırman: seviyeyi tatmak için.',
	'New at {level}, where you have {done} of {total} done.': '{level} seviyesinde yeni; orada {total} alıştırmadan {done} tanesini bitirdin.',
	'You started this one and missed {percent}% of answers — finish it off.':
		'Buna başlamıştın ve cevapların %{percent}’ini kaçırdın. Bitir onu.',
	'You started this one — finish it off.': 'Buna başlamıştın. Bitir onu.',
	'You missed {percent}% of answers here — another run will make it stick.':
		'Burada cevapların %{percent}’ini kaçırdın. Bir tur daha yaparsan oturur.',
	"Finished, no medal yet — eight right in a run of ten earns bronze.": 'Bitti ama henüz madalya yok. On soruluk bir turda sekiz doğru bronz kazandırır.',
	"Finished with bronze — pass the next step for silver.": 'Bronzla bitti. Gümüş için bir sonraki adımı geç.',
	'Silver so far — one strong run takes it to gold.': 'Şimdilik gümüş. Güçlü bir tur altına çıkarır.',
	'Done a while back — a quick pass keeps it from fading.': 'Bir süre önce yapıldı. Kısa bir tekrar unutulmasını önler.',
	'earlier today': 'bugün erken saatte',
	yesterday: 'dün',
	'{n} days ago': '{n} gün önce',
	'Last seen {when}, and it was wobbly — a short run now will settle it.':
		'En son {when} görüldü ve biraz sallantılıydı. Şimdi kısa bir tur oturtur.',
	'Gold {when}. Nothing to prove — one lap keeps it that way.': '{when} altın. Kanıtlayacak bir şey yok; bir tur öyle kalmasını sağlar.',
	'Last done {when} — a refresh now is worth two later.': 'En son {when} yapıldı. Şimdi bir tekrar, sonra yapılacak iki tekrara bedel.',
	"You're {percent}% right on this topic — this takes it somewhere new.":
		'Bu konuda %{percent} doğru yapıyorsun. Bu alıştırma onu yeni bir yere taşıyor.',
	"You're {percent}% right on this topic. Ride that: it makes this one easy to start.":
		'Bu konuda %{percent} doğru yapıyorsun. Bundan yararlan: bu alıştırmaya başlamak kolay olur.',

	// ── Loading tips (content/loadingTips) ───────────────────
	'good to know': 'bilmekte fayda var',
	'a word': 'bir kelime',
	'“Grief bacon”: the weight you gain eating your feelings.': '“Dert pastırması”: duygularını yiyerek aldığın kilolar.',
	'“Staircase joke”: the perfect reply you think of too late.': '“Merdiven esprisi”: çok geç aklına gelen mükemmel cevap.',
	'“Dragon food”: the gift that calms an angry partner.': '“Ejderha yemi”: kızgın partneri yatıştıran hediye.',
	'“Schnapps idea”: a plan that only made sense after a drink.': '“Rakı fikri”: ancak birkaç kadehten sonra mantıklı gelen plan.',
	'Being embarrassed for someone else.': 'Başkası adına utanmak.',
	'“Gate-closing panic”: the fear that time is running out.': '“Kapı kapanma paniği”: zamanın tükendiği korkusu.',
	'A face that is simply asking for a slap.': 'Âdeta tokat isteyen bir surat.',
	'“Ear worm”: a tune you cannot get out of your head.': '“Kulak kurdu”: kafandan çıkaramadığın şarkı.',
	'“Sitting meat”: the patience to sit through something long.': '“Oturma eti”: uzun bir şeye oturup katlanma sabrı.',
	'“Explaining bear”: someone who explains everything, unasked.': '“Açıklama ayısı”: sorulmadan her şeyi açıklayan kişi.',
	'“Warm showerer”: a softie.': '“Ilık duş alan”: hanım evladı, yufka yürekli.',
	'“The inner pig-dog”: the lazy voice that says skip today.': '“İçteki domuz köpek”: “bugün boş ver” diyen tembel ses.',
	'To make something worse by trying to improve it.': 'Düzelteyim derken bir şeyi daha da kötü yapmak.',
	'“Hand shoe”: a glove.': '“El ayakkabısı”: eldiven.',
	'“Shield toad”: a tortoise.': '“Kalkan kurbağası”: kaplumbağa.',
	'“Stink animal”: a skunk.': '“Kokar hayvan”: kokarca.',
	'The moment work ends, said like a small celebration.': 'İşin bittiği an, küçük bir kutlama gibi söylenir.',
	'“Fingertip feeling”: tact, a delicate touch.': '“Parmak ucu hissi”: incelik, nazik dokunuş.',
	'“Head cinema”: the film your imagination plays.': '“Kafa sineması”: hayal gücünün oynattığı film.',
	'“Air castle”: a daydream that will never be built.': '“Havada köşk”: asla yapılmayacak bir hayal.',
	'“Tongue breaker”: Fischers Fritz fischt frische Fische.': '“Dil kırıcı”: tekerleme. Fischers Fritz fischt frische Fische.',
	'Toast with eye contact. Look away and, they say, it is seven years of bad luck.':
		'Kadeh tokuştururken göz göze bak. Gözünü kaçırırsan, derler ki, yedi yıl şanssızlık gelir.',
	'Never wish a German happy birthday early. It brings bad luck; wait for the day.':
		'Bir Almanın doğum gününü asla önceden kutlama. Uğursuzluk getirir; o günü bekle.',
	'After a lecture, students knock on their desks instead of clapping.':
		'Dersten sonra öğrenciler alkışlamak yerine sıralarına vurur.',
	'“Mahlzeit!” is how colleagues greet each other in the corridor around lunchtime.':
		'Öğle saatlerinde iş arkadaşları koridorda birbirini “Mahlzeit!” diye selamlar.',
	'Sunday is a day of rest: most shops are shut, and mowing the lawn annoys the neighbours.':
		'Pazar dinlenme günüdür: çoğu dükkân kapalıdır ve çim biçmek komşuları kızdırır.',
	'Bottles carry a deposit, Pfand. People leave empties beside bins for collectors.':
		'Şişelerin depozitosu, yani Pfand’ı vardır. İnsanlar boş şişeleri toplayanlar için çöp kutularının yanına bırakır.',
	'Wait for the older person to offer “du”. Until then, it is “Sie”.':
		'“du” demeyi büyüğün önermesini bekle. O zamana kadar “Sie” dersin.',
	'In Bavaria, Weißwurst is eaten before noon. Never after the church bells ring twelve.':
		'Bavyera’da Weißwurst öğleden önce yenir. Kilise çanları on ikiyi çaldıktan sonra asla.',
	'Apfelschorle, apple juice with sparkling water, is the unofficial national drink.':
		'Elma suyuyla maden suyu karışımı Apfelschorle, gayriresmî millî içecektir.',
	'Germans say “Daumen drücken”, press your thumbs, where English crosses fingers.':
		'Almanlar şans dilerken “Daumen drücken” der, yani başparmaklarını sıkarlar.',
	'A muddle, a hopeless mess.': 'Karmakarışık, umutsuz bir dağınıklık.',
	'Joy at someone else’s bad luck.': 'Başkasının talihsizliğine sevinmek.',
	'“Far-ache”: longing for places you have never been.': '“Uzak ağrısı”: hiç gitmediğin yerlere duyulan özlem.',
	'Having to move when every move makes things worse.': 'Her hamlenin durumu kötüleştirdiği hâlde hamle yapmak zorunda olmak.',
	'“World pain”: sadness about the state of the world.': '“Dünya acısı”: dünyanın hâline duyulan hüzün.',
	'A mobile phone. It sounds English; no English speaker says it.':
		'Cep telefonu. Kulağa İngilizce gelir ama hiçbir İngiliz böyle demez.',
	'A projector. In English, a BMW.': 'Projeksiyon cihazı. İngilizcede ise “beamer” bir BMW’dir.',
	'Warm, cosy, unhurried comfort.': 'Sıcak, rahat, telaşsız bir huzur.',
	'“Favourite human”: the person you love most.': '“En sevdiğin insan”: en çok sevdiğin kişi.',
	'“Bridge day”: the day off between a holiday and the weekend.': '“Köprü günü”: tatil ile hafta sonu arasındaki izin günü.',
	'“Shadow parker”: someone who parks in the shade. A wimp.': '“Gölgeye park eden”: arabasını gölgeye park eden kişi. Yani pısırık.',
	'“Glow pear”: a light bulb.': '“Parlayan armut”: ampul.',
	'“Lazy animal”: a sloth.': '“Tembel hayvan”: tembel hayvan. Türkçede de aynı!',
	'“Naked snail”: a slug.': '“Çıplak salyangoz”: sümüklüböcek.',
	'“Dust sucker”: a vacuum cleaner.': '“Toz emici”: elektrikli süpürge.',
	'“Flying thing”: an aeroplane.': '“Uçan şey”: uçak.',
	'“Cool cupboard”: a fridge.': '“Soğuk dolap”: buzdolabı.',
	'“Tooth meat”: your gums.': '“Diş eti”: diş eti. Türkçede de aynı!',
	'“Mouth smell”: bad breath.': '“Ağız kokusu”: ağız kokusu. Türkçede de aynı!',
	'“Hip gold”: a few extra kilos round the hips.': '“Kalça altını”: kalçalardaki birkaç fazla kilo.',
	'“Ghost driver”: someone driving the wrong way on the motorway.': '“Hayalet sürücü”: otobanda ters yönde giden kişi.',
	'“Slipper hero”: a man who is not the boss at home.': '“Terlik kahramanı”: evde sözü geçmeyen adam.',
	'“Three cheeses high”: a little kid.': '“Üç peynir boyunda”: küçük çocuk, boyu bir karış.',
	'“Cable salad”: a tangle of wires.': '“Kablo salatası”: birbirine dolanmış kablolar.',
	'“Fidget Philip”: a child who cannot sit still.': '“Kıpır kıpır Philip”: yerinde duramayan çocuk.',
	'“Tired of life”: what you call someone doing something reckless.': '“Hayattan bıkmış”: gözü kara bir şey yapan kişiye denir.',
	'“Ear feast”: music that is a joy to hear.': '“Kulak ziyafeti”: dinlemesi keyif veren müzik.',
	'“Eye pasture”: a sight for sore eyes.': '“Göz merası”: göze bayram ettiren manzara.',
	'“Break your neck and your leg!”: good luck!': '“Boynunu ve bacağını kır!”: bol şans!',
	'“To have tomatoes on your eyes”: to miss the obvious.': '“Gözlerinde domates olmak”: apaçık olanı görmemek.',
	'“I only understand train station”: it is all Greek to me.': '“Sadece tren istasyonu anlıyorum”: hiçbir şey anlamıyorum, bana Çince gibi.',
	'“That is not my beer”: not my problem.': '“O benim biram değil”: benim sorunum değil.',
	'“The bear is tap-dancing there”: it is a great party.': '“Orada ayı step dansı yapıyor”: harika bir parti var.',
	'“Now it’s about the sausage”: the moment that counts.': '“Şimdi iş sosise kaldı”: asıl önemli an geldi.',
	'“I think my pig is whistling”: I cannot believe it!': '“Sanırım domuzum ıslık çalıyor”: inanamıyorum!',
	'“To have pig”: to be lucky.': '“Domuzu olmak”: şanslı olmak.',
	'“Tomcat”: also a hangover.': '“Erkek kedi”: aynı zamanda akşamdan kalmalık.',
	'“Morning grump”: someone who is not a person before coffee.': '“Sabah huysuzu”: kahveden önce insan olmayan kişi.',
	'“Nibble cat”: someone with a sweet tooth.': '“Atıştıran kedi”: tatlı düşkünü.',
	'“Donkey bridge”: a memory trick.': '“Eşek köprüsü”: akılda tutma hilesi.',
	'“Ear fig”: a slap in the face.': '“Kulak inciri”: suratına tokat.',
	'“Cloud scratcher”: a skyscraper.': '“Bulut kazıyıcı”: gökdelen.',
	'“Little goose feet”: quotation marks.': '“Kaz ayakçıkları”: tırnak işaretleri.',
	'“Lamp fever”: stage fright.': '“Lamba ateşi”: sahne korkusu.',
	'“Raven parents”: parents who neglect their children.': '“Karga anne babalar”: çocuklarını ihmal eden anne babalar.',
	'“Storm-free”: having the home to yourself while your parents are away.': '“Fırtınasız”: anne baban yokken evin sana kalması.',
	'Germany has more than 1,500 kinds of sausage.': 'Almanya’da 1.500’den fazla sosis çeşidi var.',
	'There are over 3,000 kinds of bread in Germany, and the bread culture is UNESCO heritage.':
		'Almanya’da 3.000’den fazla ekmek çeşidi var ve ekmek kültürü UNESCO mirası.',
	'Every German noun starts with a capital letter, not only names.':
		'Almancada yalnızca özel isimler değil, bütün isimler büyük harfle başlar.',
	'“Gift” means poison in German. Be careful what you give.': 'Almancada “Gift” zehir demek. Ne hediye ettiğine dikkat et.',
	'In German, “Rock” is a skirt and “Mist” is manure.': 'Almancada “Rock” etek, “Mist” ise gübre demek.',
	'Germans write 3,5 kg for three and a half kilos: a comma, not a point.':
		'Almanlar üç buçuk kiloyu Türkçedeki gibi 3,5 kg diye yazar: nokta değil virgül.',
	'The German alphabet has four extra letters: ä, ö, ü and ß.':
		'Alman alfabesinde dört ek harf var: ä, ö, ü ve ß. ö ile ü’yü zaten Türkçeden biliyorsun!',
	'ß had no capital letter until 2017, when ẞ became official.': 'ß’nin 2017’ye kadar büyük harfi yoktu; o yıl ẞ resmîleşti.',
	'On their first school day, German children get a Schultüte: a big paper cone full of sweets.':
		'Alman çocukları okulun ilk günü bir Schultüte alır: şekerle dolu büyük bir kâğıt külah.',
	'Stoßlüften: Germans open the windows wide for a few minutes, several times a day, even in winter.':
		'Stoßlüften: Almanlar kışın bile günde birkaç kez pencereleri birkaç dakikalığına ardına kadar açar.',
	'German has three words for “you”: du, ihr and Sie.': 'Almancada “sen/siz” için üç kelime var: du, ihr ve Sie.',
	'In many flats, quiet time starts at 10 pm: Nachtruhe. No drilling, no loud music.':
		'Birçok apartmanda saat 22.00’de sessizlik saati başlar: Nachtruhe. Matkap yok, yüksek sesle müzik yok.',
	'Rubbish is sorted: paper, packaging in the yellow bin, food waste, glass by colour, and the rest.':
		'Çöpler ayrıştırılır: kâğıt, sarı kutuya ambalaj, yemek artıkları, renge göre cam ve geri kalanı.',
	'Cash is still king: some cafés and shops take only cash.': 'Nakit hâlâ kraldır: bazı kafe ve dükkânlar yalnızca nakit kabul eder.',
	'Parts of the Autobahn have no speed limit; 130 km/h is only recommended.':
		'Otobanın bazı bölümlerinde hız sınırı yoktur; saatte 130 km yalnızca önerilen hızdır.',
	'Before eating: “Guten Appetit!” Before drinking: “Prost!”, with eye contact.':
		'Yemekten önce: “Guten Appetit!” İçmeden önce göz göze: “Prost!”',
	'Order water in a restaurant and it usually comes sparkling. Ask for “still” if you want it flat.':
		'Restoranda su istersen genellikle maden suyu gelir. Sade su istiyorsan “still” de.',
	'Germans wait at a red light even on an empty road, especially if children are watching.':
		'Almanlar boş yolda bile kırmızı ışıkta bekler, özellikle çocuklar bakıyorsa.',
	'Kaffee und Kuchen: coffee and cake around three in the afternoon, above all on Sundays.':
		'Kaffee und Kuchen: öğleden sonra saat üç civarında kahve ve pasta, özellikle pazar günleri.',
	'Christmas markets began in German towns in the Middle Ages; Dresden’s dates from 1434.':
		'Noel pazarları Orta Çağ’da Alman kasabalarında başladı; Dresden’inki 1434’ten kalma.',
	'Carnival season starts on the 11th of November at 11:11.': 'Karnaval sezonu 11 Kasım’da saat 11.11’de başlar.',
	'In German the moon is masculine and the sun is feminine: der Mond, die Sonne.':
		'Almancada ay eril, güneş dişildir: der Mond, die Sonne.',
	'A girl is neuter: das Mädchen. Every noun ending in -chen is “das”.':
		'Kız çocuğu nötrdür: das Mädchen. -chen ile biten her isim “das” alır.',
	'Germans count from the thumb. Hold up your thumb to order one beer.':
		'Almanlar saymaya başparmaktan başlar. Bir bira istemek için başparmağını kaldır.',
	'Many Germans answer the phone with just their surname: “Müller?”':
		'Birçok Alman telefonu yalnızca soyadıyla açar: “Müller?”',
	'On your birthday you bring the cake to work yourself.': 'Doğum gününde pastayı işe sen getirirsin.',
	'“Na?” can be a whole conversation. “Na?” How are you? “Na.” Fine.':
		'“Na?” başlı başına bir sohbet olabilir. “Na?” Nasılsın? “Na.” İyi.',
	'Most foreign films are dubbed, and big stars keep the same German voice for decades.':
		'Yabancı filmlerin çoğu dublajlıdır ve büyük yıldızlar onlarca yıl aynı Almanca sesle konuşur.',

	// ── Added by tool/turkish/ui-merge.mjs ───────────────────
	"das Verb":
		"das Verb",
	"masculine, feminine, neuter":
		"eril, dişil, nötr",
	"subordinate clause":
		"yan cümle",
	"relative clause":
		"ilgi cümlesi",
	"words page {i}: the code touches a label in every corner":
		"kelime sayfası {i}: kod her köşede bir etikete değiyor",
	"Schreib mit! · your turn":
		"Schreib mit! · sıra sende",
	"Language Quiz":
		"Language Quiz",
	"· German for English speakers":
		"· Türkçe konuşanlar için Almanca",
	"for complete beginners":
		"sıfırdan başlayanlar için",
	"German in {n} real places: the words pinned on the things, a story in each place, and the grammar the story needs.":
		"{n} gerçek yerde Almanca: eşyaların üstüne iğnelenmiş kelimeler, her yerde bir hikâye ve hikâyenin gerektirdiği dil bilgisi.",
	"languagequiz.org":
		"languagequiz.org",
	"German, one place at a time.":
		"Almanca, her seferinde bir yer.",
	"A Späti at midnight. A market in Munich. A flat in Prenzlauer Berg, Sunday cake at Oma’s, the fish market at five in the morning. Twelve chapters, twelve real places, and the German you need in each of them.":
		"Gece yarısı bir Späti. Münih’te bir pazar. Prenzlauer Berg’de bir daire, Oma’da pazar pastası, sabah beşte balık pazarı. On iki bölüm, on iki gerçek yer ve her birinde ihtiyacın olan Almanca.",
	"After this book you can":
		"Bu kitaptan sonra şunları yapabilirsin",
	"Words first.":
		"Önce kelimeler.",
	"Every chapter opens on a photograph with the words pinned to the things, so the first German you learn is what you can see.":
		"Her bölüm, kelimelerin eşyaların üstüne iğnelendiği bir fotoğrafla açılır. Böylece öğrendiğin ilk Almanca, gördüğün şeylerdir.",
	"A price board, a doorbell, a menu, a form at the Bürgeramt":
		"Bir fiyat tahtası, bir kapı zili, bir menü, Bürgeramt’ta bir form",
	"Paper and phone.":
		"Kâğıt ve telefon.",
	"Write in the book. Scan a code and the chapter is read aloud, a tutor talks with you, or the exercise opens in the app.":
		"Kitaba yaz. Bir kodu tara: bölüm sesli okunur, bir öğretmen seninle konuşur ya da alıştırma uygulamada açılır.",
	"The whole course, A1 to C2, is free at languagequiz.org. This book is its paper half.":
		"A1’den C2’ye bütün kurs languagequiz.org’da ücretsiz. Bu kitap onun kâğıt yarısı.",
	"Start free, at your level.":
		"Ücretsiz başla, kendi seviyende.",
	"Before you start":
		"Başlamadan önce",
	"How this book works":
		"Bu kitap nasıl çalışır",
	"a market in Munich, a Späti at midnight, a flat in Berlin, the Bürgeramt":
		"Münih’te bir pazar, gece yarısı bir Späti, Berlin’de bir daire, Bürgeramt",
	"The chapters all have the same ten pages, so you always know where you are:":
		"Bütün bölümlerde aynı on sayfa var, böylece nerede olduğunu hep bilirsin:",
	"The photo.":
		"Fotoğraf.",
	"A real place, with the words pinned on the things.":
		"Gerçek bir yer, kelimeler eşyaların üstüne iğnelenmiş.",
	"The rest of the chapter's words, with pictures. Cover the English, test yourself.":
		"Bölümün geri kalan kelimeleri, resimleriyle. Türkçesini kapat, kendini dene.",
	"Reading.":
		"Okuma.",
	"Maya, Lena and Max in the situation.":
		"Maya, Lena ve Max o durumun içinde.",
	"The English is underneath, small.":
		"Türkçesi altta, küçük harflerle.",
	"Grammar, twice.":
		"Dil bilgisi, iki kez.",
	"Two pages, two rules, a Mini-Check at the foot of each.":
		"İki sayfa, iki kural, her birinin altında bir Mini-Check.",
	"Reading the real thing.":
		"Gerçek metni okumak.",
	"A photographed sign, menu, form or board, as Germany prints it.":
		"Fotoğrafı çekilmiş bir tabela, menü, form ya da pano, Almanya’da basıldığı gibi.",
	"Practice, two pages.":
		"Alıştırma, iki sayfa.",
	"Write in the book. The answers are at the back, not on the page.":
		"Kitaba yaz. Cevaplar sayfada değil, kitabın sonunda.",
	"Listen, speak, I can.":
		"Dinle, konuş, yapabilirim.",
	"The QR codes, and the four things you can now do.":
		"QR kodlar ve artık yapabildiğin dört şey.",
	"The picture dictionary.":
		"Resimli sözlük.",
	"Every pictured word of the chapter on one page.":
		"Bölümün resimli bütün kelimeleri tek sayfada.",
	"Work with a pencil.":
		"Kurşun kalemle çalış.",
	"Say every German word out loud as you write it. The ruled lines at the foot of a page are yours: the sentences you want to keep, the mistakes you made twice.":
		"Her Almanca kelimeyi yazarken yüksek sesle söyle. Sayfanın altındaki çizgili satırlar senin: aklında tutmak istediğin cümleler, iki kez yaptığın hatalar.",
	"The codes.":
		"Kodlar.",
	"Every page you write on has a small code at the top. Finish the page, scan the code with your phone, and the app checks your answers against the key. On the words page it turns the words into flashcards; on the reading page it reads the text aloud. The bigger codes at the end of a chapter play its audio, start the tutor, or open more practice, and each has an address under it to type into a browser if the camera will not read it. In the PDF, every code is a link.":
		"Üstüne yazdığın her sayfanın tepesinde küçük bir kod var. Sayfayı bitir, kodu telefonunla tara, uygulama cevaplarını anahtarla karşılaştırsın. Kelime sayfasında kelimeleri kartlara çevirir, okuma sayfasında metni sesli okur. Bölüm sonundaki büyük kodlar sesleri çalar, öğretmeni başlatır ya da başka alıştırmalar açar. Kamera okuyamazsa her birinin altında tarayıcıya yazabileceğin bir adres var. PDF’te her kod bir bağlantıdır.",
	"The box at the foot of a page is a fact about Germany, not grammar. Skip it or read it; it is there because the place deserved it.":
		"Sayfanın altındaki kutu dil bilgisi değil, Almanya hakkında bir bilgi. Atla ya da oku; orada, çünkü o yer bunu hak etti.",
	"Blue words are":
		"Mavi kelimeler",
	", red words":
		", kırmızılar",
	", green words":
		", yeşiller",
	", in every list and table. Buy three pencils.":
		"; her listede ve tabloda böyle. Üç renkli kalem al.",
	"This book belongs to":
		"Bu kitabın sahibi",
	"Answers":
		"Cevaplar",
	"and the picture credits":
		"ve resim kaynakları",
	"Auch hier · also here":
		"Auch hier · burada da",
	"English":
		"Türkçe",
	"Copy the two sentences of the text you want to remember, then write one of your own in the same shape.":
		"Metinden aklında tutmak istediğin iki cümleyi yaz, sonra aynı kalıpta kendi cümleni yaz.",
	"Write three sentences of your own with the rule of this page. Use words from the word page.":
		"Bu sayfanın kuralıyla kendi üç cümleni yaz. Kelime sayfasındaki kelimeleri kullan.",
	"Lesen im Alltag · reading the real thing":
		"Lesen im Alltag · gerçek metinleri okumak",
	"Write down every German word you can read on the photo, with its article if it is a noun.":
		"Fotoğrafta okuyabildiğin her Almanca kelimeyi yaz; isimse Artikel’iyle birlikte.",
	"Übungen · practise {pi} of 2":
		"Übungen · alıştırma {pi} / 2",
	"Pick five words from this chapter and write one sentence with each.":
		"Bu bölümden beş kelime seç ve her biriyle bir cümle yaz.",
	"Write what you got wrong on these two pages, correctly, once each.":
		"Bu iki sayfada yanlış yaptıklarını doğru hâliyle birer kez yaz.",
	"Open this code":
		"Bu kodu aç",
	"Every recording of this chapter. Scan, listen, and do the Listen exercise again with your eyes closed.":
		"Bu bölümün bütün kayıtları. Tara, dinle ve Dinle alıştırmasını gözlerin kapalı bir kez daha yap.",
	"Open the code and speak with the tutor.":
		"Kodu aç ve öğretmenle konuş.",
	"Ich kann … · I can":
		"Ich kann … · yapabilirim",
	"Fertig? Hak ab, was du kannst. Prüf jede Seite mit ihrem Code oder mit den Lösungen auf Seite {keyPage}. Kreise ein, was falsch war, und übe es in einer Woche noch einmal.":
		"Fertig? Hak ab, was du kannst. Prüf jede Seite mit ihrem Code oder mit den Lösungen auf Seite {keyPage}. Kreise ein, was falsch war, und übe es in einer Woche noch einmal.",
	"Done? Tick what you can. Check each page with its code, or with the answers on page {keyPage}. Circle what you got wrong and come back to it in a week.":
		"Bitti mi? Yapabildiklerini işaretle. Her sayfayı koduyla ya da {keyPage}. sayfadaki cevaplarla kontrol et. Yanlış yaptıklarını yuvarlak içine al ve bir hafta sonra onlara geri dön.",
	"The whole chapter in the app":
		"Bölümün tamamı uygulamada",
	"Bildwörterbuch · picture dictionary":
		"Bildwörterbuch · resimli sözlük",
	"Every pictured word of this chapter on one page. Cover the words, say them from the pictures; cover the pictures, draw them from the words.":
		"Bu bölümün resimli bütün kelimeleri tek sayfada. Kelimeleri kapat, resimlerden söyle; resimleri kapat, kelimelerden çiz.",
	"Lösungen · the key":
		"Lösungen · cevap anahtarı",
	"Answers · {k} of {keyPages}":
		"Cevaplar · {k} / {keyPages}",
	"Picture credits":
		"Resim kaynakları",
	"Word pictures and diagrams: Language Quiz.":
		"Kelime resimleri ve şemalar: Language Quiz.",
	"Right":
		"Doğru",
	"Mind the capitals:":
		"Büyük harflere dikkat:",
	"Not quite.":
		"Tam değil.",
	"Answer":
		"Cevap",
	"Your own answer":
		"Senin cevabın",
	"The time for {de}":
		"{de} için saat",
	"The German for {time}":
		"{time} için Almancası",
	"Check your picture against each sentence: this one only paper can mark.":
		"Resmini her cümleyle karşılaştır: bunu yalnızca kâğıt değerlendirebilir.",
	"Try again":
		"Tekrar dene",
	"Check":
		"Kontrol et",
	"Show the German":
		"Almancasını göster",
	"Not yet":
		"Henüz değil",
	"I knew it":
		"Biliyordum",
	"cards to go":
		"kart kaldı",
	"No words are due today.":
		"Bugün tekrar edilecek kelime yok.",
	"The cards come back just before you would forget them.":
		"Kartlar, tam unutmak üzereyken geri gelir.",
	"Practise anyway":
		"Yine de çalış",
	"Done":
		"Bitti",
	"In your language": "Türkçe",
	"Hide the translation": "Çeviriyi gizle",
	"Hide English":
		"Türkçeyi gizle",
	"Listen to {word}":
		"{word} kelimesini dinle",
	"Full entry":
		"Tam madde",
	"The deck: the pace and level chip, the progress ring, the top card and the three buttons under it.":
		"Deste: hız ve seviye çipi, ilerleme halkası, en üstteki kart ve altındaki üç düğme.",
	"Pace and level":
		"Hız ve seviye",
	"How the deck deals. Tap to change.":
		"Destenin kartları nasıl dağıttığı. Değiştirmek için dokun.",
	"Progress ring":
		"İlerleme halkası",
	"How much of this level you have done.":
		"Bu seviyenin ne kadarını bitirdiğin.",
	"Why this card":
		"Bu kart neden",
	"Card count":
		"Kart sayısı",
	"Where you are in this hand.":
		"Bu elde nerede olduğun.",
	"Or swipe left: not now.":
		"Ya da sola kaydır: şimdi değil.",
	"Every exercise, to choose yourself.":
		"Kendin seçmek için bütün alıştırmalar.",
	"Level and type":
		"Seviye ve tür",
	"Which level the exercise is from, and what kind it is.":
		"Alıştırmanın hangi seviyeden olduğu ve ne tür bir alıştırma olduğu.",
	"The Schreib mir! page: a contact who liked you, a chat still open, and new characters to write to.":
		"Schreib mir! sayfası: seni beğenen bir kişi, hâlâ açık bir sohbet ve yazabileceğin yeni karakterler.",
	"How many characters like you, out of all of them.":
		"Kaç karakterin seni beğendiği, hepsinin içinden.",
	"Filter the whole list by level.":
		"Bütün listeyi seviyeye göre süz.",
	"Someone who liked you. Tap to read your chat again.":
		"Seni beğenen biri. Sohbetinizi yeniden okumak için dokun.",
	"What they know":
		"Neler biliyor",
	"The things you told them in the chat.":
		"Sohbette ona anlattıkların.",
	"Their voice note":
		"Sesli mesajı",
	"Arrives the Sunday after your chat.":
		"Sohbetinden sonraki pazar gelir.",
	"Carry on a chat you started.":
		"Başladığın bir sohbete devam et.",
	"Start a chat with someone new.":
		"Yeni biriyle sohbete başla.",
	"A Schreib mir! chat with Lena: the interest hearts, the goal, her messages and a photo, a sentence with its score and the correction, and the word tiles.":
		"Lena ile bir Schreib mir! sohbeti: ilgi kalpleri, hedef, onun mesajları ve bir fotoğraf, puanı ve düzeltmesiyle bir cümle, kelime blokları.",
	"The hearts. Good answers raise them; at zero you are deleted.":
		"Kalpler. İyi cevaplar onları artırır; sıfıra inerse silinirsin.",
	"What you are trying to get. One chance.":
		"Elde etmeye çalıştığın şey. Tek şansın var.",
	"Messages and photos":
		"Mesajlar ve fotoğraflar",
	"The speaker reads a message aloud, EN shows it in English, and a photo opens big.":
		"Hoparlör mesajı sesli okur, EN onu İngilizce gösterir, fotoğraf büyük açılır.",
	"Your score":
		"Puanın",
	"How well your sentence was built. Tap it for the details.":
		"Cümlenin ne kadar iyi kurulduğu. Ayrıntılar için dokun.",
	"They understood you, and say it back the right way, with the fix highlighted.":
		"Seni anladılar ve doğrusunu söylüyorlar, düzeltme vurgulanmış.",
	"Your sentence":
		"Senin cümlen",
	"Tap a word to take it back. The line under it shows how it reads.":
		"Geri almak için bir kelimeye dokun. Altındaki satır nasıl okunduğunu gösterir.",
	"Word tiles":
		"Kelime blokları",
	"Tap to add a word.":
		"Kelime eklemek için dokun.",
	"End a sentence and start another, or make it a question.":
		"Cümleyi bitir ve yenisine başla ya da onu soru yap.",
	"Send":
		"Gönder",
	"Off it goes. No take-backs.":
		"Gitti bile. Geri alma yok.",
	"Silver · reading, listening, speaking":
		"Gümüş · okuma, dinleme, konuşma",
	"Word check":
		"Kelime testi",
	"Swipe the card left to skip it, right to open it.":
		"Atlamak için kartı sola, açmak için sağa kaydır.",
	"not now":
		"şimdi değil",
	"Let's go →":
		"Haydi →",
	"open it":
		"aç",
	"Next steps":
		"Sonraki adımlar",
	"New cards by level: two back to two ahead":
		"Seviyeye göre yeni kartlar: iki aşağıdan iki yukarıya",
	"Finished":
		"Bitti",
	"You have not written to them yet.":
		"Ona henüz yazmadın.",
	"you start the chat":
		"sohbeti sen başlatırsın",
	"The chat is running. Leave and come back any time.":
		"Sohbet sürüyor. İstediğin zaman çıkıp geri gelebilirsin.",
	"the chat ends":
		"sohbet biter",
	"Each sentence you send":
		"Gönderdiğin her cümle",
	"gets a score out of 100:":
		"100 üzerinden bir puan alır:",
	"Perfect. A good answer earns an extra ❤ on top.":
		"Mükemmel. İyi bir cevap üstüne bir ❤ daha kazandırır.",
	"Understood. They answer, and say it back right: „Ah, du meinst…“":
		"Anlaşıldı. Cevap verirler ve doğrusunu söylerler: „Ah, du meinst…“",
	"„Hä?“ They could not follow: one ❤ less.":
		"„Hä?“ Anlayamadılar: bir ❤ eksik.",
	"What you say counts too.":
		"Ne söylediğin de önemli.",
	"An answer they like adds hearts, one that annoys them takes some away, and one that misses the question costs a heart.":
		"Hoşlarına giden bir cevap kalp ekler, onları sinirlendiren bir cevap biraz götürür, soruyu ıskalayan bir cevap bir kalbe mal olur.",
	"A new hand is dealt.":
		"Yeni bir el dağıtılır.",
	"One roll: does a surprise come?":
		"Bir zar atılır: sürpriz gelecek mi?",
	"after a passed run":
		"geçilen bir turdan sonra",
	"your very first":
		"ilk elinde",
	"One kind is picked":
		"Bir tür seçilir",
	"from those that have something for you:":
		"sana sunacak bir şeyi olanlar arasından:",
	"It goes near the top":
		"Üst sıralara yerleşir",
	"of the hand. Never more than one.":
		"elin içinde. Asla birden fazla değil.",
	"How to remember it":
		"Nasıl aklında tutarsın",
	"Words you need":
		"İhtiyacın olan kelimeler",
	"Practise these words as flashcards":
		"Bu kelimeleri kartlarla çalış",
	"Words in this text":
		"Bu metindeki kelimeler",
	"Mistakes English speakers make":
		"Türkçe konuşanların yaptığı hatalar",
	"Swipe for more":
		"Daha fazlası için kaydır",
	"Not quite — it's":
		"Tam değil, doğrusu:",
	"Rule":
		"Kural",
	"Watch out":
		"Dikkat",
	"In the exam":
		"Sınavda",
	"You already know":
		"Zaten biliyorsun",
	"New today":
		"Bugün yeni",
	"Why this matters":
		"Bu neden önemli",
	"Your free PDF":
		"Ücretsiz PDF’in",
	"{book} is downloading.":
		"{book} indiriliyor.",
	"Not starting?":
		"Başlamadı mı?",
	"Not now":
		"Şimdi değil",
	"Who is this book for?":
		"Bu kitap kimin için?",
	"One tap, and your download starts. It helps us make the books better.":
		"Tek dokunuş, indirme başlar. Kitapları daha iyi yapmamıza yardımcı olur.",
	"Me":
		"Benim için",
	"My class":
		"Sınıfım için",
	"My child":
		"Çocuğum için",
	"Someone else":
		"Başka biri için",
	"or":
		"veya",
	"Start the download":
		"İndirmeyi başlat",
	"Answering is optional. The PDF is free either way.":
		"Cevap vermek isteğe bağlı. PDF her durumda ücretsiz.",
	"Your download has started.":
		"İndirme başladı.",
	"Which school or course?":
		"Hangi okul veya kurs?",
	"(optional — it tells us where the books are used)":
		"(isteğe bağlı: kitapların nerede kullanıldığını öğrenmiş oluruz)",
	"Nothing happening?":
		"Bir şey olmuyor mu?",
	"Start the download here":
		"İndirmeyi buradan başlat",
	"This book continues in the app":
		"Bu kitap uygulamada devam ediyor",
	"Chapter 1 is ready: hear its dialogues, check your answers and practise its words. Free, no account.":
		"1. bölüm hazır: diyaloglarını dinle, cevaplarını kontrol et, kelimelerini çalış. Ücretsiz, hesap gerekmez.",
	"Open chapter 1":
		"1. bölümü aç",
	"Try it now":
		"Şimdi dene",
	"Start practising":
		"Alıştırmaya başla",
	"Lesson · {n} rules · you practise after the first one":
		"Ders · {n} kural · ilkinden sonra alıştırma yaparsın",
	"Start the lesson":
		"Derse başla",
	"I know this — practise now":
		"Bunu biliyorum, hemen alıştırma yap",
	"Play":
		"Oynat",
	"Not quite — it’s":
		"Tam değil, doğrusu:",
	"Words · tap to hear":
		"Kelimeler · dinlemek için dokun",
	"The words you need":
		"İhtiyacın olan kelimeler",
	"Hear it in a real exchange":
		"Gerçek bir konuşmada dinle",
	"Play the exchange":
		"Konuşmayı oynat",
	"Hide the English":
		"Türkçesini gizle",
	"Show the English":
		"Türkçesini göster",
	"Cheat sheet":
		"Özet kartı",
	"What to take with you":
		"Yanına alacakların",
	" — you are ready.":
		", hazırsın.",
	". The exercise will lock it in.":
		". Alıştırma bunu pekiştirecek.",
	"The full table":
		"Tablonun tamamı",
	"{n} rows":
		"{n} satır",
	"Lesson · {n} rule · about {min} min":
		"Ders · {n} kural · yaklaşık {min} dk",
	"Lesson · {n} rules · about {min} min":
		"Ders · {n} kural · yaklaşık {min} dk",
	"Help: {title}":
		"Yardım: {title}",
	"How this works":
		"Bu nasıl çalışır",
	"German practice 🇩🇪":
		"Almanca pratiği 🇩🇪",
	"Every day at {time}":
		"Her gün saat {time}",
	"german-practice.ics":
		"german-practice.ics",
	"Calendar file downloaded. Open it to add the reminder.":
		"Takvim dosyası indirildi. Hatırlatıcıyı eklemek için aç.",
	"Practice reminder":
		"Pratik hatırlatıcısı",
	"Little and often beats long and rare. Pick your days and a time, and add a repeating reminder to your own calendar — tapping it brings you straight back to your course. Nothing is sent to us; change or delete it in your calendar whenever you like.":
		"Az ama sık, uzun ama seyrekten iyidir. Günlerini ve bir saat seç, kendi takvimine tekrarlayan bir hatırlatıcı ekle. Ona dokununca doğrudan kursuna dönersin. Bize hiçbir şey gönderilmez; istediğin zaman takviminden değiştir ya da sil.",
	"Pick at least one day and a time.":
		"En az bir gün ve bir saat seç.",
	"Google Calendar":
		"Google Takvim",
	"(opens in a new tab)":
		"(yeni sekmede açılır)",
	"Apple, Outlook & others (.ics)":
		"Apple, Outlook ve diğerleri (.ics)",
	"Almost through {level} — {left} to go.":
		"{level} neredeyse bitti, {left} kaldı.",
	"Your first {level} exercise is waiting in the deck.":
		"İlk {level} alıştırman destede seni bekliyor.",
	"Current level":
		"Şu anki seviye",
	"Now at":
		"Şu an",
	"{done} of {total} done":
		"{total} alıştırmadan {done} tanesi bitti",
	"Whole course":
		"Bütün kurs",
	"Answers given":
		"Verilen cevaplar",
	"Medals won":
		"Kazanılan madalyalar",
	"Finish your first exercise and this panel fills in: accuracy, medals, your strong topics and the ones to work on.":
		"İlk alıştırmanı bitir, bu panel dolsun: doğruluk oranı, madalyalar, güçlü konuların ve üzerinde çalışman gerekenler.",
	"Going well":
		"İyi gidiyor",
	"Worth another go":
		"Bir daha denemeye değer",
	"Levels":
		"Seviyeler",
	"By exercise type":
		"Alıştırma türüne göre",
	"Keep it safe":
		"Güvende tut",
	"Back to the deck":
		"Desteye dön",
	"The bartender:":
		"Barmen:",
	"A crowded bar; the bartender cups a hand to his ear over the music.":
		"Kalabalık bir bar; barmen müziğin içinde elini kulağına götürüyor.",
	"How Germans count":
		"Almanlar nasıl sayar",
	"This is":
		"Bu,",
	"To the bar":
		"Bara git",
	"Ten beers, ordered without a word of English. You count like a German now.":
		"Tek kelime İngilizce kullanmadan on bira sipariş ettin. Artık bir Alman gibi sayıyorsun.",
	"Back to the tasks":
		"Görevlere dön",
	"Round {i} of {n}":
		"Tur {i} / {n}",
	"Hide what they say":
		"Söylediklerini gizle",
	"Show what they say":
		"Söylediklerini göster",
	"You're showing":
		"Gösterdiğin:",
	"🍺 Show the bartender":
		"🍺 Barmene göster",
	"Next round":
		"Sonraki tur",
	"Wrong number · {name}":
		"Yanlış numara · {name}",
	"One digit filled in for you. Listen again for the rest.":
		"Bir rakam senin için dolduruldu. Gerisi için tekrar dinle.",
	"Voice message · {time}":
		"Sesli mesaj · {time}",
	"Battery low":
		"Pil zayıf",
	"Tap the voice message":
		"Sesli mesaja dokun",
	"Wrong number":
		"Yanlış numara",
	"Strangers you met on the way · {met}/{all}":
		"Yolda tanıştığın yabancılar · {met}/{all}",
	"Not met yet":
		"Henüz tanışmadın",
	"Dial wrong on purpose next time to meet them all 😉":
		"Hepsiyle tanışmak için bir dahaki sefere bilerek yanlış çevir 😉",
	"from the party":
		"partiden",
	"on the line":
		"hatta",
	"Pause":
		"Duraklat",
	"Replay from the start":
		"Baştan oynat",
	"Which number?":
		"Hangi numara?",
	"The number so far":
		"Şimdiye kadarki numara",
	"Phone keypad":
		"Telefon tuş takımı",
	"Delete":
		"Sil",
	"Run finished: {line} — {result}.":
		"Tur bitti: {line}, {result}.",
	"exercise done":
		"alıştırma tamam",
	"not this time":
		"bu sefer olmadı",
	"{tier} medal.":
		"{tier} madalya.",
	"Hide the text":
		"Metni gizle",
	"Show the text":
		"Metni göster",
	"Type what you hear":
		"Duyduğunu yaz",
	"Skip this line":
		"Bu satırı atla",
	"Not in the line":
		"Satırda yok",
	"you wrote {typed}":
		"sen {typed} yazdın",
	"Finish the run":
		"Turu bitir",
	"Next line":
		"Sonraki satır",
	"Choose":
		"Seç",
	"pick the answer from four.":
		"dört seçenekten cevabı seç.",
	"Match":
		"Eşleştir",
	"match each German word to its meaning.":
		"her Almanca kelimeyi anlamıyla eşleştir.",
	"Type":
		"Yaz",
	"type it, with the word in brackets to help.":
		"yaz, parantezdeki kelime sana yardım eder.",
	"No help":
		"Yardımsız",
	"type it with no brackets and no hint, on the harder sentences.":
		"parantez ve ipucu olmadan, daha zor cümlelerde yaz.",
	"Your sentence:":
		"Senin cümlen:",
	"Run finished: {right} of {n} right — {result}. Your streak is {streak}.":
		"Tur bitti: {n} sorudan {right} doğru, {result}. Serin: {streak}.",
	"Correct.{medal}":
		"Doğru.{medal}",
	"Not quite. The answer is:":
		"Tam değil. Doğru cevap:",
	// The dots in the card's corner: how this very question went before.
	"Seen once before: {list}": "Daha önce bir kez görüldü: {list}",
	"Seen {n} times before: {list}": "Daha önce {n} kez görüldü: {list}",
	"right": "doğru",
	"wrong": "yanlış",
	"Turn word help off":
		"Kelime yardımını kapat",
	"Tap any word for its meaning, and colour the nouns by gender":
		"Anlamı için herhangi bir kelimeye dokun, isimleri cinsiyetlerine göre renklendir",
	"Word help":
		"Kelime yardımı",
	"tap the words below":
		"aşağıdaki kelimelere dokun",
	"Your answer, gap {i}":
		"Cevabın, {i}. boşluk",
	"Your answer":
		"Cevabın",
	"Words to place":
		"Yerleştirilecek kelimeler",
	"Correct — mind the spelling:":
		"Doğru, ama yazılışa dikkat:",
	"This quiz has no questions yet.":
		"Bu alıştırmada henüz soru yok.",
	"pick each gap from four.":
		"her boşluk için dört seçenekten birini seç.",
	"type each gap, with its hint.":
		"her boşluğu ipucuyla yaz.",
	"type each gap from its bare word, with no grammar note.":
		"her boşluğu yalın kelimeden, dil bilgisi notu olmadan yaz.",
	"Page":
		"Sayfa",
	"{n} of {total} on {step}":
		"{step}: {total} sorudan {n} doğru",
	"Play the passage":
		"Metni oynat",
	"Translation":
		"Çeviri",
	"Correct answer:":
		"Doğru cevap:",
	"{n} of {total} correct":
		"{total} sorudan {n} doğru",
	"Passed — well done.":
		"Geçtin, aferin.",
	"Not quite yet: two thirds right passes.":
		"Henüz değil: üçte iki doğru geçer.",
	"{n} of {total} right on {step} earns its medal.":
		"{step} adımında {total} boşluktan {n} doğru madalyayı kazandırır.",
	"Read the corrected text":
		"Düzeltilmiş metni oku",
	"Your mistakes ({n})":
		"Hataların ({n})",
	"You wrote:":
		"Senin yazdığın:",
	"Correct:":
		"Doğrusu:",
	"{n} of {total} gaps filled":
		"{total} boşluktan {n} tanesi dolu",
	"Check the text":
		"Metni kontrol et",
	"Empty gaps count as wrong — you'll see their answers.":
		"Boş kalan boşluklar yanlış sayılır, cevaplarını görürsün.",
	"The corrected text":
		"Düzeltilmiş metin",
	"Play the corrected text":
		"Düzeltilmiş metni oynat",
	"Right:":
		"Doğru:",
	"Not that one. Listen again.":
		"O değil. Tekrar dinle.",
	"Not {digit}. Try again.":
		"{digit} değil. Tekrar dene.",
	"Almost. It is spelt:":
		"Neredeyse. Yazılışı şöyle:",
	"Hear it":
		"Dinle",
	"Which number did you hear?":
		"Hangi sayıyı duydun?",
	"Read it":
		"Oku",
	"Tap this number":
		"Bu sayıya dokun",
	"Write it":
		"Yaz",
	"Type the word":
		"Kelimeyi yaz",
	"Your first German":
		"İlk Almancan",
	"Hear it. Tap it.":
		"Dinle. Dokun.",
	"You'll hear a German number — tap it on the board. Then read a few, then write three.":
		"Almanca bir sayı duyacaksın, onu tahtada bul ve dokun. Sonra birkaçını oku, sonra üçünü yaz.",
	"Sound on · 20 quick taps · about 2 minutes":
		"Ses açık · 20 hızlı dokunuş · yaklaşık 2 dakika",
	"Start":
		"Başla",
	"You can count to ten in German.":
		"Almanca ona kadar sayabiliyorsun.",
	"Tap any number to hear it again.":
		"Tekrar dinlemek için herhangi bir sayıya dokun.",
	"Board cleared!":
		"Tahta temizlendi!",
	"You understood all eleven numbers by ear. Now let's read them.":
		"On bir sayının hepsini kulaktan anladın. Şimdi onları okuyalım.",
	"Six for six!":
		"Altıda altı!",
	"type it here":
		"buraya yaz",
	"Listen again":
		"Tekrar dinle",
	"Can't hear it? Show the word":
		"Duyamıyor musun? Kelimeyi göster",
	"Number board":
		"Sayı tahtası",
	"Order the round":
		"Siparişi ver",
	"A loud bar, a thirsty crowd, German fingers. New orders every night.":
		"Gürültülü bir bar, susamış bir kalabalık, Alman parmakları. Her gece yeni siparişler.",
	"Call Kim after the party":
		"Partiden sonra Kim’i ara",
	"A smudged number on your hand, a hangover and 3% battery.":
		"Elinde silik bir numara, akşamdan kalmalık ve %3 pil.",
	"You can count to ten. Three nights where that matters. Do any, in any order, as often as you like.":
		"Ona kadar sayabiliyorsun. Bunun işe yaradığı üç gece. İstediğini, istediğin sırayla, istediğin kadar oyna.",
	"Coming soon":
		"Yakında",
	"Start here":
		"Buradan başla",
	"Play the number board again":
		"Sayı tahtasını tekrar oyna",
	"Continues on the next page":
		"Sonraki sayfada devam ediyor",
	"Press play and listen as many times as you like — the transcript appears once you check your answers.":
		"Oynat’a bas ve istediğin kadar dinle. Cevaplarını kontrol edince metin görünür.",
	"To the questions":
		"Sorulara geç",
	"Question {i} of {n}":
		"Soru {i} / {n}",
	"Show English":
		"Türkçeyi göster",
	"Your answer, wrong:":
		"Cevabın, yanlış:",
	"Go back through the questions to see why each answer is right.":
		"Her cevabın neden doğru olduğunu görmek için sorulara geri dön.",
	"Read the transcript":
		"Metni oku",
	"{n} of {total} answered":
		"{total} sorudan {n} tanesi cevaplandı",
	"Question {i}":
		"Soru {i}",
	", unanswered":
		", cevaplanmadı",
	"Unanswered questions count as wrong.":
		"Cevaplanmayan sorular yanlış sayılır.",
	"Choose the answer":
		"Cevabı seç",
	"Every one right!":
		"Hepsi doğru!",
	"Exercise done.":
		"Alıştırma tamam.",
	"Not this time — try again.":
		"Bu sefer olmadı, tekrar dene.",
	"Exercise done":
		"Alıştırma tamam",
	"Run finished":
		"Tur bitti",
	"Best streak this run":
		"Bu turdaki en iyi seri",
	"Medal":
		"Madalya",
	"none yet":
		"henüz yok",
	"Gold is yours: you write them from memory. Come back now and then to keep them fresh.":
		"Altın senin: onları ezbere yazıyorsun. Taze kalsınlar diye ara sıra geri gel.",
	"A run on just some of the words practises them; the medals are for passing the whole deck.":
		"Kelimelerin yalnızca bir kısmıyla oynanan tur onları çalıştırır; madalyalar bütün desteyi geçmek içindir.",
	"Worth another look":
		"Bir daha bakmaya değer",
	"; your streak carries on.":
		"; serin devam ediyor.",
	"Your run":
		"Turun",
	"Run progress":
		"Tur ilerlemesi",
	"in a row":
		"üst üste",
	"Your best streak here":
		"Buradaki en iyi serin",
	"Copy":
		"Kopyala",
	"Score":
		"Puan",
	"A free conversation":
		"Serbest bir sohbet",
	"An interview, one question at a time":
		"Bir röportaj, her seferinde bir soru",
	"You tell a story":
		"Sen bir hikâye anlatırsın",
	"A vocabulary drill":
		"Bir kelime alıştırması",
	"A translation drill":
		"Bir çeviri alıştırması",
	"A word game":
		"Bir kelime oyunu",
	"Listen, then retell":
		"Dinle, sonra anlat",
	"Read a passage, then answer questions":
		"Bir metin oku, sonra soruları cevapla",
	"the tutor teaches first, unscored":
		"öğretmen önce anlatır, puan yok",
	"you describe the picture to start":
		"başlamak için resmi anlatırsın",
	"at least {minExchanges} answers":
		"en az {minExchanges} cevap",
	"about {durationMinutes} minutes":
		"yaklaşık {durationMinutes} dakika",
	"Copy the exercise":
		"Alıştırmayı kopyala",
	"This exercise runs in your own AI assistant, in voice mode — about {min} minutes. Copy the prompt, paste it there, and follow its instructions.":
		"Bu alıştırma kendi yapay zekâ asistanında, sesli modda çalışır, yaklaşık {min} dakika sürer. Komutu kopyala, oraya yapıştır ve talimatlarını izle.",
	"Start by describing this picture — your assistant will ask you to.":
		"Bu resmi anlatarak başla, asistanın bunu senden isteyecek.",
	"Here from the book? Pick your chapter: each one has its own conversation.":
		"Kitaptan mı geldin? Bölümünü seç: her bölümün kendi konuşması var.",
	"Book chapter":
		"Kitap bölümü",
	"No chapter":
		"Bölüm yok",
	"The tutor listens for:":
		"Öğretmenin dikkat ettikleri:",
	"Copied":
		"Kopyalandı",
	"Copy the prompt":
		"Komutu kopyala",
	"Open your assistant":
		"Asistanını aç",
	"Opens in a new tab":
		"Yeni sekmede açılır",
	"The prompt is already on your clipboard — just paste it, switch to voice, and talk.":
		"Komut zaten panonda. Yapıştır, sesli moda geç ve konuş.",
	"Copy the prompt first (one step back), then paste it into your assistant.":
		"Önce komutu kopyala (bir adım geri), sonra asistanına yapıştır.",
	"I have my score":
		"Puanımı aldım",
	"Bring the score back":
		"Puanı geri getir",
	"Paste the whole report the AI gives you (or just the number). The":
		"Yapay zekânın verdiği raporun tamamını yapıştır (ya da yalnızca sayıyı).",
	"line is read automatically.":
		"satırı otomatik okunur.",
	"The AI's report, or your score":
		"Yapay zekânın raporu ya da puanın",
	"Paste the report, or type the score":
		"Raporu yapıştır ya da puanı yaz",
	"Enter a score to save":
		"Kaydetmek için bir puan gir",
	"No medal yet — run it again when you're ready.":
		"Henüz madalya yok. Hazır olduğunda tekrar dene.",
	"Work on these next time":
		"Bir dahaki sefere bunlara çalış",
	"Saved. Your next speaking or writing exercise will quietly bring one or two of them back.":
		"Kaydedildi. Sonraki konuşma ya da yazma alıştırman bunlardan birini ikisini sessizce geri getirecek.",
	"Go again":
		"Tekrar",
	"Phrase {i} of {n}":
		"İfade {i} / {n}",
	"Listening…":
		"Dinleniyor…",
	"Say it":
		"Söyle",
	"Exercise sections":
		"Alıştırma bölümleri",
	"Previous section":
		"Önceki bölüm",
	"Next section":
		"Sonraki bölüm",
	"find what the question names.":
		"sorunun söylediği şeyi bul.",
	"Article":
		"Artikel",
	"find it, then choose der, die or das.":
		"bul, sonra der, die ya da das seç.",
	"hear the noun, find it, then write it with its article.":
		"ismi dinle, bul, sonra Artikel’iyle yaz.",
	"Listen, find it in the picture, then write it.":
		"Dinle, resimde bul, sonra yaz.",
	", then choose its article.":
		", sonra Artikel’ini seç.",
	"No voice is available, so the word is written:":
		"Ses yok, bu yüzden kelime yazılı:",
	"Not that one. That is":
		"O değil. Bu:",
	"Found it. Now the article: der, die or das?":
		"Buldun. Şimdi Artikel: der, die ya da das?",
	"Found it. Now write it, with its article.":
		"Buldun. Şimdi Artikel’iyle yaz.",
	"Correct.":
		"Doğru.",
	"Found on a later try: half a point. It is:":
		"Sonraki bir denemede bulundu: yarım puan. Doğrusu:",
	"Three misses. It is shown now:":
		"Üç ıska. Şimdi gösteriliyor:",
	"Found, but not on the first try. It is:":
		"Bulundu, ama ilk denemede değil. Doğrusu:",
	"Not quite. It is:":
		"Tam değil. Doğrusu:",
	"Practise this room's words as flip cards":
		"Bu odanın kelimelerini çevirmeli kartlarla çalış",
	"How to play":
		"Nasıl oynanır",
	"Tap it in the picture":
		"Resimde ona dokun",
	"Tap it, then its article":
		"Ona dokun, sonra Artikel’ine",
	"Listen, tap it, then write it":
		"Dinle, dokun, sonra yaz",
	"(the word you hear)":
		"(duyduğun kelime)",
	"Which thing did you hear?":
		"Hangi şeyi duydun?",
	"Write it, with its article":
		"Artikel’iyle yaz",
	"Found on try {n}: half a point.":
		"{n}. denemede bulundu: yarım puan.",
	"Right word — with its article:":
		"Kelime doğru, Artikel’iyle şöyle:",
	"Found it — it’s written":
		"Buldun. Doğru yazılışı:",
	"not":
		"senin yazdığın değil:",
	"is an exception.":
		"bir istisna.",
	"Not that one — that's":
		"O değil, bu:",
	"Nothing to find there — try another spot.":
		"Orada bulunacak bir şey yok, başka bir yer dene.",
	"Show the whole picture":
		"Resmin tamamını göster",
	"Zoom out":
		"Uzaklaştır",
	"Zoom in (or pinch)":
		"Yakınlaştır (ya da iki parmakla büyüt)",
	"Find it in the picture":
		"Resimde bul",
	"The question names one thing in the room. Tap it in the picture.":
		"Soru odadaki bir şeyin adını söyler. Resimde ona dokun.",
	"Look closer":
		"Daha yakından bak",
	"Small things hide well. Pinch the picture, or use + and −, and drag to look around.":
		"Küçük şeyler iyi saklanır. Resmi iki parmakla büyüt ya da + ve − kullan, etrafa bakmak için sürükle.",
	"Tap the wrong thing and you see what it is: keep looking. After three misses the right one glows.":
		"Yanlış şeye dokunursan ne olduğunu görürsün: aramaya devam et. Üç ıskadan sonra doğrusu parlar.",
	"Eight points in a run of ten wins the medal for that step. Pick the step at the top.":
		"On soruluk bir turda sekiz puan o adımın madalyasını kazandırır. Adımı en üstten seç.",
	"Learn the words first":
		"Önce kelimeleri öğren",
	"Not sure of the words yet? \"Cards\" turns this room into flip cards. Come back to the picture when you know them.":
		"Kelimelerden henüz emin değil misin? \"Kartlar\" bu odayı çevirmeli kartlara çevirir. Onları öğrenince resme geri dön.",
	"How to play · {i} of {n}":
		"Nasıl oynanır · {i} / {n}",
	"1st try":
		"1. deneme",
	"a full point":
		"tam puan",
	"2nd or 3rd try":
		"2. ya da 3. deneme",
	"half a point":
		"yarım puan",
	"— the question shows the word.":
		": soru kelimeyi gösterir.",
	"— find it, then pick der, die or das.":
		": bul, sonra der, die ya da das seç.",
	"— you only hear the word. Find it, then write it with der, die or das.":
		": kelimeyi yalnızca duyarsın. Bul, sonra der, die ya da das ile yaz.",
	"Platform {platform}. You made it.":
		"Peron {platform}. Yetiştin.",
	"Wrong platform. {caption}":
		"Yanlış peron. {caption}",
	"An empty U-Bahn platform at night, a train's headlights in the tunnel.":
		"Gece boş bir U-Bahn peronu, tünelde bir trenin farları.",
	"Listen to the announcement":
		"Anonsu dinle",
	"The doors close behind you. {n} platforms, all caught by ear. You’re going home.":
		"Kapılar arkandan kapanıyor. {n} peron, hepsini kulaktan yakaladın. Eve gidiyorsun.",
	"Train {i} of {n} · to Pankow":
		"Tren {i} / {n} · Pankow yönü",
	"Hide what it says":
		"Söyleneni gizle",
	"Show what it says":
		"Söyleneni göster",
	"Which platform? Run!":
		"Hangi peron? Koş!",
	"No help now: by ear only. Run!":
		"Artık yardım yok: yalnızca kulaktan. Koş!",
	"The train is in! 🚇":
		"Tren geldi! 🚇",
	"Remember":
		"Hatırla",
	"turn the card and say whether you knew it.":
		"kartı çevir ve bilip bilmediğini söyle.",
	"pick the German from four.":
		"dört seçenekten Almancasını seç.",
	"Write":
		"Yaz",
	"write the article and the noun yourself.":
		"Artikel’i ve ismi kendin yaz.",
	"Noun · with article":
		"İsim · Artikel’iyle",
	"Nothing to repeat — a missed word lands here":
		"Tekrar edilecek bir şey yok, ıskaladığın kelime buraya gelir",
	"Back to the whole deck":
		"Bütün desteye dön",
	"Deal only the words you have missed":
		"Yalnızca ıskaladığın kelimeleri dağıt",
	"to repeat":
		"tekrar edilecek",
	"Practising the words of one exercise ({n} cards).":
		"Bir alıştırmanın kelimeleri çalışılıyor ({n} kart).",
	"Whole level":
		"Bütün seviye",
	"The German word":
		"Almanca kelime",
	"Type the article too, then Enter.":
		"Artikel’i de yaz, sonra Enter.",
	"Type the German, then Enter.":
		"Almancasını yaz, sonra Enter.",
	"Turn the card":
		"Kartı çevir",
	"Correct":
		"Doğru",
	"Not yet — it comes back in a moment.":
		"Henüz değil, birazdan geri gelecek.",
	"one more clears it":
		"bir tane daha ve tamam",
	"Next card":
		"Sonraki kart",
	"Didn't know it":
		"Bilmiyordum",
	"Knew it":
		"Biliyordum",
	"This deck has no cards yet.":
		"Bu destede henüz kart yok.",
	"Bold":
		"Kalın",
	"Italic":
		"İtalik",
	"Start a bullet point":
		"Madde işareti başlat",
	"Write your text":
		"Metnini yaz",
	"The task":
		"Görev",
	"Writing tools":
		"Yazma araçları",
	"Leave full screen":
		"Tam ekrandan çık",
	"Write full screen":
		"Tam ekranda yaz",
	"Your text":
		"Metnin",
	"of {min} characters — keep going":
		"/ {min} karakter, devam et",
	"characters — {max} is the limit, trim it a little":
		"karakter, sınır {max}, biraz kısalt",
	"characters, within {min}–{max}":
		"karakter, {min}–{max} aralığında",
	"Done writing":
		"Yazmayı bitirdim",
	"Finish your text first":
		"Önce metnini bitir",
	"Copy the correction request":
		"Düzeltme isteğini kopyala",
	"This carries your own text. Paste it into your AI assistant and it will correct what you wrote, then give you a score and a short list of fixes.":
		"Bu istek senin metnini taşır. Yapay zekâ asistanına yapıştır; yazdığını düzeltir, sonra sana bir puan ve kısa bir düzeltme listesi verir.",
	"Copy the request":
		"İsteği kopyala",
	"The request is already on your clipboard — just paste it. No voice needed.":
		"İstek zaten panonda. Yapıştır, yeter. Ses gerekmez.",
	"Copy the request first (one step back), then paste it into your assistant.":
		"Önce isteği kopyala (bir adım geri), sonra asistanına yapıştır.",
	"I have my correction":
		"Düzeltmemi aldım",
	"Bring the correction back":
		"Düzeltmeyi geri getir",
	"Paste the whole report. The":
		"Raporun tamamını yapıştır.",
	"line is read automatically, and the fixes are saved as your next things to work on.":
		"satırı otomatik okunur ve düzeltmeler bir sonraki çalışacakların olarak kaydedilir.",
	"The AI's correction report, or your score":
		"Yapay zekânın düzeltme raporu ya da puanın",
	"No medal yet. Your text is kept — tap Try again below to mend it.":
		"Henüz madalya yok. Metnin saklandı, düzeltmek için aşağıdaki Tekrar dene’ye dokun.",
	"Try again below brings your own text back, so you can mend these and send it round once more.":
		"Aşağıdaki Tekrar dene kendi metnini geri getirir; böylece bunları düzeltip bir kez daha gönderebilirsin.",
	"Task":
		"Görev",
	"Accuracy":
		"Doğruluk",
	"Variety":
		"Çeşitlilik",
	"Corrections left out because the words they quote are not in your text: {n}":
		"Alıntıladıkları sözcükler metninde olmadığı için çıkarılan düzeltmeler: {n}",
	"Close":
		"Kapat",
	"Weak connection.":
		"Bağlantı zayıf.",
	"You're hearing your device's voice, which sounds less natural. For the best audio, use a better connection.":
		"Cihazının sesini duyuyorsun, daha az doğal geliyor. En iyi ses için daha iyi bir bağlantı kullan.",
	"Dismiss":
		"Kapat",
	"Write each word with der, die or das. No peeking at the word page.":
		"Her kelimeyi der, die ya da das ile yaz. Kelime sayfasına bakmak yok.",
	"Word for word":
		"Kelimesi kelimesine",
	"Nearly — a slip or two":
		"Neredeyse, bir iki küçük hata",
	"Half of it":
		"Yarısı",
	"Not this one":
		"Bu olmadı",
	"Every word, exactly as read.":
		"Her kelime, tam okunduğu gibi.",
	"Counts as right — the marks show the spelling to fix.":
		"Doğru sayılır, işaretler düzeltilecek yazımı gösteriyor.",
	"You caught the shape of it. The words in red are the ones to listen for.":
		"Genel şeklini yakaladın. Kırmızı kelimeler dikkatle dinlemen gerekenler.",
	"Play it once more, slower, before you move on.":
		"Devam etmeden önce bir kez daha, daha yavaş oynat.",
	"verb":
		"fiil",
	"pronoun":
		"zamir",
	"article":
		"tanımlık",
	"preposition":
		"edat",
	"conjunction":
		"bağlaç",
	"adverb":
		"zarf",
	"adjective":
		"sıfat",
	"number":
		"sayı",
	"particle":
		"Partikel (küçük kelime)",
	"name":
		"özel ad",
	"Play it, then pick what you heard.":
		"Oynat, sonra duyduğunu seç.",
	"The idea":
		"Ana fikir",
	"Rule {i}":
		"Kural {i}",
	"Spot the mistake":
		"Hatayı bul",
	"Which one is right?":
		"Hangisi doğru?",
	"Gold":
		"Altın",
	"Silver":
		"Gümüş",
	"Bronze":
		"Bronz",
	"{tier} medal! {n} in a row.":
		"{tier} madalya! Üst üste {n}.",
	"grammar drills":
		"dil bilgisi alıştırmaları",
	"tighten up the grammar":
		"dil bilgini sağlamlaştır",
	"listening exercise":
		"dinleme alıştırması",
	"listening exercises":
		"dinleme alıştırmaları",
	"train your ear":
		"kulağını eğit",
	"fix spelling by ear":
		"yazımı kulaktan düzelt",
	"get your mouth moving":
		"ağzını alıştır",
	"speaking exercise":
		"konuşma alıştırması",
	"speaking exercises":
		"konuşma alıştırmaları",
	"say it out loud":
		"yüksek sesle söyle",
	"writing task":
		"yazma görevi",
	"writing tasks":
		"yazma görevleri",
	"write it yourself":
		"kendin yaz",
	"flashcard deck":
		"kelime kartı destesi",
	"flashcard decks":
		"kelime kartı desteleri",
	"grow your vocabulary":
		"kelime hazineni geliştir",
	"picture hunts":
		"resim avları",
	"find the words in a room":
		"bir odadaki kelimeleri bul",
	"Builds on “{topicOf}”, which you’ve finished.":
		"Bitirdiğin “{topicOf}” konusunun üzerine kurulu.",
	"{n} left":
		"{n} kaldı",
	"About us: who makes Language Quiz and why":
		"Language Quiz hakkında: bir öğrencinin ücretsiz Almanca kursu",
	"About Language Quiz":
		"Language Quiz hakkında",
	"The story and mission of Language Quiz: a free, privacy-first and accessible German course from A1 to C2 that adapts to different styles of learning.":
		"Language Quiz’in hikâyesi ve amacı: A1’den C2’ye ücretsiz, gizliliğe önem veren, erişilebilir ve farklı öğrenme biçimlerine uyum sağlayan bir Almanca kursu.",
	"German Course A1–C2":
		"Almanca Kursu A1–C2",
	"Aims at WCAG 2.2 AA: works with a keyboard and screen readers, has no time limits, offers text for listening exercises and reduced motion on request.":
		"WCAG 2.2 AA’yı hedefler: klavye ve ekran okuyucularla çalışır, süre sınırı yoktur, dinleme alıştırmaları için metin ve istenirse azaltılmış hareket sunar.",
	"How AI is used":
		"Yapay zekâ nasıl kullanılıyor",
	"Creator of Language Quiz. A German learner living in Germany since 2019, building the course they needed: non-linear, free, and tested on themself first.":
		"Language Quiz’in yaratıcısı. 2019’dan beri Almanya’da yaşayan bir Almanca öğrencisi; ihtiyaç duyduğu kursu kuruyor: doğrusal olmayan, ücretsiz ve önce kendi üzerinde denenmiş.",
	"Independent developer and course author":
		"Bağımsız geliştirici ve kurs yazarı",
	"A free German course from A1 to C2 that respects your time and your privacy: no account, no ads, no paywall, and nothing about you leaves your browser.":
		"A1’den C2’ye, zamanına ve gizliliğine saygı duyan ücretsiz bir Almanca kursu: hesap yok, reklam yok, ödeme duvarı yok ve seninle ilgili hiçbir şey tarayıcından çıkmaz.",
	"The project":
		"Proje",
	"Language Quiz started in June 2026 as a small quiz for the hardest habit in German —":
		"Language Quiz, Haziran 2026’da Almancanın en zor alışkanlığı için küçük bir test olarak başladı:",
	"grew, release by release, into a complete course":
		"sürüm sürüm büyüyerek eksiksiz bir kursa dönüştü",
	": stepped lessons with audio at every level, fill-in exercises, dictation, flashcards, a word library of nouns and verbs, printable exercise sheets, and a book for every level that works together with the app. The":
		": her seviyede sesli adım adım dersler, boşluk doldurma alıştırmaları, dikte, kelime kartları, isim ve fiillerden oluşan bir kelime kütüphanesi, yazdırılabilir alıştırma sayfaları ve her seviye için uygulamayla birlikte çalışan bir kitap. Bu hikâyenin tamamını",
	"tells that story in full.":
		"anlatıyor.",
	"A busy German railway station hall":
		"Kalabalık bir Alman tren istasyonu holü",
	"A few convictions shape every decision.":
		"Her kararı birkaç inanç belirliyor.",
	"Learning beats testing":
		"Öğrenmek, sınanmaktan önemlidir",
	", so nothing is locked and every level is open from the first visit. Small slips — a missing umlaut, a forgotten full stop — don't sink an answer, because that is how real practice works. And":
		"; bu yüzden hiçbir şey kilitli değil ve her seviye ilk ziyaretten itibaren açık. Küçük hatalar, eksik bir umlaut ya da unutulmuş bir nokta, cevabı batırmaz, çünkü gerçek pratik böyle işler. Ve",
	"the whole thing stays free":
		"her şey ücretsiz kalıyor",
	": your progress lives in your own browser, the audio is pre-recorded rather than metered, and there is no account to create because none is needed.":
		": ilerlemen kendi tarayıcında yaşıyor, sesler ölçülüp ücretlendirilmek yerine önceden kaydedilmiş ve oluşturulacak bir hesap yok, çünkü gerek yok.",
	"Privacy is not a feature here, it is the architecture.":
		"Gizlilik burada bir özellik değil, yapının kendisi.",
	"No cookies, no identifiers, no consent banner — only anonymous, aggregate statistics, as the":
		"Çerez yok, kimlik yok, onay penceresi yok; yalnızca anonim, toplu istatistikler. Bunu",
	"settings page":
		"ayarlar sayfası",
	"In the spirit of saying plainly how things work:":
		"İşlerin nasıl yürüdüğünü açıkça söyleme ilkesiyle:",
	"this course is made with the help of AI tools":
		"bu kurs yapay zekâ araçlarının yardımıyla yapılıyor",
	", and you should know where.":
		" ve nerede kullanıldığını bilmelisin.",
	"— every illustration is generated with Google's Gemini image model, from prompts and a style I write and choose.":
		": her resim, benim yazıp seçtiğim komutlar ve bir stil ile Google’ın Gemini görsel modeliyle üretiliyor.",
	"— the German you hear is spoken by Google Cloud Text-to-Speech neural voices, not by recorded human speakers.":
		": duyduğun Almancayı kayıtlı insan sesleri değil, Google Cloud Text-to-Speech yapay sinir ağı sesleri söylüyor.",
	"Lessons and exercises":
		"Dersler ve alıştırmalar",
	"— Anthropic's Claude helps me draft explanations, example sentences and questions; I decide what goes in, and check and correct it.":
		": Anthropic’in Claude’u açıklamaların, örnek cümlelerin ve soruların taslağını hazırlamama yardım ediyor; neyin gireceğine ben karar veriyorum, kontrol edip düzeltiyorum.",
	"— I write the app with Claude Code, an AI coding assistant.":
		": uygulamayı bir yapay zekâ kodlama asistanı olan Claude Code ile yazıyorum.",
	"None of it runs on you":
		"Hiçbiri senin üzerinde çalışmıyor",
	": no AI reads your answers or your progress, and the speaking exercise hands off to an assistant":
		": hiçbir yapay zekâ cevaplarını ya da ilerlemeni okumuyor; konuşma alıştırması seni bir asistana yönlendiriyor, onu",
	"choose. AI still gets things wrong, and some slips will get past me — if you spot one, please tell me.":
		"seçiyorsun. Yapay zekâ yine de hata yapar ve bazı hatalar gözümden kaçabilir; birini fark edersen lütfen bana söyle.",
	"The mission":
		"Amaç",
	"Most language courses assume one kind of learner: start at page one, proceed in a straight line, pass the test, turn the page. Plenty of people don't learn that way — and too many of them conclude the problem is them.":
		"Çoğu dil kursu tek tip bir öğrenci varsayar: birinci sayfadan başla, düz bir çizgide ilerle, testi geç, sayfayı çevir. Pek çok insan böyle öğrenmez ve bunların çoğu sorunun kendilerinde olduğu sonucuna varır.",
	"It isn't.":
		"Değil.",
	"Part of my mission with Language Quiz is to":
		"Language Quiz ile amacımın bir parçası:",
	"open German up to exactly those people":
		"Almancayı tam da bu insanlara açmak",
	"A path winding through a sunny German forest":
		"Güneşli bir Alman ormanında kıvrılan bir patika",
	"That is why the course refuses to be a single straight line. You can read a lesson, listen to it, drill it as flashcards, type it, speak it, play it as a game, or open the book and work on paper — the same German, offered in as many shapes as there are ways of learning. Jump levels, circle back, skip what bores you:":
		"Kursun tek bir düz çizgi olmayı reddetmesi bu yüzden. Bir dersi okuyabilir, dinleyebilir, kartlarla çalışabilir, yazabilir, söyleyebilir, oyun olarak oynayabilir ya da kitabı açıp kâğıt üzerinde çalışabilirsin: aynı Almanca, öğrenme yolları kadar çok biçimde. Seviye atla, geri dön, sıkıldığını atla:",
	"the course adapts to how you learn, not the other way round.":
		"kurs senin öğrenme biçimine uyar, tersi değil.",
	"And it runs on free, open technology end to end, so it can stay free for every learner.":
		"Ve baştan sona ücretsiz, açık teknolojiyle çalışıyor; böylece her öğrenci için ücretsiz kalabiliyor.",
	"Access to a language should not depend on a subscription.":
		"Bir dile erişim bir aboneliğe bağlı olmamalı.",
	"Opening German up has to include people who use a screen reader, a keyboard instead of a mouse, or who can't rely on colour, sound or fast reading.":
		"Almancayı açmak, ekran okuyucu kullananları, fare yerine klavye kullananları ya da renge, sese veya hızlı okumaya güvenemeyenleri de kapsamalı.",
	"The course is built to work for them too":
		"Kurs onlar için de çalışacak şekilde yapıldı",
	", aiming at the WCAG 2.2 AA guidelines:":
		"; WCAG 2.2 AA yönergelerini hedefliyor:",
	"Screen readers":
		"Ekran okuyucular",
	"— right and wrong answers, the corrected answer, your run result and new medals are read out as they happen. German is marked as German (titles, answers, words in the picture hunt), so it is spoken in a German voice rather than an English one. Every icon button has a name, and in the picture hunt every object in the room is a named button, so you can look for it in a list instead of by eye. When a panel or a pop-up opens, your screen reader goes into it, the page behind it goes quiet, Escape closes it and you land back where you were.":
		": doğru ve yanlış cevaplar, düzeltilmiş cevap, tur sonucun ve yeni madalyalar olduğu anda okunur. Almanca, Almanca olarak işaretlidir (başlıklar, cevaplar, resim avındaki kelimeler), böylece başka bir dilin sesiyle değil, Almanca bir sesle söylenir. Her simge düğmesinin bir adı var ve resim avında odadaki her nesne adı olan bir düğmedir; böylece onu gözle değil, bir listede arayabilirsin. Bir panel ya da açılır pencere açıldığında ekran okuyucun onun içine girer, arkadaki sayfa susar, Escape onu kapatır ve kaldığın yere dönersin.",
	"One voice at a time":
		"Aynı anda tek ses",
	"— the course reads German questions and answers aloud by itself. If you use a screen reader, turn off \"Say questions and answers aloud\" in":
		": kurs Almanca soruları ve cevapları kendiliğinden sesli okur. Ekran okuyucu kullanıyorsan \"Soruları ve cevapları sesli oku\" seçeneğini şuradan kapat:",
	"so the two voices don't talk over each other; the play buttons still work.":
		"; böylece iki ses üst üste konuşmaz. Oynat düğmeleri yine çalışır.",
	"— every exercise, the card deck and every panel work without a mouse. There is a \"Skip to content\" link, the der/die/das buttons and other choices move with the arrow keys, Enter moves on after an answer, and the picture hunt zooms with + and − buttons as well as a pinch. Your place is never lost when the screen changes.":
		": her alıştırma, kart destesi ve her panel faresiz çalışır. Bir \"İçeriğe geç\" bağlantısı var, der/die/das düğmeleri ve diğer seçenekler ok tuşlarıyla değişir, Enter cevaptan sonra ilerletir ve resim avı iki parmakla olduğu gibi + ve − düğmeleriyle de yakınlaşır. Ekran değiştiğinde yerini asla kaybetmezsin.",
	"Your own pace":
		"Kendi hızın",
	"— nothing is timed. In settings you choose how long an answer stays on screen, and \"Wait for me\" stops the exercises moving on by themselves at all.":
		": hiçbir şey süreli değil. Ayarlarda bir cevabın ekranda ne kadar kalacağını seçersin ve \"Beni bekle\" alıştırmaların kendiliğinden ilerlemesini tamamen durdurur.",
	"— \"Show the text in listening exercises\" adds the text to dictations and listening exercises and writes the word in the picture hunt's Listen step. If no voice can play, that step writes the word by itself. No exercise needs a microphone.":
		": \"Dinleme alıştırmalarında metni göster\" diktelere ve dinleme alıştırmalarına metni ekler ve resim avının Dinle adımında kelimeyi yazar. Hiçbir ses çalamazsa o adım kelimeyi kendiliğinden yazar. Hiçbir alıştırma mikrofon gerektirmez.",
	"— text meets the AA contrast guidelines, noun genders are told apart by their underline as well as their colour, and every page still works on a screen 320 pixels wide or zoomed in to 400%.":
		": metin AA kontrast yönergelerini karşılar, isimlerin cinsiyetleri renklerinin yanı sıra alt çizgileriyle de ayırt edilir ve her sayfa 320 piksel genişliğinde bir ekranda ya da %400 yakınlaştırmada da çalışır.",
	"Hands and typing":
		"Eller ve yazma",
	"— in the picture hunt a tap just beside a small thing still finds it. \"Relaxed correction\" (on by default) accepts an answer that only misses an umlaut, an accent or a full stop, so a keyboard without ä, ö, ü and ß is no problem.":
		": resim avında küçük bir şeyin hemen yanına dokunmak da onu bulur. \"Esnek düzeltme\" (varsayılan olarak açık) yalnızca bir umlaut, bir aksan ya da bir nokta eksik olan cevabı kabul eder; böylece ä, ö, ü ve ß olmayan bir klavye sorun olmaz.",
	"Motion and sound":
		"Hareket ve ses",
	"— \"Calm effects\" in settings, or your device's \"reduce motion\" setting, turns off the confetti, shakes and pulses. \"Mute the app\" silences everything, and the sound effects can be turned off on their own.":
		": ayarlardaki \"Sakin efektler\" ya da cihazının \"hareketi azalt\" ayarı konfetiyi, sarsılmaları ve titreşimleri kapatır. \"Uygulamayı sessize al\" her şeyi susturur, ses efektleri de ayrıca kapatılabilir.",
	"The course is checked in rounds with an automatic accessibility test (axe), a walk through each page using only the keyboard, and a narrow 320-pixel screen.":
		"Kurs, otomatik bir erişilebilirlik testiyle (axe), her sayfada yalnızca klavyeyle dolaşarak ve dar, 320 piksellik bir ekranda turlar hâlinde kontrol ediliyor.",
	"I test this myself, but not with every assistive technology. If something gets in your way,":
		"Bunu kendim test ediyorum, ama her yardımcı teknolojiyle değil. Bir şey yoluna çıkarsa",
	"please tell me":
		"lütfen bana söyle",
	"; I treat that as a bug, not a wish.":
		"; bunu bir dilek değil, bir hata olarak görürüm.",
	"About me":
		"Hakkımda",
	"Hi — I'm GDI. I moved to Germany in 2019, and I've been learning German the hard way ever since: every classroom course from A1 to B1.2, most of them more than once, plus the big language apps and a long list of other online resources.":
		"Merhaba, ben GDI. 2019’da Almanya’ya taşındım ve o zamandan beri Almancayı zor yoldan öğreniyorum: A1’den B1.2’ye kadar her sınıf kursu, çoğu birden fazla kez, ayrıca büyük dil uygulamaları ve uzun bir liste başka çevrimiçi kaynak.",
	"And still I struggle.":
		"Ve hâlâ zorlanıyorum.",
	"Every one of those tools lost me the same way — the rigid forward march, one page after the next, until the interest drained away and I stopped. But stopping isn't an option when you live here. I need to keep learning.":
		"Bu araçların hepsi beni aynı şekilde kaybetti: katı bir ileri yürüyüş, bir sayfa ardından bir sayfa, ta ki ilgi tükenip bırakana kadar. Ama burada yaşarken bırakmak bir seçenek değil. Öğrenmeye devam etmem gerek.",
	"People working at desks in a bright shared office":
		"Aydınlık bir ortak ofiste masalarda çalışan insanlar",
	"So I'm building the course I needed":
		"Bu yüzden ihtiyaç duyduğum kursu kuruyorum",
	": something that works on its own and alongside a classroom course, for keeping the language alive between lessons.":
		": tek başına da, bir sınıf kursunun yanında da işe yarayan, dersler arasında dili canlı tutan bir şey.",
	"I'm also its first test subject":
		"Onun ilk deneği de benim",
	"— nearly every interaction in the app gets tried on me first, kept when it works and rebuilt when it doesn't, so the app gets better while I learn. I hope it helps more people in my situation, and in situations I haven't imagined yet.":
		": uygulamadaki neredeyse her etkileşim önce bende denenir, işe yararsa kalır, yaramazsa yeniden yapılır; böylece ben öğrenirken uygulama da gelişir. Umarım benim durumumdaki ve henüz hayal etmediğim durumlardaki daha çok insana yardımcı olur.",
	"I build this on my own — the code, the course content, the drawings and the audio, with the AI tools":
		"Bunu tek başıma yapıyorum: kodu, kurs içeriğini, çizimleri ve sesleri,",
	"described above":
		"yukarıda anlatılan",
	". Language Quiz is part of":
		" yapay zekâ araçlarıyla. Language Quiz,",
	"100words.org":
		"100words.org",
	", my personal site, where my other projects live. If something is wrong, confusing or missing,":
		" sitesinin bir parçası; diğer projelerimin de bulunduğu kişisel sitem. Bir şey yanlış, kafa karıştırıcı ya da eksikse,",
	"I genuinely want to know":
		"gerçekten bilmek istiyorum",
	": the app has grown out of exactly that kind of feedback.":
		": uygulama tam da bu tür geri bildirimlerle büyüdü.",
	"Write to me":
		"Bana yaz",
	"— every message gets read — or ask in the":
		"(her mesaj okunur) ya da sor:",
	", where other learners can see the answer too.":
		"; orada cevabı diğer öğrenciler de görebilir.",
	"From the book":
		"Kitaptan",
	"From the book · {code}":
		"Kitaptan · {code}",
	"One moment …":
		"Bir saniye …",
	"If nothing happens,":
		"Bir şey olmazsa",
	"tap here":
		"buraya dokun",
	"This code is not in use yet":
		"Bu kod henüz kullanılmıyor",
	"It may be from a newer printing than this site knows.":
		"Bu sitenin bildiğinden daha yeni bir baskıdan olabilir.",
	"Go to the start page":
		"Başlangıç sayfasına git",
	"and pick your level there.":
		"ve seviyeni orada seç.",
	"Free German Books A1–C2: 12 PDF Textbooks | Language Quiz":
		"Ücretsiz Almanca kitapları PDF, A1–C2 | Language Quiz",
	"Free German books, A1 to C2":
		"Ücretsiz Almanca kitapları, A1–C2",
	"Books":
		"Kitaplar",
	"Choose a course":
		"Bir kurs seç",
	"App":
		"Uygulama",
	"Contact Language Quiz: questions, mistakes and ideas":
		"Language Quiz ile iletişim: sorular, hatalar ve fikirler",
	"Contact Language Quiz":
		"Language Quiz ile iletişim",
	"Found a mistake, something confusing, or something missing? I genuinely want to hear it — the app has grown out of exactly that kind of feedback. There is no form and no tracking: you get my email address and write from your own inbox.":
		"Bir hata, kafa karıştırıcı ya da eksik bir şey mi buldun? Gerçekten duymak istiyorum: uygulama tam da bu tür geri bildirimlerle büyüdü. Form yok, takip yok: e-posta adresimi alırsın ve kendi gelen kutundan yazarsın.",
	"Thank you — definitely human. Here you go:":
		"Teşekkürler, kesinlikle insansın. Buyur:",
	"Copied!":
		"Kopyalandı!",
	"Copy address":
		"Adresi kopyala",
	"One quick check first, so address-harvesting bots leave empty-handed:":
		"Önce kısa bir kontrol, adres toplayan botlar eli boş dönsün diye:",
	"What is":
		"Hesapla:",
	"Show the address":
		"Adresi göster",
	"Not quite — let's try a fresh one.":
		"Tam değil, yenisini deneyelim.",
	"{n} chapters":
		"{n} bölüm",
	"Print":
		"Yazdır",
	"Downloaded":
		"İndirildi",
	"download again":
		"tekrar indir",
	"Download the PDF":
		"PDF’i indir",
	"Chapter":
		"Bölüm",
	"This chapter of your book, in the app: the words as cards, the text read aloud, and every exercise to check.":
		"Kitabının bu bölümü uygulamada: kart olarak kelimeler, sesli okunan metin ve kontrol edilecek her alıştırma.",
	"exercises checked":
		"alıştırma kontrol edildi",
	"Parts of the chapter":
		"Bölümün kısımları",
	"Word cards":
		"Kelime kartları",
	"Stop":
		"Durdur",
	"Listen to it all":
		"Hepsini dinle",
	"More in the app":
		"Uygulamada daha fazlası",
	"Syllabus":
		"Müfredat",
	"{done} / {n} exercises done":
		"{done} / {n} alıştırma bitti",
	"After this level you can":
		"Bu seviyeden sonra şunları yapabilirsin",
	"Themes":
		"Temalar",
	"What it teaches":
		"Ne öğretiyor",
	"Each line is a structure the official syllabus requires at this level, and the exercises that teach it.":
		"Her satır, resmî müfredatın bu seviyede istediği bir yapı ve onu öğreten alıştırmalardır.",
	"Structure":
		"Yapı",
	"Official level":
		"Resmî seviye",
	"Exercises":
		"Alıştırmalar",
	"Towards a certificate":
		"Sertifikaya doğru",
	"The exercises":
		"Alıştırmalar",
	"{correct} of {total} right":
		"{total} sorudan {correct} doğru",
	"Score {score}":
		"Puan {score}",
	"Marked for another go.":
		"Bir daha denemek için işaretlendi.",
	"Marked complete.":
		"Tamamlandı olarak işaretlendi.",
	"Back to your deck":
		"Destene dön",
	"Switch to the exercise":
		"Alıştırmaya geç",
	"Switch to the lesson":
		"Derse geç",
	"New to this? The short lesson explains it first.":
		"Bu konu yeni mi? Kısa ders önce açıklıyor.",
	"Open the lesson":
		"Dersi aç",
	"Warm-up · {n} words":
		"Isınma · {n} kelime",
	"Meet the words":
		"Kelimelerle tanış",
	"Tap a word to hear it. When you are ready, the German side gets mixed up.":
		"Duymak için bir kelimeye dokun. Hazır olduğunda Almanca kelimeler karışır.",
	"All {n} pairs":
		"{n} çiftin hepsi",
	"Perfect!":
		"Mükemmel!",
	"Done!":
		"Bitti!",
	"Now use them in sentences.":
		"Şimdi onları cümlelerde kullan.",
	"{n} of {total} pairs":
		"{n}/{total} çift",
	"Find the pairs":
		"Çiftleri bul",
	"Tap a word, then its partner.":
		"Bir kelimeye, sonra eşine dokun.",
	"Meaning":
		"Anlam",
	"GO!":
		"BAŞLA!",
	"I know these":
		"Bunları biliyorum",
	"To the sentences":
		"Cümlelere geç",
	"Skip to the sentences":
		"Cümlelere atla",
	"Read the lesson":
		"Dersi oku",
	"{en} is {de}":
		"{en} = {de}",
	"Notes":
		"Notlar",
	"Report a problem":
		"Bir sorun bildir",
	"Report a problem with this exercise":
		"Bu alıştırmayla ilgili bir sorun bildir",
	"Report":
		"Bildir",
	"More":
		"Daha fazla",
	"Preview — the explanation is complete, the exercise is still being expanded.":
		"Ön izleme: açıklama tamam, alıştırma hâlâ genişletiliyor.",
	"Back to the picture":
		"Resme dön",
	"Try for {medal}":
		"{medal} madalya için dene",
	"Another round":
		"Bir tur daha",
	"Finished.":
		"Bitti.",
	"Hide":
		"Gizle",
	"Next quiz":
		"Sonraki alıştırma",
	"Deal me another card":
		"Bana bir kart daha dağıt",
	"Show the finished bar: try again, next quiz or your deck":
		"Bitiş çubuğunu göster: tekrar dene, sonraki alıştırma ya da desten",
	"Study notes":
		"Çalışma notları",
	"Start the exercise":
		"Alıştırmaya başla",
	"More exercises":
		"Daha fazla alıştırma",
	"Start over":
		"Baştan başla",
	"More at {level}":
		"{level} seviyesinde daha fazlası",
	"Every {level} exercise":
		"Bütün {level} alıştırmaları",
	"Photo: {credit}, Wikimedia Commons":
		"Fotoğraf: {credit}, Wikimedia Commons",
	"Your data is downloading.":
		"Verilerin indiriliyor.",
	"Only your {course} course is cleared. Your other course keeps everything.":
		"Yalnızca {course} kursunuz silinir. Diğer kursunuzda her şey kalır.",
	"Progress cleared. Every score, streak and medal is gone.":
		"İlerleme silindi. Bütün puanlar, seriler ve madalyalar gitti.",
	"Answer checking":
		"Cevap kontrolü",
	"Relaxed correction":
		"Esnek düzeltme",
	"On by default: an answer still counts when it's only missing an umlaut, an accent, or punctuation like a full stop or apostrophe — your keyboard shouldn't decide whether you know the German. The correct spelling is still written into the gap afterwards. Turn this off to be marked on the exact spelling.":
		"Varsayılan olarak açık: bir cevaba yalnızca bir umlaut, bir aksan ya da nokta veya kesme işareti gibi bir noktalama işareti eksikse yine de doğru sayılır. Almancayı bilip bilmediğine klavyen karar vermemeli. Doğru yazılış yine de ardından boşluğa yazılır. Tam yazılışa göre değerlendirilmek istiyorsan bunu kapat.",
	"Lets you tap any German word for its English meaning — verbs in whatever form the sentence uses them, prepositions, the little words that make a sentence hard to read. Nouns are also coloured by gender — blue der, red die, green das — and show their article and plural. The same switch sits on the exercise itself, so you can turn it off mid-quiz when you'd rather be tested than helped.":
		"Herhangi bir Almanca kelimeye dokunup Türkçe anlamını görmeni sağlar: cümlede hangi biçimde geçerse geçsin fiiller, edatlar, bir cümleyi okumayı zorlaştıran küçük kelimeler. İsimler ayrıca cinsiyetlerine göre renklenir (mavi der, kırmızı die, yeşil das) ve Artikel’leriyle çoğullarını gösterir. Aynı düğme alıştırmanın kendisinde de var; yardım yerine sınanmak istediğinde alıştırmanın ortasında kapatabilirsin.",
	"Show the first letter":
		"İlk harfi göster",
	"Starts every fill-in answer off for you.":
		"Her boşluk doldurma cevabını senin için başlatır.",
	"Voice":
		"Ses",
	"Use this device's voice only":
		"Yalnızca bu cihazın sesini kullan",
	"Sentences are normally read by a neural voice through our audio service, which sounds far closer to a native speaker. Tick this to keep every sentence on your device instead — the built-in voice is more robotic, but nothing is sent anywhere.":
		"Cümleler normalde ses hizmetimiz üzerinden bir yapay sinir ağı sesiyle okunur; bu ses anadili Almanca olan birine çok daha yakındır. Her cümleyi cihazında tutmak istiyorsan bunu işaretle: yerleşik ses daha robotik, ama hiçbir şey bir yere gönderilmez.",
	"Effects":
		"Efektler",
	"Mute the app":
		"Uygulamayı sessize al",
	"Silences everything: the sound effects and the voice that reads German aloud. Listening and dictation exercises need that voice, so unmute before you do one of those.":
		"Her şeyi susturur: ses efektlerini ve Almancayı sesli okuyan sesi. Dinleme ve dikte alıştırmaları o sese ihtiyaç duyar, bu yüzden onlardan birini yapmadan önce sesi aç.",
	"Sound effects":
		"Ses efektleri",
	"A chime for a right answer — climbing higher as your streak grows — a soft low note for a miss, and a little fanfare when you finish. Separate from the calm setting below, so you can have one without the other.":
		"Doğru cevap için bir zil sesi (serin büyüdükçe daha tize çıkar), ıska için yumuşak, pes bir nota ve bitirdiğinde küçük bir fanfar. Aşağıdaki sakin ayarından ayrı, böylece birini diğeri olmadan seçebilirsin.",
	"Calm effects":
		"Sakin efektler",
	"Turns off the flashy extras: confetti, the words of praise that pop up after a right answer, the coloured glow at the screen edges, the shake after a miss and the flickering streak flame. Right and wrong are still shown in the answer itself. Your device’s “reduce motion” setting does the same.":
		"Gösterişli ekstraları kapatır: konfeti, doğru cevaptan sonra beliren övgü sözleri, ekran kenarlarındaki renkli parıltı, ıskadan sonraki sarsıntı ve titreyen seri alevi. Doğru ve yanlış yine cevabın kendisinde gösterilir. Cihazının “hareketi azalt” ayarı da aynısını yapar.",
	"Show the text in listening exercises":
		"Dinleme alıştırmalarında metni göster",
	"For when you can’t hear the audio: dictations and listening exercises get a “Show the text” button, so you can read what is said instead of hearing it. The picture hunt’s Listen step shows its word written.":
		"Sesi duyamadığında: dikteler ve dinleme alıştırmaları bir “Metni göster” düğmesi alır, böylece söyleneni duymak yerine okuyabilirsin. Resim avının Dinle adımı kelimesini yazılı gösterir.",
	"Say questions and answers aloud":
		"Soruları ve cevapları sesli oku",
	"The voice reads the German question as it appears and the answer after you check. Turn it off if you use a screen reader, so two voices don’t talk at once. The play buttons still work, and a question you can only hear is still said.":
		"Ses, Almanca soruyu göründüğü anda, cevabı da sen kontrol ettikten sonra okur. Ekran okuyucu kullanıyorsan iki ses aynı anda konuşmasın diye bunu kapat. Oynat düğmeleri yine çalışır ve yalnızca duyulabilen bir soru yine söylenir.",
	"Answer reveal":
		"Cevabın gösterilmesi",
	"After you answer, the correct spelling is written into the gap — green when you had it, red when you didn’t. This is how long it stays before the next question. “Wait for me” never moves on by itself: press Next or Enter when you’re ready.":
		"Cevap verdikten sonra doğru yazılış boşluğa yazılır: bildiysen yeşil, bilmediysen kırmızı. Bu, sonraki soruya geçmeden önce ne kadar kalacağıdır. “Beni bekle” asla kendiliğinden ilerlemez: hazır olduğunda Sonraki’ye ya da Enter’a bas.",
	"Answer reveal speed":
		"Cevap gösterme hızı",
	"Quick":
		"Hızlı",
	"Normal":
		"Normal",
	"Slow":
		"Yavaş",
	"Wait for me":
		"Beni bekle",
	"Wait for Next after a wrong answer":
		"Yanlış cevaptan sonra İleri'yi bekle",
	"The correction and why it is right stay on screen until you press Next or Enter. Recommended: a mistake is the best moment to learn. Turn it off and the exercise moves on by itself, at the speed above.":
		"Düzeltme ve neden doğru olduğu, İleri'ye ya da Enter'a basana kadar ekranda kalır. Önerilir: bir hata, öğrenmek için en iyi andır. Kapatırsan alıştırma yukarıdaki hızda kendiliğinden ilerler.",
	"Wait for Next after a spelling slip":
		"Yazım hatasından sonra İleri'yi bekle",
	"When an answer counts as right but a letter was off, like a missing umlaut, the note about it stays until you press Next or Enter. Off by default: the exercise moves on by itself.":
		"Bir cevap doğru sayıldığında ama bir harf yanlışsa (örneğin eksik bir umlaut), bununla ilgili not İleri'ye ya da Enter'a basana kadar kalır. Varsayılan olarak kapalı: alıştırma kendiliğinden ilerler.",
	"Got it":
		"Anladım",
	// ── Pins ─────────────────────────────────────────────────
	"Pin": "Sabitle",
	"Pinned": "Sabitlenenler",
	"Unpin": "Sabitlemeyi kaldır",
	"Pin this exercise or this question to practise again": "Tekrar çalışmak için bu alıştırmayı ya da bu soruyu sabitle",
	"Pin this exercise": "Bu alıştırmayı sabitle",
	"Unpin this exercise": "Bu alıştırmanın sabitlemesini kaldır",
	"Pin this question": "Bu soruyu sabitle",
	"Unpin this question": "Bu sorunun sabitlemesini kaldır",
	"See everything pinned": "Sabitlenenlerin hepsini gör",
	"Exercise pinned. Find it under Pinned in the menu.": "Alıştırma sabitlendi. Menüde Sabitlenenler altında bulabilirsin.",
	"Exercise unpinned.": "Alıştırmanın sabitlemesi kaldırıldı.",
	"Question pinned. Find it under Pinned in the menu.": "Soru sabitlendi. Menüde Sabitlenenler altında bulabilirsin.",
	"Question unpinned.": "Sorunun sabitlemesi kaldırıldı.",
	"What you saved to come back to. In any exercise, tap Pin at the top to save the whole exercise or the question on screen.":
		"Geri dönmek için kaydettiklerin. Herhangi bir alıştırmada üstteki Sabitle'ye dokun; alıştırmanın tamamını ya da ekrandaki soruyu kaydet.",
	"Unpinned.": "Sabitleme kaldırıldı.",
	"{course} it is.": "{course} seçildi.",
	"Your {course} pins": "{course} sabitlemelerin",
	"{n} in {course}": "{course} kursunda {n}",
	"Undo": "Geri al",
	"Pinned again.": "Yeniden sabitlendi.",
	"Nothing pinned yet": "Henüz sabitlenen bir şey yok",
	"Missed a sentence you want to see again, or found an exercise worth repeating? Open it, tap Pin at the top, and it waits for you here.":
		"Yeniden görmek istediğin bir cümleyi mi kaçırdın, ya da tekrar etmeye değer bir alıştırma mı buldun? Aç, üstteki Sabitle'ye dokun; burada seni bekler.",
	"Questions": "Sorular",
	"Practise my pinned questions": "Sabitlediğim soruları çalış",
	"practise it in its exercise": "kendi alıştırmasında çalış",
	"Right the last three times. Ready to unpin it?": "Son üç kez doğru. Sabitlemeyi kaldırmaya hazır mısın?",
	"Your pinned questions": "Sabitlediğin sorular",
	"1 question. A run is ten answers, so it comes back until the run is over.":
		"1 soru. Bir tur on cevaptır, bu yüzden tur bitene kadar tekrar gelir.",
	"{n} questions, mixed into runs of ten.": "{n} soru, onluk turlara karıştırılmış.",
	"{n} pinned questions are no longer in the course in that form and are left out.":
		"Sabitlenen {n} soru artık kursta o haliyle yok, bu yüzden dışarıda bırakıldı.",
	"Loading…": "Yükleniyor…",
	"No fill-in questions pinned yet. Pin one from an exercise and practise it here.":
		"Henüz sabitlenmiş boşluk doldurma sorusu yok. Bir alıştırmadan birini sabitle ve burada çalış.",
	"Back to Pinned": "Sabitlenenlere dön",
	"Start where you like":
		"İstediğin yerden başla",
	"Every level is open from the start — nothing has to be unlocked. Already speak some German? Jump straight in at your level.":
		"Her seviye baştan açık, hiçbir şeyin kilidini açman gerekmez. Biraz Almanca biliyor musun? Doğrudan kendi seviyenden başla.",
	"Your data":
		"Verilerin",
	"Download everything this site stores about you as one file: your progress and settings in this browser.":
		"Bu sitenin senin hakkında sakladığı her şeyi tek dosya olarak indir: bu tarayıcıdaki ilerlemen ve ayarların.",
	"Collecting…":
		"Toplanıyor…",
	"Download my data":
		"Verilerimi indir",
	"Privacy":
		"Gizlilik",
	"This site uses no cookies and collects no personal data. Anonymous usage statistics (which pages are visited, and whether a visit comes from a search engine or a shared link) are gathered without any identifier, via Aptabase in the EU. The only thing kept on your device for statistics is the date of your first visit, so we can tell new visitors from returning ones in aggregate. Your learning progress stays in this browser and never leaves it. The full privacy notice (in English) names every service involved:":
		"Bu site çerez kullanmaz ve kişisel veri toplamaz. Anonim kullanım istatistikleri (hangi sayfaların ziyaret edildiği ve bir ziyaretin arama motorundan mı yoksa paylaşılan bir bağlantıdan mı geldiği) hiçbir kimlik olmadan, AB’deki Aptabase aracılığıyla toplanır. İstatistik için cihazında tutulan tek şey ilk ziyaretinin tarihidir; böylece yeni ziyaretçileri geri gelenlerden toplu olarak ayırabiliriz. Öğrenme ilerlemen bu tarayıcıda kalır ve asla dışarı çıkmaz. Tam gizlilik bildirimi (İngilizce) ilgili her hizmeti sayar:",
	"privacy notice":
		"gizlilik bildirimi",
	"Clears every score, streak and medal in this browser. This cannot be undone.":
		"Bu tarayıcıdaki bütün puanları, serileri ve madalyaları siler. Geri alınamaz.",
	"Yes, delete my progress":
		"Evet, ilerlememi sil",
	"Cancel":
		"Vazgeç",
	"Delete all progress":
		"Bütün ilerlemeyi sil",
	"How the deck works":
		"Deste nasıl çalışır",
	"Your deck is a hand of about twelve exercise cards, picked for you from what you have done, the level you are at and the pace you chose. The top card is the one we suggest next.":
		"Desten, yaptıklarına, bulunduğun seviyeye ve seçtiğin hıza göre senin için seçilmiş yaklaşık on iki alıştırma kartından oluşan bir el. En üstteki kart, sıradaki için önerdiğimiz kart.",
	"The deck at a glance":
		"Bir bakışta deste",
	"What each part of the screen does:":
		"Ekranın her parçası ne yapar:",
	"Swipe right to start, left to skip":
		"Başlamak için sağa, atlamak için sola kaydır",
	"Swipe a card right, tap it or press \"Let's go\" to open the exercise. Swipe left or press \"Skip\" for not now. A skipped card stays away until you have been through the rest of the deck, then it can come back.":
		"Alıştırmayı açmak için kartı sağa kaydır, ona dokun ya da \"Haydi\"ye bas. Şimdilik istemiyorsan sola kaydır ya da \"Atla\"ya bas. Atlanan kart, destenin geri kalanını bitirene kadar uzak durur, sonra geri gelebilir.",
	"What the cards say":
		"Kartlar ne diyor",
	"\"Continue\" is an exercise you started and did not finish; it always comes first. \"Learn next\" is the next step in order, \"Practise\" and \"Review\" bring back what is due again or went less well, and \"Something new\" is a peek at something you have not tried.":
		"\"Devam et\", başlayıp bitirmediğin bir alıştırma; her zaman ilk gelir. \"Sıradaki konu\" sıradaki adım; \"Alıştırma\" ve \"Tekrar\", zamanı gelen ya da daha az iyi giden şeyleri geri getirir; \"Yeni bir şey\" ise henüz denemediğin bir şeye bir bakış.",
	"The chip under the title sets how the deck deals. Slow & steady keeps to your level with regular review. Fast learner pushes a level ahead. Adventurous spreads two levels either way. Polish up puts weak spots and due reviews first. You can also pick the level yourself, or leave it on automatic and it follows your progress.":
		"Başlığın altındaki çip destenin nasıl dağıtacağını belirler. Yavaş ve istikrarlı, düzenli tekrarla seviyende kalır. Hızlı öğrenen bir seviye ileri gider. Maceracı iki seviye aşağı ve yukarı yayılır. Pekiştir, zayıf noktaları ve zamanı gelen tekrarları öne koyar. Seviyeyi kendin de seçebilir ya da otomatikte bırakabilirsin; o zaman ilerlemeni izler.",
	"How the deck picks your cards":
		"Deste kartlarını nasıl seçer",
	"Every hand mixes three groups. Within each group the strongest candidates are the likeliest, but not certain, so no two hands are the same. The groups are spread through the hand, so a repair card turns up every few cards rather than all at once.":
		"Her el üç grubu karıştırır. Her grubun içinde en güçlü adaylar en olasıdır ama kesin değildir, bu yüzden hiçbir iki el aynı olmaz. Gruplar ele dağılır; böylece bir onarım kartı hepsi birden değil, birkaç kartta bir gelir.",
	"Repair: exercises that went less well (about one mistake in five or more), ones you started and left, and finished ones due for review.":
		"Onarım: daha az iyi giden alıştırmalar (yaklaşık beşte bir ya da daha fazla hata), başlayıp bıraktıkların ve tekrarı gelmiş bitmiş olanlar.",
	"New: exercises you have not tried yet, mostly at your level.":
		"Yeni: henüz denemediğin alıştırmalar, çoğunlukla senin seviyende.",
	"Next steps: the next exercise in order, ones that build on what you are good at, and a mix of the rest.":
		"Sonraki adımlar: sıradaki alıştırma, iyi olduğun şeylerin üzerine kurulanlar ve geri kalanlardan bir karışım.",
	"How your pace changes the mix":
		"Hızın karışımı nasıl değiştirir",
	"The same three groups, in different amounts. Slow & steady keeps a balance, Fast learner and Adventurous deal more new cards and reach further up the levels, and Polish up is mostly repair.":
		"Aynı üç grup, farklı miktarlarda. Yavaş ve istikrarlı dengeyi korur, Hızlı öğrenen ve Maceracı daha çok yeni kart dağıtır ve seviyelerde daha yukarı uzanır, Pekiştir ise çoğunlukla onarımdır.",
	"When an exercise comes back":
		"Bir alıştırma ne zaman geri gelir",
	"A finished exercise returns for a quick review once enough time has passed. The better it went, the longer it waits. \"Shaky\" means about one mistake in five or more on your last go.":
		"Bitmiş bir alıştırma yeterince zaman geçince kısa bir tekrar için geri döner. Ne kadar iyi gittiyse o kadar uzun bekler. \"Sallantılı\", son denemende yaklaşık beşte bir ya da daha fazla hata demek.",
	"The progress ring":
		"İlerleme halkası",
	"It shows how much of the current level you have done. Tap it for the full picture, level by level.":
		"Şu anki seviyenin ne kadarını bitirdiğini gösterir. Seviye seviye tam tablo için ona dokun.",
	"Runs and medals":
		"Turlar ve madalyalar",
	"Exercises come in runs of ten, and eight right or better passes the run. Most exercises have three ways to play, shown as a switch above the exercise: an easier one, the usual one and one with no help, where nouns lose their gender colors until you answer. Passing a run on one earns its medal: bronze, silver or gold. Exercises you read, hear, say or write earn their medal by score instead: bronze for a pass, gold for full marks. Once you hold a medal, the bar at the end offers the next one up — \"Try for silver\", then \"Try for gold\". A medal is never taken away, and there are no lives. When you check a text with gaps, every gap you missed is listed in its sentence, with the right answer and why, and \"Read the corrected text\" shows the whole text filled in.":
		"Alıştırmalar onluk turlar hâlinde gelir; sekiz ya da daha fazla doğru turu geçirir. Çoğu alıştırmanın, alıştırmanın üstünde bir düğme olarak gösterilen üç oynanma biçimi var: daha kolay olan, olağan olan ve yardımsız olan; yardımsızda isimler sen cevap verene kadar cinsiyet renklerini kaybeder. Birinde bir turu geçmek onun madalyasını kazandırır: bronz, gümüş ya da altın. Okuduğun, dinlediğin, söylediğin ya da yazdığın alıştırmalar madalyalarını puanla kazanır: geçince bronz, tam puanla altın. Bir madalyan olunca, sondaki çubuk bir üstünü önerir: önce \"Gümüş madalya için dene\", sonra \"Altın madalya için dene\". Madalya asla geri alınmaz ve can sistemi yoktur. Boşluklu bir metni kontrol ettiğinde, ıskaladığın her boşluk kendi cümlesinde, doğru cevap ve nedeniyle listelenir; \"Düzeltilmiş metni oku\" metnin tamamını doldurulmuş olarak gösterir.",
	"How surprises turn up":
		"Sürprizler nasıl çıkar",
	"Each time the deck deals, it decides once whether a surprise comes, then picks one kind at random from the kinds that have something for you right now. Settings has a switch to turn surprises off.":
		"Deste her dağıtışında bir kez sürpriz gelip gelmeyeceğine karar verir, sonra o anda sana sunacak bir şeyi olan türlerden birini rastgele seçer. Ayarlarda sürprizleri kapatan bir düğme var.",
	"Ja oder Nein?: the next themed round.":
		"Ja oder Nein?: sıradaki temalı tur.",
	"\"See all exercises\", under Skip and Let's go, lists every exercise in order, if you would rather choose yourself.":
		"Atla ve Haydi’nin altındaki \"Bütün alıştırmaları gör\", kendin seçmeyi tercih edersen her alıştırmayı sırayla listeler.",
	"This level":
		"Bu seviye",
	"Everything this level teaches, topic by topic, and the exercise that practises each one.":
		"Bu seviyenin öğrettiği her şey, konu konu, ve her birini çalıştıran alıştırma.",
	"Checking what you have covered":
		"Neleri bitirdiğini kontrol etmek",
	"Each topic links to its exercise, and the marks show which ones you have done. Use it to see what is left before you move up.":
		"Her konu kendi alıştırmasına bağlanır ve işaretler hangilerini yaptığını gösterir. Bir üst seviyeye geçmeden önce ne kaldığını görmek için kullan.",
	"Back to learning":
		"Öğrenmeye dön",
	"Your deck keeps dealing from the level you are at. Open any exercise here directly, or go back to the deck and let it choose.":
		"Desten bulunduğun seviyeden dağıtmaya devam eder. Buradan herhangi bir alıştırmayı doğrudan aç ya da desteye dön ve onun seçmesine izin ver.",
	"One book per level, A1.1 to C2.2, twelve in all. Each is a free PDF to print or read on a tablet, and you can read every one online too.":
		"Her seviye için bir kitap, A1.1’den C2.2’ye, toplam on iki. Her biri yazdırmak ya da tablette okumak için ücretsiz bir PDF; hepsini çevrimiçi de okuyabilirsin.",
	"What is in a book":
		"Bir kitapta neler var",
	"Twelve chapters, each one a real place in Germany: the words first, a photo, a story, two grammar rules, a real document, and the practice. A code on every page opens that chapter in the app: the key, flashcards and the texts read aloud.":
		"On iki bölüm, her biri Almanya’da gerçek bir yer: önce kelimeler, bir fotoğraf, bir hikâye, iki dil bilgisi kuralı, gerçek bir belge ve alıştırmalar. Her sayfadaki bir kod o bölümü uygulamada açar: cevap anahtarı, kelime kartları ve sesli okunan metinler.",
	"Read online or download":
		"Çevrimiçi oku ya da indir",
	'"Read online" opens the same book in the browser, chapter by chapter. The PDF is the printable version, about 45 to 55 MB.':
		"\"Çevrimiçi oku\" aynı kitabı tarayıcıda bölüm bölüm açar. PDF yazdırılabilir sürümdür, yaklaşık 45 ile 55 MB arası.",
	"Book and app together":
		"Kitap ve uygulama birlikte",
	"Every page you write on has a small code at the top. Scan it when the page is done and the app checks your answers. The words page turns into flashcards, the reading page is read aloud, and the course home remembers which chapter you are on.":
		"Üstüne yazdığın her sayfanın tepesinde küçük bir kod var. Sayfa bitince tara, uygulama cevaplarını kontrol etsin. Kelime sayfası kelime kartlarına dönüşür, okuma sayfası sesli okunur ve kurs ana sayfası hangi bölümde olduğunu hatırlar.",
	"Which one is yours":
		"Hangisi senin",
	"Not sure of your level? \"Your level\" in the menu runs a short check and tells you where to start.":
		"Seviyenden emin değil misin? Menüdeki \"Seviyen\" kısa bir test yapar ve nereden başlayacağını söyler.",
	"Your book, in the app":
		"Kitabın, uygulamada",
	"One chapter of your printed book. The code on each page brings you to its part here.":
		"Basılı kitabının bir bölümü. Her sayfadaki kod seni buradaki ilgili kısma getirir.",
	"The chapter’s words, picture and English first. Say the German, then show it. \"I knew it\" sends a card further away each time; \"Not yet\" brings it back today.":
		"Önce bölümün kelimeleri, resmi ve Türkçesi. Almancasını söyle, sonra göster. \"Biliyordum\" kartı her seferinde daha uzağa gönderir; \"Henüz değil\" onu bugün geri getirir.",
	"Lesen":
		"Lesen",
	"The chapter’s text, every line with its own play button, or all of it in one go.":
		"Bölümün metni; her satırın kendi oynat düğmesi var ya da hepsini bir seferde dinle.",
	"Checking a page":
		"Bir sayfayı kontrol etmek",
	"Put in what you wrote on paper and press Check. Typed answers are marked kindly: spaces, a closing full stop or the euro sign do not count. If your answer is right in a way the key does not know, \"Mine was right too\" counts it.":
		"Kâğıda yazdığını gir ve Kontrol et’e bas. Yazılan cevaplar hoşgörüyle değerlendirilir: boşluklar, sondaki nokta ya da euro işareti sayılmaz. Cevabın anahtarın bilmediği bir şekilde doğruysa, \"Benimki de doğruydu\" onu doğru sayar.",
	"Where you are":
		"Nerede olduğun",
	"Opening a chapter remembers it. The course home then shows \"Your book\" with a link straight back here.":
		"Bir bölümü açtığında uygulama onu hatırlar. Kurs ana sayfası sonra seni doğrudan buraya getiren bir bağlantıyla \"Kitabın\" kısmını gösterir.",
	"Find out where you stand whenever you like. Nothing here counts as an exercise: no marks, no medals.":
		"İstediğin zaman nerede durduğunu öğren. Buradaki hiçbir şey alıştırma sayılmaz: not yok, madalya yok.",
	"The word check":
		"Kelime testi",
	"Tap the German words you know, screen by screen. It takes about two minutes and ends with your level, about how many words you know, and a suggestion for your deck.":
		"Bildiğin Almanca kelimelere ekran ekran dokun. Yaklaşık iki dakika sürer ve seviyen, yaklaşık kaç kelime bildiğin ve destene bir öneriyle biter.",
	"Your checks":
		"Testlerin",
	"Every check is kept here, newest first, with how many words you gained since the one before. One a month shows your progress best.":
		"Her test burada saklanır, en yenisi en üstte, bir öncekinden bu yana kaç kelime kazandığınla birlikte. Ayda bir test ilerlemeni en iyi gösterir.",
	"The placement test":
		"Seviye testi",
	"A placement test of grammar, reading and listening will join the word check on this page.":
		"Bu sayfada kelime testine bir dil bilgisi, okuma ve dinleme seviye testi eklenecek.",

	// ── Added by tool/turkish/ui-merge.mjs ───────────────────
	"checks right — you are ready.":
		"kontrol doğru, hazırsın.",
	"checks right. The exercise will lock it in.":
		"kontrol doğru. Alıştırma bunu pekiştirecek.",

	// ── Added by tool/turkish/ui-merge.mjs ───────────────────
	"{right} of {n} heard right":
		"{n} satırdan {right} tanesi doğru duyuldu",
	"Passed.":
		"Geçtin.",

	// ── Added by tool/turkish/ui-merge.mjs ───────────────────
	"Real German.":
		"Gerçek Almanca.",
	"the texts Germany actually prints, photographed and read.":
		"Almanya’nın gerçekten bastığı metinler, fotoğraflanmış ve okunmuş.",
	"Every chapter is one place:":
		"Her bölüm bir yer:",
	"The place gives you the words, the words carry the story, and the story carries the grammar. You never learn a rule before you have met it in a sentence.":
		"Yer sana kelimeleri verir, kelimeler hikâyeyi taşır, hikâye de dilbilgisini. Bir kuralı, onu bir cümlede görmeden asla öğrenmezsin.",
	"The answer is written in":
		"Cevap boşluğa yazıldı",
	"The exercise is marked for a retry — {pass} of {total} right earns the tick. The run is on record, and the streak stands.":
		"Alıştırma tekrar için işaretlendi: {total} sorudan {pass} doğru tik kazandırır. Bu tur kayıtlı ve serin devam ediyor.",
	"of {total}":
		"/ {total}",
	"You earned the {tier} medal in this run.":
		"Bu turda {tier} madalyayı kazandın.",
	"{tier} is next:":
		"Sırada {tier} var:",
	"{at} right on {step} in one run earns {tier} — this run had {right}.":
		"{step} adımında bir turda {at} doğru {tier} kazandırır. Bu turda {right} doğru vardı.",
	"Your streak stands at {streak} — {more} more in a row for {tier}. It carries on into the next run.":
		"Serin {streak}. {tier} için art arda {more} doğru daha. Seri bir sonraki tura devam eder.",
	"Your streak stands at {streak}. Gold is yours; the flame just keeps burning.":
		"Serin {streak}. Altın senin; alev yanmaya devam ediyor.",
	"The streak starts fresh: {at} in a row earns {tier}.":
		"Seri sıfırdan başlıyor: art arda {at} doğru {tier} kazandırır.",
	"Gold is yours. The next run is for the sentences themselves.":
		"Altın senin. Bir sonraki tur cümlelerin kendisi için.",
	"Try for {tier} and a fresh run starts on {step}.":
		"{tier} için dene, {step} adımında yeni bir tur başlar.",
	"Try again and the bar starts fresh.":
		"Tekrar dene, çubuk sıfırdan başlar.",
	"Try again and the bar starts fresh; your streak carries on.":
		"Tekrar dene, çubuk sıfırdan başlar; serin devam eder.",
	"{n} more for {tier}":
		"{tier} için {n} daha",
	"Gold — keep it burning":
		"Altın: yanmaya devam etsin",

	// ── Added by tool/turkish/ui-merge.mjs ───────────────────
	"Chapter {n} of {count}":
		"Bölüm {n} / {count}",
	"{n} words · {learnt} learnt":
		"{n} kelime · {learnt} öğrenildi",

	// ── Added by tool/turkish/ui-merge.mjs ───────────────────
	"no plural":
		"çoğulu yok",
	"Contents":
		"İçindekiler",
	"Wörter zuerst · words first":
		"Wörter zuerst · önce kelimeler",
	"Lesen · reading":
		"Lesen · okuma",
	"of":
		"/",
	"Meine Notizen · my notes":
		"Meine Notizen · notlarım",
	"Mine was right too":
		"Benimki de doğruydu",
	"yes":
		"evet",
	"no":
		"hayır",
	"Speak":
		"Konuş",

	// ── Added by tool/turkish/ui-merge.mjs ───────────────────
	"{days} at {time}, {minutes} minutes":
		"{days}, saat {time}, {minutes} dakika",
	"Days":
		"Günler",
	"Time":
		"Saat",
	"Length":
		"Süre",
	"{n} minutes":
		"{n} dakika",
	"A few minutes of German. Pick up where you left off: {url}":
		"Birkaç dakika Almanca. Kaldığın yerden devam et: {url}",
	"Read online":
		"Çevrimiçi oku",

	// ── Added by tool/turkish/ui-merge.mjs ───────────────────
	"Your book · {level}":
		"Kitabın · {level}",
	"Hide this":
		"Bunu gizle",
	"Saving failed. Check your connection and try again.":
		"Kaydedilemedi. Bağlantını kontrol edip tekrar dene.",
	"Study without a connection":
		"İnternetsiz çalış",
	"Saving {level}… keep this page open.":
		"{level} kaydediliyor… bu sayfayı açık tut.",
	"Saved on {when}, but a few files did not download. Try again to fill the gaps.":
		"{when} tarihinde kaydedildi ama birkaç dosya inmedi. Eksikleri tamamlamak için tekrar dene.",
	"Saved on {when}: every exercise, book chapter and recording of {level} works offline.":
		"{when} tarihinde kaydedildi: {level} seviyesinin her alıştırması, kitap bölümü ve ses kaydı internetsiz çalışır.",
	"Download every exercise, book chapter and recording of {level}, about {mb} MB, for the U-Bahn or a flight.":
		"{level} seviyesinin her alıştırmasını, kitap bölümünü ve ses kaydını indir (yaklaşık {mb} MB): U-Bahn ya da uçak için.",
	"Download every exercise, book chapter and recording of {level}, for the U-Bahn or a flight.":
		"{level} seviyesinin her alıştırmasını, kitap bölümünü ve ses kaydını indir: U-Bahn ya da uçak için.",
	"Saving {level}":
		"{level} kaydediliyor",
	"Update":
		"Güncelle",
	"Save offline":
		"İnternetsiz kullanmak için kaydet",
	"Page not found — Language Quiz":
		"Sayfa bulunamadı — Language Quiz",
	"Page not found":
		"Sayfa bulunamadı",
	"Something went wrong":
		"Bir şeyler ters gitti",
	"This address does not lead to an exercise.":
		"Bu adres bir alıştırmaya götürmüyor.",
	"Back to the start":
		"Başa dön",

	// ── Added by tool/turkish/ui-merge.mjs ───────────────────
	"The chapter's exercise with instant correction and the medal ladder.":
		"Bölümün alıştırması: anında düzeltme ve madalya basamakları.",

	// ── Added by tool/turkish/ui-merge.mjs ───────────────────
	"Check your picture against each sentence.":
		"Resmini her cümleyle karşılaştır.",
	'No. Your progress is saved in your own browser, with nothing to sign up for.':
		'Hayır. İlerlemen kendi tarayıcında kaydedilir; üye olman gerekmez.',
	'A walker and a dachshund with a suitcase set off along stepping stones labelled A1 to C2, up a gentle hill towards the sun.':
		'Bir yürüyüşçü ve bavullu bir sosis köpeği, A1’den C2’ye kadar etiketli basamak taşları boyunca, güneşe doğru hafif bir tepeye yola çıkıyor.',
	// ── Screen-reader labels (lessons, gaps, book page codes) ──
	'{label} – open this page in the app': '{label}: bu sayfayı uygulamada aç',
	'Open the recording': 'Kaydı aç',
	'In context': 'Bağlam içinde',
	'Type what you hear, line {i} of {n}': 'Duyduğunu yaz, satır {i} / {n}',
	'Gap {i} of {n}': 'Boşluk {i} / {n}',
	'{n} more clear it': '{n} doğru daha ve listeden çıkar',
	'On your repeat list — get it right once to clear it': 'Tekrar listende: bir kez doğru yaparsan listeden çıkar',
	'On your repeat list — {n} right in a row clear it': 'Tekrar listende: art arda {n} doğru yaparsan listeden çıkar',
	'In Germany': 'Almanya’da',
	'Tip': 'İpucu',
	'Column for {w}': '{w} için sütun',
	// Search titles and descriptions (the /tr/ and /ar/ pages)
	"Language Quiz: Free German Course, Books (PDF) & App, A1–C2":
		"Almanca Öğren: Türkçe Açıklamalı Ücretsiz Kurs, A1–C2 | Language Quiz",
	"Free German resources, A1 to C2: {n} five-minute lessons and quizzes with audio, plus twelve free PDF books. No sign-up, no ads.":
		"Türkçe konu anlatımıyla Almanca öğren: A1’den C2’ye {n} kısa ders ve alıştırma, her cümle sesli, on iki ücretsiz PDF kitap. Üyelik yok.",
	"Language Quiz — Swipe your way to German, free":
		"Language Quiz — Türkçe açıklamalı Almanca, ücretsiz",
	"A German course for English speakers living in Germany or moving there: five-minute cards with lessons, quizzes and picture hunts, every sentence spoken, and a book for every level linked to the app. A1 to C2, no account.":
		"Almanya’da yaşayan ya da Almanya’ya taşınan Türkçe konuşanlar için Almanca kursu: beş dakikalık kartlarla dersler ve alıştırmalar, her cümle sesli, her seviye için uygulamaya bağlı bir kitap. A1–C2, hesap gerekmez.",
	"The story behind Language Quiz: free, accessible courses, German A1–C2 and English A1–B2 for Spanish speakers, by a learner in Germany. No account, no ads.":
		"Language Quiz’in hikâyesi: Almanya’da yaşayan bir öğrencinin, klasik kurslarda zorlananlar için hazırladığı ücretsiz ve erişilebilir Almanca kursu. Hesap yok, reklam yok.",
	"Twelve free German textbooks (PDF), one per level from A1.1 to C2.2: real places, stories, real documents and practice. Read online or download, no sign-up.":
		"A1.1’den C2.2’ye on iki Almanca kitap, ilk dördü Türkçe açıklamalı: gerçek yerler, hikâyeler, gerçek belgeler ve alıştırmalar. Ücretsiz PDF olarak indir.",
	"Get in touch with the person behind Language Quiz: feedback, corrections, questions. One quick human check, then the email address.":
		"Language Quiz’i hazırlayan kişiyle iletişime geç: görüş, düzeltme, soru. Kısa bir doğrulama, ardından e-posta adresi.",
	"German A1–C2: {n} free exercises with audio | Language Quiz":
		"Almanca A1–C2: {n} ücretsiz sesli alıştırma, Türkçe açıklamalı",
	"Free German exercises A1 to C2 with audio: grammar, reading, listening, dictation and speaking, {n} in all. No sign-up.":
		"Türkçe açıklamalı ücretsiz Almanca A1–C2 alıştırmaları: dil bilgisi, okuma, dinleme, dikte ve konuşma, toplam {n} alıştırma, her cümle sesli. Üyelik yok.",
	"What is my German level? Free word check | Language Quiz":
		"Almanca seviyem ne? Ücretsiz kelime testi | Language Quiz",
	"Find your German level from A1 to C2 in about two minutes: tap the words you know, see about how many German words you know, and where to start learning.":
		"Almanca seviyeni yaklaşık iki dakikada bul: bildiğin kelimelere dokun, kaç Almanca kelime bildiğini ve nereden başlayacağını gör.",
	"German placement test: find your level | Language Quiz":
		"Almanca seviye tespit sınavı: seviyeni bul | Language Quiz",
	"A free ten-minute German placement test from A1 to C2: words, grammar, reading and listening, and the level to start learning at.":
		"On dakikalık ücretsiz Almanca seviye testi: kelime, dil bilgisi, okuma ve dinleme; sonunda hangi seviyeden başlayacağını öğren.",
	"New to German, or not? Start at the beginning, take a ten-minute placement test, or pick your level from A1 to C2.":
		"Almancaya yeni mi başlıyorsun? Baştan başla, on dakikalık seviye testini çöz ya da A1 ile A2 arasında seviyeni seç.",
	"In progress":
		"Devam ediyor",
	"Cards":
		"Kartlar",
	"{tier} medal earned.":
		"{tier} madalya kazanıldı.",
	"{n} right in a run earns {tier}; {right} so far.":
		"Bir turda {n} doğru {tier} kazandırır; şimdiye kadar {right}.",
	"{n} right in a run earns {tier}.":
		"Bir turda {n} doğru {tier} kazandırır.",
	"Sections":
		"Bölümler",
	"Section {i}":
		"Bölüm {i}",
	"Quick check":
		"Hızlı kontrol",
	", done":
		", tamamlandı",
	", right":
		", doğru",
	", wrong":
		", yanlış",
	// Book | App: the page codes, the quiz list of a book page, the app in the printed book
	"Done on paper? Scan the code at the top of this page and choose App: the same exercises as short quizzes. Win gold in each one and tick it off here.":
		"Kâğıtta bitirdin mi? Bu sayfanın üstündeki kodu tara ve Uygulama’yı seç: aynı alıştırmalar kısa testler olarak. Her birinde altın kazan ve burada işaretle.",
	"Code at the top":
		"Üstteki kod",
	"The app · die App":
		"Uygulama · die App",
	"Your book, as short quizzes.":
		"Kitabın, kısa testler olarak.",
	"Every page of this book is also in the app: the same words, the same grammar, the same people, cut into small quizzes. Every answer is corrected at once, and you win medals. Scan a page code and choose App. Or open languagequiz.org, where a deck of cards picks quizzes from your book’s level every day.":
		"Bu kitabın her sayfası uygulamada da var: aynı kelimeler, aynı dilbilgisi, aynı kişiler, küçük testlere bölünmüş. Her cevap anında düzeltilir ve madalya kazanırsın. Bir sayfa kodunu tara ve Uygulama’yı seç. Ya da languagequiz.org’u aç: oradaki kart destesi her gün kitabının seviyesinden testler seçer.",
	"Right!":
		"Doğru!",
	"Every page you write on has a small code at the top. Scan it and choose Book or App. Book shows the page on the web: it checks your answers against the key, turns the words into flashcards and reads the text aloud. App shows the same page as short quizzes. Your choice is remembered, and you can switch at any time. The bigger codes at the end of a chapter play its audio or start the tutor, each with an address to type into a browser. In the PDF, every code is a link.":
		"Yazdığın her sayfanın üstünde küçük bir kod var. Tara ve Kitap ya da Uygulama’yı seç. Kitap sayfayı web’de gösterir: cevaplarını anahtarla karşılaştırır, kelimeleri kelime kartlarına çevirir ve metni sesli okur. Uygulama aynı sayfayı kısa testler olarak gösterir. Seçimin hatırlanır, istediğin zaman değiştirebilirsin. Bölüm sonundaki büyük kodlar sesi çalar ya da öğretmeni başlatır; her birinin altında tarayıcıya yazabileceğin bir adres var. PDF’te her kod bir bağlantıdır.",
	"Every exercise of this chapter is also a short quiz in the app: scan any page code and choose App.":
		"Bu bölümün her alıştırması uygulamada kısa bir test olarak da var: herhangi bir sayfa kodunu tara ve Uygulama’yı seç.",
	"Book or app":
		"Kitap ya da uygulama",
	"How do you want to go on?":
		"Nasıl devam etmek istersin?",
	"This page on the web: check it, hear it, word cards":
		"Bu sayfa web’de: kontrol et, dinle, kelime kartları",
	"The app exercises for this page, with pictures and medals":
		"Bu sayfanın uygulama alıştırmaları, resimler ve madalyalarla",
	"Your choice is remembered for the next code. You can switch at the top of every page.":
		"Seçimin bir sonraki kod için hatırlanır. Her sayfanın üstünden değiştirebilirsin.",
	"This chapter of your book: the words as cards, the text read aloud, and every exercise to check.":
		"Kitabının bu bölümü: kelimeler kart olarak, metin sesli, her alıştırma kontrol için.",
	"Page · Words":
		"Sayfa · Kelimeler",
	"Page · Reading":
		"Sayfa · Okuma",
	"Page · Everyday reading":
		"Sayfa · Gündelik okuma",
	"Picture hunt":
		"Resimde ara",
	"of chapter {n}":
		"{n}. bölümün",
	"Pages of this chapter":
		"Bu bölümün sayfaları",
	"{done} of {n} done":
		"{n} testten {done} tamam",
	"Chapter {n}":
		"{n}. bölüm",
	"Each exercise on this page of your book has its practice in the app. Start with any of them; inside, previous and next stay on this page.":
		"Kitabının bu sayfasındaki her alıştırmanın uygulamada bir testi var. İstediğinden başla; içeride önceki ve sonraki bu sayfada kalır.",
	"Again":
		"Tekrar",
	"Open":
		"Aç",
	"Next on this page":
		"Bu sayfada sonraki",
	"Back to the page":
		"Sayfaya dön",
	"Previous on this page":
		"Bu sayfada önceki",
	// How big a quiz is, on a book page's quiz list
	"{n} sentences":
		"{n} cümle",
	"{n} questions":
		"{n} soru",
	"{n} gaps":
		"{n} boşluk",
	"{n} phrases":
		"{n} ifade",
	"{n} cards":
		"{n} kart",
	// The book's picture credits
	"Word pictures: made with AI (Google Gemini) for Language Quiz. Diagrams and design: Language Quiz.":
		"Kelime resimleri: Language Quiz için yapay zekâ ile yapıldı (Google Gemini). Diyagramlar ve tasarım: Language Quiz.",
	// The online book's page view
	"Page view":
		"Sayfa görünümü",
	"One page":
		"Tek sayfa",
	"Two pages":
		"İki sayfa",
	"Zoom in":
		"Yakınlaştır",
	"Fit width":
		"Genişliğe sığdır",
	"Fit page":
		"Sayfaya sığdır",
	"Previous page":
		"Önceki sayfa",
	"Next page":
		"Sonraki sayfa",
	"Arcade · free word game":
		"Arcade · ücretsiz kelime oyunu",
	"Match the word. Name the article. Turn the row gold.":
		"Kelimeyi eşleştir. Artikelini söyle. Satırı altına çevir.",
	"Play Wortblöcke":
		"Wortblöcke oyna",
	"No sign-up":
		"Üyelik gerekmez",
	"Twelve levels, all open: four in your language":
		"On iki seviye, hepsi açık: dördü Türkçe",
	"Twelve levels, all open, every one explained in your language":
		"On iki seviye, hepsi açık, her biri Türkçe açıklamalı",
	"From your first Hallo to C2: up to A2 explained in your language, then German explained in German. A short check tells you where to begin, and you can move up or back whenever you like.":
		"İlk Hallo’ndan C2’ye kadar: A2’ye kadar Türkçe açıklamalı, sonrası Almanca açıklamalı. Kısa bir test nereden başlayacağını söyler; istediğin zaman ileri ya da geri gidebilirsin.",
	"The twelve levels":
		"On iki seviye",
	"Twelve books, the first four in your language. Each chapter is a real place in Germany. Do a page with a pencil, scan its code, and the app checks it.":
		"On iki kitap, ilk dördü Türkçe. Her bölüm Almanya’da gerçek bir yer. Bir sayfayı kalemle çöz, kodunu tara, uygulama kontrol etsin.",
	"The books, A1 to C2":
		"Kitaplar, A1’den C2’ye",
	"The twelve books, A1.1 to C2.2":
		"On iki kitap, A1.1’den C2.2’ye",
	"Explained in German":
		"Almanca açıklamalı",
	"One book per level, twelve in all: A1.1 to A2.2 in your language, then in German, the way the course goes on. Each has twelve chapters, each chapter a real place in Germany: words first, a photo, a story, two rules, a real document, and the practice. The audio is a QR code away. All free, {pages} pages each.":
		"Her seviye için bir kitap, toplam on iki: A1.1’den A2.2’ye Türkçe, sonrası kursun devamı gibi Almanca. Her birinde on iki bölüm var, her bölüm Almanya’da gerçek bir yer: önce kelimeler, bir fotoğraf, bir hikâye, iki kural, gerçek bir belge ve alıştırmalar. Sesler bir QR kod uzağında. Hepsi ücretsiz, her biri {pages} sayfa.",
	"The course runs from your first Hallo to C2: up to A2 explained in your language, then in German. Start where you are, not at the beginning by default.":
		"Kurs ilk Hallo’ndan C2’ye kadar gider: A2’ye kadar Türkçe açıklamalı, sonrası Almanca. Bulunduğun yerden başla, illa en baştan değil.",
	"Pick it from the twelve sub-levels, A1.1 to C2.2.":
		"On iki alt seviyeden seç: A1.1’den C2.2’ye.",
	"No. Nothing is locked: pick the level that matches you from the twelve sub-levels (A1.1 to A2.2 in your language, then in German) and start there.":
		"Hayır. Hiçbir şey kilitli değil: on iki alt seviyeden (A1.1–A2.2 Türkçe, sonrası Almanca) sana uyanı seç ve oradan başla.",
	"The course covers A1 to C2 of the CEFR scale, A1 and A2 explained in your language, and the skills exams test: reading, listening, writing and speaking. Language Quiz is an independent study aid and is not affiliated with any examination body.":
		"Kurs, Avrupa Dilleri Ortak Çerçevesi’nin (CEFR) A1’den C2’ye kadar tüm seviyelerini (A1 ve A2 Türkçe açıklamalı) ve sınavların ölçtüğü becerileri kapsar: okuma, dinleme, yazma ve konuşma. Language Quiz bağımsız bir çalışma aracıdır ve hiçbir sınav kurumuyla bağlantısı yoktur.",
	"The course covers A1 to C2 of the CEFR scale, every level explained in your language, and the skills exams test: reading, listening, writing and speaking. Language Quiz is an independent study aid and is not affiliated with any examination body.":
		"Kurs, Avrupa Dilleri Ortak Çerçevesi’nin (CEFR) A1’den C2’ye kadar tüm seviyelerini (hepsi Türkçe açıklamalı) ve sınavların ölçtüğü becerileri kapsar: okuma, dinleme, yazma ve konuşma. Language Quiz bağımsız bir çalışma aracıdır ve hiçbir sınav kurumuyla bağlantısı yoktur.",
	"Exercise":
		"Alıştırma",
	"Grammar & words":
		"Dilbilgisi ve kelimeler",
	"Speaking · conversation":
		"Konuşma · sohbet",
	"Speaking · repeat":
		"Konuşma · tekrar",
	"Text work":
		"Metin çalışması",
	"Vocabulary":
		"Kelimeler",
	"Play all":
		"Hepsini çal",
	"Open the exercise":
		"Alıştırmayı aç",
	"Play {n}":
		"{n} numarayı çal",
	"Share this page":
		"Bu sayfayı paylaş",
	"Link copied":
		"Bağlantı kopyalandı",
	"Share this exercise":
		"Bu alıştırmayı paylaş",
	"Share":
		"Paylaş",
	"I got {right} of {total} on this German exercise: “{topic}”. Can you beat it?":
		"Bu Almanca alıştırmada {total} sorudan {right} doğru yaptım: “{topic}”. Geçebilir misin?",
	"A free German exercise: “{topic}”":
		"Ücretsiz bir Almanca alıştırması: “{topic}”",
	"A friend got {right} of {total} here. Your turn.":
		"Bir arkadaşın burada {total} sorudan {right} doğru yaptı. Sıra sende.",
	"You: {a} of {b}. Your friend: {c} of {d}.":
		"Sen: {b} sorudan {a}. Arkadaşın: {d} sorudan {c}.",
	"Know someone who is learning German?":
		"Almanca öğrenen birini tanıyor musun?",
	"I thought of you: twelve free German books with audio, from A1 to C2. No sign-up, nothing to pay.":
		"Aklıma sen geldin: A1'den C2'ye, sesli on iki ücretsiz Almanca kitap. Kayıt yok, ücret yok.",
	"Share my result":
		"Sonucumu paylaş",
	"My German level: {level}. Find yours in ten minutes, free:":
		"Almanca seviyem: {level}. Seninkini on dakikada ücretsiz öğren:",
	"I know about {n} German words. How many do you know?":
		"Yaklaşık {n} Almanca kelime biliyorum. Sen kaç tane biliyorsun?",
	"Share my score":
		"Puanımı paylaş",
	"If you know a friend who needs this, please share it with them.":
		"Buna ihtiyacı olan bir arkadaşın varsa lütfen onunla paylaş.",
	"Send it to a friend":
		"Bir arkadaşına gönder",
	"Your message. Change it if you like.":
		"Mesajın. İstersen değiştir.",
	"Copy link":
		"Bağlantıyı kopyala",
	"Email":
		"E-posta",
	"QR code":
		"QR kodu",
	"Someone next to you? They point their phone camera at this.":
		"Yanında biri mi var? Telefonunun kamerasını buna tutsun.",
	"Thank you for passing it on.":
		"Paylaştığın için teşekkürler.",
	"More ways":
		"Diğer yollar",
	"I thought of you: a free German book with audio, level {level}. No sign-up, nothing to pay.":
		"Aklıma sen geldin: sesli, ücretsiz bir Almanca kitap, seviye {level}. Kayıt yok, ücret yok.",
	// Release banner and edition note (2026-11-25)
	"News about this release":
		"Bu sürümle ilgili haberler",
	"Content review":
		"İçerik gözden geçirildi",
	"The German in the app and in the books has been checked and corrected. If you downloaded a book, download the new edition.":
		"Uygulamadaki ve kitaplardaki Almanca kontrol edildi ve düzeltildi. Bir kitap indirdiysen yeni baskıyı indir.",
	"What changed":
		"Neler değişti",
	"New editions":
		"Yeni baskılar",
	"B2.1 and B2.2 reprinted":
		"B2.1 ve B2.2 yeniden basıldı",
	"Both B2 books are now guided editions: a fifth day in every chapter, 480 new words, corrected exercises. If you downloaded B2.1 or B2.2, download them again. The other books did not change.":
		"Her iki B2 kitabı artık rehberli baskı: her bölümde beşinci bir gün, 480 yeni kelime, düzeltilmiş alıştırmalar. B2.1 veya B2.2 indirdiysen yeniden indir. Diğer kitaplar değişmedi.",
	"C1.1 and C1.2 reprinted":
		"C1.1 ve C1.2 yeniden basıldı",
	"Both C1 books are now guided editions: a fifth day in every chapter, 480 new words, corrected exercises. If you downloaded C1.1 or C1.2, download them again. The other books did not change.":
		"Her iki C1 kitabı artık rehberli baskı: her bölümde beşinci bir gün, 480 yeni kelime, düzeltilmiş alıştırmalar. C1.1 veya C1.2 indirdiysen yeniden indir. Diğer kitaplar değişmedi.",
	"C2.1 and C2.2 reprinted":
		"C2.1 ve C2.2 yeniden basıldı",
	"Both C2 books are now guided editions: a fifth day in every chapter, 480 new words, corrected exercises. If you downloaded C2.1 or C2.2, download them again. The other books did not change.":
		"Her iki C2 kitabı artık rehberli baskı: her bölümde beşinci bir gün, 480 yeni kelime, düzeltilmiş alıştırmalar. C2.1 veya C2.2 indirdiysen yeniden indir. Diğer kitaplar değişmedi.",
	"Current edition: {edition} ({date}). The German in every book was checked and corrected with AI (Claude); if your PDF is older, download it again.":
		"Güncel baskı: {edition} ({date}). Her kitaptaki Almanca yapay zekâyla (Claude) gözden geçirildi ve düzeltildi; PDF dosyan daha eskiyse yeniden indir.",
	// The book pages (/books/a1-1): src/routes/books/[book]/+page.svelte.
	"What is inside":
		"İçinde ne var",
	"{name}: a free {pages}-page German textbook (PDF) for level {level}. Twelve chapters, each a real place, with stories, grammar, audio and exercises. No sign-up.":
		"{name}: {level} seviyesi için {pages} sayfalık ücretsiz Almanca ders kitabı (PDF). Her biri gerçek bir yer olan on iki bölüm; hikâyeler, dil bilgisi, ses kayıtları ve alıştırmalar. Kayıt yok.",
	"Is Deutsch {level} really free?":
		"Deutsch {level} gerçekten ücretsiz mi?",
	"Yes. The whole book is a free PDF: all {pages} pages, twelve chapters and the answer key. There is nothing to pay, no trial and no sign-up; the download starts when you tap the button. You can also read every page online first.":
		"Evet. Kitabın tamamı ücretsiz bir PDF: {pages} sayfanın hepsi, on iki bölüm ve cevap anahtarı. Ödeme yok, deneme süresi yok, kayıt yok; düğmeye dokununca indirme başlar. İstersen önce her sayfayı çevrimiçi okuyabilirsin.",
	"For adults learning German at level {level} ({cefr} on the European CEFR scale), {badge}. The explanations are in your own language: the book exists in English, Arabic, French, Spanish, Turkish and Ukrainian.":
		"{level} seviyesinde ({cefr}, Avrupa CEFR ölçeğinde) Almanca öğrenen yetişkinler için, {badge}. Açıklamalar kendi dilinde: kitabın İngilizce, Arapça, Fransızca, İspanyolca, Türkçe ve Ukraynaca baskıları var.",
	"For adults learning German at level {level} ({cefr} on the European CEFR scale), {badge}. From B1 on the book explains German in German, the way a course at this level does; the app shows a translation of every explanation at a tap.":
		"{level} seviyesinde ({cefr}, Avrupa CEFR ölçeğinde) Almanca öğrenen yetişkinler için, {badge}. B1’den itibaren kitap Almancayı Almanca açıklar, bu seviyedeki bir kurs gibi; uygulama her açıklamanın çevirisini tek dokunuşla gösterir.",
	"Does the book have audio?":
		"Kitabın ses kayıtları var mı?",
	"Yes. Every chapter has a QR code and a short page code; scan it or type it at languagequiz.org and the story is read aloud by German voices, free and without an account.":
		"Evet. Her bölümde bir QR kodu ve kısa bir sayfa kodu var; kodu tara ya da languagequiz.org adresinde yaz, hikâye Alman sesleriyle okunur. Ücretsiz ve hesap açmadan.",
	"How do I check my answers?":
		"Cevaplarımı nasıl kontrol ederim?",
	"Two ways. The answer key is printed at the back of the book. Or use the small code on the page: the app opens the same exercises, checks each answer and explains every mistake.":
		"İki yolu var. Cevap anahtarı kitabın sonunda basılı. Ya da sayfadaki küçük kodu kullan: uygulama aynı alıştırmaları açar, her cevabı kontrol eder ve her hatayı açıklar.",
	"Can I print it?":
		"Yazdırabilir miyim?",
	"Yes. The pages are A4 and made for paper: print the whole book or one chapter at a time, and write in it. All twelve books, from A1.1 to C2.2, have the same {pages}-page layout.":
		"Evet. Sayfalar A4 ve kâğıt için tasarlandı: kitabın tamamını ya da tek tek bölümleri yazdır ve içine yaz. A1.1’den C2.2’ye on iki kitabın hepsi aynı {pages} sayfalık düzene sahip.",
	"Deutsch {level}: Free German {cefr} Textbook (PDF)":
		"Deutsch {level}: Ücretsiz Almanca {cefr} Ders Kitabı (PDF)",
	"The cover of {name}":
		"{name} kitabının kapağı",
	"All twelve books":
		"On iki kitabın hepsi",
	"Free German textbook":
		"Ücretsiz Almanca ders kitabı",
	"Free. No sign-up, no email, no ads.":
		"Ücretsiz. Kayıt yok, e-posta yok, reklam yok.",
	"Level":
		"Seviye",
	"Pages":
		"Sayfa",
	"A4, made to print":
		"A4, yazdırmak için",
	"Chapters":
		"Bölüm",
	"each a real place":
		"her biri gerçek bir yer",
	"each with its meaning":
		"her biri anlamıyla",
	"in word lists":
		"kelime listelerinde",
	"Explained in":
		"Açıklama dili",
	"your language":
		"kendi dilin",
	"German":
		"Almanca",
	"six language editions":
		"altı dilde baskı",
	"as courses are from B1":
		"B1’den itibaren kurslardaki gibi",
	"Edition":
		"Baskı",
	"What is in the book":
		"Kitapta ne var",
	"Every chapter is one place: {places}, and eight more. The place gives you the words, the words carry a story, and the story carries the grammar. Each chapter has the words with pictures, a photo to talk about, a story, two grammar pages, a real document ({real}) and practice.":
		"Her bölüm bir yer: {places} ve sekiz yer daha. Yer sana kelimeleri verir, kelimeler bir hikâyeyi taşır, hikâye de dil bilgisini. Her bölümde resimli kelimeler, üzerine konuşulacak bir fotoğraf, bir hikâye, iki dil bilgisi sayfası, gerçek bir belge ({real}) ve alıştırmalar var.",
	"After the last chapter come {n} longer texts to read and hear.":
		"Son bölümden sonra okumak ve dinlemek için {n} uzun metin gelir.",
	"Grammar:":
		"Dil bilgisi:",
	"Story:":
		"Hikâye:",
	"After this chapter you can …":
		"Bu bölümden sonra yapabileceklerin …",
	"This chapter in the app":
		"Bu bölüm uygulamada",
	"The paper and the app work together":
		"Kâğıt ve uygulama birlikte çalışır",
	"The book is complete on paper. But every page carries a short code (like {code}) and every chapter a QR code. They open the same page in the free app, where you can:":
		"Kitap kâğıt üzerinde eksiksizdir. Ama her sayfada kısa bir kod ({code} gibi), her bölümde de bir QR kodu var. Bunlar ücretsiz uygulamada aynı sayfayı açar; orada şunları yapabilirsin:",
	"Try chapter 1 in the app":
		"1. bölümü uygulamada dene",
	"Read it in the book. Hear it, speak it and check it in the free app.":
		"Kitapta oku. Ücretsiz uygulamada dinle, konuş ve kontrol et.",
	"Read it.":
		"Oku.",
	"Speak it.":
		"Konuş.",
	"Say it out loud: repeat after the voice, then talk about the chapter with your own AI.":
		"Yüksek sesle söyle: sesin ardından tekrar et, sonra bölüm hakkında kendi yapay zekânla konuş.",
	"Hear it.":
		"Dinle.",
	"The story of every chapter, read aloud by German voices.":
		"Her bölümün hikâyesi, Alman sesleriyle okunur.",
	"Check it.":
		"Kontrol et.",
	"The page’s exercises, checked answer by answer, with the reason for every mistake.":
		"Sayfanın alıştırmaları cevap cevap kontrol edilir, her hatanın nedeniyle birlikte.",
	"Keep it.":
		"Aklında tut.",
	"The chapter’s words as flashcards, with pictures and sound.":
		"Bölümün kelimeleri, resimli ve sesli kelime kartları olarak.",
	"See the {level} course in the app":
		"{level} kursunu uygulamada gör",
	"Before you download":
		"İndirmeden önce",
	"Download Deutsch {level} (PDF, {mb} MB)":
		"Deutsch {level} kitabını indir (PDF, {mb} MB)",
	"Other books":
		"Diğer kitaplar",
	"The book before":
		"Önceki kitap",
	"The next book":
		"Sonraki kitap",
	"The free book for this level":
		"Bu seviyenin ücretsiz kitabı",
	"Book · ch. {n}":
		"Kitap · böl. {n}",
	"Open this page of the book: {book}, chapter {n}":
		"Kitabın bu sayfasını aç: {book}, bölüm {n}",
	"Open the book":
		"Kitabı aç",
	"In a new tab":
		"Yeni sekmede",
	"Here":
		"Burada",
	"Back to the exercise":
		"Alıştırmaya dön",

	// ── Newsletter (2026-11-27) ───────────────────
	"Get new editions and new chapters by email":
		"Yeni baskıları ve yeni bölümleri e-postayla alın",
	"What's new, once a week":
		"Yenilikler, haftada bir",
	"New lessons, new texts and new book editions in one short email a week. Free, and one click to stop.":
		"Yeni dersler, yeni metinler ve kitapların yeni baskıları haftada bir kısa e-postada. Ücretsiz, bırakmak için tek tık yeter.",
	"Get the email":
		"E-postayı al",
	"One short email a week: new lessons, new reading and listening, and what was fixed. Free, no spam, unsubscribe with one click.":
		"Haftada bir kısa e-posta: yeni dersler, yeni okuma ve dinleme metinleri ve düzeltilenler. Ücretsiz, spam yok, tek tıkla abonelikten çıkılır.",
	"Your email address":
		"E-posta adresiniz",
	"Subscribe":
		"Abone ol",
	"Yes, send me the weekly update.":
		"Evet, haftalık güncellemeyi bana gönderin.",
	"You get an email to confirm first. Sent with Brevo (EU); only your email address is stored.":
		"Önce onay için bir e-posta alırsınız. Brevo (AB) ile gönderilir; yalnızca e-posta adresiniz saklanır.",
	"The newsletter is always in English.":
		"Bülten her zaman İngilizcedir.",
	"You're subscribed":
		"Abone oldunuz",
	"Thank you. Once a week you get a short email with what is new in the course: new lessons, new reading and listening, and what was fixed. Every email has a link to unsubscribe with one click.":
		"Teşekkürler. Haftada bir, kurstaki yenilikleri anlatan kısa bir e-posta alırsınız: yeni dersler, yeni okuma ve dinleme metinleri ve düzeltilenler. Her e-postada tek tıkla abonelikten çıkma bağlantısı vardır.",
	"See what changed recently":
		"Son değişikliklere bak",
	"Privacy notice":
		"Gizlilik bildirimi",
	"The weekly update":
		"Haftalık güncelleme",
	"The course and its books keep changing: new lessons, new texts, corrected editions. One short email a week tells you what arrived, so you do not have to come and look.":
		"Kurs ve kitapları sürekli değişiyor: yeni dersler, yeni metinler, düzeltilmiş baskılar. Haftada bir kısa e-posta neyin geldiğini söyler; gelip bakmanız gerekmez.",
	"What you get":
		"Neler alırsınız",
	"New in the course: lessons, exercises, reading and listening texts.":
		"Kurstaki yenilikler: dersler, alıştırmalar, okuma ve dinleme metinleri.",
	"New book editions: when a book you downloaded has been corrected or extended.":
		"Kitapların yeni baskıları: indirdiğiniz bir kitap düzeltildiğinde veya genişletildiğinde.",
	"What was fixed: mistakes found and put right.":
		"Düzeltilenler: bulunan ve giderilen hatalar.",
	"Nothing else: no advertising, and your address is never passed on. Every email ends with a link that unsubscribes you with one click.":
		"Başka bir şey yok: reklam yok, adresiniz de hiçbir zaman başkasına verilmez. Her e-posta, tek tıkla abonelikten çıkaran bir bağlantıyla biter.",
	"Newsletter":
		"Bülten",
	"A corrected book comes out as a new edition.":
		"Düzeltilen kitap yeni bir baskı olarak çıkar.",
	"Get new editions by email":
		"Yeni baskıları e-postayla alın",
	"Almost done: check your inbox":
		"Neredeyse tamam: gelen kutunuza bakın",
	"We have just sent you an email. Click the link in it to confirm, and the weekly update starts coming. Until you click, you are not on the list.":
		"Size az önce bir e-posta gönderdik. Onaylamak için içindeki bağlantıya tıklayın; haftalık güncelleme gelmeye başlar. Tıklamadığınız sürece listede değilsiniz.",
	"Nothing there after a few minutes? Look in your spam or promotions folder.":
		"Birkaç dakika sonra hâlâ bir şey yok mu? Spam veya tanıtımlar klasörüne bakın.",
	"Still nothing? The address may have had a typo. Simply sign up again.":
		"Hâlâ yok mu? Adreste bir yazım hatası olabilir. Yeniden abone olmanız yeterli.",
	"Changed your mind? Ignore the email and nothing more happens.":
		"Fikrinizi mi değiştirdiniz? E-postayı yok sayın, başka bir şey olmaz.",
	"Your book gets better every month":
		"Kitabınız her ay daha iyi oluyor",
	"We correct and improve the books about once a month. A PDF does not update itself: leave your email and we tell you when the new edition of your book is ready.":
		"Kitapları yaklaşık ayda bir düzeltip geliştiriyoruz. Bir PDF kendini güncellemez: e-posta adresinizi bırakın, kitabınızın yeni baskısı hazır olduğunda size haber verelim.",
	"New books and new languages, free":
		"Yeni kitaplar ve yeni diller, ücretsiz",
	"New free lessons and downloads":
		"Yeni ücretsiz dersler ve indirmeler",
	"One short email a week. No spam, unsubscribe with one click.":
		"Haftada bir kısa e-posta. Spam yok, tek tıkla abonelikten çıkılır.",
	// ── Newsletter band in the books and on the site (2026-11-28) ───────────────────
	"Free":
		"Ücretsiz",
	"Geschafft! · You finished {level}":
		"Geschafft! · {level} bitti",
	"Don't stop here.":
		"Burada durmayın.",
	"Your German is just getting started. Every week we add something new, and all of it is free. One short email tells you what arrived.":
		"Almancanız daha yeni başlıyor. Her hafta yeni bir şey ekliyoruz ve hepsi ücretsiz. Kısa bir e-posta size neyin geldiğini söyler.",
	"New every week":
		"Her hafta yenilik",
	"Books, exercises, reading and listening texts.":
		"Kitaplar, alıştırmalar, okuma ve dinleme metinleri.",
	"Every new book":
		"Her yeni kitap",
	"The download link, straight to your inbox.":
		"İndirme bağlantısı doğrudan gelen kutunuza.",
	"Better editions":
		"Daha iyi baskılar",
	"This book gets corrected and extended. Get the new version.":
		"Bu kitap düzeltiliyor ve genişletiliyor. Yeni sürümü alın.",
	"A reason to keep going":
		"Devam etmek için bir neden",
	"Learners who keep going learn more.":
		"Devam eden daha çok öğrenir.",
	"Subscribe to the newsletter":
		"Bültene abone olun",
	"Scan the code or type the address.":
		"Kodu tarayın veya adresi yazın.",
	"New books and exercises every week. Never miss one.":
		"Her hafta yeni kitaplar ve alıştırmalar. Hiçbirini kaçırmayın.",
	"Every new book, straight to your inbox.":
		"Her yeni kitap doğrudan gelen kutunuza.",
	"This book keeps getting better. Get the new version.":
		"Bu kitap sürekli daha iyi oluyor. Yeni sürümü alın.",
	"The books keep getting better. Get every new version.":
		"Kitaplar sürekli daha iyi oluyor. Her yeni sürümü alın.",
	"Learners who keep going learn more. We'll keep you going.":
		"Devam eden daha çok öğrenir. Devam etmenize yardım ediyoruz.",
	"One email a week, in English. Unsubscribe anytime.":
		"Haftada bir e-posta, İngilizce. İstediğiniz zaman abonelikten çıkabilirsiniz.",
	// A1.1, second edition: the day plan, the extra spread, the chapter score; the number board's opening.
	"Tag {n} · day {n} of 5":
		"Tag {n} · 5 günün {n}. günü",
	"The chapters all have the same twelve pages, so you always know where you are:":
		"Bütün bölümlerde aynı on iki sayfa var; böylece nerede olduğunu hep bilirsin:",
	"More words, and a text of your own.":
		"Daha çok kelime ve kendi metnin.",
	"The words no photo shows, a look back at earlier chapters, and five lines you write after a model.":
		"Fotoğrafın gösteremediği kelimeler, önceki bölümlere bir bakış ve bir örneğe bakarak yazdığın beş satır.",
	"Five days per chapter.":
		"Her bölüm beş gün.",
	"Every page says which day it belongs to. A day is about 20 minutes, with one new rule at most: stop there, even if you want more. Twelve chapters, five days each, and you are through in ten weeks.":
		"Her sayfada hangi güne ait olduğu yazar. Bir gün yaklaşık 20 dakikadır ve en fazla bir yeni kural içerir: daha fazlasını istesen de orada dur. On iki bölüm, her biri beş gün: on haftada kitabı bitirirsin.",
	"Your score.":
		"Puanın.",
	"At the end of each chapter you count four scores and get a clear answer: go on, or repeat one page. You never repeat a whole chapter.":
		"Her bölümün sonunda dört puanı sayarsın ve net bir cevap alırsın: devam et ya da tek bir sayfayı tekrarla. Bir bölümün tamamını asla tekrarlamazsın.",
	"Every chapter is five days of about 20 minutes. Tick a box after each one: {n} boxes, and one a day takes you through the book in {weeks} weeks.":
		"Her bölüm, yaklaşık 20 dakikalık beş gündür. Her günden sonra bir kutuyu işaretle: {n} kutu var; günde bir kutuyla kitabı {weeks} haftada bitirirsin.",
	"Five days, about 20 minutes each":
		"Beş gün, her biri yaklaşık 20 dakika",
	"Mehr Wörter · more words":
		"Mehr Wörter · daha çok kelime",
	"The words no photo can show: what people do, how things are, and the small words that hold a sentence together. Each one is at work in a sentence. Cover the English and test yourself.":
		"Fotoğrafın gösteremediği kelimeler: insanların ne yaptığı, şeylerin nasıl olduğu ve cümleyi bir arada tutan küçük kelimeler. Her biri bir cümlenin içinde. Türkçesini kapat, kendini dene.",
	"Sätze zum Mitnehmen · sentences to take away":
		"Sätze zum Mitnehmen · yanına alacağın cümleler",
	"Write three sentences of your own with words from this page.":
		"Bu sayfadaki kelimelerle kendi üç cümleni yaz.",
	"Wiederholen · look back and write":
		"Wiederholen · geriye bak ve yaz",
	"Schreiben · write":
		"Schreiben · yazma",
	"Read your text aloud, then check:":
		"Metnini yüksek sesle oku, sonra kontrol et:",
	"Now cover the model and your own text, and write it once more from memory. Then add one sentence.":
		"Şimdi örneği ve kendi metnini kapat, metni ezberden bir kez daha yaz. Sonra bir cümle ekle.",
	"Kapitel-Check · your score":
		"Kapitel-Check · puanın",
	"Total":
		"Toplam",
	"Count your right answers with the key on page {keyPage}. {pass} or more: go on. Fewer: tomorrow, repeat only the part where you lost the most points, on paper or in the app, then go on anyway. Never repeat a whole chapter.":
		"Doğru cevaplarını {keyPage}. sayfadaki cevap anahtarıyla say. {pass} ve üzeri: devam et. Daha azsa: yarın yalnızca en çok puan kaybettiğin kısmı tekrarla, kâğıtta ya da uygulamada; sonra yine de devam et. Bir bölümün tamamını asla tekrarlama.",
	"For example:":
		"Örneğin:",
	"Tap a number to hear it.":
		"Duymak için bir sayıya dokun.",
	"Now you: hear it, tap it":
		"Şimdi sen: duy ve dokun",
	"words and story":
		"kelimeler ve hikâye",
	"grammar and real life":
		"dil bilgisi ve gündelik hayat",
	"practice":
		"alıştırmalar",
	"writing and review":
		"yazma ve tekrar",
	"Plurals.":
		"Çoğullar.",
	"Under a noun, “pl. -e” is the ending its plural adds (der Tisch, die Tische). “pl. die Häuser” is the whole plural, where the word itself changes. Printing one chapter? Print the answer pages at the back too.":
		"Bir ismin altındaki “pl. -e”, çoğulun aldığı ektir (der Tisch, die Tische). “pl. die Häuser” ise kelimenin kendisi değiştiğinde çoğulun tamamıdır. Tek bir bölüm mü yazdırıyorsun? Kitabın sonundaki cevap sayfalarını da yazdır.",
	"Day {n}":
		"{n}. gün",
	"the first rule":
		"birinci kural",
	"the second rule, real life":
		"ikinci kural, gündelik hayat",
	"Skip to the exercise":
		"Alıştırmaya geç",
	// What the German label above a fill-in means (domain/labelGloss).
	"in German":
		"Almanca",
	"Which pronoun?":
		"Hangi zamir?",
	"Which pronoun? As the object: me, you, him":
		"Hangi zamir? Nesne olarak: beni, seni, onu",
	"the":
		"belirli",
	"a, an":
		"belirsiz: bir",
	"no, not a":
		"olumsuz: hiç, değil",
	"the, as the object":
		"belirli, nesne olarak",
	"a, an, as the object":
		"belirsiz, nesne olarak",
	"more than one":
		"birden fazla",
	"Which question word?":
		"Hangi soru kelimesi?",
	"Which colour?":
		"Hangi renk?",
	"Who is that?":
		"Bu kim?",
	"Where from?":
		"Nereden?",
	"the language people speak there":
		"orada konuşulan dil",
	"nationality, for a man":
		"milliyet, erkek için",
	"nationality, for a woman":
		"milliyet, kadın için",
	"north, south, east or west, seen from Germany":
		"Almanya’dan bakınca kuzey, güney, doğu ya da batı",
	"Where?":
		"Nerede?",
	"Where? on, in front of, under":
		"Nerede? üstünde, önünde, altında",
	"the woman":
		"kadın",
	"the women":
		"kadınlar",
	"long words built from short ones":
		"kısa kelimelerden kurulan uzun kelimeler",
	"the name of the letter":
		"harfin adı",
	"spelled out: which word is it?":
		"harf harf: hangi kelime?",
	"as the subject":
		"özne olarak",
	"as the object":
		"nesne olarak",
	"a der or das word, as the subject":
		"der ya da das kelimesi, özne olarak",
	"a die word, or more than one":
		"die kelimesi ya da çoğul",
	"a der word, as the object":
		"der kelimesi, nesne olarak",
	"saying no: nicht or kein":
		"hayır demek: nicht ya da kein",
	"the everyday way":
		"günlük söyleyiş",
	"the official way, with 24 hours":
		"resmî söyleyiş, 24 saatle",
	"Which day or month?":
		"Hangi gün ya da ay?",
	"the date: first, second, third":
		"tarih: birinci, ikinci, üçüncü",
	"When? How long?":
		"Ne zaman? Ne kadar süre?",
	"the article, as the object":
		"artikel, nesne olarak",
	"the little word: für, ohne, durch …":
		"küçük kelime: für, ohne, durch …",
	"the verb in its right form":
		"fiilin doğru biçimi",
	"the past form: ge…":
		"geçmiş biçim: ge…",
	"haben or sein?":
		"haben mı sein mı?",
	"the polite way":
		"kibar söyleyiş",
	"to whom? mir, dir, Ihnen":
		"kime? mir, dir, Ihnen",
	"the joining word: und, oder, aber, denn":
		"bağlaç: und, oder, aber, denn",
	"the verb in second place":
		"fiil ikinci sırada",
	"amount or price":
		"miktar ya da fiyat",
	"part of the body, with der, die or das":
		"vücudun bir bölümü, der, die ya da das ile",
	"my or your, and tut or tun":
		"benim ya da senin, ve tut ya da tun",
	"Where to?":
		"Nereye?",
	"No sound? Read the text":
		"Ses yok mu? Metni oku",
	"Editions":
		"Baskılar",
	"{n} pages":
		"{n} sayfa",
	"First printing.":
		"İlk baskı.",
	"Every link from a page to its exercise checked; labels and notes that named the wrong task corrected.":
		"Sayfalardan alıştırmalara giden her bağlantı kontrol edildi; başka bir görevi gösteren başlıklar ve notlar düzeltildi.",
	"The German checked and corrected with AI (Claude).":
		"Almanca metinler yapay zekâyla (Claude) gözden geçirildi ve düzeltildi.",
	"Guided edition: a five-day plan and a fifth day in every chapter, with more words, writing and review.":
		"Rehberli baskı: beş günlük plan ve her bölümde beşinci gün; daha çok kelime, yazma ve tekrar.",
	"Layout corrected: nothing cut off on the last answers page, room above the fact boxes, clean listening transcripts.":
		"Sayfa düzeni düzeltildi: son cevap sayfasında eksik kalan bir şey yok, bilgi kutularının üstünde boşluk var, dinleme metinleri temiz.",
	"The download is always the newest edition.":
		"İndirilen dosya her zaman en yeni baskıdır.",
	"Free.":
		"Ücretsiz.",
	"Take {level} with you":
		"{level} yanında olsun",
	"Save every exercise, book chapter and recording of {level} on this device. It then works on the U-Bahn or a flight, without a connection.":
		"{level} seviyesinin her alıştırmasını, kitap bölümünü ve ses kaydını bu cihaza kaydet. Sonra U-Bahn'da ya da uçakta, internet olmadan da çalışır.",
	// ── Fix round (domain/fixRound) ──
	"With gaps":
		"Boşluklu",
	"Type the whole line":
		"Cümlenin tamamını yaz",
	"Show the line with a word or two missing":
		"Cümleyi bir iki kelimesi eksik göster",
	"Missing word {i} of {n}":
		"Eksik kelime {i} / {n}",
	"Medals are for whole lines: turn the gaps off and a run earns one.":
		"Madalyalar tam cümleler için: boşlukları kapat, bir tur madalya kazanabilsin.",
	"From last time":
		"Geçen seferden",
	"All fixed — the exercise has its tick.":
		"Hepsi düzeltildi: alıştırma tikini aldı.",
	"All fixed.":
		"Hepsi düzeltildi.",
	"{right} of {total} fixed.":
		"{total} hatadan {right} tanesi düzeltildi.",
	"fixed":
		"düzeltildi",
	"Fix your mistakes ({n})":
		"Hatalarını düzelt ({n})",
	"Fix them all and the exercise gets its tick.":
		"Hepsini düzelt, alıştırma tikini alsın.",
	"A quick round on the ones that slipped.":
		"Kaçırdıkların için kısa bir tur.",
	"A quick round on the ones that slipped. The tick needs a new run.":
		"Kaçırdıkların için kısa bir tur. Tik için alıştırmayı baştan yapman gerekiyor.",
	"Go over the rule first":
		"Önce kurala bir daha bak",
	"More than five slipped, so the rule is worth another read before a new run.":
		"Beşten fazla hata var; yeni bir turdan önce kuralı bir daha okumaya değer.",
	"Fix round":
		"Düzeltme turu",
	"Last time:":
		"Geçen sefer:",
	"A new sentence on the same point.":
		"Aynı konuda yeni bir cümle.",
	"Show the rule":
		"Kuralı göster",
	// Instagram: today's post on the site (InstaCard, the side tip)
	"Today on Instagram":
		"Bugün Instagram'da",
	"Follow {handle}":
		"{handle} hesabını takip et",
	"One funny bit of German a day, and the news when something new lands here.":
		"Her gün biraz eğlenceli Almanca ve burada yeni bir şey çıktığında haberi.",
	"Learn something fun every day":
		"Her gün eğlenceli bir şey öğren",
	"Play the video":
		"Videoyu oynat",
	// The books' Instagram page (Book2)
	"Notizen · notes":
		"Notizen · notlar",
	"See what's new. Learn something new.":
		"Yenilikleri gör. Yeni bir şey öğren.",
	"On Instagram we show first what's new: new books, new editions of this one, new exercises and texts on the site. And every day, one short bit of German that sticks.":
		"Instagram'da yenilikleri ilk biz gösteriyoruz: yeni kitaplar, bu kitabın yeni baskıları, sitede yeni alıştırmalar ve metinler. Ve her gün, akılda kalan kısa bir parça Almanca.",
	"New books":
		"Yeni kitaplar",
	"The next book, the day it is out.":
		"Bir sonraki kitap, çıktığı gün.",
	"When this book is corrected or grows.":
		"Bu kitap düzeltildiğinde ya da büyüdüğünde.",
	"New on the site":
		"Sitede yeni",
	"Exercises, reading and listening texts, games.":
		"Alıştırmalar, okuma ve dinleme metinleri, oyunlar.",
	"A word every day":
		"Her gün bir kelime",
	"Short, funny, and you will not forget it.":
		"Kısa, komik ve unutmayacaksın.",
	"Scan the code with your phone camera.":
		"Kodu telefonunun kamerasıyla tara.",
	"Photo":
		"Fotoğraf",
	"Two new pages at the end: our Instagram, where new books, new editions and new content show first, and a page for your notes.":
		"Sonda iki yeni sayfa: yeni kitapların, yeni baskıların ve yeni içeriklerin ilk göründüğü Instagram hesabımız ve notların için bir sayfa.",
	"B2.1 reprinted":
		"B2.1 yeniden basıldı",
	"B2.1 is now the 7th edition: one comic was corrected. The other eleven books did not change.":
		"B2.1 artık 7. baskı: bir çizgi roman düzeltildi. Diğer on bir kitap değişmedi.",
	"Eight books reprinted":
		"Sekiz kitap yeniden basıldı",
	"B1.1 to C2.2: old documents in Fraktur or handwriting are now typed out under the photo. A1.1 to A2.2 did not change.":
		"B1.1’den C2.2’ye: Fraktur ya da el yazısıyla yazılmış eski belgeler artık fotoğrafın altında bugünkü harflerle yazılı. A1.1–A2.2 değişmedi.",
	"Old documents in Fraktur or handwriting are now typed out under the photo.":
		"Fraktur ya da el yazısıyla yazılmış eski belgeler artık fotoğrafın altında bugünkü harflerle yazılı.",
	"All twelve books reprinted":
		"On iki kitabın hepsi yeniden basıldı",
	"Every book from A1.1 to C2.2 was read again from cover to cover and revised. If you downloaded a book, download it again.":
		"A1.1'den C2.2'ye bütün kitaplar baştan sona yeniden okundu ve gözden geçirildi. Bir kitap indirdiysen yeniden indir.",
	"One comic corrected so that Max’s story matches the other books.":
		"Max’in hikâyesi diğer kitaplarla uyuşsun diye bir çizgi roman düzeltildi.",
	"Every word on the word pages now has a picture card.":
		"Kelime sayfalarındaki her kelimenin artık resimli bir kartı var.",
	"Read again from cover to cover and revised with AI (Claude Fable 5.2).":
		"Baştan sona yeniden okundu ve yapay zekâ (Claude Fable 5.2) ile gözden geçirildi.",
	"Layout: the page number on the big photo pages sits on a dark label, so it reads on every photo; titles in reading intros print in italics.":
		"Düzen: büyük fotoğraf sayfalarındaki sayfa numarası artık koyu bir etiketin üzerinde, böylece her fotoğrafta okunuyor; okuma metinlerinin girişindeki başlıklar italik basılıyor.",
	"Free to share":
		"Paylaşmak serbest",
	"Got this from a friend? All twelve books, with audio:":
		"Bir arkadaşından mı geldi? On iki kitabın hepsi, sesli:",
	"The twelve book covers, A1.1 to C2.2":
		"On iki kitabın kapakları, A1.1'den C2.2'ye",
	"Question": "Soru",
	"Problem": "Sorun",
	"All": "Hepsi",
	"Tips": "İpuçları",
	"Problems": "Sorunlar",
	"What is unclear? For example: why is it “dem” here and not “den”?": "Neresi belirsiz? Örneğin: burada neden “den” değil de “dem”?",
	"How do you remember this? A trick, a rhyme, a pattern you noticed.": "Bunu nasıl aklında tutuyorsun? Bir ipucu, bir tekerleme, fark ettiğin bir kalıp.",
	"What did you type, what did you expect, what happened?": "Ne yazdın, ne bekliyordun, ne oldu?",
	"Sent.": "Gönderildi.",
	"Questions, tips and problems about this exercise, from learners and from the course.": "Bu alıştırmayla ilgili sorular, ipuçları ve sorunlar; öğrencilerden ve kurstan.",
	"Show": "Göster",
	"Waiting for a check": "Kontrol bekliyor",
	"You": "Sen",
	"Couldn't load the posts right now.": "Gönderiler şu an yüklenemedi.",
	"Fixed": "Düzeltildi",
	"Answered": "Yanıtlandı",
	"Question {n}": "Soru {n}",
	"Show (it may give away the answer)": "Göster (cevabı ele verebilir)",
	"This helped": "Bu işime yaradı",
	"From the course": "Kurstan",
	"A common mistake": "Sık yapılan bir hata",
	"Why not “{wrong}”?": "Neden “{wrong}” değil?",
	"Nothing here yet. Be the first to ask or share.": "Burada henüz bir şey yok. İlk soran ya da paylaşan sen ol.",
	"Ask or share": "Sor ya da paylaş",
	"All exercises on the forum": "Forumdaki tüm alıştırmalar",
	"Back to the posts": "Gönderilere dön",
	"Posting needs a sign-in right now. It takes one email, and no password.": "Gönderi paylaşmak için şu an giriş yapman gerekiyor. Tek bir e-posta yeterli, şifre yok.",
	"What is it?": "Ne ile ilgili?",
	"About the whole exercise": "Alıştırmanın tamamı hakkında",
	"What is wrong?": "Ne yanlış?",
	"Choose one…": "Birini seç…",
	"Question number": "Soru numarası",
	"Your question": "Merak ettiğin soru",
	"Your tip": "İpucun",
	"Tell us more (optional)": "Biraz daha anlat (isteğe bağlı)",
	"Name shown with your post": "Gönderinle birlikte görünen ad",
	"No account needed. Your post appears for everyone once we have checked it. Links are not allowed.": "Hesap gerekmez. Gönderin, kontrol ettikten sonra herkese görünür. Bağlantı eklenemez.",
	"Please take the link out: posts without an account may not contain links.": "Lütfen bağlantıyı çıkar: hesapsız gönderilerde bağlantı olamaz.",
	"Sending…": "Gönderiliyor…",
	"Post": "Paylaş",
	"Sent": "Gönderildi",
	"We check every post before it goes public, usually within a day. The answer will appear here, in this exercise, on this device.": "Her gönderiyi yayınlamadan önce kontrol ediyoruz, genellikle bir gün içinde. Yanıt burada, bu alıştırmada, bu cihazda görünecek.",
	"It is on the forum now. When someone answers, you will see it here and on the forum.": "Artık forumda. Biri yanıtlayınca burada ve forumda göreceksin.",
	"Open the topic": "Konuyu aç",
	"{n} answer": "{n} yanıt",
	"{n} answers": "{n} yanıt",
	"My answer was right but marked wrong": "Cevabım doğruydu ama yanlış sayıldı",
	"The expected answer is wrong": "Beklenen cevap yanlış",
	"Typo or grammar mistake in the text": "Metinde yazım ya da dil bilgisi hatası var",
	"The question is unclear or ambiguous": "Soru belirsiz ya da birden çok anlama geliyor",
	"The study notes or explanation are wrong or confusing": "Ders notları ya da açıklama yanlış ya da kafa karıştırıcı",
	"Audio problem (missing, wrong, mispronounced)": "Ses sorunu (eksik, yanlış, hatalı telaffuz)",
	"Picture problem": "Resim sorunu",
	"Translation or word help is wrong": "Çeviri ya da kelime yardımı yanlış",
	"Something doesn't work (technical)": "Bir şey çalışmıyor (teknik)",
	"Something else": "Başka bir şey",
	"Questions and tips about this exercise": "Bu alıştırmayla ilgili sorular ve ipuçları",
	"Ask": "Sor",
	"About this exercise": "Bu alıştırma hakkında",
	"I thought of you: {book}, a free German textbook with audio. No sign-up, nothing to pay.":
		"Aklıma sen geldin: {book}, sesli ve ücretsiz bir Almanca ders kitabı. Kayıt yok, ücret yok.",
	"In other languages ({n})": "Diğer dillerde ({n})",
	"Forum": "Forum",
	"A video that explains this": "Bunu anlatan bir video",
	"A video on the same topic": "Aynı konuda bir video",
	"{n} min on YouTube": "YouTube'da {n} dk",

	// ── Added by tool/turkish/ui-merge.mjs ───────────────────
	"Not good":
		"İyi değil",
	"Okay":
		"Fena değil",
	"Good":
		"İyi",
	"Very good":
		"Çok iyi",
	"Love it":
		"Bayıldım",
	"How is the {book} book going?":
		"{book} kitabı nasıl gidiyor?",
	"How do you like the site so far?":
		"Siteyi şimdiye kadar nasıl buldun?",
	"Sorry to hear that. What could be better?":
		"Bunu duyduğumuza üzüldük. Ne daha iyi olabilirdi?",
	"Tell us what you need :)":
		"Neye ihtiyacın olduğunu söyle :)",
	"Rate the site":
		"Siteyi puanla",
	"What would make the {book} book better?":
		"{book} kitabını ne daha iyi yapardı?",
	"Can we quote you?":
		"Sözlerini alıntılayabilir miyiz?",
	"Answer with one tap, or close.":
		"Tek dokunuşla cevap ver ya da kapat.",
	"Thank you. Your feedback was sent.":
		"Teşekkürler. Geri bildirimin gönderildi.",
	"We read every message. Mistakes you report get fixed in the next edition.":
		"Her mesajı okuyoruz. Bildirdiğin hatalar bir sonraki baskıda düzeltilir.",
	"Glad the book helps.":
		"Kitabın işine yaramasına sevindik.",
	"Share the books":
		"Kitapları paylaş",
	"Can we quote you on the website?":
		"Sözlerini sitede alıntılayabilir miyiz?",
	"We read every message. Wishes that come up often get built first.":
		"Her mesajı okuyoruz. Sık gelen istekler önce yapılır.",
	"Glad you like it. Your rating is saved.":
		"Beğenmene sevindik. Puanın kaydedildi.",
	"Tell us what you need to learn better":
		"Daha iyi öğrenmek için neye ihtiyacın olduğunu söyle",
	"One tap. It helps us make the next books better.":
		"Tek dokunuş. Sonraki kitapları daha iyi yapmamıza yardımcı olur.",
	"One tap. It's made by one person, and your rating really helps.":
		"Tek dokunuş. Siteyi tek bir kişi yapıyor, puanın gerçekten yardımcı oluyor.",
	"Your rating":
		"Puanın",
	"{n} of 5 stars — {word}":
		"5 üzerinden {n} yıldız — {word}",
	"Also free on Language Quiz":
		"Language Quiz'de bu da ücretsiz",
	"How do you like the site?":
		"Siteyi nasıl buldun?",
	"Stars":
		"Yıldızlar",
	"Your rating:":
		"Puanın:",
	"{n} of 5":
		"5 üzerinden {n}",
	"saved.":
		"kaydedildi.",
	"One or two sentences about the book":
		"Kitap hakkında bir iki cümle",
	"What did it do for your German?":
		"Almancana ne kattı?",
	"Your first name":
		"Adın",
	"(optional — empty shows \"a reader\")":
		"(isteğe bağlı — boş bırakırsan \"bir okur\" yazar)",
	"You may show this sentence, with my first name, on the website.":
		"Bu cümleyi adımla birlikte sitede gösterebilirsiniz.",
	"What's missing in the book, or could be better?":
		"Kitapta ne eksik ya da ne daha iyi olabilir?",
	"(optional)":
		"(isteğe bağlı)",
	"Too hard, too easy, a topic you need…":
		"Çok zor, çok kolay, ihtiyacın olan bir konu…",
	"Found a mistake? Tell us what's wrong":
		"Bir hata mı buldun? Neyin yanlış olduğunu söyle",
	"We know which page you came from (code {code}), so just say what's wrong.":
		"Hangi sayfadan geldiğini biliyoruz (kod {code}), sadece neyin yanlış olduğunu söyle.",
	"Exercise 3: the answer key says…":
		"Alıştırma 3: cevap anahtarında…",
	"What didn't work for you?":
		"Senin için ne işe yaramadı?",
	"Anything you want to tell us?":
		"Bize söylemek istediğin bir şey var mı?",
	"Something confusing, broken, boring… or something you love":
		"Kafa karıştıran, bozuk, sıkıcı bir şey… ya da çok sevdiğin bir şey",
	"What would help you learn German better? Tell us what you need :)":
		"Almancayı daha iyi öğrenmene ne yardımcı olurdu? Neye ihtiyacın olduğunu söyle :)",
	"More listening? A topic? A game?":
		"Daha çok dinleme mi? Bir konu mu? Bir oyun mu?",
	"Nothing is shown before the person who makes the site reads it and chooses it.":
		"Siteyi yapan kişi okuyup seçmeden hiçbir şey gösterilmez.",
	"Anonymous. No login needed. Only the person who makes the site reads it.":
		"Anonim. Hesap gerekmez. Sadece siteyi yapan kişi okur.",
	"That didn't go through. Are you online? Try once more.":
		"Gönderilemedi. İnternete bağlı mısın? Bir kez daha dene.",
	"Pick the stars first.":
		"Önce yıldızları seç.",
	"Feedback":
		"Geri bildirim",
	// Say it (speaking control)
	"Say it again":
		"Tekrar söyle",
	"Heard":
		"Duyulan",
	"Tap a word to hear it alone.":
		"Tek başına dinlemek için bir kelimeye dokun.",
	"Hear the model":
		"Örneği dinle",
	"Hear yourself":
		"Kendini dinle",
	"The microphone is blocked. Allow it in your browser to practise speaking.":
		"Mikrofon engelli. Konuşma alıştırması için tarayıcında izin ver.",
	"No microphone here.":
		"Burada mikrofon yok.",
	"This browser cannot record. Say the line out loud and move on.":
		"Bu tarayıcı kayıt yapamıyor. Cümleyi yüksek sesle söyle ve devam et.",
	"This browser has no speech recognition. Compare yourself with the model.":
		"Bu tarayıcıda konuşma tanıma yok. Kendini örnekle karşılaştır.",
	"Nothing heard. Speak closer to the microphone, a little louder.":
		"Hiçbir şey duyulmadı. Mikrofona daha yakın ve biraz daha yüksek sesle konuş.",
	"{n}% to pass":
		"Geçmek için %{n}",
	"{n} of {total} phrases passed.":
		"{total} ifadeden {n} tanesi geçti.",
	"Tap “Say it” and say the phrase to go on.":
		"Devam etmek için “Söyle” düğmesine dokun ve ifadeyi söyle.",
	"Not yet. Say it again: try {i} of {n}.":
		"Henüz değil. Tekrar söyle: {i}. deneme, toplam {n}.",
	"That was the last try. Go on to the next phrase.":
		"Bu son denemeydi. Sonraki ifadeye geç.",
	"Finish":
		"Bitir",
	"Next phrase":
		"Sonraki ifade",
	"All {total} phrases practised.":
		"{total} ifadenin hepsini çalıştın.",
	"Every word landed.":
		"Her kelime yerine oturdu.",
	"Good, with a small mistake.":
		"İyi, küçük bir hatayla.",
	"Heard: “{said}”. It should be “{word}”.":
		"Duyulan: “{said}”. Doğrusu: “{word}”.",
	"“{word}” was not heard.":
		"“{word}” duyulmadı.",
	"The marked words once more, slowly.":
		"İşaretli kelimeleri bir kez daha, yavaşça.",
	"That was a different sentence. Hear it again.":
		"Bu başka bir cümleydi. Tekrar dinle.",
	"The microphone beside a line or a word card listens while you say it. Where your browser understands speech, the words come back marked: plain if they landed, underlined if they came out differently, and each one plays alone when you tap it. Your attempt is also recorded, so you can hear the model and then yourself. The recording stays on your device; to understand speech, your browser may use its own online service.":
		"Bir satırın veya kelime kartının yanındaki mikrofon, sen söylerken dinler. Tarayıcın konuşmayı anlıyorsa kelimeler işaretli geri gelir: yerine oturanlar düz, farklı çıkanlar altı çizili; her birine dokununca tek başına çalınır. Denemen ayrıca kaydedilir, böylece önce örneği, sonra kendini dinleyebilirsin. Kayıt cihazında kalır; konuşmayı anlamak için tarayıcın kendi çevrimiçi hizmetini kullanabilir.",
	"Text {n}": "Metin {n}",
	"Text": "Metin",
	"Slower": "Daha yavaş",
	"Your course": "Kursun",
	"Carry on here": "Buradan devam et",
	"You are here": "Buradasın",
	"The rules of this part": "Bu bölümün kuralları",
	"{level} finished": "{level} bitti",
	"On to {level}": "{level} seviyesine geç",
	"You can come back to any exercise here whenever you like.": "Buradaki her alıştırmaya istediğin zaman dönebilirsin.",
	"You have finished the whole course": "Kursun tamamını bitirdin",
	"Start {level}": "{level} seviyesine başla",
	"Show less": "Daha az göster",
	"Show the whole route": "Rotanın tamamını göster",
	"Or let the card deck choose": "Ya da kart destesi seçsin",
	"All {n} rounds": "{n} turun hepsi",
	"Once you have answered a few questions, this is where your mistakes and your words come back as short rounds.": "Birkaç soru cevapladığında hataların ve kelimelerin burada kısa turlar olarak geri gelir.",
	"Your words": "Kelimelerin",
	"{n} met so far": "Şimdiye kadar {n} kelime",
	"{n} to repeat": "{n} tekrar edilecek",
	"{n} not checked yet": "{n} henüz denenmedi",
	"{n} known": "{n} biliniyor",
	"Your route": "Rotan",
	"Short rounds built from your own answers.": "Kendi cevaplarından oluşan kısa turlar.",
	"This did not load. Check your connection and try again.": "Bu yüklenemedi. Bağlantını kontrol edip tekrar dene.",
	"right the first time": "ilk seferde doğru",
	"Not one mistake.": "Tek bir hata bile yok.",
	"Back to your route": "Rotana dön",
	"Another round?": "Bir tur daha?",
	"Nothing left in that round for now. These are ready:": "Bu turda şimdilik bir şey kalmadı. Şunlar hazır:",
	"Finish an exercise or two first: the rounds are made from your own answers.": "Önce bir iki alıştırma bitir: turlar kendi cevaplarından oluşur.",
	"{n} min": "{n} dk",
	"Done today": "Bugün yapıldı",
	"Practice made for you": "Sana özel alıştırma",
	"Short rounds put together from your own answers, so you practise what you need and nothing else.": "Kendi cevaplarından oluşan kısa turlar: yalnızca ihtiyacın olanı çalışırsın.",
	"How a round works": "Bir tur nasıl işler",
	"Every question comes once. One you miss comes back at the end until you get it right. Pick the answer, or press \"Type it instead\" to write it yourself.": "Her soru bir kez gelir. Yanlış yaptığın soru, doğru yapana kadar sonda yeniden gelir. Cevabı seç ya da kendin yazmak için \"Yazarak cevapla\"ya dokun.",
	"What is in each round": "Her turda ne var",
	"Every round is made from something you did:": "Her tur, yaptığın bir şeyden oluşur:",
	"Your mistakes: sentences you got wrong the last time you saw them. Get one right and it leaves the list.": "Hataların: son gördüğünde yanlış yaptığın cümleler. Doğru yaptığın cümle listeden çıkar.",
	"Words: the ones you missed in the flashcards, then words from your exercises that you have not checked yet.": "Kelimeler: kartlarda bilemediklerin, sonra da alıştırmalarından henüz denemediğin kelimeler.",
	"One exercise by name: the point you miss most, with other sentences.": "Adıyla bir alıştırma: en çok yanlış yaptığın konu, başka cümlelerle.",
	"der, die, das?: nouns you have met, without their article (German only).": "der, die, das?: karşılaştığın isimler, artikelleri olmadan (yalnızca Almanca).",
	"Mixed check: two sentences each from three exercises you finished.": "Karışık tekrar: bitirdiğin üç alıştırmanın her birinden iki cümle.",
	"What it changes": "Neyi değiştirir",
	"Your answers count for the sentence or the word itself. The streaks and medals of the exercises they come from stay as they are.": "Cevapların cümlenin ya da kelimenin kendisi için sayılır. Geldikleri alıştırmaların serileri ve madalyaları olduğu gibi kalır.",
	"Most nouns ending in -{ending} are {article}. This one is an exception.": "-{ending} ile biten isimlerin çoğu {article} alır. Bu bir istisna.",
	"Nouns ending in -{ending} are nearly always {article}.": "-{ending} ile biten isimler neredeyse her zaman {article} alır.",
	"Nouns ending in -{ending} are mostly {article}.": "-{ending} ile biten isimler çoğunlukla {article} alır.",
	"You wrote: {text}": "Yazdığın: {text}",
	"The word is right. It needs its article.": "Kelime doğru. Artikeli eksik.",
	"{done} of {n} answered": "{n} sorudan {done} tanesi cevaplandı",
	"Once more": "Bir kez daha",
	"With its article.": "Artikeliyle.",
	"Not quite. It comes back at the end.": "Tam değil. Sonda yeniden gelecek.",
	"Pick the answer instead": "Seçerek cevapla",
	"Type it instead": "Yazarak cevapla",
	"Your mistakes": "Hataların",
	"What you got wrong last time.": "Geçen sefer yanlış yaptıkların.",
	"Weak words": "Zayıf kelimeler",
	"New words": "Yeni kelimeler",
	"Words you missed, and some you have not checked yet.": "Bilemediğin kelimeler ve henüz denemediğin birkaç kelime.",
	"Words from your exercises that you have not checked yet.": "Alıştırmalarından henüz denemediğin kelimeler.",
	"What you miss most, new sentences.": "En çok yanlış yaptığın konu, yeni cümlelerle.",
	"Nouns you know, article missing.": "Bildiğin isimler, artikelleri eksik.",
	"Mixed check": "Karışık tekrar",
	"A bit of three exercises you finished.": "Bitirdiğin üç alıştırmadan birer parça.",
	"sentence": "cümle",
	"sentences": "cümle",
	"word": "kelime",
	"words": "kelime",
	"noun": "isim",
	"nouns": "isim",
	// Release banner (2026-12-16)
	"Once you have done an exercise, the home page opens on your route through the level and short practice rounds built from your own answers.": "Bir alıştırma yaptıktan sonra ana sayfa, seviyedeki rotanla ve kendi cevaplarından oluşan kısa alıştırma turlarıyla açılır.",
	// The changelog page (/changelog).
	"What's new": "Yenilikler",
	"What's new — Language Quiz": "Yenilikler — Language Quiz",
	"What's new in Language Quiz": "Language Quiz'deki yenilikler",
	"Version {version}": "Sürüm {version}",
	"The Language Quiz changelog: new features, content and improvements to the free German course, release by release.": "Language Quiz'de neler değişti: ücretsiz Almanca kursundaki yeni özellikler, yeni içerikler ve iyileştirmeler, sürüm sürüm.",
	"Everything that has changed in Language Quiz, newest first. The app keeps improving — check back here to see what's arrived since your last visit.": "Language Quiz'de değişen her şey, en yenisi en üstte. Uygulama sürekli gelişiyor: son ziyaretinden beri neler geldiğini görmek için buraya yine uğra.",
	"Earlier entries are in English.": "Daha eski kayıtlar İngilizce.",
	"What do you want to print?": "Ne yazdırmak istiyorsun?",
	"This chapter": "Bu bölüm",
	"pages {from}–{to}": "sayfa {from}–{to}",
	"Choose chapters": "Bölümleri seç",
	"One chapter, or several": "Bir bölüm ya da birkaçı",
	"The whole book": "Kitabın tamamı",
	"From the cover to the answers": "Kapaktan cevaplara kadar",
	"Add the answers": "Cevapları ekle",
	"Paper": "Kâğıt",
	"One side of the paper": "Kâğıdın tek yüzüne",
	"Every page on a sheet of its own": "Her sayfa ayrı bir kâğıda",
	"Both sides of the paper": "Kâğıdın iki yüzüne",
	"Like the book: a title page first, so facing pages face each other": "Kitaptaki gibi: önce bir başlık sayfası, böylece karşılıklı sayfalar yan yana gelir",
	"In the print window, turn on two-sided printing and flip on the long edge.": "Yazdırma penceresinde çift taraflı yazdırmayı aç ve uzun kenardan çevirmeyi seç.",
	"Printed from languagequiz.org": "languagequiz.org üzerinden yazdırıldı",
	"Every page here is also in the app": "Buradaki her sayfa uygulamada da var",
	"The same words and grammar, in short quizzes that correct every answer at once.": "Aynı kelimeler ve aynı dil bilgisi, her cevabı hemen düzelten kısa testlerde.",
	"Free, no account needed": "Ücretsiz, hesap gerekmez",
	"Every book of the course, free to print or download": "Kursun bütün kitapları, yazdırmak ya da indirmek için ücretsiz",
	"Scan a page code to open that page in the app.": "Bir sayfa kodunu tara, o sayfa uygulamada açılsın.",
	"Print {n} pages": "{n} sayfa yazdır",
	"Choose a chapter first": "Önce bir bölüm seç",
	"{n} sheets of A4.": "{n} A4 kâğıdı.",
	"The print window opens next: pick a printer, or save it as a PDF.": "Ardından yazdırma penceresi açılır: bir yazıcı seç ya da PDF olarak kaydet.",
	"Print this chapter": "Bu bölümü yazdır",
	"Try the first exercise · 2 min": "İlk alıştırmayı dene · 2 dk",
	"Or try the first exercise (2 minutes)": "Ya da ilk alıştırmayı dene (2 dakika)",
	"New edition · January 2027 · free PDF": "Yeni baskı · Ocak 2027 · ücretsiz PDF",
	"Made to be easier and cheaper to print: white pages with little colour use less ink.": "Baskısı daha kolay ve daha ucuz olsun diye tasarlandı: az renkli beyaz sayfalar daha az mürekkep harcar.",
	"Start with the first one:": "İlkinden başla:",
	"Already working with the book before this one?": "Bundan önceki kitapla mı çalışıyorsun?",
	"It stays here, unchanged. Its page numbers and exercises match your printout, and its codes keep working.": "O kitap değişmeden burada duruyor. Sayfa numaraları ve alıştırmaları çıktınla aynıdır, kodları da çalışmaya devam eder.",
	"Previous edition (PDF)": "Önceki baskı (PDF)",
	"Which edition do you have? It is printed at the bottom of every page, for example “Ed. {n}”, and on page 2.": "Hangi baskı sende? Her sayfanın altında, örneğin “Ed. {n}” olarak, ve 2. sayfada yazar.",
	"downloaded here": "buradan indirildi",
	"New edition, January 2027: every book has a new design and new exercises. Working with an older printout? The edition before this one stays free to download, under “Previous edition” beside each book.": "Yeni baskı, Ocak 2027: her kitabın yeni bir tasarımı ve yeni alıştırmaları var. Daha eski bir çıktıyla mı çalışıyorsun? Bir önceki baskı, her kitabın yanındaki “Önceki baskı” bağlantısında ücretsiz indirilebilir.",
	"Previous edition": "Önceki baskı",
	"New year, new books": "Yeni yıl, yeni kitaplar",
	"All twelve German books have a new edition: a new design and 1,870 new exercises for pen and paper.": "On iki Almanca kitabının hepsinin yeni baskısı var: yeni bir tasarım ve kalemle yapılacak 1.870 yeni alıştırma.",
	"New design and new exercises: every chapter rebuilt over twelve pages, with about thirteen new exercises for pen and paper.": "Yeni tasarım ve yeni alıştırmalar: her bölüm on iki sayfada yeniden kuruldu, kalemle yapılacak yaklaşık on üç yeni alıştırmayla.",
	"Page {n}": "Sayfa {n}",
	"Only paper can mark this one: check it with the answers at the back of your book.": "Bunu yalnızca kâğıt üzerinde kontrol edebilirsin: kitabının sonundaki cevaplarla karşılaştır.",
	"These online pages still show the edition before. The PDF is the new one: new design, new exercises.": "Bu çevrim içi sayfalar hâlâ bir önceki baskıyı gösteriyor. PDF yeni baskı: yeni tasarım, yeni alıştırmalar.",
};
