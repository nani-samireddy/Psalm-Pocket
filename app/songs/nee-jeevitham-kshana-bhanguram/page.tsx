import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Nee Jeevitham Kshana Bhanguram."
}

export default function SongPage() {
  const teluguTitle = "నీ జీవితం క్షణ భంగురం"
  const englishTitle = "Nee Jeevitham Kshana Bhanguram."
  const teluguLyrics = `నీ జీవితం క్షణ భంగురం
గమ్యంబులేని వేదనల వలయం (2)
నీ పాప హృదయం తెరువుము ఈ క్షణం (2)
దేవుని ప్రేమను రుచి చూడు ఈ క్షణం
||నీ జీవితం||

ఏది సత్యం ఏది నిత్యం – ఏది మాన్యం ఏది శూన్యం
సరి చూసుకో ఇప్పుడే – సరి చేసుకో (2)
ప్రభు యేసు నీ కొరకు బలి ఆయె కల్వరిలో
గమనించుమా ప్రియ నేస్తమా (2)
||నీ జీవితం||

కష్టాలు ఎన్నైనా నష్టాలు ఎదురైనా
నీ సర్వ భారమంతా – యేసు పైన వేయుమా (2)
నీ హృదయ భారం తీరును ఈ క్షణం
దిగులు పడకుమా ప్రియ నేస్తమా (2)
||నీ జీవితం||


`
  const englishLyrics = `Nee Jeevitham Kshana Bhanguram
Gamyambuleni Vedhanala Valayam (2)
Nee Paapa Hrudayam Theruvumu Ee Kshanam (2)
Devuni Premanu Ruchi Choodu Ee Kshanam
||Nee Jeevitham||

Aedhi Sathyam Aedhi Nithyam – Aedhi Maanyam Aedhi Shoonyam
Sari Choosuko Ippude – Sari Chesuko (2)
Prabhu Yesu Nee Koraku Bali Aaye Kalvarilo
Gamaninchumaa Priya Nesthamaa (2)
||Nee Jeevitham||

Kashtaalu Ennainaa Nashtaalu Edurainaa
Nee Sarva Bhaaramanthaa – Yesu Paina Veyumaa (2)
Nee Hrudaya Bhaaram Theerunu Ee Kshanam
Digulu Padakumaa Priya Nesthamaa (2)
||Nee Jeevitham||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Nee Jeevitham Kshana Bhanguram."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Nee Jeevitham Kshana Bhanguram."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
