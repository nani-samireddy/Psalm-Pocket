import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Thyaagamentha Chesaavu Devaa."
}

export default function SongPage() {
  const teluguTitle = "త్యాగమెంత చేసావు దేవా"
  const englishTitle = "Thyaagamentha Chesaavu Devaa."
  const teluguLyrics = `
త్యాగమెంత చేసావు దేవా
నా పాపమంత కడిగావా నేస్తం (2)
ఓ యేసయ్యా… నా నేస్తమా… (2)
||త్యాగమెంత||

గెత్సేమనే తోటలో ఒంటరివై మిగిలావా
ఒంటరి నా బ్రతుకులో ఓదార్పువయ్యావా (2)
కన్నీరు తుడిచి
కల్వరికి నడిచావా (2)
||ఓ యేసయ్యా||

తల వాల్చుటకైన నీకు తావే లేదుగా
తల్లడిల్లు నాకు త్రోవ చూపించినావా (2)
స్వస్థత నాకిచ్చి
సిలువ నీవు మోసావా (2)
||ఓ యేసయ్యా||



`
  const englishLyrics = `Thyaagamentha Chesaavu Devaa
Naa Paapamantha Kadigaava Nestham (2)
O Yesayyaa… Naa Nesthamaa… (2)
||Thyaagamentha||

Gethsemane Thotalo Ontarivai Migilaavaa
Ontari Naa Brathukulo Odarpuvayyaavaa (2)
Kanneeru Thudichi
Kalvariki Nadichaavaa (2)
||O Yesayyaa||

Thala Vaalchutakaina Neeku Thaave Ledugaa
Thalladillu Naaku Throva Choopinchinaavaa (2)
Swasthatha Naakichchi
Siluva Neevu Mosaavaa (2)
||O Yesayyaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Thyaagamentha Chesaavu Devaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Thyaagamentha Chesaavu Devaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
