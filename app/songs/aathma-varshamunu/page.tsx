import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Aathma Varshamunu."
}

export default function SongPage() {
  const teluguTitle = "ఆత్మ వర్షమును"
  const englishTitle = "Aathma Varshamunu."
  const teluguLyrics = `ఆత్మ వర్షమును కుమ్మరించయ్యా
ఆత్మ వర్షమును కుమ్మరించయ్యా (2)
నీ ఆత్మ చేత అభిషేకించి (2)
నీ కృప చేత బలపరచయ్యా (2)
నే ఉన్నది నీ కోసమే యేసయ్యా
నీ సింహాసనం చేరితినయ్యా
||ఆత్మ||

బలహీనతతో నన్ను బలపరచుము
ఒంటరైన వేళలో ధైర్యపరచుము (2)
కృంగిన వేళ నీ దరి చేర్చి (2)
నీ ఆత్మ శక్తితో బలపరచయ్యా (2)
||నే ఉన్నది||

ఆత్మీయుడవై నన్ను ఆదరించుము
అలసిన వేళ దర్శించుము (2)
అవమానములో నీ దరి చేర్చి (2)
నీ ఆత్మ శక్తితో స్థిరపరచయ్యా (2)
||నే ఉన్నది||


`
  const englishLyrics = `Aathma Varshamunu Kummarinchayyaa
Aathma Varshamunu Kummarinchayyaa (2)
Nee Aathma Chetha Abhishekinchi (2)
Nee Krupa Chetha Balaparachayyaa (2)
Ne Unnadi Nee Kosame Yesayyaa
Nee Simhaasanam Cherithinayyaa
||Aathma||

Balaheenathalo Nannu Balaparachumu
Ontaraina Velalo Dhairyaparachumu (2)
Krungina Vela Nee Dari Cherchi (2)
Nee Aathma Shakthitho Balaparachayyaa (2)
||Ne Unnadi||

Aathmeeyudavai Nannu Aadarinchumu
Alasina Vela Darshinchumu (2)
Avamaanamulo Nee Dari Cherchi (2)
Nee Aathma Shakthitho Sthiraparachayyaa (2)
||Ne Unnadi||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Aathma Varshamunu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Aathma Varshamunu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
