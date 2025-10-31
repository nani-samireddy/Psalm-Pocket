import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Premaa Ane Maayalo."
}

export default function SongPage() {
  const teluguTitle = "ప్రేమా అనే మాయలో"
  const englishTitle = "Premaa Ane Maayalo."
  const teluguLyrics = `
ప్రేమా అనే మాయలో చిక్కుకున్న సోదరి
కన్న వారి కలలకు దూరమై
కష్టాల కడలిలో చేరువై (2)
||ప్రేమా||

తల్లిదండ్రులు కలలు గని
రెక్కలు ముక్కలు చేసుకొని (2)
రక్తము చెమటగా మార్చుకొని
నీ పైన ఆశలు పెట్టుకొని
నిన్ను చదివిస్తే – పట్టణం పంపిస్తే
ప్రేమకు లోబడి – బ్రతుకులో నీవు చెడి – (2)
||కన్న||

ప్రభు ప్రేమను వదులుకొని
ఈ లోక ఆశలు హత్తుకొని (2)
యేసయ్య క్షమను వలదని
దేవుని పిలుపును కాదని
నీవు జీవిస్తే – తనువు చాలిస్తే
నరకము చేరుకొని – అగ్నిలో కూరుకొని – (2)
కొన్న తండ్రి కలలకు దూరమై
కష్టాల కోడలికి చేరువై (2)
||ప్రేమా||



`
  const englishLyrics = `
Premaa Ane Maayalo Chikkukunna Sodari
Kanna Vaari Kalalaku Dooramai
Kashtaala Kadalilo Cheruvai (2)
||Premaa||

Thallidandrulu Kalalu Gani
Rekkalu Mukkalu Chesukoni (2)
Rakthamu Chematagaa Maarchukoni
Nee Paina Aashalu Pettukoni
Ninnu Chadivisthe – Pattanam Pampisthe
Premaku Lobadi – Brathukulo Neevu Chedi – (2)
||Kanna||

Prabhu Premanu Vadulukoni
Ee Loka Aashalu Hatthukoni (2)
Yesayya Kshamanu Valadani
Devuni Pilupunu Kaadani
Neevu Jeevisthe – Thanuvu Chaalisthe
Narakamu Cherukoni – Agnilo Koorukoni – (2)
Konna Thandri Kalalaku Dooramai
Kashtaala Kadaliki Cheruvai (2)
||Premaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Premaa Ane Maayalo."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Premaa Ane Maayalo."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
