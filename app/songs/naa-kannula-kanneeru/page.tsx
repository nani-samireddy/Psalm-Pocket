import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Naa Kannula Kanneeru."
}

export default function SongPage() {
  const teluguTitle = "నా కన్నుల కన్నీరు"
  const englishTitle = "Naa Kannula Kanneeru."
  const teluguLyrics = `
ఆరాధనా ఆరాధనా ఆరాధనా ఆరాధనా (2)
నా కన్నుల కన్నీరు తుడిచినా యేసయ్యకే
ఆరాధన – ఆరాధన (2)
ఆరాధనా ఆరాధనా ఆరాధనా ఆరాధనా
తన రక్తముతో నను కడిగిన యేసయ్యకే
ఆరాధన – ఆరాధన (2)
ఆరాధనా ఆరాధనా ఆరాధనా ఆరాధనా
తన వాక్యముతో నను నింపిన యేసయ్యకే
ఆరాధన – ఆరాధన (2)
ఆరాధనా ఆరాధనా ఆరాధనా ఆరాధనా
పాదాలతో మరణాన్ని త్రొక్కిన యేసయ్యకే
ఆరాధన – ఆరాధన (2)
ఆరాధనా ఆరాధనా ఆరాధనా ఆరాధనా


`
  const englishLyrics = `
Aaraadhanaa Aaraadhanaa Aaraadhanaa Aaraadhanaa (2)
Naa Kannula Kanneeru Thudichina Yesayyake
Aaraadhana – Aaraadhana (2)
Aaraadhanaa Aaraadhanaa Aaraadhanaa Aaraadhanaa
Thana Rakthamutho Nanu Kadigina Yesayyake
Aaraadhana – Aaraadhana (2)
Aaraadhanaa Aaraadhanaa Aaraadhanaa Aaraadhanaa
Thana Vaakyamutho Nanu Nimpina Yesayyake
Aaraadhana – Aaraadhana (2)
Aaraadhanaa Aaraadhanaa Aaraadhanaa Aaraadhanaa
Paadaalatho Marananni Throkkina Yesayyake
Aaraadhana – Aaraadhana (2)
Aaraadhanaa Aaraadhanaa Aaraadhanaa Aaraadhanaa


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Naa Kannula Kanneeru."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Naa Kannula Kanneeru."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
