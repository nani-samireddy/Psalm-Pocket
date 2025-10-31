import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Aaraadhinchedanu Ninnu."
}

export default function SongPage() {
  const teluguTitle = "ఆరాధించెదను నిన్ను"
  const englishTitle = "Aaraadhinchedanu Ninnu."
  const teluguLyrics = `ఆరాధించెదను నిన్ను
నా యేసయ్యా ఆత్మతో సత్యముతో (2)
ఆనంద గానముతో ఆర్భాట నాదముతో (2)
||ఆరాధించెదను||

నీ జీవ వాక్యము నాలో
జీవము కలిగించె (2)
జీవిత కాలమంతా
నా యేసయ్యా నీకై బ్రతికెదను (2)
||ఆరాధించెదను||

చింతలన్ని కలిగిననూ
నిందలన్ని నన్ను చుట్టినా (2)
సంతోషముగ నేను
నా యేసయ్యా నిన్నే వెంబడింతును (2)
||ఆరాధించెదను||


`
  const englishLyrics = `Aaraadhinchedanu Ninnu
Naa Yesayyaa Aathmatho Sathyamutho (2)
Aananda Gaanamutho
Aarbhaata Naadamutho (2)
||Aaraadhinchedanu||

Nee Jeeva Vaakyamu Naalo
Jeevamu Kaliginche (2)
Jeevitha Kaalamanthaa
Naa Yesayyaa Neekai Brathikedanu (2)
||Aaraadhinchedanu||

Chinthalanni Kaliginanuu
Nindalanni Nannu Chuttinaa (2)
Santhoshamuga Nenu
Naa Yesayyaa Ninne Vembadinthunu (2)
||Aaraadhinchedanu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Aaraadhinchedanu Ninnu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Aaraadhinchedanu Ninnu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
