import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Devaa Yehovaa."
}

export default function SongPage() {
  const teluguTitle = "దేవా యెహోవా"
  const englishTitle = "Devaa Yehovaa."
  const teluguLyrics = `దేవా… యెహోవా…
నాకు చాలిన వాడా (4)
నడి సంద్రమున తుఫాను ఎగసినప్పుడు
నీవుంటివి యేసయ్యా
ఒక్క మాటతో తుఫాను ఆగెను
నీ మాట చాలును యేసయ్యా (2)
నా జీవితంలో తుఫానులు ఆపివేయుమా
నీ మాట చేత నన్ను నీవు లేవనెత్తుమా (2)
||దేవా||

అడవిలోన మన్నా కురిపించి
నీ బిడ్డగ పోషించితివి
బండ నుండి నీటిని తెచ్చి
దాహమును తీర్చావయ్యా (2)
నీ సమృద్ధిలో నుండి దయచేయుమా
నీ మహిమార్థమై నన్ను లేవనెత్తుమా (2)
||దేవా||


`
  const englishLyrics = `Devaa… Yehovaa…
Naaku Chaalina Vaadaa (4)
Nadi Sandramuna Thuphaanu Egasinappudu
Neevuntivi Yesayyaa
Okka Maatatho Thuphaanu Aagenu
Nee Maata Chaalunu Yesayyaa (2)
Naa Jeevithamlo Thuphaanulu Aapiveyumaa
Nee Maata Chetha Nannu Neevu Levanetthumaa (2)
||Devaa||

Adavilona Mannaa Kuripinchi
Nee Biddaga Poshinchithivi
Banda Nundi Neetini Thechchi
Daahamunu Theerchaavayyaa (2)
Nee Samruddhilo Nundi Dayacheyumaa
Nee Mahimaardhamai Nannu Levanetthumaa (2)
||Devaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Devaa Yehovaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Devaa Yehovaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
