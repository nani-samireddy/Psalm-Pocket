import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Yesu Maatho Neevundagaa."
}

export default function SongPage() {
  const teluguTitle = "యేసు మాతో నీవుండగా"
  const englishTitle = "Yesu Maatho Neevundagaa."
  const teluguLyrics = `యేసు మాతో నీవుండగా
మేము అలసిపోలేమయ్యా (2)
అంతా నీవే చూసుకుంటావు (4)
||యేసు మాతో||

సమాధానకారకుడు నీవేనయ్యా
సర్వశక్తుడవు నీవేనయ్యా (2)
||యేసు మాతో||

అద్భుత దేవుడవు నీవేనయ్యా
ఆలోచన కర్తవు నీవేనయ్యా (2)
||యేసు మాతో||

నా యొక్క సౌందర్యం నీవేనయ్యా
నాకున్న ఆశలన్నీ నీవేనయ్యా (2)
||యేసు మాతో||


`
  const englishLyrics = `Yesu Maatho Neevundagaa
Memu Alasipolemayyaa (2)
Anthaa Neeve Choosukuntaavu (4)
||Yesu Maatho||

Samaadhaana Kaarakudu Neevenayyaa
Sarvashakthudavu Neevenayyaa (2)
||Yesu Maatho||

Adbhutha Devudavu Neevenayyaa
Aalochana Karthavu Neevenayya (2)
||Yesu Maatho||

Naa Yokka Soundaryam Neevenayyaa
Naakunna Aashalanni Neevenayya (2)
||Yesu Maatho||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Yesu Maatho Neevundagaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Yesu Maatho Neevundagaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
