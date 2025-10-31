import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Ne Yesuni Vembadinthunani."
}

export default function SongPage() {
  const teluguTitle = "నే యేసుని వెంబడింతునని"
  const englishTitle = "Ne Yesuni Vembadinthunani."
  const teluguLyrics = `నే యేసుని వెంబడింతునని
నేడేగా నిశ్చయించితిని
నే వెనుదిరుగన్ వెనుకాడన్
నేడేసుడు పిల్చిన సుదినం
||నే యేసుని||

నా ముందు శిలువ నా వెనుక లోకాశల్
నాదే దారి నా మనస్సులో
ప్రభు నా చుట్టు విరోధుల్
నావారెవరు నా యేసుని మించిన మిత్రుల్
నాకిలలో గానిపించరని
||నే యేసుని||

కరువులైనను కలతలైనను
కలసిరాని కలిమి లేములు
కలవరంబులు కలిగిననూ
కదలనింకా కష్టములైనా
వదలను నాదు నిశ్చయము
||నే యేసుని||

శ్రమయైననూ బాధలైననూ
హింసయైన వస్త్రహీనత
ఉపద్రవములు ఖడ్గములైన
నా యేసుని ప్రేమనుండి
నను యెడబాపెటి వారెవరు
||నే యేసుని||


`
  const englishLyrics = `Ne Yesuni Vembadinthunani
Nedegaa Nischayinchithini
Ne Venudhirugan Venukaadan
Nedesudu Pilchina Sudhinam
||Ne Yesuni||

Naa Mundhu Siluva Naa Venuka Lokaashal
Naadhe Dhaari Naa Manassulo
Prabhu Naa Chuttu Virodhul
Naa Vaarevaru Naa Yesuni Minchina Mithrul
Naakilalo Gaanipincharani
||Ne Yesuni||

Karuvulainanu Kalathalainanu
Kalasiraani Kalimi Lemulu
Kalavarambulu Kaliginanu
Kadalaninkaa Kashtamulainaa
Vadhalanu Naadhu Nischayamu
||Ne Yesuni||

Shramayainanu Baadhalainanu
Himsayaina Vasthraheenatha
Upadhravamulu Khadgamulaina
Naa Yesuni Prema Nundi
Nanu Yedabaapeti Vaarevaru
||Ne Yesuni||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Ne Yesuni Vembadinthunani."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Ne Yesuni Vembadinthunani."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
