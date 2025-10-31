import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Naa Devaa Neeke Vandanam."
}

export default function SongPage() {
  const teluguTitle = "నా దేవా నీకే వందనం"
  const englishTitle = "Naa Devaa Neeke Vandanam."
  const teluguLyrics = `నా దేవా నీకే వందనం
నా ప్రభువా స్తుతులూ నీకేనయా (2)
సకలాశీర్వాదముకు కారణభూతుడవు
ఆది సంభూతుడవూ (2)
హల్లెలూయా హల్లెలూయా
హల్లెలూయా హల్లెలూయా (2)
కౌగిటిలో నన్ దాచును
కను రెప్పవలె కాచును (2)
||హల్లెలూయా||

చింతలన్ని బాపును
బాధలన్ని తీర్చును (2)
||హల్లెలూయా||


`
  const englishLyrics = `Naa Devaa Neeke Vandanam
Naa Prabhuvaa Sthuthulu Neekenayaa (2)
Sakalaasheervadamuku Kaaranabhoothudavu
Aadi Sambhoothudavu (2)
Hallelooyaa Hallelooyaa
Hallelooyaa Hallelooyaa (2)
Kougitilo Nan Daachunu
Kanu Reppa Vale Kaachunu (2)
||Hallelooyaa||

Chinthalanni Baapunu
Baadhalanni Theerchunu (2)
||Hallelooyaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Naa Devaa Neeke Vandanam."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Naa Devaa Neeke Vandanam."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
