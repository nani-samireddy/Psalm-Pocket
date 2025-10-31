import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Neevu Chesina Mellaku."
}

export default function SongPage() {
  const teluguTitle = "నీవు చేసిన మేళ్లకు"
  const englishTitle = "Neevu Chesina Mellaku."
  const teluguLyrics = `నీవు చేసిన మేళ్లకు
నీవు చూపిన కృపలకు (2)
వందనం యేసయ్యా (4)
ఏపాటివాడనని నేను
నన్నెంతగానో ప్రేమించావు
అంచెలంచెలుగా హెచ్చించి
నన్నెంతగానో దీవించావు (2)
||వందనం||

బలహీనుడనైన నన్ను
నీవెంతగానో బలపరచావు
క్రీస్తేసు మహిమైశ్వర్యములో
ప్రతి అవసరమును తీర్చావు (2)
||వందనం||


`
  const englishLyrics = `Neevu Chesina Mellaku
Neevu Choopina Krupalaku (2)
Vandanam Yesayyaa (4)
Aepaativaadanani Nenu
Nannenthagaano Preminchaavu
Anchelanchelugaa Hechchinchi
Nannenthagaano Deevinchaavu (2)
||Vandanam||

Balaheenudanaina Nannu
Neeventhagaano Balaparachaavu
Kreesthesu Mahimaishwaryamulo
Prathi Avasaramunu Theerchaavu (2)
||Vandanam||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Neevu Chesina Mellaku."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Neevu Chesina Mellaku."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
