import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Naa Devunni Nenu Premisthunna."
}

export default function SongPage() {
  const teluguTitle = "నా దేవుణ్ణి నేను ప్రేమిస్తున్నా"
  const englishTitle = "Naa Devunni Nenu Premisthunna."
  const teluguLyrics = `నా దేవుణ్ణి నేను ప్రేమిస్తున్నా
నా యేసయ్యను నేను ప్రేమిస్తున్నా (2)
రాసాను నేనొక లేఖని
పంపాను నేనొక పాటని (2)
||నా దేవుణ్ణి||

నిను చూడక నాకు నిదుర ఏది
నీ స్వరము వినక నేనుంటినా (2)
||నా దేవుణ్ణి||

నీ సేవకై నన్ను ఏర్పరచావు
నీ కొరకు మరణించే ప్రాణం ఉంది (2)
||నా దేవుణ్ణి||


`
  const englishLyrics = `Naa Devunni Nenu Premisthunnaa
Naa Yesayyanu Nenu Premisthunnaa (2)
Raasaanu Nenoka Lekhani
Pampaanu Nenoka Paatani (2)
||Naa Devunni||

Ninu Choodaka Naaku Nidura Edi
Nee Swaramu Vinaka Nenuntinaa (2)
||Naa Devunni||

Nee Sevakai Nannu Erparachaavu
Nee Koraku Maraninche Praanam Undi (2)
||Naa Devunni||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Naa Devunni Nenu Premisthunna."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Naa Devunni Nenu Premisthunna."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
