import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Thappipoyina Gorre."
}

export default function SongPage() {
  const teluguTitle = "తప్పిపోయిన గొర్రె"
  const englishTitle = "Thappipoyina Gorre."
  const teluguLyrics = `తప్పిపోయిన గొర్రె – తప్పిపోయిన మనుష్యుడా
యేసు ప్రేమ నీకు గురుతుందా
మంచి కాపరి యేసు – గొప్ప కాపరి యేసు
ప్రధాన కాపరి యేసు ఆత్మల కాపరి (2)
కపటము కలిగిన గొర్రె
ద్వేషము కలిగిన గొర్రె
ఐక్యత లేని గొర్రె
యేసు ప్రేమ గురుతుందా (2)
మందను వీడినావు – ఒంటరి అయ్యినావు (2)
యేసు రాజు నిన్ను వెతుకుచుండెను (2)
||మంచి||

ప్రార్ధన చేయని మనుష్యుడా
వాక్యము వదలిన మనుష్యుడా
దేవుని మరచిన మనుష్యుడా
యేసు ప్రేమ గురుతుందా (2)
చాచిన చేతులతో నిన్ను ఆదరించెను యేసు (2)
మారు మనస్సు పొంది నీవు వెనకకు మారులుదువా (2)
||మంచి||


`
  const englishLyrics = `Thappipoyina Gorre – Thappipoyina Manushyuda
Yesu Prema Neeku Guruthundaa
Manchi Kaapari Yesu – Goppa Kaapari Yesu
Pradhaana Kaapari Yesu Aathmala Kaapari (2)
Kapatamu Kaligina Gorre
Dweshamu Kaligina Gorre
Aikyatha Leni Gorre
Yesu Prema Guruthundaa (2)
Mandanu Veedinaavu – Ontari Ayyinaavu (2)
Yesu Raaju Ninnu Vethukuchundenu (2)
||Manchi||

Praardhana Cheyani Manushyudaa
Vaakyamu Vadalina Manushyudaa
Devuni Marachina Manushyudaa
Yesu Prema Guruthundaa (2)
Chaachina Chethulatho Ninnu Aadarinchenu Yesu (2)
Maaru Manassu Pondi Neevu Venakaku Maruluduvaa (2)
||Manchi||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Thappipoyina Gorre."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Thappipoyina Gorre."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
