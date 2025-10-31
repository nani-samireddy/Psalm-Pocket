import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Thandri Naa Yesayyaa."
}

export default function SongPage() {
  const teluguTitle = "తండ్రి నా యేసయ్యా"
  const englishTitle = "Thandri Naa Yesayyaa."
  const teluguLyrics = `తండ్రి నా యేసయ్యా – నీకే ఆరాధనా (4)
నను కన్న తండ్రివి – నను కొన్న తండ్రివి
నా హృదయపు ఆరాధనా
ఆరాధనా ఆరాధనా
ఆరాధనా ఆరాధనా
కన్నీరు తుడిచే నా యేసయ్యా
ఆదరించే నా సహాయమా (2)
||ఆరాధనా||

నీతియు న్యాయము నీవే కదా
నిను నమ్మిన నాకు నిత్యజీవము (2)
||ఆరాధనా||


`
  const englishLyrics = `Thandri Naa Yesayyaa – Neeke Aaraadhanaa (4)
Nanu Kannna Thandrivi – Nanu Konnna Thandrivi
Naa Hrudayapu Aaraadhanaa
Aaraadhanaa Aaraadhanaa
Aaraadhanaa Aaraadhanaa
Kanneeru Thudiche Naa Yesayyaa
Aadarinche Naa Sahaayamaa (2)
||Aaraadhanaa||

Neethiyu Nyaayamu Neeve Kadaa
Ninu Nammina Naaku Nithyajeevamu (2)
||Aaraadhanaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Thandri Naa Yesayyaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Thandri Naa Yesayyaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
