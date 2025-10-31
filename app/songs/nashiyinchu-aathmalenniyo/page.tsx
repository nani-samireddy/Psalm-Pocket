import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Nashiyinchu Aathmalenniyo."
}

export default function SongPage() {
  const teluguTitle = "నశియించు ఆత్మలెన్నియో"
  const englishTitle = "Nashiyinchu Aathmalenniyo."
  const teluguLyrics = `నశియించు ఆత్మలెన్నియో – చేజారి పోవుచుండగా
పరితాప మొందెనేసు – ప్రియమార నిన్ను పిలువ
పరికించుమయ్యా సోదరా ఓ.. ఓ.. ఓ..
నీ పాప భారమంతా – ప్రభు యేసు మోసెగా
నీ పాప గాయములను – ఆ యేసు మాన్పెగా
అసమానమైన ప్రేమ ఘనుమా ఈ సువార్తను (2)
లోకాన చాటగా (4)
||నశియించు||

ఈ లోక భోగము – నీకేల సోదరా
నీ పరుగు పందెమందు – గురి యేసుడే కదా
ప్రభు యేసునందే శక్తినొంది సాగుటే కదా (2)
ప్రియ యేసు కోరెను (4)
||నశియించు||


`
  const englishLyrics = `Nashiyinchu Aathmalenniyo – Chejaari Povuchundagaa
Parithaapa Mondenesu – Priyamaara Ninnu Piluva
Parikinchumayyaa Sodaraa O.. O.. O..
Nee Paapa Bhaaramanthaa – Prabhu Yesu Mosegaa
Nee Paapa Gaayamulanu – Aa Yesu Maanpegaa
Asamaanamaina Prema Ghanumaa Ee Suvaarthanu (2)
Lokaana Chaatagaa (4)
||Nashiyinchu||

Ee Loka Bhogamu – Neekela Sodaraa
Nee Parugu Pandemandu – Guri Yesude Kadaa
Prabhu Yesunande Shakthinondi Saagute Kadaa (2)
Priya Yesu Korenu (4)
||Nashiyinchu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Nashiyinchu Aathmalenniyo."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Nashiyinchu Aathmalenniyo."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
