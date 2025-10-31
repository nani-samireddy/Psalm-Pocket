import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Nashiyinchedi Lokamlo."
}

export default function SongPage() {
  const teluguTitle = "నశియించెడి లోకంలో"
  const englishTitle = "Nashiyinchedi Lokamlo."
  const teluguLyrics = `నశియించెడి లోకంలో – వసియించవు కలకాలం
మేలైనది చేపట్టి – సాగించు నీ పయనం – (2)
అది నాదంటూ ఇది నాదంటూ – ఆనందం కోల్పోతూ
పరమార్ధం గ్రహియించకనే – గతియించిపోతావా
||నశియించెడి||

కాలంతో పాటుగా కృశియించును శరీరం
మరణం కబళించును ఏ ఘడియలోనైనా (2)
క్రీస్తు దారిలో సాగి – నిత్య రాజ్యమే చేరి (2)
వసియించు కలకాలం – సత్యమైన లోకంలో
||నశియించెడి||

నిలచిపోవును మహిలోన బంధాలన్ని
మట్టిలో కలియును దేహం రిక్త హస్తాలతో (2)
ఇకనైనా తేరుకొని – గ్రహియించు సత్యాన్ని (2)
యేసులోకి మళ్ళించు – నీ జీవిత గమనాన్ని
||నశియించెడి||


`
  const englishLyrics = `Nashiyinchedi Lokamlo – Vasiyinchavu Kala Kaalam
Melainadi Chepatti – Saaginchu Nee Payanam – (2)
Adi Naadantu Idi Naadantu – Aanandam Kolpothu
Paramaardham Grahiyinchakane – Gathiyinchipothaavaa
||Nashiyinchedi||

Kaalamtho Paatugaa Krushiyinchunu Shareeram
Maranam Kabalinchunu Ae Ghadiyalonainaa (2)
Kreesthu Daarilo Saagi – Nithya Raajyame Cheri (2)
Vasiyinchu Kala Kaalam – Sathyamaina Lokamlo
||Nashiyinchedi||

Nilachipovunu Mahilona Bandhaalanni
Mattilo Kaliyunu Deham Riktha Hasthaalatho (2)
Ikanaina Therukoni – Grahiyinchu Sathyaanni (2)
Yesuloki Mallinchu – Nee Jeevitha Gamanaanni
||Nashiyinchedi||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Nashiyinchedi Lokamlo."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Nashiyinchedi Lokamlo."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
