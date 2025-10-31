import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Cheppanaa Cheppanaa."
}

export default function SongPage() {
  const teluguTitle = "చెప్పనా చెప్పనా"
  const englishTitle = "Cheppanaa Cheppanaa."
  const teluguLyrics = `చెప్పనా చెప్పనా  యేసు నీ ప్రేమను
చూపనా చూపనా మార్చిన బ్రతుకును
గుండెల్లో గుడి కట్టి యేసయ్యకివ్వనా
ప్రాణమే పెట్టిన ఈ ప్రేమ మరుతునా (2)
||చెప్పనా||

చీకటి రాత్రిలో చీరు దీపమైన లేక
ఏ ఒడ్డుకు చేరుతానో తెలియని వేళ
కంటినిండ కన్నీళ్ళతో బరువెక్కిన గుండెతో
అయిపోయిందంతా అనుకున్నవేళ
నా చేయి పట్టావు నా వెన్నుతట్టావు
నేనున్నానని నన్ను నిలబెట్టావు
||చెప్పనా||

నిందలన్ని తొలగించి ఆనందము నాకిచ్చి
బాధ కలుగు దేశమందు బలమిచ్చావు
ఒంటరైన నన్ను చేర్చి పదివేలుగ నన్ను మార్చి
అవమానము తొలగించి బలపరిచావు
అంతులేని ప్రేమ చూపి హద్దులేని కృపనిచ్చి
నీ చల్లని నీడలో నను దాచావు
||చెప్పనా||


`
  const englishLyrics = `Cheppanaa Cheppanaa Yesu Nee Premanu
Choopanaa Choopanaa Maarchina Brathukunu
Gundello Gudi Katti Yesayyakivvanaa
Praaname Pettina Ee Prema Maruthunaa (2)
||Cheppanaa||

Cheekati Raathrilo Chiru Deepamaina Leka
Ae Odduku Cheruthaano Theliyani Vela
Kanti Ninda Kanneellatho Baruvekkina Gundetho
Aipoyindanthaa Anukunna Vela
Naa Cheyi Pattaavu Naa Vennu Thattaavu
Nenunnaanani Nannu Nilabettaavu
||Cheppanaa||

Nindalanni Tholaginchi Aanandamu Naakichchi
Baahd aKalugu Dehsmandu Balamichchaavu
Ontaraina Nannu Cherchi Padiveluga Nannu Maarchi
Avamaanamu Tholaginchi Balaparichaavu
Anthuleni Prema Choopi Hadduleni Krupanichchi
Nee Challani Needalo Nanu Daachaavu
||Cheppanaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Cheppanaa Cheppanaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Cheppanaa Cheppanaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
