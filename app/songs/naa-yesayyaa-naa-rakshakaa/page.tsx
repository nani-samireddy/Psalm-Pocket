import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Naa Yesayyaa Naa Rakshakaa."
}

export default function SongPage() {
  const teluguTitle = "నా యేసయ్యా నా రక్షకా"
  const englishTitle = "Naa Yesayyaa Naa Rakshakaa."
  const teluguLyrics = `నా యేసయ్యా నా రక్షకా
నా నమ్మదగిన దేవా కీర్తింతును (2)
ప్రేమింతును నీ సన్నిధానమును
కీర్తింతును యేసయ్యా (2)
నా విమోచకుడా నా పోషకుడా
నా నమ్మదగిన దేవా కీర్తింతును (2)
||ప్రేమింతును||

నా స్నేహితుడా నా సహాయకుడా
నా నమ్మదగిన దేవా కీర్తింతును (2)
||ప్రేమింతును||


`
  const englishLyrics = `Naa Yesayyaa Naa Rakshakaa
Naa Nammadagina Deva Keerthinthunu (2)
Preminthunu Nee Sannidhaanamunu
Keerthinthunu Yesayyaa (2)

Naa Vimochakuda Naa Poshakuda
Naa Nammadagina Deva Keerthinthunu (2)
||Preminthunu||


Naa Snehithuda Naa Sahaayakuda
Naa Nammadagina Deva Keerthinthunu (2)
||Preminthunu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Naa Yesayyaa Naa Rakshakaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Naa Yesayyaa Naa Rakshakaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
