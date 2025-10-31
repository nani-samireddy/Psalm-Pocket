import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Yesuni Naamamlo Shakthi."
}

export default function SongPage() {
  const teluguTitle = "యేసుని నామంలో శక్తి"
  const englishTitle = "Yesuni Naamamlo Shakthi."
  const teluguLyrics = `
యేసుని నామంలో శక్తి ఉందని తెలుసుకో (3)
రక్షణకు విడుదలకు స్వస్థతకు (2)
||యేసుని||

ఎనలేని ప్రేమ నాపై చూపించితివే
నీ బలియాగం నన్ను రక్షించెనే (3)
రక్షణ విడుదల స్వస్థత (2)
కుమ్మరించుము నీ ఆత్మను
వేచియున్నాము నీ రాకకై (3)
||రక్షణకు||



`
  const englishLyrics = `
Yesuni Naamamlo Shakthi Undani Thelusuko (3)
Rakshanaku Vidudalaku Swasthathaku (2)
||Yesuni||

Enaleni Prema Naapai Choopinchithive
Nee Baliyaagam Nannu Rakshinchene (3)
Rakshana Vidudala Swasthatha (2)
Kummarinchumu Nee Aathmanu
Vechiyunnaamu Nee Raakakai (3)
||Rakshanaku||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Yesuni Naamamlo Shakthi."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Yesuni Naamamlo Shakthi."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
