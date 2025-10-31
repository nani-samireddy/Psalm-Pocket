import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Prabhuvaa Prabhuvaa."
}

export default function SongPage() {
  const teluguTitle = "ప్రభువా ప్రభువా"
  const englishTitle = "Prabhuvaa Prabhuvaa."
  const teluguLyrics = `ప్రభువా ప్రభువా
కడలిని మా గాథ వినవా
ప్రభువా ప్రభువా
ఇకనైనా మా జాలి గనవా
ఎన్నాళ్ళు ఎన్నాళ్ళు
ఎన్నాళ్ళు ఇంకా ఈ శోధనల్
||ప్రభువా||

ఎదలో చెలరేగే సుడిగాలుల్లో
ఎగసే ఆశ నిరాశ కెరటాలు
నావకు చుక్కానివై
నాలో ధైర్యం కలిగించవా
సహనము శాంతము కరువు అయిన బ్రతుకులో
మరియ తనయా మరి ఇంకా ఎన్నాళ్లీ శోధనల్
||ప్రభువా||

దేవా నీ దయలో ధన్యుడనవ తగనా
నాలో విశ్వాసం ఇంకా చాలాదనా
మందలో నీ అండలో
నేను ఉన్నా గొర్రెపిల్లనై
దీనులు అనాథలు అభాగ్యులైన ఎందరినో
నడిపించు ఓ తండ్రి నాకింక ఎన్నాళ్లీ శోధనల్
||ప్రభువా||


`
  const englishLyrics = `Prabhuvaa Prabhuvaa
Kadaleni Maa Gaatha Vinavaa
Prabhuvaa Prabhuvaa
Ikanaina Maa Jaali Ganavaa
Ennaallu Ennaallu
Ennaallu Inkaa Ee Shodhanal
||Prabhuvaa||

Edalo Chelarege Sudigaalullo
Egase Aasha Niraasha Kerataalu
Naavaku Chukkaanivai
Naalo Dhairyam Kaliginchavaa
Sahanamu Shaanthamu Karuvu Aina Brathukulo
Mariya Thanayaa Mari Inka Ennaallee Shodhanal
||Prabhuvaa||

Devaa Nee Dayalo Dhanyudanava Thaganaa
Naalo Vishwaasam Inkaa Chaaladanaa
Mandhalo Nee Andalo
Nenu Unnaa Gorrepillanai
Deenulu Anaathalu Abhaagyulaina Endarino
Nadipinchu O Thandri Naakinka Ennaallee Shodhanal
||Prabhuvaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Prabhuvaa Prabhuvaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Prabhuvaa Prabhuvaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
