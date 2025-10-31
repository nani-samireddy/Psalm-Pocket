import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Nuvvevaro Yesu."
}

export default function SongPage() {
  const teluguTitle = "నువ్వెవరో యేసు"
  const englishTitle = "Nuvvevaro Yesu."
  const teluguLyrics = `ఈ లోకం కన్నా మిన్నగా
నా బంధం కన్నా అండగా
అన్నీ నీవై నిలిచి
నను వెదకి వచ్చితివే
నువ్వెవరో యేసు నువ్వెవరో…
నా తల్లి కన్నా నీవే
నా తండ్రి కన్నా నీవే
నా అండ దండ తోడు నీడ నీవై
నన్ను కాచితివే
ఈ లోకం కన్నా మిన్నగా
నా బంధం కన్నా అండగా
అన్నీ నీవై నిలిచి
నను వెదకి వచ్చితివే
నా తల్లి నను మరచే
నేనెన్నో సార్లు ఏడ్చే
నీవు నన్ను మరువక
నా ప్రక్కన ఉంటివే
నా కన్నుల్లోని నీళ్లు నిను మసక చేసెనే
నా కంటి నీరు తుడిచి నేనున్నానంటివే
||ఈ లోకం||

నా తండ్రి నను విడచే
నేనొంటరినై నడచే
నీవు నన్ను విడువక
నా చెంత నడచితివే
ఎవరు లేరనే బాధలో నిన్నే కానకపోయే
తుళ్ళిపడిన వెంటనే నన్నాదుకొంటివే
(యేసు) నువ్వేలే నా సర్వం – (2)
||నా తల్లి||


`
  const englishLyrics = `Ee Lokam Kannaa Minnagaa
Naa Bandham Kannaa Andagaa
Anni Neevai Nilachi
Nanu Vedaki Vachchithive
Nuvvevaro Yesu Nuvvevaro…
Naa Thalli Kannaa Neeve
Naa Thandri Kannaa Neeve
Naa Anda Dhanda Thodu Needa Neevai
Nannu Kaachithive
Ee Lokam Kannaa Minnagaa
Naa Bandham Kannaa Andagaa
Anni Neevai Nilachi
Nanu Vedaki Vachchithive
Naa Thalli Nanu Marache
Nenenno Saarlu Aedche
Neevu Nannu Maruvaka
Naa Prakkana Untive
Naa Kannulloni Neellu Ninu Masaka Chesene
Naa Kanti Neeru Thudichi Nenunnaanantive
||Ee Lokam||

Naa Thandri Nanu Vidache
Nenontarinai Nadache
Neevu Nannu Viduvaka
Naa Chentha Nadachithive
Evaru Lerane Baadhalo Ninne Kaanakapoye
Thullipadina Ventane Nannaadhukontive
(Yesu) Nuvvele Naa Sarvam – (2)
||Naa Thalli||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Nuvvevaro Yesu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Nuvvevaro Yesu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
