import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Sadaakaalamu Nee Yande."
}

export default function SongPage() {
  const teluguTitle = "సదాకాలము నీ యందే"
  const englishTitle = "Sadaakaalamu Nee Yande."
  const teluguLyrics = `(యేసయ్యా) సదాకాలము – నీ యందే నా గురి
నిలుపుచున్నాను (2)
అక్షయ కిరీటం పొందాలని
అనుక్షణం నే స్తుతియింతును (2)
ఆరాధనా ఆరాధనా
యేసయ్యా నీకే నా ఆరాధనా (2)
||సదాకాలము||

చుక్కాని లేని నావనై
సంద్రాన నే చిక్కుబడగా (2)
నా దరి చేరి – ఈ ధరలోన
నీ దరి నడిపించావే (2)
||ఆరాధనా||

అన్య జనులు ఏకమై
నిందలు నాపైన మోపినా (2)
నిందలు బాపి – నన్నాదుకొని
విడువని కృప చూపినావే (2)
||ఆరాధనా||

నాశనకరమైన ఊభిలో
నేను పది కృంగగా (2)
హస్తము చాచి – నను ఆదుకొని
(నీ) ఆత్మతో బలపరచినావే (2)
||ఆరాధనా||


`
  const englishLyrics = `(Yesayyaa) Sadaakaalamu – Nee Yande Naa Guri
Nilupuchunnaanu (2)
Akshaya Kireetam Pondaalani
Anukshanam Ne Sthuthiyinthunu (2)
Aaraadhanaa Aaraadhanaa
Yesayyaa Neeke Naa Aaraadhanaa (2)
||Sadaakaalamu||

Chukkaani Leni Naavanai
Sandraana Ne Chikkubadagaa (2)
Naa Dari Cheri – Ee Dharalona
Nee Dari Nadipinchinaave (2)
||Aaraadhanaa||

Anya Janulu Ekamai
Nindalu Naapaina Mopinaa (2)
Nindalu Baapi – Nannaadhukoni
Viduvani Krupa Choopinaave (2)
||Aaraadhanaa||

Naashanakaramaina Oobhilo
Nenu Padi Krungagaa (2)
Hasthamu Chaachi – Nanu Aadhukoni
(Nee) Aathmatho Balaparachinaave (2)
||Aaraadhanaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Sadaakaalamu Nee Yande."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Sadaakaalamu Nee Yande."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
