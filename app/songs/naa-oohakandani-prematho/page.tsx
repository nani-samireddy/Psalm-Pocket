import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Naa Oohakandani Prematho."
}

export default function SongPage() {
  const teluguTitle = "నా ఊహకందని ప్రేమతో"
  const englishTitle = "Naa Oohakandani Prematho."
  const teluguLyrics = `నా ఊహకందని ప్రేమతో నన్ను నీవు పిలిచావు
ఆ ప్రేమలోనే నన్ను నీలోనే నిలిపావు (2)
నాలోన నీవున్నావు – నీలోన నను దాచావు
నీ సాక్షిగా నను నిలిపావు (2)
||నా ఊహకందని||

అందరు నన్ను చూచి నీ బ్రతుకు మారదని
దూరాన నిలచి నన్ను చూచి నవ్వారే (2)
ఏనాడు అనుకోలేదు
నన్ను నీవు ఎన్నుకుంటావని (2)
||నా ఊహకందని||

జీవితమంతా శూన్యమైపోగా
నాకున్న వారే నన్ను విడచిపోగా (2)
ఏనాడు అనుకోలేదు
నాకు తోడుగా నీవుంటావని (2)
||నా ఊహకందని||

నా జీవితాన్ని నీవు మార్చినావు
నీ సేవలోనే నన్ను నిల్పినావు (2)
ఏనాడు అనుకోలేదు
నా జీవితం ఇలా మారుతుందని (2)
||నా ఊహకందని||


`
  const englishLyrics = `Naa Oohakandani Prematho Nannu Neevu Pilichaavu
Aa Premalone Nannu Neelona Nilipaavu (2)
Naalona Neevunnaavu – Neelona Nanu Daachaavu
Nee Saakshigaa Nanu Nilipaavu (2)
||Naa Oohakandani||

Andaru Nannu Choochi Nee Brathuku Maaradani
Dooraana Nilachi Nannu Choochi Navvaare (2)
Aenaadu Anukoledu
Nannu Neevu Ennukuntaavani (2)
||Naa Oohakandani||

Jeevithamanthaa Shoonyamaipogaa
Naakunna Vaare Nannu Vidachipogaa (2)
Aenaadu Anukoledu
Naaku Thodugaa Neevuntaavani (2)
||Naa Oohakandani||

Naa Jeevithaanni Neevu Maarchinaavu
Nee Sevalone Nannu Nilpinaavu (2)
Aenaadu Anukoledu
Naa Jeevitham Ilaa Maaruthundani (2)
||Naa Oohakandani||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Naa Oohakandani Prematho."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Naa Oohakandani Prematho."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
