import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Ihaloka Paapi Koraku."
}

export default function SongPage() {
  const teluguTitle = "ఇహలోక పాపి కొరకు"
  const englishTitle = "Ihaloka Paapi Koraku."
  const teluguLyrics = `ఇహలోక పాపి కొరకు
ఎనలేని ప్రేమను చూపి
గెలిచావుగా నా ప్రేమను
నా ప్రేమ నీవే యేసు
నీ కృప నాకు చాలు
నేనెలా నిను మరతును
||ఇహలోక ||

నీ శక్తియే అద్భుతం
నీ సృష్టియే అద్భుతం (2)
యేసయ్యా యేసయ్యా
యేసయ్యా యేసయ్యా (2)
||ఇహలోక ||


`
  const englishLyrics = `Ihaloka Paapi Koraku
Enaleni Premanu Choopi
Gelichaavugaa Naa Premanu
Naa Prema Neeve Yesu
Nee Krupa Naaku Chaalu
Nenelaa Ninu Marathunu
||Ihaloka||

Nee Shakthiye Adbhutham
Nee Srushtiye Adbhutham (2)
Yesayyaa Yesayyaa
Yesayyaa Yesayyaa (2)
||Ihaloka||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Ihaloka Paapi Koraku."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Ihaloka Paapi Koraku."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
