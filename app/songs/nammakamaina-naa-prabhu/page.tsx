import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Nammakamaina Naa Prabhu."
}

export default function SongPage() {
  const teluguTitle = "నమ్మకమైన నా ప్రభు"
  const englishTitle = "Nammakamaina Naa Prabhu."
  const teluguLyrics = `నమ్మకమైన నా ప్రభు
నిన్ను నే స్తుతింతును – నిన్ను నే స్తుతింతును
|| నమ్మకమైన ||

కరుణతోడ పిల్చియు – స్థిరపరచి కాపాడిన
స్థిరపరచి కాపాడిన
స్థిరపరచిన నా ప్రభున్
పొగడి నే స్తుతింతును (2)
|| నమ్మకమైన ||

ఎన్నో సార్లు నీ కృపన్ – విడచియుంటినో ప్రభు
విడచియుంటినో ప్రభు
మన్ననతోడ నీ దరిన్
చేర్చి నన్ క్షమించితివి (2)
|| నమ్మకమైన ||

కృంగియుండు వేళలో – పైకి లేవనెత్తితివి
పైకి లేవనెత్తితివి
భంగ పర్చు సైతానున్
గెల్చి విజయమిచ్చితివి (2)
|| నమ్మకమైన ||

నా కాశ్రయశైలమై – కోటగా నీవుంటివి
కోటగా నీవుంటివి
ప్రాకారంపు ఇంటివై
నన్ను దాచియుంటివి (2)
|| నమ్మకమైన ||

సత్య సాక్షివై యుండి – నమ్మదగినవాడవై
నమ్మదగినవాడవై
నిత్యుడౌ మా దేవుడా
ఆమేనంచు పాడెద (2)
|| నమ్మకమైన ||


`
  const englishLyrics = `Nammakamaina Naa Prabhu
Ninnu Ne Sthuthinthunu – Ninnu Ne Sthuthinthunu
||Nammakamaina||

Karuna Thoda Pilchiyu – Sthiraparachi Kaapaadina
Sthiraparachi Kaapaadina
Sthiraparachina Naa Prabhun
Pogadi Ne Sthuthinthunu (2)
||Nammakamaina||

Enno Saarlu Nee Krupan – Vidachiyuntino Prabhu
Vidachiyuntino Prabhu
Mannana Thoda Nee Darin
Cherchi Nan Kshaminchithivi (2)
||Nammakamaina||

Krungiyundu Velalo – Paiki Levaneththithivi
Paiki Levaneththithivi
Bhanga Parchu Saithaanun
Gelchi Vijayamichchithivi (2)
||Nammakamaina||

Naa Kaashraya Shailamai – Kotagaa Neevuntivi
Kotagaa Neevuntivi
Praakaarampu Intivai
Nannu Daachiyuntivi (2)
||Nammakamaina||

Sathya Saakshivai Yundi – Nammadagina Vaadavai
Nammadagina Vaadavai
Nithyudou Maa Devudaa
Aamenanchu Paadeda (2)
||Nammakamaina||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Nammakamaina Naa Prabhu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Nammakamaina Naa Prabhu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
