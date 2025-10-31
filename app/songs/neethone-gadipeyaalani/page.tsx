import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Neethone Gadipeyaalani."
}

export default function SongPage() {
  const teluguTitle = "నీతోనే గడిపేయాలని"
  const englishTitle = "Neethone Gadipeyaalani."
  const teluguLyrics = `ప్రెయిస్ హిం ఇన్ ద మార్నింగ్
ప్రెయిస్ హిం ఇన్ ద నూన్
ప్రెయిస్ హిం ఇన్ ద ఈవినింగ్
ప్రెయిస్ హిం ఆల్ ద టైం
వేకువనే నా దేవుని ఆరాధింతును
ప్రతి సమయమున పరిశుద్ధుని కీర్తించెదను (2)
నా ధ్యానం నా సర్వం నా ప్రాణం నీవేగా అని
నా సమయం అనుక్షణము నీతోనే గడిపేయాలని (2)
నను నడిపించే దైవమా
నాతో నిలిచే కేడెమా (2)
ఉదయమున నీ కృపను స్తుతి గానాలతో కీర్తింతును
నీ కార్యముల చేత నన్ను
తృప్తి పరచి సంతోషమే
||నా ప్రాణం||


`
  const englishLyrics = `
Vekuvane Naa Devuni Aaraadhinthunu
Prathi Samayamuna Parishuddhuni Keerthinchedanu (2)
Naa Dhyaanam Naa Sarvam Naa Praanam Neevegaa Ani
Naa Samayam Anukshanamu Neethone Gadipeyaalani (2)
Nanu Nadipinche Daivamaa
Naatho Niliche Kedemaa (2)
Udayamuna Nee Krupanu Sthuthi Gaanaaltho Keerthinthunu
Nee Kaaryamula Chetha Nannu
Thrupthi Parachi Santhoshame
||Naa Praanam||

Nanu Karuninchu Bandhamaa
Nanu Balaparache Dhairyamaa (2)
Kanneeti Praardhanatho Nee Chentha Ne Cheredan
Ninu Vidachi Kshanamainaa
Ne Brathakalenu Ilalo
||Naa Praanam||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Neethone Gadipeyaalani."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Neethone Gadipeyaalani."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
