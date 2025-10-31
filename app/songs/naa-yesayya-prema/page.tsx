import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Naa Yesayya Prema."
}

export default function SongPage() {
  const teluguTitle = "నా యేసయ్య ప్రేమ"
  const englishTitle = "Naa Yesayya Prema."
  const teluguLyrics = `నా యేసయ్య ప్రేమ
నా తండ్రి గొప్ప ప్రేమ (2)
వర్ణించగలనా నా మాటతో
నే పాడగలనా క్రొత్త పాటతో (2)
||నా యేసయ్య||

నా పాపనిమిత్తమై
సిలువనూ తానే మోసే
ఈ ఘోర పాపి కొరకై
తన ప్రాణము అర్పించెనే (2)
ఏముంది నాలో దేవా
ఏ మంచి లేనే లేదే (2)
||నా యేసయ్య||

తప్పి పోయిన నన్ను
వెదకి రక్షించితివే
ఏ దారి లేక ఉన్నా
నీ దరికి చేర్చితివే (2)
ఏముంది నాలో దేవా
ఏ మంచి లేనే లేదే (2)
||నా యేసయ్య||


`
  const englishLyrics = `Naa Yesayya Prema
Naa Thandri Goppa Prema (2)
Varninchagalanaa Naa Maatatho
Ne Paadagalanaa Krottha Paatatho (2)
||Naa Yesayya||

Naa Paapa Nimitthamai
Siluvanu Thaane Mose
Ee Ghora Paapi Korakai
Thana Praanamu Arpinchene (2)
Emundi Naalo Devaa
Ae Manchi Lene Lede (2)
||Naa Yesayya||

Thappipoyina Nannu
Vedaki Rakshinchithive
Ae Daari Leka Unnaa
Nee Dariki Cherchithive (2)
Emundi Naalo Devaa
Ae Manchi Lene Lede (2)
||Naa Yesayya||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Naa Yesayya Prema."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Naa Yesayya Prema."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
