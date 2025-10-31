import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Samardhavanthudavaina."
}

export default function SongPage() {
  const teluguTitle = "సమర్ధవంతుడవైన"
  const englishTitle = "Samardhavanthudavaina."
  const teluguLyrics = `సమర్ధవంతుడవైన నా యేసయ్యా
సమస్తము నీకు సాధ్యమేనయ్యా (2)
నా స్తుతి యాగము నీకే
నా ప్రాణార్పణ నీకే
నా సర్వస్వము నీకే
నా జీవన గానము నీకే
||సమర్ధ||

పచ్చిక పట్టులలో నన్ను పదిలముగా
ఉంచువాడవు నీవే యేసయ్యా
ఆత్మ జలములను నవ్యముగా
ఇచ్చువాడవు నీవే యేసయ్యా (2)
నే వెళ్ళు మార్గమునందు నా పాదము జారకుండా (2)
దూతల చేతులలో
నన్ను నిలుపువాడవు నీవే యేసయ్యా (2) నీ
||సమర్ధ||

శత్రువు చరలోనుండి నను భద్రముగా
నిల్పువాడవు నీవే యేసయ్యా
రక్షణ వస్త్రమును నిత్యము నాపై
కప్పువాడవు నీవే యేసయ్యా (2)
జీవించు దినములన్నియు నాలో పాపము ఉండకుండా (2)
రక్తపు బిందువుతో
నన్ను కడుగువాడవు నీవే యేసయ్యా (2) నీ
||సమర్ధ||


`
  const englishLyrics = `Samardhavanthudavaina Naa Yesayyaa
Samasthamu Neeku Saadhyamenayyaa (2)
Naa Sthuthi Yaagamu Neeke
Naa Praanaarpana Neeke
Naa Sarvasvamu Neeke
Naa Jeevana Gaanamu Neeke
||Samardha||

Pachchika Pattulalo Nannu Padilamugaa
Unchuvaadavu Neeve Yesayyaa
Aathma Jalamulanu Navyamugaa
Ichchuvaadavu Neeve Yesayyaa (2)
Ne Vellu Maargamunandu Naa Paadamu Jaarakundaa (2)
Doothala Chethulalo
Nannu Nilupuvaadavu Neeve Yesayyaa (2) Nee
||Samardha||

Shathruvu Charalonundi Nanu Bhadramugaa
Nilpuvaadavu Neeve Yesayyaa
Rakshana Vasthramunu Nithyamu Naapai
Kappuvaadavu Neeve Yesayyaa (2)
Jeevinchu Dinamulanniyu Naalo Paapamu Undakundaa (2)
Rakthapu Binduvutho
Nannu Kaduguvaadavu Neeve Yesayyaa (2) Nee
||Samardha||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Samardhavanthudavaina."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Samardhavanthudavaina."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
