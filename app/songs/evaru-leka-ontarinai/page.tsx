import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Evaru Leka Ontarinai."
}

export default function SongPage() {
  const teluguTitle = "ఎవరూ లేక ఒంటరినై"
  const englishTitle = "Evaru Leka Ontarinai."
  const teluguLyrics = `ఎవరూ లేక ఒంటరినై
అందరికి నే దూరమై (2)
అనాథగా నిలిచాను
నువ్వు రావాలేసయ్యా (4)
స్నేహితులని నమ్మాను మోసం చేసారు
బంధువులని నమ్మాను ద్రోహం చేసారు (2)
దీనుడనై అంధుడనై
అనాథగా నే నిలిచాను (2)
నువ్వు రావాలేసయ్యా (4)
||ఎవరు లేక||

నేనున్నాను నేనున్నానని అందరు అంటారు
కష్టాల్లో బాధల్లో తొలగిపోతారు (2)
దీనుడనై అంధుడనై
అనాథగా నే నిలిచాను (2)
నువ్వు రావాలేసయ్యా (4)
||ఎవరు లేక||

చిరకాలం నీ ప్రేమ కలకాలం ఉండాలి
శాశ్వతమైన నీ ప్రేమ కలకాలం ఉండాలి (2)
దీనుడనై అంధుడనై
అనాథగా నే నిలిచాను (2)
నువ్వు రావాలేసయ్యా (4)
||ఎవరు లేక||


`
  const englishLyrics = `Evaru Leka Ontarinai
Andariki Ne Dooramai (2)
Anaathagaa Nilichaanu
Nuvvu Raavaalesayyaa (4)
Snehithulani Nammaanu Mosam Chesaaru
Bandhuvulani Nammaanu Droham Chesaaru (2)
Deenudanai Andhudanai
Anaathagaa Ne Nilichaanu (2)
Nuvvu Raavaalesayyaa (4)
||Evaru Leka||

Nenunnaanu Nenunnaanani Andaru Antaaru
Kashtaallo Baadhallo Tholagipothaaru (2)
Deenudanai Andhudanai
Anaathagaa Ne Nilichaanu (2)
Nuvvu Raavaalesayyaa (4)
||Evaru Leka||

Chirakaalam Nee Prema Kalakaalam Undaali
Shaashwathamaina Nee Prema Kalakaalam Undaali (2)
Deenudanai Andhudanai
Anaathagaa Ne Nilichaanu (2)
Nuvvu Raavaalesayyaa (4)
||Evaru Leka||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Evaru Leka Ontarinai."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Evaru Leka Ontarinai."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
