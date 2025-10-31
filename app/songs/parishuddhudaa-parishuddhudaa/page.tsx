import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Parishuddhudaa Parishuddhudaa."
}

export default function SongPage() {
  const teluguTitle = "పరిశుద్ధుడా పరిశుద్ధుడా"
  const englishTitle = "Parishuddhudaa Parishuddhudaa."
  const teluguLyrics = `పరిశుద్ధుడా పరిశుద్ధుడా
నీ సన్నిధిలో మోకరించెదా
ప్రాణాత్మతో శరీరముతో
జయమని పాడెదా
హోసన్నా జయమే – (8)
గొర్రెపిల్లా గొర్రెపిల్లా
నీవంటి వారు ఎవరున్నారయ్యా
లోక పాపం మోసుకున్న
దావీదు తనయుడా
హోసన్నా జయమే – (8)
ప్రతి రోజు ప్రతి నిమిషము
జయమని పాడెదా – (2)
ప్రతి చోట ప్రతి స్థలములో
జయమని చాటెదా – (2)
||పరిశుద్ధుడా||


`
  const englishLyrics = `Parishuddhudaa.. Parishuddhudaa
Nee Sannidhilo Mokarinchedhaa
Praanaathmatho Shareeramutho
Jayamani Paadedhaa
Hosannaa Jayame – (8)
Gorrepillaa Gorrepillaa
Neevanti Vaaru Evarunnaarayyaa
Loka Paapam Mosukunna
Daaveedu Thanayudaa
Hosannaa Jayame – (8)
Prathi Roju Prathi Nimishamu
Jayamani Paadedhaa – (2)
Prathi Chota Prathi Sthalamulo
Jayamani Chaatedhaa – (2)
||Parishuddhudaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Parishuddhudaa Parishuddhudaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Parishuddhudaa Parishuddhudaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
