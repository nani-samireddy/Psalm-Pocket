import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Chirugaali Veechinaa."
}

export default function SongPage() {
  const teluguTitle = "చిరుగాలి వీచినా"
  const englishTitle = "Chirugaali Veechinaa."
  const teluguLyrics = `చిరుగాలి వీచినా ప్రభూ
అది నిన్నె చాటదా
పెనుగాలి రేగినా ప్రభూ
అది నిన్నె చూపదా
పడే చినుకు జల్లు కూడా
నిన్నే చూపునే (2)
||చిరు||

దూరానున్న నింగిలో
మేఘాలెన్ని కమ్మెనో (2)
పదాలల్లి నా హృదిలో
అవి వివరించే నీ ప్రేమనే (2)
||చిరు||


`
  const englishLyrics = `Chirugaali Veechinaa Prabhu
Adi Ninne Chaatadaa
Penugaali Reginaa Prabhu
Adi Ninne Choopadaa
Pade Chinuku Jallu Koodaa
Ninne Choopune (2)
||Chiru||

Dooraanunna Ningilo
Meghaalenno Kammeno (2)
Padaalalli Naa Hrudilo
Avi Vivarinche Nee Premane (2)
||Chiru||

Devaa Needu Dhyaaname
Jeevaadhaaramaayegaa (2)
Pade Paadi Nee Krupalan
Ne Vivarinthun Naa Yesuvaa (2)
||Chiru||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Chirugaali Veechinaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Chirugaali Veechinaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
