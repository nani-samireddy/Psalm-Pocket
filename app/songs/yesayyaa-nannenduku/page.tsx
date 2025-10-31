import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Yesayyaa Nannenduku."
}

export default function SongPage() {
  const teluguTitle = "యేసయ్యా నన్నెందుకు"
  const englishTitle = "Yesayyaa Nannenduku."
  const teluguLyrics = `యేసయ్యా.. నన్నెందుకు ఎన్నుకున్నావయ్యా
తెలుపుము నీ చిత్తము నా యెడల – (2)
||యేసయ్యా||

ఏ దరి కానక తిరిగిన నన్ను
నీ కౌగిటిలో చేర్చుకున్నావయ్యా (2)
ఏమి నీ ప్రేమా – ఏమి నీ కృప నా యెడల (2)
ఏమి నీ కృప నా యెడల
||యేసయ్యా||

చనిపోయిన స్థితిలో పడిపోయిన నన్ను
నీ జీవము నొసగి బ్రతికించావయ్యా (2)
ఏమి నీ దాక్షిణ్యం – ఏమి నీ దయ నా యెడల (2)
ఏమి నీ దయ నా యెడల
||యేసయ్యా||

శోధనా బాధలో కృంగిన నన్ను
నిరీక్షణ నొసగి బలపరచావయ్యా (2)
ఏమి నీ ఆదరణ – ఏమి నీ ఆశ నా యెడల (2)
ఏమి నీ ఆశ నా యెడల
||యేసయ్యా||


`
  const englishLyrics = `Yesayyaa.. Nannenduku Ennukunnaavayyaa
Thelupumu Nee Chitthamu Naa Yedala – (2)
||Yesayyaa||

Ae Dari Kaanaka Thirigina Nannu
Nee Kougitilo Cherchukunnaavayaa (2)
Emi Nee Premaa – Emi Nee Krupa Naa Yedala (2)
Emi Nee Krupa Naa Yedala
||Yesayyaa||

Chanipoyina Sthithilo Padipoyina Nannu
Nee Jeevamu Nosagi Brathikinchaavayyaa (2)
Emi Nee Daakshinyam – Emi Nee Daya Naa Yedala (2)
Emi Nee Daya Naa Yedala
||Yesayyaa||

Shodhanaa Baadhalo Krungina Nannu
Nireekshana Nosagi Balaparachaavayyaa (2)
Emi Nee Aadarana – Emi Nee Aasha Naa Yedala (2)
Emi Nee Aasha Naa Yedala
||Yesayyaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Yesayyaa Nannenduku."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Yesayyaa Nannenduku."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
