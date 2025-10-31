import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Kaluvari Giri Nundi."
}

export default function SongPage() {
  const teluguTitle = "కలువరి గిరి నుండి"
  const englishTitle = "Kaluvari Giri Nundi."
  const teluguLyrics = `కలువరి గిరి నుండి
ప్రవహించే ధార
ప్రభు యేసు రక్త ధార (2)
నిర్దోషమైన ధార
ప్రభు యేసు రక్త ధార (2)
ప్రభు యేసు రక్త ధార (2)
||కలువరి||

నా పాపముకై నీ చేతులలో
మేకులను దిగగొట్టిరా (2)
భరియించినావా నా కొరకే దేవా
నన్నింతగా ప్రేమించితివా (2)
||కలువరి||

నా తలంపులే నీ శిరస్సుకు
ముండ్ల కిరీటముగా మారినా (2)
మౌనము వహియించి సహియించినావా
నన్నింతగా ప్రేమించితివా (2)
||కలువరి||


`
  const englishLyrics = `Kaluvari Giri Nundi
Pravahinche Dhaara
Prabhu Yesu Raktha Dhaara (2)
Nirdoshamaina Dhaara
Prabhu Yesu Raktha Dhaara (2)
Prabhu Yesu Raktha Dhaara (2)
||Kaluvari||

Naa Paapamukai Nee Chethulalo
Mekulanu Digagottiraa (2)
Bhariyinchinaavaa Naa Korake Devaa
Nanninthaga Preminchithivaa (2)
||Kaluvari||

Naa Thalampule Nee Shirassuku
Mundla Kireetamuga Maarinaa (2)
Mounamu Vahiyinchi Sahiyinchinaavaa
Nanninthaga Preminchithivaa (2)
||Kaluvari||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Kaluvari Giri Nundi."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Kaluvari Giri Nundi."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
