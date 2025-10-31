import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Chakkanaina Daari Neeve."
}

export default function SongPage() {
  const teluguTitle = "చక్కనైన దారి నీవే"
  const englishTitle = "Chakkanaina Daari Neeve."
  const teluguLyrics = `చక్కనైన దారి నీవే
చేరువైన తోడు నీవే (2)
యేసయ్యా నీవే చాలయ్యా
నా బ్రతుకునందు ఎన్నడూ వీడిపోకయ్యా (2)
చిన్న చిన్న బాధలకే భయపడిపోయానయ్యా
జయమే లేదనుకొని ఏడ్చినానయ్యా (2)
యేసయ్యా ఆశ్రయం నీవైనావయ్యా
యేసయ్యా భుజంపై చెయ్యేసావయ్యా
నీ ప్రేమనెవరు ఆపలేరయ్యా
ఎంత ఉపకార బుద్ధి నీదయ్యా (2)
||చక్కనైన||

అడిగినదానికన్నా అధికం చేసావయ్యా
నీ స్థానం ఎవ్వరికి చెందనీనయ్యా (2)
యేసయ్యా గుప్పిలి విప్పుచున్నావు
యేసయ్యా అందని వాడవు కావు
సమీపమైన బంధువువి నీవు
నీ ఆత్మతో దీవించుచున్నావు (2)
||చక్కనైన||


`
  const englishLyrics = `Chakkanaina Daari Neeve
Cheruvaina Thodu Neeve (2)
Yesayyaa Neeve Chaalayyaa
Naa Brathukunandu Ennadu Veedipokayyaa (2)
Chinna Chinna Baadhalake Bhayapadipoyaanayyaa
Jayame Ledanukoni Edchinaanayyaa (2)
Yesayyaa Aashrayam Neevainaavayyaa
Yesayyaa Bhujampai Cheyesaavayyaa
Nee Premanevaru Aapalerayyaa
Entha Upakaara Buddhi Needayyaa (2)
||Chakkanaina||

Adiginadaanikannaa Adhikam Chesaavayyaa
Nee Sthaanam Evvariki Chendhaneenayyaa (2)
Yesayyaa Guppili Vippuchunnaavu
Yesayyaa Andani Vaadavu Kaavu
Sameepamaina Bandhuvuvi Neevu
Nee Aathmatho Deevinchuchunnaavu (2)
||Chakkanaina||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Chakkanaina Daari Neeve."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Chakkanaina Daari Neeve."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
