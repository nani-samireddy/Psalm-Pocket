import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Naa Devuni Krupavalana."
}

export default function SongPage() {
  const teluguTitle = "నా దేవుని కృపవలన"
  const englishTitle = "Naa Devuni Krupavalana."
  const teluguLyrics = `
నా దేవుని కృపవలన
సమస్తము సమకూడి జరుగును (2)
నాకు లేమి లేనే లేదు
అపాయమేమియు రానే రాదు (2)
||నా దేవుని||

కరువులో కష్టాలలో
ఆయనే నన్ను బలపరుచును (2)
ఆయనే నన్ను బలపరుచును
ఆయనే నన్ను ఘనపరుచును (2)
||నా దేవుని||

శ్రమలలో శోధనలో
ఆయనే నాకు ఆశ్రయము (2)
ఆయనే నాకు ఆశ్రయము
ఆయనే నాకు అతిశయము (2)
||నా దేవుని||

ఇరుకులో ఇబ్బందిలో
ఆయనే నన్ను విడిపించును (2)
ఆయనే నన్ను విడిపించును
ఆయనే నన్ను నడిపించును (2)
||నా దేవుని||



`
  const englishLyrics = `
Naa Devuni Krupavalana
Samasthamu Samakoodi Jarugunu (2)
Naaku Lemi Lene Ledu
Apaayamemiyu Raane Raadu (2)
||Naa Devuni||

Karuvulo Kashtaalalo
Aayane Nannu Balaparuchunu (2)
Aayane Nannu Balaparuchunu
Aayane Nannu Ghanaparuchunu (2)
||Naa Devuni||

Shramalalo Shodhanalo
Aayane Naaku Aashrayamu (2)
Aayane Naaku Aashrayamu
Aayane Naaku Athishayamu (2)
||Naa Devuni||

Irukulo Ibbandilo
Aayane Nannu Vidipinchunu (2)
Aayane Nannu Vidipinchunu
Aayane Nannu Nadipinchunu (2)
||Naa Devuni||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Naa Devuni Krupavalana."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Naa Devuni Krupavalana."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
