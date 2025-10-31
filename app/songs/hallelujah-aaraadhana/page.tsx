import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Hallelujah Aaraadhana."
}

export default function SongPage() {
  const teluguTitle = "హల్లెలూయా ఆరాధన"
  const englishTitle = "Hallelujah Aaraadhana."
  const teluguLyrics = `హల్లెలూయా ఆరాధన
రాజాధి రాజు యేసునకే
మహిమయు ఘనతయు
సర్వాధికారి క్రీస్తునకే (2)
చప్పట్లు కొట్టుచూ – పాటలు పాడుచూ
ఆ ప్రభుని కీర్తించెదం
నాట్యము చేయుచు – ఉత్సాహ ధ్వనులతో
స్తోత్రార్పణ చేసెదం
||హల్లెలూయా||

రూపింప బడక ముందే
నన్ను ఎరిగితివి
నా పాదములు జారకుండా
రక్షించి నడిపితివి (2)
||చప్పట్లు||

అభిషేక వస్త్రము నిచ్చి
వీరులుగా చేసితివి
అపవాది క్రియలను జయించే
ప్రార్థన శక్తినిచ్చితివి (2)
||చప్పట్లు||


`
  const englishLyrics = `Hallelooyaa Aaraadhana
Raajaadhi Raaju Yesunake
Mahimayu Ghanathayu
Sarvaadhikaari Kreesthunake (2)
Chappatlu Kottuchu – Paatalu Paaduchu
Aa Prabhuni Keerthinchedam
Naatyamu Cheyuchu – Uthsaaha Dhwanulatho
Sthothraarpana Chesedam
||Hallelooyaa||

Roopimpa Badaka Munde
Nannu Erigithivi
Naa Paadamulu Jaarakundaa
Rakshinchi Nadipithivi (2)
||Chappatlu||

Abhisheka Vasthramu Nichchi
Veerulugaa Chesithivi
Apavaadi Kriyalanu Jayinche
Praarthana Shakthinichchithivi (2)
||Chappatlu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Hallelujah Aaraadhana."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Hallelujah Aaraadhana."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
