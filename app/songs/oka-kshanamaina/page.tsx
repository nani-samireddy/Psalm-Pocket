import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Oka Kshanamaina."
}

export default function SongPage() {
  const teluguTitle = "ఒక క్షణమైన"
  const englishTitle = "Oka Kshanamaina."
  const teluguLyrics = `
ఒక క్షణమైన నీవు మరచిన నే బ్రతకగలనా యేసయ్యా
కునికిన నిద్రించిన నా స్థితి ఏమౌనో మెస్సయ్యా (2)
ఒంటరైన వేళలో – జంటగా నేనుందునని
అండ లేని వేళలో – కొండగా నిలుతునని (2)
అభయమునిచ్చిన నా యేసయ్యా
అండగ నిలిచిన నా యేసయ్యా
యేసయ్యా.. యేసయ్యా.. నా యేసయ్యా..
||ఒక క్షణమైన||



`
  const englishLyrics = `
Oka Kshanamaina Neevu Marachina Ne Brathakagalanaa Yesayyaa
Kunikina Nidrinchina Naa Sthithi Emauno Messayyaa (2)
Ontaraina Velalo – Jantaga Nenundunani
Anda Leni Velalo – Kondagaa Niluthunani (2)
Abhayamunichchina Naa Yesayyaa
Andaga Nilichina Naa Yesayyaa
Yesayyaa.. Yesayyaa.. Naa Yesayyaa..
||Oka Kshanamaina||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Oka Kshanamaina."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Oka Kshanamaina."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
