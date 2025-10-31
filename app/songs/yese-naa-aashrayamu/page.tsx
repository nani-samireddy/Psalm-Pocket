import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Yese Naa Aashrayamu."
}

export default function SongPage() {
  const teluguTitle = "యేసే నా ఆశ్రయము"
  const englishTitle = "Yese Naa Aashrayamu."
  const teluguLyrics = `యేసే నా ఆశ్రయము
యేసే నా ఆధారము
నా కోట నీవే… నా దుర్గము నీవే
నా కాపరి నీవే (2)
శ్రమలోయలు ఎన్నో ఎదురు వచ్చినా
కష్టాల ఊభిలో కూరుకున్ననూ (2)
నన్ను లేవనెత్తును నన్ను బలపరచును
నాకు శక్తినిచ్చి నడిపించును (2)
||యేసే నా||

జీవ నావలో తుఫాను చెలరేగినా
ఆత్మీయ జీవితంలో అలలు ఎగసినా (2)
నాకు తోడైయుండును నన్ను దరి చేర్చును
చుక్కాని అయి దారిచుపును (2)
||యేసే నా||

దినమంతయు చీకటి అలుముకున్ననూ
బ్రతుకే భారమైన సంద్రమైననూ (2)
నాకు వెలుగిచ్చిను నన్ను వెలుగించును
నా నావలో నాతో నుండును (2)
||యేసే నా||


`
  const englishLyrics = `Yese Naa Aashrayamu
Yese Naa Aadhaaramu
Naa Kota Neeve… Naa Durgamu Neeve
Naa Kaapari Neeve (2)
Shrama Loyalu Enno Eduru Vachchinaa
Kashtaala Oobhilo Kuurukunnanuu (2)
Nannu Levaneththunu Nannu Balaparachunu
Naaku Shakthinichchi Nadipinchunu (2)
||Yese Naa||

Jeeva Naavalo Thuphaanu Chelareginaa
Aathmeeya Jeevithamlo Alalu Egasinaa (2)
Naaku Thodaiyundunu Nannu Daricherchunu
Chukkani Ayi Daari Choopunu (2)
||Yese Naa||

Dinamanthayu Cheekati Alumukunnanuu
Brathuke Bhaaramaina Sandramainanuu (2)
Naaku Velugichchunu Nannu Veluginchunu
Naa Naavalo Naatho Nundunu (2)
||Yese Naa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Yese Naa Aashrayamu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Yese Naa Aashrayamu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
