import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Sthuthula Meeda Aaseenudaa."
}

export default function SongPage() {
  const teluguTitle = "స్తుతుల మీద ఆసీనుడా"
  const englishTitle = "Sthuthula Meeda Aaseenudaa."
  const teluguLyrics = `స్తుతుల మీద ఆసీనుడా
స్తుతులందుకో నా యేసు రాజా (2)
ఆరాధన యేసు ఆరాధనా
ఆరాధన నీకే ఆరాధనా (2)
ప్రేమామయుడా మహోన్నతుడా
పూజించెదన్ నా యేసు రాజా (2)
||ఆరాధన||

అల్ఫా ఒమేగా ఆదిసంభూతుడా
రానైయున్న నా యేసు రాజా (2)
||ఆరాధన||


`
  const englishLyrics = `Sthuthula Meeda Aaseenudaa
Sthuthulanduko Naa Yesu Raajaa (2)
Aaraadhana Yesu Aaraadhanaa
Aaraadhana Neeke Aaraadhanaa (2)
Premaamayudaa Mahonnathudaa
Poojinchedan Naa Yesu Raajaa (2)
||Aaraadhana||

Alpha Omega AadiSambhoothudaa
Raanaiyunna Naa Yesu Raajaa (2)
||Aaraadhana||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Sthuthula Meeda Aaseenudaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Sthuthula Meeda Aaseenudaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
