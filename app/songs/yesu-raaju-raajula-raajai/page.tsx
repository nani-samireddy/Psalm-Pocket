import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Yesu Raaju Raajula Raajai."
}

export default function SongPage() {
  const teluguTitle = "యేసు రాజు రాజుల రాజై"
  const englishTitle = "Yesu Raaju Raajula Raajai."
  const teluguLyrics = `యేసు రాజు రాజుల రాజై
త్వరగా వచ్చుచుండె – త్వరగా వచ్చుచుండె
హోసన్నా జయమే – హోసన్నా జయమే
హోసన్నా జయం మనకే – హోసన్నా జయం మనకే
||యేసు||

యోర్దాను ఎదురైనా
ఎర్ర సంద్రము పొంగిపొర్లినా (2)
భయము లేదు జయము మనదే (2)
విజయ గీతము పాడెదము (2)
||హోసన్నా||

శరీర రోగమైనా
అది ఆత్మీయ వ్యాధియైనా (2)
యేసు గాయముల్ స్వస్థపరచున్ (2)
రక్తమే రక్షణ నిచ్చున్ (2)
||హోసన్నా||

హల్లెలూయ స్తుతి మహిమ
ఎల్లప్పుడు హల్లెలూయ స్తుతి మహిమ (2)
యేసు రాజు మనకు ప్రభువై (2)
త్వరగా వచ్చుచుండె (2)
||హోసన్నా||


`
  const englishLyrics = `Yesu Raaju Raajula Raajai
Thvaragaa Vachchuchunde – Thvaragaa Vachchuchunde
Hosannaa Jayame – Hosannaa Jayame
Hosannaa Jayam Manake – Hosannaa Jayam Manake
||Yesu||

Yordaanu Edurainaa
Erra Sandramu Pongiporlinaa (2)
Bhayamu Ledu Jayamu Manade (2)
Vijaya Geethamu Paadedamu (2)
||Hosannaa||

Shareera Rogamainaa
Adi Aathmeeya Vyaadhiyainaa (2)
Yesu Gaayamul Swasthaparachun (2)
Rakthame Rakshana Nichchun (2)
||Hosannaa||

Hallelooya Sthuthi Mahima
Ellappudu Hallelooya Sthuthi Mahima (2)
Yesu Raaju Manaku Prabhuvai (2)
Thvaragaa Vachchuchunde (2)
||Hosannaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Yesu Raaju Raajula Raajai."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Yesu Raaju Raajula Raajai."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
