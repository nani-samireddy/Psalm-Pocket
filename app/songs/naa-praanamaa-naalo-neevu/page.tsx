import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Naa Praanamaa Naalo Neevu."
}

export default function SongPage() {
  const teluguTitle = "నా ప్రాణమా నాలో నీవు"
  const englishTitle = "Naa Praanamaa Naalo Neevu."
  const teluguLyrics = `నా ప్రాణమా నాలో నీవు
ఎందుకు కృంగియున్నావు
యెహోవాయందే ఇంకను
నిరీక్షణ ఉంచుము నీవు (2)
||నా ప్రాణమా||

ఈతి బాధల్ కఠిన శ్రమలు
అవమానములే కలిగిన వేళ (2)
నీ కొరకే బలియైన యేసు
సిలువను గూర్చి తలపోయుమా (2)
అల్పకాల శ్రమల పిదప
మహిమతో నిను నింపును ప్రభు నా ప్రాణమా (2)
||నా ప్రాణమా||

ఆప్తులంతా నిను వీడిననూ
శత్రువులే నీపై లేచిననూ (2)
తల్లి అయినా మరచినా మరచున్
నేను నిన్ను మరువాననినా (2)
యేసుని ప్రేమన్ తలపోయుమా
ఆశ్రయించు ప్రభుని నా ప్రాణమా (2)
||నా ప్రాణమా||

ఐశ్వర్యమే లేకున్ననూ
సౌఖ్య జీవితమే కరువైననూ (2)
ప్రభు సేవలో ప్రాణములనే
అర్పించవలసి వచ్చిననూ (2)
క్రీస్తునికే అంకితమై ఆనందించు
ప్రభు రాకకై కనిపెట్టుమా నా ప్రాణమా (2)
||నా ప్రాణమా||


`
  const englishLyrics = `Naa Praanamaa Naalo Neevu
Enduku Krungiyunnaavu
Yehova Yande Inkanu
Nireekshana Unchumu Neevu (2)
||Naa Praanamaa||

Eethi Baadhal Katina Shramalu
Avamaanamule Kaligina Vela (2)
Nee Korake Baliyaina Yesu
Siluvanu Goorchi Thalapoyumaa (2)
Alpakaala Shramala Pidapa
Mahimatho Ninu Nimpunu Prabhu Naa Praanamaa (2)
||Naa Praanamaa||

Aapthulantha Ninu Veedinanoo
Shathruvule Neepai Lechinanoo (2)
Thalliainaa Marachina Marachun
Nenu Ninnu Maruvaananinaa (2)
Yesuni Preman Thalapoyumaa
Aashrayinchu Prabhuni Naa Praanamaa (2)
||Naa Praanamaa||

Aiashwaryame Lekunnanoo
Soukhya Jeevithame Karuvainanoo (2)
Prabhu Sevalo Praanamulane
Arpinchavalasi Vachchinanoo (2)
Kreesthunike Ankithamai Aanandinchu
Prabhu Raakakai Kanipettumaa Naa Praanamaa (2)
||Naa Praanamaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Naa Praanamaa Naalo Neevu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Naa Praanamaa Naalo Neevu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
