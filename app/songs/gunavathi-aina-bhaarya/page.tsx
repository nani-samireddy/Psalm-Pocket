import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Gunavathi Aina Bhaarya."
}

export default function SongPage() {
  const teluguTitle = "గుణవతి అయిన భార్య"
  const englishTitle = "Gunavathi Aina Bhaarya."
  const teluguLyrics = `గుణవతి అయిన భార్య
దొరుకుట అరుదురా (2)
ఆమె మంచి ముత్యము కన్న విలువైందిరా
జీవితాంతము…
జీవితాంతము తోడురా
వెన్నెల బాటరా (2)
వెన్నెల బాటరా (4)
||గుణవతి||

అలసినపుడు తల్లిలా
కష్టాలలో చెల్లిలా (2)
సుఖ దుఃఖములలో భార్యగా (2)
భర్త కన్నుల మేడరా
||జీవితాంతము||

మరచిపోనిది మాసిపోనిది
పెండ్లనే బంధము (2)
మరచిపోకుమా జీవితమున (2)
పెండ్లి నాటి ప్రమాణము
||జీవితాంతము||


`
  const englishLyrics = `Gunavathi Aina Bhaarya
Dorukuta Aruduraa (2)
Aame Manchi Muthyamu Kanna Viluvaindiraa
Jeevithaanthamu…
Jeevithaanthamu Thoduraa
Vennela Baataraa (2)
Vennela Baataraa (4)
||Gunavathi||

Alasinapudu Thallilaa
Kashtaalalo Chellilaa (2)
Sukha Dukhamulalo Bhaaryagaa (2)
Bhartha Kannula Medaraa
||Jeevithaanthamu||

Marachiponidi Maasiponidi
Pendlane Bandhamu (2)
Marachipokumaa Jeevithamuna (2)
Pendli Naati Pramaanamu
||Jeevithaanthamu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Gunavathi Aina Bhaarya."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Gunavathi Aina Bhaarya."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
