import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Naa Praanamaa Naa Sarvamaa."
}

export default function SongPage() {
  const teluguTitle = "నా ప్రాణమా నా సర్వమా"
  const englishTitle = "Naa Praanamaa Naa Sarvamaa."
  const teluguLyrics = `నా ప్రాణమా నా సర్వమా – ఆయన చేసిన
మేళ్లన్ మరువకు – మరువకుమా – (2)
||నా ప్రాణమా||

నా జీవిత గమనము – నా జీవన గమనము
నా ఎత్తైన శైలము – నా రక్షణ శృంగము
అందులకు యెహోవాకు
స్తుతిగానము చేసెదను (2)
||నా ప్రాణమా||

నా ఆలోచన కర్త – నా ఆదరణ కర్త
నా ఆశ్చర్య దుర్గము – నా ఆనంద మార్గము
అందులకు యెహోవాకు
స్తుతిగానము చేసెదను (2)
||నా ప్రాణమా||


`
  const englishLyrics = `Naa Praanamaa Naa Sarvamaa – Aayana Chesina
Mellan Maruvaku – Maruvakumaa – (2)
||Naa Praanamaa||

Naa Jeevitha Gamanamu – Naa Jeevana Gamanamu
Naa Etthaina Shailamu – Naa Rakshana Shrungamu
Andulakau Yehovaaku
Sthuthigaanamu Chesedanu (2)
||Naa Praanamaa||

Naa Aalochana Kartha – Naa Aadarana Kartha
Naa Aascharya Durgamu – Naa Aananda Maargamu
Andulakau Yehovaaku
Sthuthigaanamu Chesedanu (2)
||Naa Praanamaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Naa Praanamaa Naa Sarvamaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Naa Praanamaa Naa Sarvamaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
