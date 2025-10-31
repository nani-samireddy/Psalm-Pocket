import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Chiru Divvela Velugulatho."
}

export default function SongPage() {
  const teluguTitle = "చిరు దివ్వెల వెలుగులతో"
  const englishTitle = "Chiru Divvela Velugulatho."
  const teluguLyrics = `
చిరు దివ్వెల వెలుగులతో
నీ దివ్య కాంతులతో
నను బ్రోవ రావయ్యా
కంటి పాపలా.. నను కాన రావయ్యా (2)
యేసయ్యా.. యేసయ్యా.. (2)
నను బ్రోవ రావయ్యా
నను కాన రావయ్యా (2)
ఆ లోయలో… క్రమ్మిన చీకటిలో
ఈ ఇలలో… నిరాశల వెల్లువలో (2)
దహించివేస్తున్న అవమానము
కరువైపోయిన సమాధానము (2)
పగిలిన హృదయము
కన్నీటి ధారల సంద్రము (2)
ఎగసి పడుతున్న కెరటము
కానరాని గమ్యము (2)
||చిరు||

ఏకమైన ఈ లోకము
వేధిస్తున్న విరోధము
దూరమవుతున్న బంధము
తాళలేను ఈ నరకము (2)
ఈదలేని ప్రవాహము
చేరువైన అగాధము (4)
||చిరు||



`
  const englishLyrics = `
Chiru Divvela Velugulatho
Nee Divya Kaanthulatho
Nanu Brova Raavayyaa
Kanti Paapalaa.. Nanu Kaana Raavayyaa (2)
Yesayyaa.. Yesayyaa.. (2)
Nanu Brova Raavayyaa
Nanu Kaana Raavayyaa (2)
Aa Loyalo… Krammina Cheekatilo
Ee Ilalo… Niraashala Velluvalo (2)
Dahinchivesthunna Avamaanamu
Karuvaipoyina Samaadhaanamu (2)
Pagilina Hrudayamu
Kanneeti Dhaarala Sandramu (2)
Egasi Paduthunna Keratamu
Kaanaraani Gamyamu (2)
||Chiru||

Ekamaina Ee Lokamu
Vedhisthunna Virodhamu
Dooramauthunna Bandhamu
Thaalalenu Ee Narakamu (2)
Eedaleni Pravaahamu
Cheruvaina Agaadhamu (4)
||Chiru||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Chiru Divvela Velugulatho."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Chiru Divvela Velugulatho."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
