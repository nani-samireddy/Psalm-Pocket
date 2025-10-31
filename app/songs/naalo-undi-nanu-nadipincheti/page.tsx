import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Naalo Undi Nanu Nadipincheti."
}

export default function SongPage() {
  const teluguTitle = "నాలో ఉండి నను నడిపించేటి"
  const englishTitle = "Naalo Undi Nanu Nadipincheti."
  const teluguLyrics = `నాలో ఉండి నను నడిపించేటి నా అంతరంగమా
నాలోని సమస్తమా
అంధకారమైన లోకమునకు వెలుగై యుంటివి
నను వెలిగించే నా దీపమా
యేసయ్యా ఓ.. ఓ.. యేసయ్యా ఓ.. ఓ.. (2)
ఆకాశమునుండి వర్షింపజేయువాడవు
ఎండిన నేలను చిగురింపజేయువాడవు (2)
సృష్టికర్తా సర్వోన్నతుడా
మహోన్నతుడా నా యేసయ్యా (2)
కోతకాలములో పంటనిచ్చేవాడవు
భూమినుండి ఆహారం పుట్టించువాడవు (2)
సృష్టికర్తా సర్వోన్నతుడా
మహోన్నతుడా నా యేసయ్యా (2)

`
  const englishLyrics = `Naalo Undi Nanu Nadipincheti Naa Antharangamaa
Naaloni Samasthamaa
Andhakaaramaina Lokamunaku Velugai Yuntivi
Nanu Veliginche Naa Deepamaa
Yesayyaa O.. O.. Yesayyaa O.. O.. (2)
Aakaashamunundi Varshimpajeyuvaadavu
Endina Nelanu Chigurimpajeyuvaadavu (2)
Srushtikarthaa Sarvonnathudaa
Mahonnathudaa Naa Yesayyaa (2)
Kothakaalamulo Pantanichchevaadavu
Bhoominundi Aahaaram Puttinchuvaadavu (2)
Srushtikarthaa Sarvonnathudaa
Mahonnathudaa Naa Yesayyaa (2)

`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Naalo Undi Nanu Nadipincheti."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Naalo Undi Nanu Nadipincheti."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
