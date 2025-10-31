import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Neevu Leka Kshanamainaa."
}

export default function SongPage() {
  const teluguTitle = "నీవు లేక క్షణమైనా"
  const englishTitle = "Neevu Leka Kshanamainaa."
  const teluguLyrics = `
నీవు లేక క్షణమైనా జీవించలేనయ్యా (2)
నా ఆశ నీవే కదా
ఓ.. నా అండ నీవే కదా (2)
యేసయ్యా.. యేసయ్యా.. యేసయ్యా (2)
నాకై జన్మించితివే – సిలువలో మరణించితివే
నీ ఋణము తీర్చేదెలా
నిను తృప్తి పరచేదెలా (2)
నా మనస్సు నీకిచ్చా – నా ప్రాణమర్పించా (2)
విలువైనదేది నీకన్నా
||యేసయ్యా||

నీ చేతితో చెక్కావే – నీ రూపులో చేసావే
నిను పోలి జీవించగా
నీ ఆత్మ నాకివ్వుమా (2)
నా జీవితము నీకై – నా జన్మ తరియింప (2)
పరిశుద్ధాత్మను ప్రోక్షించు
||యేసయ్యా||



`
  const englishLyrics = `
Neevu Leka Kshanamainaa Jeevinchalenayyaa (2)
Naa Aasha Neeve Kadaa
O.. Naa Anda Neeve Kadaa (2)
Yesayyaa.. Yesayyaa.. Yesayyaa (2)
Naakai Janminchithive – Siluvalo Maraninchithive
Nee Runamu Theerchedelaa
Ninu Thrupthi Parachedelaa (2)
Naa Manassu Neekichchaa – Naa Praanamarpinchaa (2)
Viluvainadedi Neekannaa
||Yesayyaa||

Nee Chethitho Chekkaave – Nee Roopulo Chesaave
Ninu Poli Jeevinchagaa
Nee Aathma Naakivvumaa (2)
Naa Jeevithamu Neekai – Naa Janma Thariyimpa (2)
Parishuddhaathmanu Prokshinchu
||Yesayyaa||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Neevu Leka Kshanamainaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Neevu Leka Kshanamainaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
