import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Jaaligala Daivamaa Yesayyaa."
}

export default function SongPage() {
  const teluguTitle = "జాలిగల దైవమా యేసయ్యా"
  const englishTitle = "Jaaligala Daivamaa Yesayyaa."
  const teluguLyrics = `జాలిగల దైవమా యేసయ్యా
మనసారా స్తుతింతున్‌ స్తోత్రింతును
నీవు దేవుడు సర్వశక్తుడు (2)
నీ జాలికి హద్దులే లేవు
నీ ప్రేమకు కొలతలే లేవు (2)
అవి ప్రతిదినము క్రొత్తగా నుండున్‌ (2)
||జాలిగల||

నిజముగ మా యొక్క పాపములన్‌ మోసికొని
దుఃఖములను భరించితివే (2)
అయ్యా – దుఃఖములను భరించితివే
||నీవు||

మా కొరకు సమాధానమిచ్చుటకై దండనంత
నీపైన పడెనే ప్రభూ (2)
అయ్యా – నీపైన పడెనే ప్రభూ
||నీవు||

మాదు అతిక్రమములచే గాయపడి నలిగితివే
గాయములచే స్వస్థమైతిమి (2)
నీదు – గాయములచే స్వస్థమైతిమి
||నీవు||


`
  const englishLyrics = `Jaaligala Daivamaa Yesayyaa
Manasaaraa Sthuthinthun Sthothrinthunu (2)
Neevu Devudu Sarvashakthudu (2)
Nee Jaaliki Haddule Levu
Nee Premaku Kolathale Levu (2)
Avi Prathidinamu Krotthagaa Nundun (2)
||Jaaligala||

Nijamuga Maa Yokka Paapamulan Mosikoni
Dukhamulanu Bharinchithive (2)
Ayyaa – Dukhamulanu Bharinchithive
||Neevu||

Maa Koraku Samaadhaanamichchutakai Dandanantha
Neepaina Padene Prabhu (2)
Ayyaa – Neepaina Padene Prabhu
||Neevu||

Maadu Athikramamulache Gaayapadi Naligithive
Gaayamulache Swasthamaithimi (2)
Needu – Gaayamulache Swasthamaithimi
||Neevu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Jaaligala Daivamaa Yesayyaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Jaaligala Daivamaa Yesayyaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
