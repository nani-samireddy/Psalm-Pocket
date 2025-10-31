import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Suvaarthanu Prakatimpavaa."
}

export default function SongPage() {
  const teluguTitle = "సువార్తను ప్రకటింపవా"
  const englishTitle = "Suvaarthanu Prakatimpavaa."
  const teluguLyrics = `సువార్తను ప్రకటింపవా
సునాదము వినిపింపవా
సిలువను ధరియించవా
దాని విలువను వివరింపవా
లెమ్ము సోదరా
లేచి రమ్ము సోదరీ (2)
||సువార్తను||

సుఖము సౌఖ్యము కోరి నీవు
సువార్త భారం మరచినావు (2)
సోమరివై నీవుండి
స్వామికి ద్రోహం చేయుదువా (2)
||లెమ్ము||

నీలోని ఆత్మను ఆరనీకు
ఎదలో పాపము దాచుకోకు (2)
నిను నమ్మిన యేసయ్యకు
నమ్మక ద్రోహం చేయుదువా (2)
||లెమ్ము||


`
  const englishLyrics = `Suvaartanu Prakatimpavaa
Sunaadamu Vinipimpavaa
Siluvanu Dhariyinchavaa
Daani Viluvanu Vivarimpavaa
Lemmu Sodaraa
Lechi Rammu Sodaree (2)
||Suvaartanu||

Sukhamu Soukhyamu Kori Neevu
Suvaartha Bhaaram Marachinaavu (2)
Somarivai Neevundi
Swaamiki Droham Cheyuduvaa (2)
||Lemmu||

Neeloni Aathmanu Aaraneeku
Edalo Paapamu Daachukoku (2)
Ninu Nammina Yesayyaku
Nammaka Droham Cheyuduvaa (2)
||Lemmu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Suvaarthanu Prakatimpavaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Suvaarthanu Prakatimpavaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
