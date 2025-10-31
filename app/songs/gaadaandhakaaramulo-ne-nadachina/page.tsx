import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Gaadaandhakaaramulo Ne Nadachina."
}

export default function SongPage() {
  const teluguTitle = "గాఢాంధకారములో నే నడచిన"
  const englishTitle = "Gaadaandhakaaramulo Ne Nadachina."
  const teluguLyrics = `
గాఢాంధకారములో నే నడచిన వేళలో (2)
కంటి పాపవలె నన్ను కునుకక కాపాడును (2)
ప్రభువైన యేసునకు జీవితమంతా పాడెదన్
జడియను బెదరను – నా యేసు నాకుండగా (2)
అలలతో కొట్టబడిన – నా నావలో నేనుండగా (2)
ప్రభు యేసు కృప నన్ను విడువక కాపాడును (2)
అభయమిచ్చి నన్ను అద్దరికి చేర్చును
జడియను బెదరను – నా యేసు నాకుండగా (2)


`
  const englishLyrics = `
Gaadaandhakaaramulo Ne Nadachina Velalo (2)
Kanti Paapavale Nannu Kunukaka Kaapaadunu (2)
Prabhuvaina Yesunaku Jeevithamanthaa Paadedan
Jadiyanu Bedaranu – Naa Yesu Naakundagaa (2)
Alalatho Kottabadina – Naa Naavalo Nenundagaa (2)
Prabhu Yesu Krupa Nannu Viduvaka Kaapadunu (2)
Abhayamichchi Nannu Addariki Cherchunu
Jadiyanu Bedaranu – Naa Yesu Naakundagaa (2)


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Gaadaandhakaaramulo Ne Nadachina."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Gaadaandhakaaramulo Ne Nadachina."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
