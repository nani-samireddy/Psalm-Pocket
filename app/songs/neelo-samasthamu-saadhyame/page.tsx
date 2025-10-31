import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Neelo Samasthamu Saadhyame."
}

export default function SongPage() {
  const teluguTitle = "నీలో సమస్తము సాధ్యమే"
  const englishTitle = "Neelo Samasthamu Saadhyame."
  const teluguLyrics = `నీలో సమస్తము సాధ్యమే (2)
మహొన్నతుడా యేసయ్యా
బలవంతుడా యేసయ్యా (2)
ఆరాధింతును – నిన్నే స్తుతియింతున్ (4)
||నీలో||

అలసియున్న నా ప్రాణమును సేదదీర్చువాడవు
జీవజలపు ఊటనిచ్చి తృప్తిపరచువాడవు (2)
ప్రార్థనలన్ని ఆలకించువాడవు నీవు
అడిగినవన్ని ఇచ్చేవాడవు నీవు (2)
||మహొన్నతుడా||

శోధన వేదనలలో జయమిచ్చువాడవు
బుద్దియు జ్ఞానమిచ్చి నడిపించువాడవు (2)
నిత్యజీవం ఇచ్చేవాడవు నీవు
మాతో ఉన్న ఇమ్మానుయేలువు నీవు (2)
||మహొన్నతుడా||


`
  const englishLyrics = `Neelo Samasthamu Saadhyame (2)
Mahonnathudaa Yesayyaa
Balavanthudaa Yesayyaa (2)
Aaraadhinthunu – Ninne Sthuthiyinthun (4)
||Neelo||

Alasiyunna Naa Praanamunu Sedadeerchuvaadavu
Jeevajalapu Ootanichchi Thrupthiparachuvaadavu (2)
Praardhanalanni Aalakinchuvaadavu Neevu
Adiginavanni Ichchevaadavu Neevu (2)
||Mahonnathudaa||

Shodhana Vedhanalalo Jayamichchuvaadavu
Buddhiyu Gnaanamichchi Nadipinchuvaadavu (2)
Nithyajeevam Ichchevaadavu Neevu
Maatho Unna Immaanuyeluvu Neevu (2)
||Mahonnathudaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Neelo Samasthamu Saadhyame."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Neelo Samasthamu Saadhyame."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
