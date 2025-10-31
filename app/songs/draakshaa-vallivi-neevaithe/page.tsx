import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Draakshaa Vallivi Neevaithe."
}

export default function SongPage() {
  const teluguTitle = "ద్రాక్షావల్లివి నీవైతే"
  const englishTitle = "Draakshaa Vallivi Neevaithe."
  const teluguLyrics = `ద్రాక్షావల్లివి నీవైతే
తీగెగ నేను ఎదిగితిని (2)
తండ్రి తోటలో నే నాటబడితి
ఎంత ధన్యత ఈ మహిలో – (2)
||ద్రాక్షా||

చల్ల గాలులు వీచగా
కాంతి కిరణాలు ప్రసరించగా (2)
నీతి సూర్యుని నిజ కాంతిలోన
తేజరిల్లెడి బ్రతుకు తోడ
రక్షణ తోటలో విరివిగ పెరిగి
నీటి యోరన నిలిచితిని – (2)
||ద్రాక్షా||

కొమ్మ కొమ్మను చూడగా
తీగలెన్నో అగుపించెనే (2)
ఆకు మాటున తీగె గావున
మొలవనున్నవి ఫలములెన్నో
నిలిచె అందులో ఫలితము కొరకై
కలిగె స్నేహము యేసునితో – (2)
||ద్రాక్షా||


`
  const englishLyrics = `Draakshaa Vallivi Neevaithe
Theegegaa Nenu Edigithini (2)
Thandri Thotalo Ne Naatabadithi
Entha Dhanyatha Ee Mahilo – (2)
||Draakshaa||

Challa Gaalulu Veechagaa
Kaanthi Kiranaalu Prasarinchagaa (2)
Neethi Sooryuni Nija Kaanthilona
Thejarilledi Brathuku Thoda
Rakshana Thotalo Viriviga Perigi
Neeti Yorana Nilichithini – (2)
||Draakshaa||

Komma Kommanu Choodagaa
Theegalenno Agupinchene (2)
Aaku Maatuna Theege Gaapuna
Molavanunnavi Phalamulenno
Niliche Andulo Phalithamu Korakai
Kalige Snehamu Yesunitho – (2)
||Draakshaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Draakshaa Vallivi Neevaithe."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Draakshaa Vallivi Neevaithe."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
