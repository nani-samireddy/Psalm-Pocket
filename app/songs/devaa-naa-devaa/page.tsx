import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Devaa Naa Devaa."
}

export default function SongPage() {
  const teluguTitle = "దేవా నా దేవా నీవే నా కాపరి"
  const englishTitle = "Devaa Naa Devaa."
  const teluguLyrics = `దేవా నా దేవా – నీవే నా కాపరి
నీ ప్రేమ నీ క్షమా – ఎంతో గొప్పది (2)
ఆరాధింతును హృదయాంతరంగములో
స్తుతించెదను నీ పాద సన్నిధిలో (2)
నీవే కదా దేవుడవు – (2)
దేవా యేసు దేవా (4)
||దేవా||

పాపము నుండి విడిపించినావు
పరిశుద్ధుని చేసి ప్రేమించినావు (2)
నీవే కదా దేవుడవు – (2)
దేవా యేసు దేవా (4)
||దేవా||

పరిశుద్ధాత్మను నాలో నింపావు
మట్టి దేహమును మహిమతో నింపావు (2)
నీవే కదా దేవుడవు – (2)
దేవా యేసు దేవా (4)
||దేవా||


`
  const englishLyrics = `Devaa Naa Devaa – Neeve Naa Kaapari
Nee Prema Nee Kshama – Entho Goppadi (2)
Aaraadhinthunu Hrudayaantharangamulo
Sthuthinchedanu Nee Paada Sannidhilo (2)
Neeve Kadaa Devudavu – (2)
Devaa Yesu Devaa (4)
||Devaa||

Paapamu Nundi Vidipinchinaavu
Parishuddhuni Chesi Preminchinaavu (2)
Neeve Kadaa Devudavu – (2)
Devaa Yesu Devaa (4)
||Devaa||

Parishuddhaathmanu Naalo Nimpaavu
Matti Dehamunu Mahimatho Nimpaavu (2)
Neeve Kadaa Devudavu – (2)
Devaa Yesu Devaa (4)
||Devaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Devaa Naa Devaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Devaa Naa Devaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
