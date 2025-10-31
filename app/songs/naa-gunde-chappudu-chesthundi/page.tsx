import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Naa Gunde Chappudu Chesthundi."
}

export default function SongPage() {
  const teluguTitle = "నా గుండె చప్పుడు చేస్తుంది"
  const englishTitle = "Naa Gunde Chappudu Chesthundi."
  const teluguLyrics = `నా గుండె చప్పుడు చేస్తుంది నీకే స్తోత్రమని
నా మనసే ఎప్పుడు చెబుతుంది హోసన్నా జయమని (2)
పదే పదే పాడుతుంది నా నాలుకా (2)
నీకే నా ఆరాధనా యేసయ్యా
నీకే నా ఆరాధనా (2)
నేను బ్రతికి ఉన్నానంటే కారణం నీవేగా
నాకున్న ఆధారం ఆశ్రయం నీవేగా (2)
నా శక్తి చేత కాదు నా బలము చేత కాదు
కేవలం నీ కృపయే (2)
కేవలం నీ కృపయే
||నా గుండె||

నీతోనే ఉండుటకు నన్నెన్నుకున్నావు
నీ ప్రేమ విందులో నన్ను చేర్చుకున్నావు (2)
నీ పరిపాలనలోన నా ఆత్మనుంచుట
నాకెంత భాగ్యము (2)
నాకెంత భాగ్యము
||నా గుండె||


`
  const englishLyrics = `Naa Gunde Chappudu Chesthundi Neeke Sthothramani
Naa Manase Eppudu Chebuthundi Hosannaa Jayamani (2)
Pade Pade Paaduthundi Naa Naalukaa (2)
Neeke Naa Aaraadhanaa Yesayyaa
Neeke Naa Aaraadhanaa (2)
Nenu Brathiki Unnaanante Kaaranam Nuvvegaa
Naakunna Aadhaaram Aashrayam Neevegaa (2)
Naa Shakthi Chetha Kaadu
Naa Balamu Chetha Kaadu Kevalam Nee Krupaye (2)
Kevalam Nee Krupaye
||Naa Gunde||

Neethone Undutaku Nannennukunnaavu
Nee Prema Vindulo Nannu Cherchukunnaavu (2)
Nee Paripaalanalona
Naa Aathmanunchuta Naakentha Bhaagyamo (2)
Naakentha Bhaagyamo
||Naa Gunde||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Naa Gunde Chappudu Chesthundi."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Naa Gunde Chappudu Chesthundi."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
