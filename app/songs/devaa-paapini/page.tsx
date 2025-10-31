import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Devaa Paapini."
}

export default function SongPage() {
  const teluguTitle = "దేవా పాపిని"
  const englishTitle = "Devaa Paapini."
  const teluguLyrics = `
దేవా పాపిని నిన్నాశ్రయించాను
ప్రేమ చూపించి నన్నాదుకోవయ్యా (2)
||దేవా||

అపరాధినై అంధుడనై
అపవాదితో అనుచరుడై (2)
సంచరించితి చీకటిలో
వంచన చేసితి ఎందరినో – (2)
||దేవా||

కలువరిలో సిలువొంద
కలవరమొందె జగమంతా (2)
పాపినైన నా కొరకు
మరణమునే భరించితివి
మరణమునే జయించితివి
||దేవా||



`
  const englishLyrics = `
Devaa Paapini Ninnaashrayinchaanu
Prema Choopinchi Nannaadukovayyaa (2)
||Devaa||

Aparaadhinai Andhudanai
Apavaaditho Anucharudai (2)
Sancharinchithi Cheekatilo
Vanchana Chesithi Endarino – (2)
||Devaa||

Kaluvarilo Siluvonda
Kalavaramonde Jagamanthaa (2)
Paapinaina Naa Koraku
Maranamune Bharinchithivi
Maranamune Jayinchithivi
||Devaa||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Devaa Paapini."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Devaa Paapini."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
