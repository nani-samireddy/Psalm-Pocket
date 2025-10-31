import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Nee Premaa Nee Karunaa."
}

export default function SongPage() {
  const teluguTitle = "నీ ప్రేమా నీ కరుణా"
  const englishTitle = "Nee Premaa Nee Karunaa."
  const teluguLyrics = `నీ ప్రేమా నీ కరుణా చాలునయ్యా నా జీవితాన
మరి దేనిని ఆశించను నే కోరను ఈ జగాన
చాలయ్య చాలీ దీవెనలు చాలు
మేలయ్య మేలు నీ సన్నిధి మేలు (2)
గురిలేని నన్ను గుర్తించినావే
ఎనలేని ప్రేమను చూపించినావే
వెలలేని నాకు విలువిచ్చినావే
విలువైన పాత్రగా నను మార్చినావే
||నీ ప్రేమా||

చేజారిన నాకై చేచాచినావే
చెదరిన నా బ్రతుకును చేరదీసినావే
చెరనుండి నన్ను విడిపించినావే
చెరగని నీ ప్రేమకు సాక్షిగ మార్చావే
||నీ ప్రేమా||

నరకపు పొలిమేరలో నను కనుగొన్నావే
కల్వరిలో ప్రాణమిచ్చి నను కొన్నావే
నీ ప్రేమను ప్రకటింప నను ఎన్నుకొన్నావే
నీ కుమారునిగా నను మార్చినావే
||నీ ప్రేమా||



`
  const englishLyrics = `Nee Premaa Nee Karunaa
Chaalunayyaa Naa Jeevithaana
Mari Denini Aashinchanu
Ne Koranu Ee Jagaana
Chaalayya Chaalu Ee Deevenalu Chaalu
Melayya Melu Nee Sannidhi Melu (2)
||Nee Premaa||

Gurileni Nannu Gurthinchinaave
Enaleni Premanu Choopinchinaave
Velaleni Naaku Viluvichchinaave
Viluvaina Paathraga Nanu Maarchinaave
||Nee Premaa||

Chejaarina Naakai Chechaachinaave
Chedarina Naa Brathukunu Cheradeesinaave
Cheranundi Nannu Vidpinchinaave
Cheragani Nee Premaku Saakhshiga Maarchaave
||Nee Premaa||

Narakapu Polimeralo Nanu Kanugonnaave
Kalvarilo Praanamichchi Nanu Konnaave
Nee Premanu Prakatimpa Nanu Ennukonnaave
Nee Kumaarunigaa Nanu Maarchinaave
||Nee Premaa||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Nee Premaa Nee Karunaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Nee Premaa Nee Karunaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
