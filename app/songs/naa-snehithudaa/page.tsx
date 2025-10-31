import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Naa Snehithudaa."
}

export default function SongPage() {
  const teluguTitle = "నా స్నేహితుడా"
  const englishTitle = "Naa Snehithudaa."
  const teluguLyrics = `నీతో స్నేహం నే మరువగలనా
నిన్ను విడచి నేను ఉండగలనా
నీతో స్నేహం నే మరువగలనా
నా స్నేహితుడా… నా యేసయ్యా (2)
విడువక నను ఎడబాయని నేస్తమా
||నీతో||

నా నీడగా నీవుండగా – భయమేమీ లేదుగా
శోధనకైనా బాధలకైనా భయపడిపోనుగా
శత్రువు నన్ను వేధించినా – నా ధైర్యం నీవేగా
లోకం నన్ను దూషించినా – నన్ను విడువవుగా
కన్నీరు తుడిచే నా నేస్తం నీవేగా
ఓదార్చి నడిపించే స్నేహితుడవు నీవేగా
||నా స్నేహితుడా||

నా తోడుగా నీవుండగా – కొదువేమి లేదుగా
కష్టములైనా నష్టములైనా – తడబడిపోనుగా
అపాయమేమి రాకుండగా – కాచేవాడవు నీవేగా
ఎన్నటికైనా మారని నీదు – స్నేహమే మధురముగా
ప్రేమను పంచిన నా నేస్తం నీవేగా
ప్రాణాన్నే ఇచ్చిన స్నేహితుడవు నీవేగా
||నా స్నేహితుడా||


`
  const englishLyrics = `Neetho Sneham Ne Maruvagalanaa
Ninnu Vidachi Nenu Undagalanaa
Neetho Sneham Ne Maruvagalanaa
Naa Snehithudaa… Naa Yesayyaa (2)
Viduvaka Nanu Edabaayani Nesthamaa
||Neetho||

Naa Needagaa Neevundagaa – Bhayamemi Ledugaa
Shodhanakainaa Baadhalakainaa Bhayapadiponugaa
Shathruvu Nannu Vedhinchinaa – Naa Dhairyam Neevegaa
Lokam Nannu Dooshinchinaa – Nannu Viduvavugaa
Kanneeru Thudiche Naa Nestham Neevegaa
Odaarchi Nadipinche Snehithudavu Neevegaa
||Naa Snehithudaa||

Naa Thodugaa Neevundagaa – Koduvemi Ledugaa
Kashtamulainaa Nashtamulainaa – Thadabadiponugaa
Apaayamemi Raakundagaa – Kaachevaadavu Neevegaa
Ennatikaina Maarani Needu – Snehame Madhuramugaa
Premanu Panchina Naa Nestham Neevegaa
Praananne Ichchina Snehithudavu Neevegaa
||Naa Snehithudaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Naa Snehithudaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Naa Snehithudaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
