import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Samvathsarumulu Veluchundagaa."
}

export default function SongPage() {
  const teluguTitle = "సంవత్సరములు వెలుచుండగా"
  const englishTitle = "Samvathsarumulu Veluchundagaa."
  const teluguLyrics = `సంవత్సరములు వెలుచుండగా నిత్యము నీ కృపతో ఉంచితివా
దినములన్ని తరుగుచుండగా నీ దయతో నన్ను కాచితివా
నీకే వందనం నను ప్రేమించిన యేసయ్యా
నీకే స్తోత్రము నను రక్షించిన యేసయ్యా (2)
||సంవత్సరములు||

గడచిన కాలమంతా నీ చల్లని నీడలో నడిపించినావు
నే చేసిన పాపమంతా కలువరి సిలువలో మోసినావు (2)
శత్రువల నుండి విడిపించినావు
సంవత్సరమంతా కాపాడినావు (2)
||నీకే||

బ్రతుకు దినములన్ని ఏలియా వలె నీవు పోషించినావు
పాతవి గతియింప చేసి నూతన వస్త్రమును ధరియింపజేశావు (2)
నూతన క్రియలతో నను నింపినావు
సరి కొత్త తైలముతో నను అంటినావు (2)
||నీకే||


`
  const englishLyrics = `Samvathsaramulu Veluchundagaa Nithyamu Nee Krupatho Unchithivaa
Dinamulanni Tharuguchundagaa Nee Dayatho Nannu Kaachithivaa
Neeke Vandanam Nanu Preminchina Yesayyaa
Neeke Sthothramu Nanu Rakshinchina Yesayyaa (2)
||Samvathsaramulu||

Gadachina Kaalamanthaa Nee Challani Needalo Nadipinchinaavu
Ne Chesina Paapamanthaa Kaluvari Siluvalo Mosinaavu (2)
Shathruvula Nundi Vidipinchinaavu
Samvathsaramanthaa Kaapaadinaavu (2)
||Neeke||

Brathuku Dinamulanni Eliyaa Vale Neevu Poshinchinaavu
Paathavi Gathiyimpa Chesi Noothana Vasthramunu Dhariyimpajesaavu (2)
Noothana Kriyalatho Nanu Nimpinaavu
Sari Kottha Thailamutho Nanu Antinaavu (2)
||Neeke||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Samvathsarumulu Veluchundagaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Samvathsarumulu Veluchundagaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
