import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Kaalaalu Maarina Gaani."
}

export default function SongPage() {
  const teluguTitle = "కాలాలు మారిన గాని"
  const englishTitle = "Kaalaalu Maarina Gaani."
  const teluguLyrics = `కాలాలు మారిన గాని – యేసు మారడు
తరతరాలు మారినా యేసుని
ప్రేమ మారదు – (2)
||కాలాలు||

గర్భమున పుట్టిన మొదలు
తల్లి ఒడిలోనున్నది మొదలు (2)
కడవరకు మోసే ప్రేమది
ముదమార పిలిచే ప్రేమది (2)
||కాలాలు||

నింగి నేల మారిన గాని
పర్వతాలు తొలగిన గాని (2)
కడవరకు నిలిచే ప్రేమది
కలుషములు తుడిచే ప్రేమది (2)
||కాలాలు||


`
  const englishLyrics = `Kaalaalu Maarina Gaani – Yesu Maaradu
Tharatharaalu Maarinaa Yesuni
Prema Maaradhu – (2)
||Kaalaalu||

Garbhamuna Puttina Modalu
Thalli Odilonunnadi Modalu (2)
Kadavaraku Mose Premadi
Mudamaara Piliche Premadi (2)
||Kaalaalu||

Ningi Nela Maarina Gaani
Parvathaalu Tholagina Gaani (2)
Kadavaraku Niliche Premadi
Kalushamulu Thudiche Premadi (2)
||Kaalaalu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Kaalaalu Maarina Gaani."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Kaalaalu Maarina Gaani."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
