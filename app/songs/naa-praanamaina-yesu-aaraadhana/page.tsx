import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Naa Praanamaina Yesu (Aaraadhana)."
}

export default function SongPage() {
  const teluguTitle = "నా ప్రాణమైన యేసు (ఆరాధన)"
  const englishTitle = "Naa Praanamaina Yesu (Aaraadhana)."
  const teluguLyrics = `ఆరాధన ఆరాధన ఆరాధనా ఆరాధన
నా ప్రాణమైన ప్రాణమైన ప్రాణమైన యేసు (2)
నా ప్రాణమైన యేసు
నా ప్రాణముతో కలిసి
నా ప్రాణమా.. నే నిన్నే స్తుతియింతున్ – (2)
||నా ప్రాణమైన||

లోకమంతా మాయెనయ్యా
నీ ప్రేమయే నాకు చాలునయ్యా (2)
(రాజా) నీ నామమునే స్తుతియింతున్
నా యేసయ్యా.. నా జీవితమంతయు (2)
||నా ప్రాణమైన||

ఆరాధన ఆరాధన
ఆరాధనా ఆరాధన
ఐ వర్షిప్ యు.. ఐ వర్షిప్ యు…
ఐ వర్షిప్ యు.. ఐ వర్షిప్ యు…
హల్లెలూయా హల్లెలూయా
హల్లెలూయా హల్లెలూయా
ఆరాధన ఆరాధన
ఆరాధనా ఆరాధన
||నా ప్రాణమైన||


`
  const englishLyrics = `Aaraadhana Aaraadhana Aaraadhanaa Aaraadhana
Naa Praanamaina
Praanamina Praanamaina Yesu (2)
Naa Praanamaina Yesu
Naa Praanamutho Kalisi
Naa Praanamaa.. Ne Ninne Sthuthiyinthun – (2)
||Naa Praanamaina||

Lokamanthaa Maayenayyaa
Nee Premaye Naaku Chalunayyaa (2)
(Raajaa) Nee Naamamune Sthuthiyinthun
Naa Yesayyaa.. Naa Jeevithamanthayu (2)
||Naa Praanamaina||

Aaraadhana Aaraadhana
Aaraadhanaa Aaraadhana
I worship you.. I worship you…
I worship you.. I worship you…
Hallelooyaa Hallelooyaa
Hallelooyaa Hallelooyaa
Aaraadhana Aaraadhana
Aaraadhanaa Aaraadhana
||Naa Praanamaina||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Naa Praanamaina Yesu (Aaraadhana)."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Naa Praanamaina Yesu (Aaraadhana)."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
