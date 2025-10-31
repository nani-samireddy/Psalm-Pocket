import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Naa Praanapriyudaa Naa Yesuraajaa."
}

export default function SongPage() {
  const teluguTitle = "నా ప్రాణప్రియుడా నా యేసురాజా"
  const englishTitle = "Naa Praanapriyudaa Naa Yesuraajaa."
  const teluguLyrics = `నా ప్రాణప్రియుడా నా యేసురాజా
నా యేలినవాడా నా స్నేహితుడా (2)
నిన్ను చేరాలని నీతో ఉండాలని (2)
నిన్ను వలచానయ్యా – నీవు నా సొంతం (2)
||నా ప్రాణ||

నీ స్వరము నే వింటిని – ప్రాణం సొమ్మసిల్లెనేసయ్యా
నీ ముఖము నే చూచితిని – మనసానందమాయేనా (2)
నీ ప్రేమను రుచి చూచితి
నీ వశమైతిని యేసయ్యా (2)
||నా ప్రాణ||

నీ చేయి నే పట్టుకొని – నీతో నడవాలనుంది యేసయ్యా
నీ భుజమును నేనానుకొని – నీతో బ్రతకాలనుంది యేసయ్యా (2)
నిన్ను హత్తుకొని
నీ ఒడిలోన నిదురించాలని ఉందయ్యా (2)
||నా ప్రాణ||


`
  const englishLyrics = `Naa Praanapriyudaa Naa Yesuraajaa
Naa Yelinavaadaa Naa Snehithudaa (2)
Ninnu Cheraalani Neetho Undaalni (2)
Ninnu Valachaanayyaa – Neevu Naa Sontham (2)
||Naa Praana||

Nee Swaramu Ne Vintini – Praanam Sommasillenesayyaa
Nee Mukhamu Ne Choochithini – Manasaanandamaayenaa (2)
Nee Premanu Ruchi Choochithi
Nee Vashamaithine Yesayyaa (2)
||Naa Praana||

Nee Cheyi Ne Pattukoni – Neetho Nadavaalanundi Yesayyaa
Nee Bhujamunu Nenaanukoni – Neetho Brathakaalanundi Yesayyaa (2)
Ninnu Haththukoni
Nee Odilona Nidurinchaalani Undayyaa (2)
||Naa Praana||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Naa Praanapriyudaa Naa Yesuraajaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Naa Praanapriyudaa Naa Yesuraajaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
