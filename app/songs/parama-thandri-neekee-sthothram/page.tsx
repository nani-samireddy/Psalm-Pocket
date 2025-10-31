import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Parama Thandri Neekee Sthothram."
}

export default function SongPage() {
  const teluguTitle = "పరమ తండ్రి నీకే స్తోత్రం"
  const englishTitle = "Parama Thandri Neekee Sthothram."
  const teluguLyrics = `హల్లెలూయా హల్లెలూయా
హల్లెలూయా హల్లెలూయా (2)
పరమ తండ్రి నీకే స్తోత్రం (2)
||హల్లెలూయా||

పరిశుద్ధాత్మా నీకే స్తోత్రం (2)
||హల్లెలూయా||

యేసు రాజా నీకే స్తోత్రం (2)
||హల్లెలూయా||


`
  const englishLyrics = `Hallelooyaa Hallelooyaa
Hallelooyaa Hallelooyaa (2)
Parama Thandri Neeke Sthothram (2)
||Halleooyaa||

Parishuddhaathma Neeke Sthothram (2)
||Halleooyaa||

Yesu Raajaa Neeke Sthothram (2)
||Halleooyaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Parama Thandri Neekee Sthothram."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Parama Thandri Neekee Sthothram."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
