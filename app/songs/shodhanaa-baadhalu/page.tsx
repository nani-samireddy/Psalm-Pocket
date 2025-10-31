import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Shodhanaa Baadhalu."
}

export default function SongPage() {
  const teluguTitle = "శోధనా బాధలు"
  const englishTitle = "Shodhanaa Baadhalu."
  const teluguLyrics = `
శోధనా బాధలు చుట్టినా నన్ను ముట్టినా
సాగిపోవుటే నాకు నా యేసు నేర్పెనే – (2)
||శోధనా||

నడవలేక నా పడవ నది సముద్రమందున
నడుపుట నా వల్ల కాక నేనెడుస్తుండగా (2)
చూచెనే యేసు చెంతకు చేరెనే (2)
ఆయనుండి నా పడవ ఆ దరికి చేర్చెనే (2)
||శోధనా||

పాపమని దొంగ యూభి పడిపోవుచుండగా
పైకి తీయువాడు లేక మునిగి పోవుచుండగా (2)
చూచెనే యేసు చేయి చాచెనే (2)
లేవనెత్తి శుద్ధి చేసి తన బండపై నిలిపెనే (2)
||శోధనా||



`
  const englishLyrics = `
Shodhanaa Baadhalu Chuttinaa Nannu Muttinaa
Saagipovute Naaku Naa Yesu Nerpene – (2)
||Shodhanaa||

Naduvaleka Naa Padava Nadi Samudramanduna
Naduputa Naa Valla Kaaka Nenedusthundagaa (2)
Choochene Yesu Chenthaku Cherene (2)
Aayanundi Naa Padava Aa Dariki Cherchene (2)
||Shodhanaa||

Paapamane Donga Yoobhi Padipovuchundagaa
Paiki Theeyuvaadu Leka Munigi Povuchundagaa (2)
Choochene Yesu Cheyi Chaachene (2)
Levanetthi Shuddhi Chesi Thana Bandapai Nilipene (2)
||Shodhanaa||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Shodhanaa Baadhalu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Shodhanaa Baadhalu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
