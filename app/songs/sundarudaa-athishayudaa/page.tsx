import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Sundarudaa Athishayudaa."
}

export default function SongPage() {
  const teluguTitle = "సుందరుడా అతిశయుడా"
  const englishTitle = "Sundarudaa Athishayudaa."
  const teluguLyrics = `సుందరుడా… అతిశయుడా…
మహోన్నతుడా… నా ప్రియుడా (4)
పదివేలలో నీవు అతిసుందరుడవు
నా ప్రాణప్రియుడవు నీవే
షారోను పుష్పమా… లోయలోని పద్మమా…
నిను నేను కనుగొంటినే (2)
||సుందరుడా||

నిను చూడాలని
నీ ప్రేమలో ఉండాలని
నేనాశించుచున్నాను (4)
||సుందరుడా||

యేసయ్యా నా యేసయ్యా
నీ వంటి వారెవ్వరు
యేసయ్యా నా యేసయ్యా
నీలాగ లేరెవ్వరు (2)
||సుందరుడా||


`
  const englishLyrics = `Sundarudaa… Athishayudaa…
Mahonnathudaa… Naa Priyudaa (4)
Padivelalo Neevu Athusundarudavu
Naa Praanapriyudavu Neeve
Shaaronu Pushpamaa… Loyaloni Padmamaa…
Ninu Nenu Kanugontine (2)
||Sundarudaa||

Ninu Choodaalani
Nee Premalo Undaalani
Nenaashinchuchunnaanu (4)
||Sundarudaa||

Yesayyaa Naa Yesayyaa
Neevanti Vaarevvaru
Yesayyaa Naa Yesayyaa
Neelaaga Lerevvaru (2)
||Sundarudaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Sundarudaa Athishayudaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Sundarudaa Athishayudaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
