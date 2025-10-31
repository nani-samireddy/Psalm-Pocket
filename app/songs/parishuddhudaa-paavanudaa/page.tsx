import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Parishuddhudaa Paavanudaa."
}

export default function SongPage() {
  const teluguTitle = "పరిశుద్ధుడా పావనుడా"
  const englishTitle = "Parishuddhudaa Paavanudaa."
  const teluguLyrics = `పరిశుద్ధుడా పావనుడా
అత్యున్నతుడా నీవే (2)
నీ నామమునే స్తుతియించెదా
నీ నామమునే ఘనపరచెదా (2)
నీలోనే రక్షణ నీలోనే నిరీక్షణ
నీలోనే విజయము నీలోనే సంతోషం
ఆరాధన నీకే (6)
నా అడుగులో అడుగై – నా శ్వాసలో శ్వాసై
నే నడచిన వేళలో ప్రతి అడుగై (2)
నా ఊపిరి నా గానము
నా సర్వము నీవే నా యేసయ్యా
నీకేనయ్యా ఆరాధన
||ఆరాధన||

నాపై నీ ఆత్మను కుమ్మరించుము యేసయ్యా
నీ శక్తితో నను నింపు బలవంతుడా (2)
||ఆరాధన||


`
  const englishLyrics = `Parishuddhudaa Paavanudaa
Athyunnathudaa Neeve (2)
Nee Naamamune Sthuthiyinchedaa
Nee Naamamune Ghanaparachedaa (2)
Neelone Rakshana – Neelone Nireekshana
Neelone Vijayamu – Neelone Santhosham
Aaraadhana Neeke (6)
Naa Adugulo Adugai – Naa Shwaasalo Shwaasai
Ne Nadachina Velalo Prathi Adugai (2)
Naa Oopiri Naa Gaanamu – Naa Sarvamu Neeve
Naa Yesayyaa Neekenayyaa – Aaraadhana
||Aaraadhana||

Naapai Nee Aathmanu – Kummarinchumu Yesayyaa
Nee Shakthitho Nanu Nimpu – Balavanthudaa (2)
||Aaaradhana||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Parishuddhudaa Paavanudaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Parishuddhudaa Paavanudaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
