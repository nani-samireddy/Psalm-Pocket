import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Chirakaala Snehithudaa."
}

export default function SongPage() {
  const teluguTitle = "చిరకాల స్నేహితుడా"
  const englishTitle = "Chirakaala Snehithudaa."
  const teluguLyrics = `చిరకాల స్నేహితుడా
నా హృదయాన సన్నిహితుడా (2)
నా తోడు నీవయ్యా – నీ స్నేహం చాలయ్యా
నా నీడ నీవయ్యా – ప్రియ ప్రభువా యేసయ్యా
చిరకాల స్నేహం – ఇది నా యేసు స్నేహం (2)
బంధువులు వెలివేసినా
వెలివేయని స్నేహం
లోకాన లేనట్టి ఓ దివ్య స్నేహం
నా యేసు నీ స్నేహం (2)
||చిరకాల స్నేహం||

కష్టాలలో కన్నీళ్లలో
నను మోయు నీ స్నేహం
నను ధైర్యపరచి ఆదరణ కలిగించు
నా యేసు నీ స్నేహం (2)
||చిరకాల స్నేహం||

నిజమైనది విడువనిది
ప్రేమించు నీ స్నేహం
కలువరిలో చూపిన ఆ సిలువ స్నేహం
నా యేసు నీ స్నేహం (2)
||చిరకాల స్నేహం||


`
  const englishLyrics = `Chirakaala Snehithudaa
Naa Hrudayaana Sannihithudaa (2)
Naa Thodu Neevayyaa – Nee Sneham Chaalayyaa
Naa Needa Neevayyaa – Priya Prabhuvaa Yesayyaa
Chirakaala Sneham – Idi Naa Yesu Sneham (2)
Bandhuvulu Velivesinaa
Veliveyani Sneham
Lokaana Lenatti O Divya Sneham
Naa Yesu Nee Sneham (2)
||Chirakaala Sneham||

Kashtaalalo Kannellallo
Nanu Moyu Nee Sneham
Nanu Dhairyaparachi Aadarana Kaliginchu
Naa Yesu Nee Sneham (2)
||Chirakaala Sneham||

Nijamainadi Viduvanidi
Preminchu Nee Sneham
Kaluvarilo Choopina Aa Siluva Sneham
Naa Yesu Nee Sneham (2)
||Chirakaala Sneham||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Chirakaala Snehithudaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Chirakaala Snehithudaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
