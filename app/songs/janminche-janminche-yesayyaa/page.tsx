import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Janminche Janminche Yesayyaa."
}

export default function SongPage() {
  const teluguTitle = "జన్మించె జన్మించె యేసయ్యా"
  const englishTitle = "Janminche Janminche Yesayyaa."
  const teluguLyrics = `జన్మించె.. జన్మించె..
యేసయ్యా పశువుల పాకలోనా.. ఓ.. ఓ ..
హల్లెలూయ.. హల్లెలూయ..
హల్లెలూయ.. క్రిస్మస్ ఓ.. ఓ..
రాత్రివేళ గొల్లలు గొర్రెలు కాయుచుండగా
దేవదూత వచ్చి శుభవార్తను తెల్పెను (2)
సంతోషించి ఆనందించి
యేసును చూచి పరవశించి (2)
లోకమంతా శుభవార్తను ప్రకటించిరి
హల్లెలూయ.. హల్లెలూయ..
హల్లెలూయ.. క్రిస్మస్ ఓ.. ఓ..
ఆకాశములో ఒక తార జ్ఞానుల కొరకు వెలసెను
యేసు పుట్టిన స్థలమునకు నడిపించెను (2)
బంగారు సాంబ్రాణి బోళం
బాల యేసునికి అర్పించి (2)
మనసార పూజించి కొనియాడిరి
హల్లెలూయ.. హల్లెలూయ..
హల్లెలూయ.. క్రిస్మస్ ఓ.. ఓ..
సర్వోన్నత స్థలములలో దేవునికి మహిమయు
తన కిష్టులకు సమాధానము కల్గును గాక (2)
పశువుల పాకలో జన్మించిన యేసయ్యా
మన హృదయంలో జన్మించుటే క్రిస్మస్ పండుగా (2)
హల్లెలూయ.. హల్లెలూయ..
హల్లెలూయ.. క్రిస్మస్ ఓ.. ఓ..

`
  const englishLyrics = `Janminche.. Janminche..
Yesayyaa Pashuvula Paakalonaa.. O.. O..
Hallelooya.. Hallelooya..
Hallelooya.. Christmas O.. O..
Raathrivela Gollalu Gorrelu Kaayuchundagaa
Devadootha Vachchi Shubhvaartanu Thelpenu (2)
Santhoshinchi Aanandinchi
Yesunu Choochi Paravasinchi (2)
Lokamanthaa Shubhvaarthanu Prakatinchiri
Hallelooya.. Hallelooya..
Hallelooya.. Christmas O.. O..
Aakaashamulo Oka Thaara Jnaanula Koraku Velasenu
Yesu Puttina Sthalamunaku Nadipinchenu (2)
Bangaaru Saambraani Bolam
Baala Yesuniki Arpinchi (2)
Manasaara Poojinchi Koniyaadiri
Hallelooya.. Hallelooya..
Hallelooya.. Christmas O.. O..
Sarvonnatha Sthalamulalo Devuniki Mahimayu
Thana Kishtulaku Samaadhaanamu Kalgunu Gaaka (2)
Pashuvula Paakalo Janminchina Yesayyaa
Mana Hrudayamlo Janminchute Christmas Pandugaa (2)
Hallelooya.. Hallelooya..
Hallelooya.. Christmas O.. O..

`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Janminche Janminche Yesayyaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Janminche Janminche Yesayyaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
