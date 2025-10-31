import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Bhaaratha Deshamaa Naa Yesuke."
}

export default function SongPage() {
  const teluguTitle = "భారత దేశమా నా యేసుకే"
  const englishTitle = "Bhaaratha Deshamaa Naa Yesuke."
  const teluguLyrics = `భారత దేశమా నా యేసుకే
భారత దేశమా ప్రియ యేసుకే (2)
నువ్వు సొంతం కావాలన్నదే నా ప్రార్థన
నిను సొంతం చేయాలన్నదే నా ధ్యేయం (2)
యేసు నామమే జయము జయమని ఇహమంత మారుమ్రోగిపోవాలి
పని చేయుచున్న సాతాను శక్తులు పటా పంచలైపోవాలి (2)
భారత దేశమా నా భారత దేశమా
నా ప్రియ యేసునికే నీవు సొంతం కావాలి
భారత దేశమా నా భారత దేశమా
ఉగ్రతలోనుండి నీవు రక్షణ పొందాలి
సృష్టికర్తనే మరచి – భారత దేశమా
సృష్టిని పూజించుట తగునా – నా భారత దేశమా (2)
ఈ లోకమును సృష్టించిన యేసే – భారత దేశమా
నిను రక్షించుటకు ప్రాణం పెట్టెను – భారత దేశమా (2)
భారత దేశమా యేసుని చేరుమా
నూతన సృష్టిగ మార్చబడుదువు భారత దేశమా (2)
భారత దేశమా నా భారత దేశమా
నా ప్రియ యేసునికే నీవు సొంతం కావాలి
భారత దేశమా నా భారత దేశమా
ఉగ్రతలోనుండి నీవు రక్షణ పొందాలి
శాంతికి అధిపతి ఆ యేసే – భారత దేశమా
శాంతి రాజ్యమును స్థాపించును – నా భారత దేశమా (2)
లోకమంతయు లయమైపోవును – భారత దేశమా
లోకాశలన్నియు గతించిపోవును – భారత దేశమా (2)
భారత దేశమా యేసుని చేరుమా
శాంతి సమాధానములను పొందుము భారత దేశమా (2)
భారత దేశమా నా భారత దేశమా
నా ప్రియ యేసునికే నీవు సొంతం కావాలి
భారత దేశమా నా భారత దేశమా
ఉగ్రతలోనుండి నీవు రక్షణ పొందాలి
రాజుల రాజుగ మన యేసే – భారత దేశమా
పెండ్లి కుమారుడై రానుండె – నా భారత దేశమా (2)
యేసుని నమ్మిన దేశములన్ని – భారత దేశమా
యేసుతో కూడ కోనిపోబడును – భారత దేశమా (2)
భారత దేశమా యేసుని చేరుమా
సువర్ణ దేశముగ మార్చబడుదువు భారత దేశమా (2)
భారత దేశమా నా భారత దేశమా
నా ప్రియ యేసునికే నీవు సొంతం కావాలి
భారత దేశమా నా భారత దేశమా
ఉగ్రతలోనుండి నీవు రక్షణ పొందాలి
భారత దేశమా నా యేసుకే
భారత దేశమా ప్రియ యేసుకే (2)
నువ్వు సొంతం కావాలన్నదే నా ప్రార్థన
నిను సొంతం చేయాలన్నదే నా ధ్యేయం (2)
యేసు నామమే జయము జయమని ఇహమంత మారుమ్రోగిపోవాలి
పని చేయుచున్న సాతాను శక్తులు పటా పంచలైపోవాలి (2)
భారత దేశమా నా భారత దేశమా
నా ప్రియ యేసునికే నీవు సొంతం కావాలి
భారత దేశమా నా భారత దేశమా
ఉగ్రతలోనుండి నీవు రక్షణ పొందాలి

`
  const englishLyrics = `Bhaaratha Deshamaa Naa Yesuke
Bhaaratha Deshamaa Priya Yesuke (2)
Nuvvu Sontham Kaavaalannade Naa Praarthana
Ninu Sontham Cheyaalannade Naa Dhyeyam (2)
Yesu Naamame Jayamu Jayamani Ihamantha Maarumrogipovaali
Pani Cheyuchunna Saathaanu Shakthulu Pataa Panchalaipovaali (2)
Bhaaratha Deshamaa Naa Bhaaratha Deshamaa
Naa Priya Yesunike Neevu Sontham Kaavaali
Bhaaratha Deshamaa Naa Bhaaratha Deshamaa
Ugrathalonundi Neevu Rakshana Pondaali
Srushtikarthane Marachi – Bhaartha Deshamaa
Srushtini Poojinchuta Thagunaa – Naa Bhaaratha Deshamaa (2)
Ee Lokamunaku Srushtinchina Yese – Bhaaratha Deshamaa
Ninu Rakshinchutaku Praanam Pettenu – Bhaaratha Deshamaa (2)
Bhaaratha Deshamaa Yesuni Cherumaa
Noothana Srushtiga Maarchabaduduvu Bhaaratha Deshamaa (2)
Bhaaratha Deshamaa Naa Bhaaratha Deshamaa
Naa Priya Yesunike Neevu Sontham Kaavaali
Bhaaratha Deshamaa Naa Bhaaratha Deshamaa
Ugrathalonundi Neevu Rakshana Pondaali
Shaanthiki Adhipathi Aa Yese – Bhaaratha Deshamaa
Shaanthi Raajyamunu Sthaapinchunu – Naa Bhaaratha Deshamaa (2)
Lokamanthayu Layamaipovunu – Bhaaratha Deshamaa
Lokaashalanniyu Gathinchipovunu – Bhaaratha Deshamaa (2)
Bhaaratha Deshamaa Yesuni Cherumaa
Shaanthi Samaadhaanamulanu Pondumu Bhaaratha Deshamaa (2)
Bhaaratha Deshamaa Naa Bhaaratha Deshamaa
Naa Priya Yesunike Neevu Sontham Kaavaali
Bhaaratha Deshamaa Naa Bhaaratha Deshamaa
Ugrathalonundi Neevu Rakshana Pondaali
Raajula Raajuga Mana Yese – Bhaaratha Deshamaa
Pendli Kumaarudai Raanunde – Naa Bhaaratha Deshamaa (2)
Yesuni Nammina Deshamulanni – Bhaaratha Deshamaa
Yesutho Kooda Konipobadunu – Bhaaratha Deshamaa (2)
Bhaaratha Deshamaa Yesuni Cherumaa
Suvarna Deshamuga Maarchabaduduvu Bhaaratha Deshamaa (2)
Bhaaratha Deshamaa Naa Bhaaratha Deshamaa
Naa Priya Yesunike Neevu Sontham Kaavaali
Bhaaratha Deshamaa Naa Bhaaratha Deshamaa
Ugrathalonundi Neevu Rakshana Pondaali
Bhaaratha Deshamaa Naa Yesuke
Bhaaratha Deshamaa Priya Yesuke (2)
Neevu Sontham Kaavaalannade Naa Praarthana
Ninu Sontham Cheyaalannade Naa Dhyeyam (2)
Yesu Naamame Jayamu Jayamanihamantha Maarumrogipovaali
Pani Cheyuchunna Saathaanu Shakthulu Pataa Panchalaipovaali (2)
Bhaaratha Deshamaa Naa Bhaaratha Deshamaa
Naa Priya Yesunike Neevu Sontham Kaavaali
Bhaaratha Deshamaa Naa Bhaaratha Deshamaa
Ugrathalonundi Neevu Rakshana Pondaali

`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Bhaaratha Deshamaa Naa Yesuke."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Bhaaratha Deshamaa Naa Yesuke."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
