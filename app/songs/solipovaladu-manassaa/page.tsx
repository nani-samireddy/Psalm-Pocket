import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Solipovaladu Manassaa."
}

export default function SongPage() {
  const teluguTitle = "సోలిపోవలదు మనస్సా"
  const englishTitle = "Solipovaladu Manassaa."
  const teluguLyrics = `సోలిపోవలదు మనస్సా సోలిపోవలదు
నిను గని పిలచిన దేవుడు విడిచిపోతాడా (2)
||సోలిపోవలదు||

ఇక్కట్టులు ఇబ్బందులు నిన్ను
చుట్టుముట్టినా (2)
ప్రియుడు నిన్ను చేరదీసిన
ఆనందం కాదా (2)
||సోలిపోవలదు||

శోధనలను జయించినచో
భాగ్యవంతుడవు (2)
జీవ కిరీటం మోయువేళ
ఎంతో సంతోషము (2)
||సోలిపోవలదు||

వాక్కు ఇచ్చిన దేవుని నీవు
పాడి కొనియాడు (2)
తీర్చి దిద్దే ఆత్మ నిన్ను
చేరే ప్రార్ధించు (2)
||సోలిపోవలదు||



`
  const englishLyrics = `Solipovaladu Manassaa Solipovaladu
Ninu Gani Pilachina Devudu Vidichipothaadaa (2)
||Solipovaladu||

Ikkatulu Ibbandulu
Ninnu Chuttumuttinaa (2)
Priyudu Ninnu Cheradeesina
Aanandam Kaadaa (2)
||Solipovaladu||

Shodhanalanu Jayinchinacho
Bhaagyavanthudavu (2)
Jeeva Kireetam Moyuvela
Entho Santhoshamu (2)
||Solipovaladu||

Vaakku Ichchina Devuni Neevu
Paadi Koniyaadu (2)
Theerchi Didde Aathma Ninnu
Chere Praardhinchu (2)
||Solipovaladu||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Solipovaladu Manassaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Solipovaladu Manassaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
