import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Naa Thalli Nanu Marachinaa."
}

export default function SongPage() {
  const teluguTitle = "నా తల్లి నను మరచినా"
  const englishTitle = "Naa Thalli Nanu Marachinaa."
  const teluguLyrics = `నా తల్లి నను మరచినా
నా వారే నను విడచినా (2)
విడువని దేవుడవయ్యా
ఎడబాయని వాడవయ్యా (2)
యేసయ్యా హల్లెలూయా (4)
||నా తల్లి||

స్నేహితులే నన్ను బాధించినా
బంధువులే నన్ను వెలివేసినా (2)
అన్నదమ్ములే నన్ను నిందించినా
నే నమ్మినవారే గాయపరచినా (2)
||విడువని||

లోకమంతా నన్ను ఏడ్పించినా
శత్రువులే నన్ను వేధించినా (2)
సాతానే  నన్ను శోధించినా
సమాజమే నన్ను త్రోసేసినా (2)
||విడువని||


`
  const englishLyrics = `Naa Thalli Nanu Marachinaa
Naa Vaare Nanu Vidachinaa (2)
Viduvani Devudavayyaa
Edabaayani Vaadavayyaa (2)
Yesayyaa Hallelooyaa (4)
||Naa Thalli||

Snehithule Nannu Baadhinchinaa
Bandhuvule Nannu Velivesinaa (2)
Annadammule Nannu Nindinchinaa
Ne Namminavaare Gaayaparachinaa (2)
||Viduvani||

Lokamanthaa Nannu Aedpinchinaa
Shathruvule Nannu Vedhinchinaa (2)
Saathaane Nannu Shodhinchinaa
Samaajame Nannu Throsesinaa (2)
||Viduvani||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Naa Thalli Nanu Marachinaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Naa Thalli Nanu Marachinaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
