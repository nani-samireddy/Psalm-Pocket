import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Naa Chinni Donelo."
}

export default function SongPage() {
  const teluguTitle = "నా చిన్ని దోనెలో"
  const englishTitle = "Naa Chinni Donelo."
  const teluguLyrics = `హైలెస్సా హైలో హైలెస్సా (2)
నా చిన్ని దోనెలో యేసు ఉన్నాడు
భయమేమి లేదు నాకు ఎప్పుడు (2)
||హైలెస్సా||

పెను గాలులే ఎదురొచ్చినా
తుఫానులే నన్ను ముంచినా (2)
జడియక బెదరక నేను సాగెద
అలయక సొలయక గమ్యం చేరెద (2)
||హైలెస్సా||


`
  const englishLyrics = `Hailessaa Hailo Hailessaa (2)
Naa Chinni Donelo Yesu Unnaadu
Bhayamemi Ledu Naaku Eppudu (2)
||Hailessaa||

Penu Gaalule Edurochchinaa
Thuphaanule Nannu Munchinaa (2)
Jadiyaka Bedaraka Nenu Saageda
Alayaka Solayaka Gamyam Chereda (2)
||Hailessaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Naa Chinni Donelo."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Naa Chinni Donelo."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
