import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Yese Naa Oopiri."
}

export default function SongPage() {
  const teluguTitle = "యేసే నా ఊపిరి"
  const englishTitle = "Yese Naa Oopiri."
  const teluguLyrics = `యేసే నా ఊపిరి – యేసే నా కాపరి
నీ సేవే నాకు భాగ్యం
నీ సన్నిధే నాకు శరణం (2)
ఆరాధన ఆరాధన
ఆరాధన ఆరాధన
పాపపు ఊబి నుండి
పైకెత్తిన నా ప్రభువా
చీకటి బ్రతుకునకు
వెలుగైన నా దేవా (2)
నీ ఆత్మయే నాకాదరణ
నిత్య జీవం నా నిరీక్షణ (2)
||ఆరాధన||

పక్షి రాజు యవ్వనం వలె
నన్ను బలపరచిన దేవా
నూతన దర్శనము
నాకు కనపరచిన ప్రభువా (2)
విశ్వాసమే నాదు సూత్రం
ప్రార్ధనే నాకు విజయం (2)
||ఆరాధన||


`
  const englishLyrics = `Yese Naa Oopiri – Yese Naa Kaapari
Nee Seve Naaku Bhaagyam
Nee Sannidhe Naaku Sharanam (2)
Aaraadhana Aaraadhana
Aaraadhana Aaraadhana
Paapapu Oobhi Nundi
Paiketthina Naa Prabhuvaa
Cheekati Brathukunaku
Velugaina Naa Devaa (2)
Nee Aathmaye Naakaadarana
Nithya Jeevam Naa Nireekshana (2)
||Aaraadhana||

Pakshi Raaju Yavvanam Vale
Nannu Balaparachina Devaa
Noothana Darshanamu
Naaku Kanaparachina Prabhuvaa (2)
Vishwaasame Naadu Soothram
Praardhane Naaku Vijayam (2)
||Aaraadhana||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Yese Naa Oopiri."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Yese Naa Oopiri."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
