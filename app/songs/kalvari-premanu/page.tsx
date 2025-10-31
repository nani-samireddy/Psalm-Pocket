import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Kalvari Premanu."
}

export default function SongPage() {
  const teluguTitle = "కల్వరి ప్రేమను"
  const englishTitle = "Kalvari Premanu."
  const teluguLyrics = `కల్వరి ప్రేమను తలంచునప్పుడు
కలుగుచున్నది దుఃఖం
ప్రభువా నీ శ్రమలను ధ్యానించునప్పుడు
పగులుచున్నది హృదయం (2)
గెత్సేమనే అను తోటలో
విలపించుచు ప్రార్ధించు ధ్వని (2)
నలువైపులా వినబడుచున్నది
పగులుచున్నవి మా హృదయములు
కలుగుచున్నది దుఃఖం
సిలువపై నలుగ గొట్టిననూ
అనేక నిందలు మోపిననూ (2)
ప్రేమతో వారిని మన్నించుటకై
ప్రార్ధించిన ప్రియ యేసు రాజా
మమ్మును నడిపించుము
||కల్వరి||

మమ్మును నీవలె మార్చుటకై
నీ జీవమును ఇచ్చితివి (2)
నేలమట్టుకు తగ్గించుకొని
సమర్పించితివి కరములను
మమ్మును నడిపిపంచుము
||కల్వరి||


`
  const englishLyrics = `Kalvari Premanu Thalanchunappudu
Kaluguchunnadi Dukham
Prabhuvaa Nee Shramalanu Dhyaaninchunappudu
Paguluchunnadi Hrudayam (2)
Gethsemane Anu Thotalo
Vilapinchuchu Praardhinchu Dhwani (2)
Naluvaipulaa Vinabaduchunnadi
Paguluchunnavi Maa Hrudayamulu
Kaluguchunnadi Dukham
Siluvaapai Naluga Gottinanu
Aneka Nindalu Mopinanu (2)
Prematho Vaarini Manninchutakai
Praardhinchina Priya Yesu Raajaa
Mammunu Nadipinchumu
||Kalvari||

Mammunu Neevale Maarchutakai
Nee Jeevamunu Ichchithivi (2)
Nelamattuku Thagginchukoni
Samarpinchithivi Karamulanu
Mammunu Nadipipnchumu
||Kalvari||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Kalvari Premanu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Kalvari Premanu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
