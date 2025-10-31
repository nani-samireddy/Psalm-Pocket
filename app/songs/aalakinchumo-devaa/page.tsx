import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Aalakinchumo Devaa."
}

export default function SongPage() {
  const teluguTitle = "ఆలకించుమో దేవా"
  const englishTitle = "Aalakinchumo Devaa."
  const teluguLyrics = `ఆలకించుమో దేవా మా ఆక్రందనను
కోల్పోతిమయ్యా మా ఆత్మీయులను (2)
మా ధైర్యము నీవై – మము నడిపించుము తండ్రి
బలహీనులమైన మమ్ము బలపరచుమయ్యా…
భూదిగoతముల నుండి మొరపెట్టుచున్నాము
మా ప్రార్థన ఆలకించుమో దేవా (2)
మా కనులెత్తుచున్నాము కనికరించుము
నీ రాకడకు మమ్ము సిధ్ధపరచుము
అంధకారము అలముకొన్న – ఈ లోకములో
గొప్ప వెలుగుగా మమ్ము ఉండనిమ్ము
||ఆలకించుమో||


`
  const englishLyrics = `Aalakinchumo Devaa Maa Aakrandananu
Kolpothimayyaa Maa Aathmeeyulanu (2)
Maa Dhairyamu Neevai – Mamu Nadipinchumu Thandri
Balaheenulamaina Mammu Balaparachumayyaa…
Bhoodiganthamula Nundi Morapettuchunnaamu
Maa Praardhana Aalakinchumo Devaa (2)
Maa Kanuletthuchunnaamu Kanikarinchumu
Nee Raakadaku Mammu Siddhaparachumu
Andhakaaramu Alamukonna – Ee Lokamulo
Goppa Velugugaa Mammu Undanimmu
||Aalakinchumo||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Aalakinchumo Devaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Aalakinchumo Devaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
