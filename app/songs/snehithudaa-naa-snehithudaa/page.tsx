import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Snehithudaa Naa Snehithudaa."
}

export default function SongPage() {
  const teluguTitle = "స్నేహితుడా నా స్నేహితుడా"
  const englishTitle = "Snehithudaa Naa Snehithudaa."
  const teluguLyrics = `
స్నేహితుడా నా స్నేహితుడా
నా ప్రాణ స్నేహితుడా
ఆపదలో నన్నాదుకొనే
నిజమైన స్నేహితుడా (2)
నన్నెంతో ప్రేమించినావు
నాకోసం మరణించినావు (2)
మరువగలనా నీ స్నేహము
మరచి ఇల నే మనగలనా (2)
||స్నేహితుడా||

నా ప్రాణ ప్రియుడా నీ కోసమే
నే వేచానే నిరతం నీ తోడుకై (2)
ఇచ్చెదన్ నా సర్వస్వము
నాకున్న ఆశలు ఈడేర్చుము (2)
||స్నేహితుడా||

కన్నీటితో ఉన్న నన్ను
కరుణించి నను పలుకరించావు (2)
మండిన ఎడారిలోన
మమత వెల్లువ కురిపించినావు (2)
||స్నేహితుడా||



`
  const englishLyrics = `
Snehithudaa Naa Snehithudaa
Naa Praana Snehithudaa
Aapadalo Nannaadukone
Nijamaina Snehithudaa (2)
Nannentho Preminchinaavu
Naakosam Maraninchinaavu (2)
Maruvagalanaa Nee Snehamu
Marachi Ila Ne Managalanaa (2)
||Snehithudaa||

Naa Praana Priyuda Nee Kosame
Ne Vechaane Niratham Nee Thodukai (2)
Ichchedan Naa Sarvasvamu
Naakunna Aashalu Eederchumu (2)
||Snehithudaa||

Kanneetitho Unna Nannu
Karuninchi Nanu Palukarinchaavu (2)
Mandina Edaarilona
Mamatha Velluva Kuripinchinaavu (2)
||Snehithudaa||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Snehithudaa Naa Snehithudaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Snehithudaa Naa Snehithudaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
