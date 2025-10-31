import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Chaalunayya Nee Krupa."
}

export default function SongPage() {
  const teluguTitle = "చాలునయ్య నీ కృప"
  const englishTitle = "Chaalunayya Nee Krupa."
  const teluguLyrics = `చాలునయ్య నీ కృప నా జీవితానికి (2)
సాగిపోదు యేసయ్యా సాగరాలే ఎదురైనా
||చాలునయ్య||

మేఘాలలోన మెరుపుంచినావు (2)
త్యాగాల యందె మా అనురాగాలుంచినావు (2)
సాగలేని జీవిత సమరములో (2)
వేగమే దూతనంపి బాగుగ నిలిపావు
||చాలునయ్య||

పృథ్విలోన ముళ్ళ పొదలు మోలిపించినావు (2)
ప్రతి నరుని జీవితాన ముళ్లుంచినావు (2)
వెరుకగ ప్రభువుకే ముళ్ళ కిరీటమా (2)
లేదు మాకు నీ కృప ముళ్ళకు వేరుగా
||చాలునయ్య||


`
  const englishLyrics = `Chaalunayya Nee Krupa Naa Jeevithaaniki (2)
Saagipodu Yesayyaa Saagaraale Edurainaa
||Chaalunayya||

Meghaalalona Merupunchinaavu (2)
Thyaagaala Yande Maa Anuraagaalunchinaavu (2)
Saagaleni Jeevitha Samaramulo (2)
Vegame Doothanampi Baaguga Nilipaavu
||Chaalunayya||

Pruthvilona Mulla Podalu Molipinchinaavu (2)
Prathi Naruni Jeevithaana Mullunchinaavu (2)
Verukaga Prabhuvuke Mulla Kireetamaa (2)
Ledu Maaku Nee Krupa Mullaku Verugaa
||Chaalunayya||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Chaalunayya Nee Krupa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Chaalunayya Nee Krupa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
