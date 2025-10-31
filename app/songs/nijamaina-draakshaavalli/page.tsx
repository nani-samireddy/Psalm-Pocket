import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Nijamaina Draakshaavalli."
}

export default function SongPage() {
  const teluguTitle = "నిజమైన ద్రాక్షావల్లి"
  const englishTitle = "Nijamaina Draakshaavalli."
  const teluguLyrics = `నిజమైన ద్రాక్షావల్లి నీవే
నిత్యమైన సంతోషము నీలోనే (2)
శాశ్వతమైనది ఎంతో మధురమైనది
నాపైన నీకున్న ప్రేమ
ఎనలేని నీ ప్రేమ – (2)
||నిజమైన||

అతి కాంక్షనీయుడా దివ్యమైన నీ రూపులో
జీవించున్నాను నీ ప్రేమకు నే పత్రికగా (2)
శిధిలమై యుండగా నన్ను నీదు రక్తముతో కడిగి
నీ పోలికగా మార్చినావే నా యేసయ్యా (2)
||నిజమైన||

నా ప్రాణ ప్రియుడా శ్రేష్టమైన ఫలములతో
అర్పించుచున్నాను సర్వము నీకే అర్పణగా (2)
వాడిపోనివ్వక నాకు ఆశ్రయమైతివి నీవు
జీవపు ఊటవై బలపరచితివి నా యేసయ్యా (2)
||నిజమైన||

షాలేము రాజా రమ్యమైన సీయోనుకే
నను నడిపించుము నీ చిత్తమైన మార్గములో (2)
అలసి పోనివ్వక నన్ను నీదు ఆత్మతో నింపి
ఆదరణ కర్తవై నను చేర్చుము నీ రాజ్యములో (2)
||నిజమైన||


`
  const englishLyrics = `Nijamaina Draakshaavalli Neevee
Nithyamaina Santhoshamu Neelone (2)
Shaashwathamainadhi Entho Madhuramainadhi
Naapaina Neekunna Prema
Enaleni Nee Prema – (2)
||Nijamaina||

Athi Kaankshaneeyudaa Divyamaina Nee Roopulo
Jeevinchuchunnaanu Nee Premaku Ne Pathrikagaa (2)
Shithilamaiyundagaa Nannu Needhu Rakthamutho Kadigi
Nee Polikagaa Maarchinaave Naa Yesayyaa (2)
||Nijamaina||

Naa Praanapriyudaa Sreshtamaina Phalamulatho
Arpinchuchunnaanu Sarvamu Neeke Arpanagaa (2)
Vaadiponivvaka Naaku Aashrayamaithivi Neevu
Jeevapu Ootavai Balaparachithivi Naa Yesayyaa (2)
||Nijamaina||

Shaalemu Raajaa Ramyamaina Seeyonuke
Nanu Nadipinchumu Nee Chitthamaina Maargamulo (2)
Alasi Ponivvaka Nannu Needhu Aathmatho Nimpi
Aadharanakarthavai Nanu Cherchumu Nee Raajyamulo (2)
||Nijamaina||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Nijamaina Draakshaavalli."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Nijamaina Draakshaavalli."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
