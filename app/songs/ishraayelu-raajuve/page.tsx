import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Ishraayelu Raajuve."
}

export default function SongPage() {
  const teluguTitle = "ఇశ్రాయేలు రాజువే"
  const englishTitle = "Ishraayelu Raajuve."
  const teluguLyrics = `ఇశ్రాయేలు రాజువే
నా దేవా నా కర్తవే
నే నిన్ను కీర్తింతును
మేలులన్ తలంచుచు (2)
యేసయ్యా… యేసయ్యా… (2)
వందనం యేసు నాథా
నీ గొప్ప మేలులకై
వందనం యేసు నాథా
నీ గొప్ప ప్రేమకై
ఎన్నెన్నో శ్రమలలో
నీ చేతితో నన్నెత్తి
ముందుకు సాగుటకు
బలమును ఇచ్చితివి (2)
||యేసయ్యా||

ఏమివ్వగలను నేను
విరిగి నలిగిన మనస్సునే
రక్షణలో సాగెదను
నా జీవితాంతము (2)
||యేసయ్యా||


`
  const englishLyrics = `Ishraayelu Raajuve
Naa Devaa Naa Karthave
Ne Ninnu Keerthinthunu
Melulan Thalanchuchu (2)
Yesayyaa… Yesayyaa… (2)
Vandanam Yesu Naathaa
Nee Goppa Melulakai
Vandanam Yesu Naathaa
Nee Goppa Premakai
Ennenno Shramalalo
Nee Chethitho Nannetthi
Munduku Saagutaku
Balamunu Ichchithivi (2)
||Yesayyaa||

Emivvagalanu Nenu
Virigi Naligina Manassune
Rakshanalo Saagedanu
Naa Jeevithaanthamu (2)
||Yesayyaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Ishraayelu Raajuve."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Ishraayelu Raajuve."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
