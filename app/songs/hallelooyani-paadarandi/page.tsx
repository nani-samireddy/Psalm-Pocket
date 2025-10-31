import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Hallelooyani Paadarandi."
}

export default function SongPage() {
  const teluguTitle = "హల్లేలూయని పాడరండి"
  const englishTitle = "Hallelooyani Paadarandi."
  const teluguLyrics = `హల్లేలూయని పాడరండి
విజయుడైన యేసునకు (2)
మరణము గెలిచె గదా
మహిమతో లేచె గదా (2)
||హల్లేలూయని||

పాప బలము మరణ భయము
లేదు ఈ జగతిలో (2)
మరణపు ముళ్ళు విరిచివేసెను (2)
నిత్య జీవమిచ్చెనుగా
||హల్లేలూయని||

ఖాళి సమాధి కనుపరచెనుగా
పునరుత్తాన వార్తను (2)
జీవము నిండిన దేవుడిలలో (2)
యేసు క్రీస్తు ప్రభువొక్కడే
||హల్లేలూయని||


`
  const englishLyrics = `Hallelooyani Paadarandi
Vijayudaina Yesunaku (2)
Maranamu Geliche Gadhaa
Mahimatho Leche Gadhaa (2)
||Hallelooyani||

Paapa Balamu Marana Bhayamu
Ledhu Ee Jagathilo (2)
Maranapu Mullu Virichivesenu (2)
Nithya Jeevamichchenugaa
||Hallelooyani||

Khaali Samaadhi Kanuparachenugaa
Punarutthana Vaarthanu (2)
Jeevamu Nindina Devudilalo (2)
Yesu Kreesthu Prabhuvokkade
||Hallelooyani||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Hallelooyani Paadarandi."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Hallelooyani Paadarandi."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
