import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Kannulatho Choose Ee Lokam."
}

export default function SongPage() {
  const teluguTitle = "కన్నులతో చూసే ఈ లోకం"
  const englishTitle = "Kannulatho Choose Ee Lokam."
  const teluguLyrics = `కన్నులతో చూసే ఈ లోకం ఎంతో – అందముగా సృష్టించబడెను భూలోకం
దేవుని ఆలయముగా ఈ దేహం – పరిశుద్ధునిగా సృష్టించే శరీరం
నా దేవుని సృష్టియేగా ఈ లోకం – ఆ సృష్టికర్త పనియేగా
నా యేసుని సృష్టియేగా ఈ లోకం – ఆ సృష్టికర్త పనియేగా… ఈ దేహం
అల్ఫా ఒమెగయైన మహిమకు పాత్రుడైన దేవుడు
మహిమ పొందాలని ఘనత నొందాలని
వేవేల దూతలతో కొనియాడబడు దేవునికి
నువ్వు కావాలని తన రాజ్యం స్థాపించాలని (2)
తన పోలికలో నిర్మించుకొని – ఆ హృదిలో ఉండాలని (2)
నా దేవుడే కోరెనుగా – నీ హృదయాన్ని తనకీయవా
||కన్నులతో||

నీటిబుడగ వంటిదేగా ఈ జీవితం
ఆవిరైపోవును ఇది మన్నైపోవును
అల్ప కాలమేగా ఈ లోకము
పాడైపోవును ఇది లయమైపోవును (2)
ఈ సృష్టిని దేవునిగా నీవు సృష్టిని పూజించావు
సృష్టికర్త దేవుడినే మరచి అంధుడవై బ్రతికావు
ఆ యేసయ్య నీ కోసమై నీ శాపాన్ని భరియించెను
నిత్య జీవము నీకిచ్చుటకై సిలువలో చేతులే చాచి నిను పిలచెను
||కన్నులతో||


`
  const englishLyrics = `Kannulatho Choose Ee Lokam Entho – Andamugaa Srushtinchabadenu Bhoolokam
Devuni Aalayamugaa Ee Deham – Parishuddhunigaa Srushtinche Shareeram
Naa Devuni Srushtiyegaa Ee Lokam – Aa Srushtikartha Paniyegaa
Naa Yesuni Srushtiyegaa Ee Lokam – Aa Srushtikartha Paniyegaa.. Ee Deham
Alphaa Omegayaina Mahimaku Paathrudaina Devudu
Mahima Pondaalani Ghanatha Nondaalani
Vevela Doothalatho Koniyaadabadu Devuniki
Nuvvu Kaavaalni Thana Raajyam Sthaapinchaalani (2)
Thana Polikalo Nirminchukoni – Aa Hrudilo Undaalani (2)
Naa Devude Korenugaa – Nee Hrudayaanni Thanakeeyavaa
||Kannulatho||

Neeti Budaga Vantidegaa Ee Jeevitham
Aaviraipovunu Idi Mannaipovunu
Alpa Kaalamegaa Ee Lokamu
Paadaipovunu Idi Layamaipovunu (2)
Ee Srushtini Devunigaa Neevu Srushtini Poojinchaavu
Srushtikartha Devudine Marachi Andhudavai Brathikaavu
Aa Yesayya Nee Kosamai Nee Shaapaanni Bhariyinchenu
Nithya Jeevamu Neekichchutakai Siluvalo Chethule Chaachi Ninu Pilachenu
||Kannulatho||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Kannulatho Choose Ee Lokam."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Kannulatho Choose Ee Lokam."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
