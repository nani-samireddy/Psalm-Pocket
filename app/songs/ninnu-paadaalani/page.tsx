import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Ninnu Paadaalani."
}

export default function SongPage() {
  const teluguTitle = "నిను పాడాలని"
  const englishTitle = "Ninnu Paadaalani."
  const teluguLyrics = `నిను పాడాలని కీర్తించాలని
ఆశ.. యేసు నా ఆశ
ఆశ.. యేసు నా ఆశ (2)
ఆరాధింతును ఆనందింతును (2)
నీలో.. యేసు నీలో (2)
||నిను||

నిరాశపడిన వేళలో
నా ఆశ నీవైతివే
నా ఆశ నీవైతివే (2)
నా సంతోషమా నా ఆనందమా (2)
నా ఆధారమా నీవే (2)
||నిను||

నిత్యుడవు నీవే సృష్టికర్త నీవే
నను చేసినది నీవే
నను చేసినది నీవే (2)
స్తుతియింతును ఘనపరతును (2)
నా దైవం నీవే అని (2)
||నిను||


`
  const englishLyrics = `Ninu Paadaalani Keerthinchaalani
Aasha.. Yesu Naa Aasha
Aasha.. Yesu Naa Aasha (2)
Aaraadhinthunu Aanandinthunu (2)
Neelo.. Yesu Neelo (2)
||Ninu||

Niraashapadina Velalo
Naa Aasha Neevaithive
Naa Aasha Neevaithive (2)
Naa Santhoshamaa Naa Aanandamaa (2)
Naa Aadhaaramaa Neeve (2)
||Ninu||

Nithyudavu Neeve Srushtikartha Neeve
Nanu Chesinadi Neeve
Nanu Chesinadi Neeve (2)
Sthuthiyinthunu Ghanaparathunu (2)
Naa Daivam Neeve Ani (2)
||Ninu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Ninnu Paadaalani."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Ninnu Paadaalani."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
