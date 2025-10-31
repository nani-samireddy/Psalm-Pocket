import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Prabhuvaa Nee Paripoornatha Nundi."
}

export default function SongPage() {
  const teluguTitle = "ప్రభువా నీ పరిపూర్ణత నుండి"
  const englishTitle = "Prabhuvaa Nee Paripoornatha Nundi."
  const teluguLyrics = `ప్రభువా నీ పరిపూర్ణత నుండి
పొందితిమి కృప వెంబడి కృపను
ప్రభువైన యేసు క్రీస్తు – పరలోక విషయములో
ప్రతి ఆశీర్వాదమును – ప్రసాదించితివి మాకు
||ప్రభువా||

జనకా నీ-వెన్నుకొనిన – జనుల క్షేమము జూచి
సంతోషించునట్లు – నను జ్ఞాపకముంచుకొనుము
||ప్రభువా||

నీదు స్వాస్థ్యమైనట్టి – నీ ప్రజలతో కలిసి
కొనియాడునట్లుగా – నను జ్ఞాపకముంచుకొనుము
||ప్రభువా||

దేవా నీదు స్వరూప – దివ్య దర్శనమును
దినదినము నాకొసగి – నను జ్ఞాపకముంచుకొనుము
||ప్రభువా||

మీ మధ్యన నా ఆత్మ – ఉన్నది భయపడకు
డనిన మహోన్నతుడా – నను జ్ఞాపకముంచుకొనుము
||ప్రభువా||

ముదమారా నన్నెన్నుకొని – ముద్ర యుంగరముగను
చేతుననిన ప్రభువా – నను జ్ఞాపకముంచుకొనుము
||ప్రభువా||

కృపా సత్య సమ్మిళిత – సంపూర్ణ స్వరూప
హల్లెలూయా నీకే ప్రభో – ఎల్లప్పుడూ కలుగుగాక
||ప్రభువా||


`
  const englishLyrics = `Prabhuvaa Nee Paripoornatha Nundi
Pondithimi Krupa Vembadi Krupanu
Prabhuvaina Yesu Kreesthu – Paraloka Vishayamulo
Prathi Aasheervaadamunu – Prasaadinchithivi Maaku
||Prabhuvaa||

Janakaa Nee-vennukonina – Janula Kshemamu Joochi
Santhoshinchunatlu – Nanu Gnaapakamunchukonumu
||Prabhuvaa||

Needu Swaasthyamainatti – Nee Prajalatho Kalisi
Koniyaadunatlugaa – Nanu Gnaapakamunchukonumu
||Prabhuvaa||

Devaa Needu Swaroopa – Divya Darshanumunu
Dinadinamu Naakosagi – Nanu Gnaapakamunchukonumu
||Prabhuvaa||

Mee Madhyana Naa Aathma – Unnadi Bhayapadaku
Danina Mahonnathudaa – Nanu Gnaapakamunchukonumu
||Prabhuvaa||

Mudamaara Nannennukoni – Mudra Yungaramuganu
Chethunanina Prabhuvaa – Nanu Gnaapakamunchukonumu
||Prabhuvaa||

Krupaa Sathya Sammilitha – Sampoorna Swaroopa
Hallelooyaa Neeke Prabho – Ellappudu Kalugugaaka
||Prabhuvaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Prabhuvaa Nee Paripoornatha Nundi."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Prabhuvaa Nee Paripoornatha Nundi."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
