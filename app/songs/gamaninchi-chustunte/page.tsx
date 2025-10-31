import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Gamaninchi chustunte"
}

export default function SongPage() {
  const teluguTitle = "గమనించి చూస్తుంటే"
  const englishTitle = "Gamaninchi chustunte"
  const teluguLyrics = `గమనించి చూస్తుంటే నీ మేలులు
ఆశ్చర్యమౌతోంది నా యేసయ్యా
నా తోడువై నా నీడవై నను వెంబడించిన దేవా

బానిస స్థితి నుండి నను విడిపించి
నాకు కాపరివై నా ముందు నడచి
ఎర్ర సముద్రము పాయలు చేసి
రాజ మార్గములో నను నడిపించావు..

కృంగిన సమయములో కృప చూపించి
కరుణతో నన్ను సమీపించి
మారా జీవితాన్ని మధురముగా మార్చి
మహిమతో నన్ను నింపినావు..

జీవ మార్గములో నను నడిపించి
నా ప్రతి అక్కరను నీవే తీర్చి
మన్నా కురిపించి నను పోషించావు
బండను చీల్చి దాహము తీర్చావు..
`
  const englishLyrics = `Gamanimchi choostumtae nee maelulu
Aascharyamautomdi naa yaesayyaa
Naa toduvai naa needavai nanu vembadimchina daevaa

Baanisa sthiti numdi nanu vidipimchi
Naaku kaaparivai naa mumdu nadachi
Erra samudramu paayalu chaesi
Raaja maargamulo nanu nadipimchaavu..

Krmgina samayamulo krpa choopimchi
Karunato nannu sameepimchi
Maaraa jeevitaanni madhuramugaa maarchi
Mahimato nannu nimpinaavu..

Jeeva maargamulo nanu nadipimchi
Naa prati akkaranu neevae teerchi
Mannaa kuripimchi nanu poshimchaavu
Bamdanu cheelchi daahamu teerchaavu..
`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Gamaninchi chustunte"} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Gamaninchi chustunte"}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
