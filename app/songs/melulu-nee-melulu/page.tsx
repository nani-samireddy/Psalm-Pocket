import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Melulu Nee Melulu."
}

export default function SongPage() {
  const teluguTitle = "మేలులు నీ మేలులు"
  const englishTitle = "Melulu Nee Melulu."
  const teluguLyrics = `మేలులు నీ మేలులు మరచిపోలేనయ్యా (2)
నా ప్రాణమున్నంత వరకు
విడచిపోలేనయ్యా
||మేలులు||

కొండలలో ఉన్ననూ (నీవు) మరచిపోలేదయ్యా
శ్రమలలో ఉన్ననూ (నీవు) విడచిపోలేదయ్యా (2)
నీది గొర్రెపిల్ల మనస్సయ్యా
యేసయ్యా.. గొర్రెపిల్ల మనస్సయ్యా – (3)
అగ్నిలో ఉన్ననూ (నేను) కాలిపోలేదయ్యా
జలములలో వెళ్లినా (నేను) మునిగిపోలేదయ్యా (2)
నీది పావురము మనస్సయ్యా
యేసయ్యా.. పావురము మనస్సయ్యా – (3)
చీకటిలో ఉన్ననూ (నన్ను) మరచిపోలేదయ్యా
దుఃఖములో ఉన్ననూ (మంచి) స్నేహితుడయ్యావయ్యా (2)
నీది ప్రేమించే మనస్సయ్యా
యేసయ్యా.. ప్రేమించే మనస్సయ్యా – (3)

`
  const englishLyrics = `
Melulu Nee Melulu Marachipolenayyaa (2)
Naa Praanamunnantha Varaku
Vidachipolenayyaa
||Melulu||

Kondalalo Unnanu (Neevu) Marachipoledayyaa
Shramalalo Unnanu (Neevu) Vidachipoledayyaa (2)
Needi Gorrepilla Manassayyaa
Yesayyaa.. Gorrepilla Manassayyaa – (3)
Agnilo Unnanu (Nenu) Kaalipoledayyaa
Jalamulalo Vellinaa (Nenu) Munigipoledayyaa (2)
Needi Paavuramu Manassayyaa
Yesayyaa.. Paavuramu Manassayyaa – (3)
Cheekatilo Unnanu (Nannu) Marachipoledayyaa
Dukhamulo Unnanu (Manchi) Snehithudayyaavayyaa (2)
Needi Preminche Manassayyaa
Yesayyaa.. Preminche Manassayyaa – (3)


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Melulu Nee Melulu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Melulu Nee Melulu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
