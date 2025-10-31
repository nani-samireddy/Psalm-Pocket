import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Neeve Neeve Kaavaali."
}

export default function SongPage() {
  const teluguTitle = "నీవే నీవే కావాలి"
  const englishTitle = "Neeve Neeve Kaavaali."
  const teluguLyrics = `నీవే నీవే కావాలి ప్రభువుకు
నేడే నేడే చేరాలి ప్రభువును (2)
ఈ కాలం కృప కాలం తరిగిపోతుంది
నీ మరణం లోకాంతం తరుముకొస్తుంది (2)
||నీవే||

నీ సృష్టికర్తను నీవు విడచినా
నీకిష్టమైన రీతి నీవు నడచినా (2)
దోషివయినా ద్రోహివయినా
దేవుని చెంత – చేరిపుడైనా (2)
||ఈ కాలం||

పాపాలతో నీవు పండిపోయినా
ప్రేమించువారు లేక కృంగిపోయినా (2)
యేసుని చరణం – పాప హరణం
యేసుని స్నేహం – పాపికి మోక్షం (2)
||ఈ కాలం||

నీటి బుడగలాంటిది నీ జీవితం
గడ్డి పువ్వులాంటిది నీ యవ్వనం (2)
అధికుడవైనా అధముడవైనా
ఆయన ప్రేమ – కోరిపుడైనా (2)
||ఈ కాలం||


`
  const englishLyrics = `Neeve Neeve Kaavaali Prabhuvuku
Nede Nede Cheraali Prabhuvunu (2)
Ee Kaalam Krupa Kaalam Tharigipothundhi
Nee Maranam Lokaantham Tharumukosthundhi (2)
||Neeve||

Nee Srushtikarthanu Neevu Vidachinaa
Neekishtamaina Reethi Neevu Nadachinaa (2)
Doshivainaa Dhrohivainaa
Devuni Chentha – Cheripudainaa (2)
||Ee Kaalam||

Paapaalatho Neevu Pandipoyinaa
Preminchuvaaru Leka Krungipoyinaa (2)
Yesuni Charanam – Paapa Haranam
Yesuni Sneham – Paapiki Moksham (2)
||Ee Kaalam||

Neeti Budagalaantidhi Nee Jeevitham
Gaddi Puvvulaantidhi Nee Yavvanam (2)
Adhikudavainaa Adhamudavainaa
Aayana Prema – Koripudainaa (2)
||Ee Kaalam||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Neeve Neeve Kaavaali."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Neeve Neeve Kaavaali."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
