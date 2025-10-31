import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Praaneshwara."
}

export default function SongPage() {
  const teluguTitle = "ప్రాణేశ్వర"
  const englishTitle = "Praaneshwara."
  const teluguLyrics = `
ప్రాణేశ్వర – ప్రభు దైవకుమార
ప్రణుతింతును నిన్నే- ఆశతీర
||ప్రాణేశ్వర||

నా ఆత్మతో పాటలు పాడ – నీ కృపలే నాకు హేతువులాయె (2)
నిత్య నిబంధన నీతో చేసి – నీ పాద సన్నిధి చేరియున్నానే (2)
||ప్రాణేశ్వర||

నా ఊటలన్నియు నీ యందేనని – వాద్యము వాయించి పాడెదను (2)
జీవిత కాలమంతా నిన్నే స్తుతించి – సాగెద నూతన యెరూషలేము (2)
||ప్రాణేశ్వర||

కమనీయమైన నీ దర్శనము – కలనైనను మెలకువనైన (2)
కనబడినా నా ఆశలు తీరవే – కనిపెట్టుచుంటిని కడబూరధ్వనికి (2)
||ప్రాణేశ్వర||



`
  const englishLyrics = `
Praaneshwara – Prabhu Daiva Kumaara
Pranuthinthunu Ninne – Aasha Theera
||Praaneshwara||

Naa Aathmatho Paatalu Paada
Nee Krupale Naaku Hethuvulaaye (2)
Nithya Nibandhana Neetho Chesi
Nee Paada Sannidhi Cheri Yunnaane (2)
||Praaneshwara||

Naa Ootalanniyu Nee Yandenani
Vaadyamu Vaayinchi Paadedanu (2)
Jeevitha Kaalamanthaa Ninne Sthuthinchi
Saageda Noothana Yerushalemu (2)
||Praaneshwara||

Kamaneeyamaina Nee Darshanamu
Kalanainanu Melakuvanaina (2)
Kanabadinaa Na Aashalu Theerave
Kanipettuchuntini Kada Boora Dhwaniki (2)
||Praaneshwara||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Praaneshwara."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Praaneshwara."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
