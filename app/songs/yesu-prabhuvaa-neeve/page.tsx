import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Yesu Prabhuvaa Neeve."
}

export default function SongPage() {
  const teluguTitle = "యేసు ప్రభువా నీవే"
  const englishTitle = "Yesu Prabhuvaa Neeve."
  const teluguLyrics = `యేసు ప్రభువా నీవే
మహిమా నిరీక్షణా (2)
హల్లెలూయా హల్లెలూయా
మహిమా నిరీక్షణా నీవే (2)
||యేసు||

గొప్ప రక్షణ సిలువ శక్తితో నాకొసగితివి (2)
మహిమా నిరీక్షణా నీవే
నిశ్చయముగా నిన్ను చూతును (2)
యేసు ప్రభో జయహో (4)
||యేసు||

నిత్య రక్షణ నీ రక్తముచే నాకిచ్చితివి (2)
ఎనలేని ధనము నీవేగా
నిశ్చయముగా నే పొందుదును (2)
యేసు ప్రభో జయహో (4)
||యేసు||

ప్రభువా మహిమతో మరలా వత్తు నన్ను కొనిపోవ (2)
పరలోకమే నా దేశము
మహిమలోనచ్చట నుందును (2)
యేసు నీతో సదా
యేసు ప్రభో జయహో (2)
||యేసు||


`
  const englishLyrics = `Yesu Prabhuvaa Neeve
Mahimaa Nireekshanaa (2)
Hallelooyaa Hallelooyaa
Mahimaa Nireekshanaa Neeve (2)
||Yesu||

Goppa Rakshana Siluva Shakthitho Naakosagithivi (2)
Mahimaa Nireekshanaa Neeve
Nischayamugaa Ninnu Choothunu (2)
Yesu Prabho Jayaho (4)
||Yesu||

Nithya Rakshana Nee Rakthamuche Naakichchithivi (2)
Enaleni Dhanamu Neevegaa
Nischayamugaa Ne Pondudunu (2)
Yesu Prabho Jayaho (4)
||Yesu||

Prabhuvaa Mahimatho Maralaa Vatthu Nannu Konipova (2)
Paralokame Naa Deshamu
Mahimalonachchata Nundunu (2)
Yesu Neetho Sadaa
Yesu Prabho Jayaho (2)
||Yesu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Yesu Prabhuvaa Neeve."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Yesu Prabhuvaa Neeve."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
