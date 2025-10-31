import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Yesuni Thiru Hrudayamaa."
}

export default function SongPage() {
  const teluguTitle = "యేసుని తిరు హృదయమా"
  const englishTitle = "Yesuni Thiru Hrudayamaa."
  const teluguLyrics = `యేసుని తిరు హృదయమా
నన్ను రక్షించు నా దైవమా (2)
స్నేహితుని వోలె ఆదరించావు
బోధకుడై నన్ను మందలించావు (2)
||యేసుని||

కష్టములొ నన్ను నీ రెక్కల దాచావు
దుఃఖంలో నా కన్నీరు తుడిచావు (2)
ఏ విధమున నిన్ను నే పొగడగలను (2)
నీ ఋణమును నేనెలా తీర్చగలను
నా తండ్రి నా దేవా
||యేసుని||

నను కాచి కాపాడే నా మంచి కాపరివి
నాకింక భయమేల నీ అండదండలలో (2)
జీవించెద నీ బిడ్డగ ఏ చింత లేక (2)
నీ ఆత్మతో దీవించు నా యేసు
నా తండ్రి నా దేవా
||యేసుని||


`
  const englishLyrics = `Yesuni Thiru Hrudayamaa
Nannu Rakshinchu Naa Daivamaa (2)
Snehithuni Vole Aadarinchaavu
Bodhakudai Nannu Mandalinchaavu (2)
||Yesuni||

Kashtamulo Nannu Nee Rekkala Daachaavu
Dukhamulo Naa Kanneeru Thudichaavu (2)
Ae Vidhamuna Ninnu Ne Pogadagalanu (2)
Nee Runamunu Nenelaa Theerchagalanu
Naa Thandri Naa Devaa
||Yesuni||

Nanu Kaachi Kaapaade Naa Manchi Kaaparivi
Naakinka Bhayamela Nee Anda Dandalalo (2)
Jeevincheda Nee Biddaga Ae Chintha Leka (2)
Nee Aathmatho Deevinchu Naa Yesu
Naa Thandri Naa Devaa
||Yesuni||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Yesuni Thiru Hrudayamaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Yesuni Thiru Hrudayamaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
