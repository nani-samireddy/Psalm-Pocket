import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Advitheeya Sathya Devudu."
}

export default function SongPage() {
  const teluguTitle = "అద్వితీయ సత్య దేవుడు"
  const englishTitle = "Advitheeya Sathya Devudu."
  const teluguLyrics = `అద్వితీయ సత్య దేవుడు
క్రీస్తేసే నిత్య జీవము
వెలుగైన జీవము
వెలిగించుచున్నాడు (2)
||అద్వితీయ||

పాపమునకు జీతం
మరణం నిత్య మరణం
యేసులో కృపదానం
జీవం నిత్య జీవం (2)
హల్లెలూయా హల్లెలూయ (2)
||అద్వితీయ||


`
  const englishLyrics = `Advitheeya Sathya Devudu
Kreesthese Nithya Jeevamu
Velugaina Jeevamu
Veliginchuchunnaadu (2)
||Advitheeya||

Paapamunaku Jeetham
Maranam Nithya Maranam
Yesulo Krupadaanam
Jeevam Nithya Jeevam (2)
Hallelooyaa Hallelooya (2)
||Advitheeya||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Advitheeya Sathya Devudu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Advitheeya Sathya Devudu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
