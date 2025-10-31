import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Sthuthiyinchedaa Nee Naamam."
}

export default function SongPage() {
  const teluguTitle = "స్తుతియించెదా నీ నామం"
  const englishTitle = "Sthuthiyinchedaa Nee Naamam."
  const teluguLyrics = `స్తుతియించెదా నీ నామం – దేవా అనుదినం
స్తుతియించెదా నీ నామం – దేవా అనుక్షణం
దయతో కాపాడినావు
కృపనే చూపించినావు (2)
నిను నే మరువనేసు – నిను నే విడువనేసు
||స్తుతియించెదా||

పాపినై యుండగ నేను
రక్షించి దరి చేర్చినావు (2)
నిను నే మరువనేసు – నిను నే విడువనేసు
||స్తుతియించెదా||

సిలువే నాకు శరణం
నీవే నాకు మార్గం (2)
నిను నే మరువనేసు – నిను నే విడువనేసు
||స్తుతియించెదా||



`
  const englishLyrics = `Sthuthiyinchedaa Nee Naamam – Devaa Anudinam
Sthuthiyinchedaa Nee Naamam – Devaa Anukshanam
Dayatho Kaapaadinaavu
Krupane Choopinchinaavu (2)
Ninu Ne Maruvanesu – Ninu Ne Viduvanesu
||Sthuthiyinchedaa||

Paapinai Yundaga Nenu
Rakshinchi Dari Cherchinaavu (2)
Ninu Ne Maruvanesu – Ninu Ne Viduvanesu
||Sthuthiyinchedaa||

Siluve Naaku Sharanam
Neeve Naaku Maargam (2)
Ninu Ne Maruvanesu – Ninu Ne Viduvanesu
||Sthuthiyinchedaa||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Sthuthiyinchedaa Nee Naamam."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Sthuthiyinchedaa Nee Naamam."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
