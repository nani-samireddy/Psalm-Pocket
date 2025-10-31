import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Nithyam Nilichedi Nee Preme."
}

export default function SongPage() {
  const teluguTitle = "నిత్యం నిలిచేది నీ ప్రేమే"
  const englishTitle = "Nithyam Nilichedi Nee Preme."
  const teluguLyrics = `నిత్యం నిలిచేది – నీ ప్రేమే యేసయ్యా
నిలకడగా ఉండేది – నీ మాటే యేసయ్యా  (2)
నాతో ఉండేది – నీ స్నేహం యేసయ్యా
నాలో ఉండేది – నీ పాటే యేసయ్యా (2)
||నిత్యం||

మంటి పురుగునైనా నన్ను ఎన్నుకుంటివి
విలువలేని నా బ్రతుకునకు ప్రేమ పంచినావు  (2)
నీకెవరూ సాటే రారయ్యా
నీకంటే లోకంలో ఘనులెవరేసయ్యా (2)
||నిత్యం||

ఈ లోక స్నేహాలన్నీ మోసమే కదా
అలరించే అందాలన్నీ వ్యర్థమే కదా  (2)
నిజమైన స్నేహం నీదయ్యా
నీ స్నేహం లేకుంటే నా బ్రతుకే వ్యర్థమయ్యా (2)
||నిత్యం||


`
  const englishLyrics = `Nithyam Nilichedi Nee Preme Yesayyaa
Nilakadagaa Undedi Nee Maate Yesayyaa (2)
Naatho Undedi – Nee Sneham Yesayyaa
Naalo Undedi – Nee Paate Yesayyaa (2)
||Nithyam||

Manti Purugunainaa Nannu Ennukuntivi
Viluvaleni Naa Brathukunaku Prema Panchinaavu (2)
Neekevaru Saate Raarayyaa
Nee Kante Lokamlo Ghanulevaresayyaa (2)
||Nithyam||

Ee Loka Snehaalanni Mosame Kadaa
Alarinche Andaalanni Vyardhame Kadaa (2)
Nijamaina Sneham Needayyaa
Nee Sneham Lekunte Naa Brathuke Vyardhamayyaa (2)
||Nithyam||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Nithyam Nilichedi Nee Preme."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Nithyam Nilichedi Nee Preme."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
