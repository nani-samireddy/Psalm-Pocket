import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Innaallu Thodugaa."
}

export default function SongPage() {
  const teluguTitle = "ఇన్నాళ్లు తోడుగా"
  const englishTitle = "Innaallu Thodugaa."
  const teluguLyrics = `ఇన్నాళ్లు తోడుగా మాతో నడిచావు
ఇమ్మానుయేలుగా వెన్నంటి నిలిచావు (2)
ఇశ్రాయేలు కాపరి నీకు స్తోత్రము
నిన్నే అనుసరింతుము జీవితాంతము (2)
ఘనులైన వారే గతియించగా
ధనమున్నవారే మరణించగా (2)
ఎన్నతగని వారమైనా మమ్ము కనికరించావు
మా దినములు పొడిగించి సజీవులుగా ఉంచావు (2)
||ఇశ్రాయేలు||

మా కంట కన్నీరు జారకుండగా
ఏ కీడు మా దరికి చేరకుండగా (2)
కంటి రెప్పలా కాచి భద్రపరచియున్నావు
దుష్టుల ఆలోచనలు భంగపరచియున్నావు (2)
||ఇశ్రాయేలు||


`
  const englishLyrics = `Innaallu Thodugaa Maatho Nadichaavu
Immaanuyelugaa Vennanti Nilichaavu (2)
Ishraayelu Kaapari Neeku Sthothramu
Ninne Anusarinthumu Jeevithaanthamu (2)
Ghanulaina Vaare Gathiyinchagaa
Dhanamunnavaare Maraninchagaa (2)
Ennathagani Vaaramainaa Mammu Kanikarinchaavu
Maa Dinamulu Podiginchi Sajeevuluga Unchaavu (2)
||Ishraayelu||

Maa Kanta Kanneeru Jaarakundagaa
Ae Keedu Maa Dariki Cherakundagaa (2)
Kanti Reppalaa Kaachi Bhadraparachiyunnaavu
Dushtula Aalochanalu Bhangaparachiyunnaavu (2)
||Ishraayelu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Innaallu Thodugaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Innaallu Thodugaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
