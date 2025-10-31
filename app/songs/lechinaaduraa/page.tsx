import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Lechinaaduraa."
}

export default function SongPage() {
  const teluguTitle = "లేచినాడురా"
  const englishTitle = "Lechinaaduraa."
  const teluguLyrics = `లేచినాడురాసమాధి గెలచినాడురా (2) యేసులేతునని తా చెప్పినట్లు (2)లేఖనములలో పలికినట్లు
||లేచినాడురా||

భద్రముగా సమాధిపైనపెద్ద రాతిని ఉంచిరి భటులు (2)ముద్ర వేసి రాత్రి అంతా (2)నిద్ర లేక కావలియుండ
||లేచినాడురా||

పాప భారము లేదు మనకుమరణ భయము లేదు మనకు (2)నరక బాధ లేదు మనకు (2)పరమ తండ్రి యేసు ప్రభువు
||లేచినాడురా||

యేసునందే రక్షణ భాగ్యంయేసునందే నిత్య జీవం (2)యేసునందే ఆత్మ శాంతి (2)యేసునందే మోక్ష భాగ్యం
||లేచినాడురా||

పాపులకై వచ్చినాడుపాపులను కరుణించినాడు (2)పాపులను ప్రేమించినాడు (2)ప్రాణ దానము చేసినాడు
||లేచినాడురా||


`
  const englishLyrics = `LechinaaduraaSamaadhi Gelachinaaduraa (2) YesuLethunani Thaa Cheppinatlu (2)Lekhanamulalo Palikinatlu
||Lechinaaduraa||

Bhadramugaa SamaadhipainaPedda Raathini Unchiri Bhatulu (2)Mudra Vesi Raathri Anthaa (2)Nidra Leka Kaavaliyunda
||Lechinaaduraa||

Paapa Bhaaramu Ledu ManakuMarana Bhayamu Ledu Manaku (2)Naraka Baadha Ledu Manaku (2)Parama Thandri Yesu Prabhuvu
||Lechinaaduraa||

Yesunande Rakshana BhaagyamYesunande Nithya Jeevam (2)Yesunande Aathma Shaanthi (2)Yesunande Mokshya Bhaagyam
||Lechinaaduraa||

Paapulakai VachchinaaduPaapulanu Karuninchinaadu (2)Paapulanu Preminchinaadu (2)Praana Daanamu Chesinaadu
||Lechinaaduraa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Lechinaaduraa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Lechinaaduraa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
