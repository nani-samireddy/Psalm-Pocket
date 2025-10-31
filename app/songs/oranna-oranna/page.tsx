import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Oranna Oranna."
}

export default function SongPage() {
  const teluguTitle = "ఓరన్న  ఓరన్న"
  const englishTitle = "Oranna Oranna."
  const teluguLyrics = `ఓరన్న…  ఓరన్న
యేసుకు సాటి వేరే లేరన్న… లేరన్న
యేసే ఆ దైవం చూడన్నా… చూడన్నా
యేసే ఆ దైవం చూడన్నా
||ఓరన్న||

చరిత్రలోనికి వచ్చాడన్నా – వచ్చాడన్నా
పవిత్ర జీవం తెచ్చాడన్నా – తెచ్చాడన్నా (2)
అద్వితీయుడు ఆదిదేవుడు
ఆదరించును ఆదుకొనును (2)
||ఓరన్న||

పరమును విడచి వచ్చాడన్నా – వచ్చాడన్నా
నరులలో నరుడై పుట్టాడన్నా – పుట్టాడన్నా (2)
పరిశుద్దుడు పావనుడు
ప్రేమించెను ప్రాణమిచ్చెను (2)
||ఓరన్న||

సిలువలో ప్రాణం పెట్టాడన్నా – పెట్టాడన్నా
మరణం గెలిచి లేచాడన్న – లేచాడన్న (2)
మహిమ ప్రభూ మృత్యుంజయుడు
క్షమియించును జయమిచ్చును (2)
||ఓరన్న||


`
  const englishLyrics = `Oranna… Oranna
Yesuku Saati Vere Leranna… Leranna
Yese Aa Daivam Choodannaa… Choodannaa
Yese Aa Daivam Choodannaa
||Oranna||

Charithraloniki Vachchaadannaa – Vachchaadannaa
Pavithra Jeevam Thechaadannaa – Thechaadannaa (2)
Advitheeyudu Aadi Devudu
Aadarinchunu Aadukonunu (2)
||Oranna||

Paramunu Vidachi Vachchaadannaa – Vachchaadannaa
Narulalo Narudai Puttaadannaa – Puttaadannaa (2)
Parishudhdhudu Paavanudu
Preminchenu Praanamichchenu (2)
||Oranna||

Siluvalo Praanam Pettaadannaa – Pettaadannaa
Maranam Gelichi Lechaadannaa – Lechaadannaa (2)
Mahima Prabhoo Mruthyunjayudu
Kshamiyinchunu Jayamichchunu (2)
||Oranna||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Oranna Oranna."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Oranna Oranna."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
