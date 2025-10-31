import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Nee Snehamu."
}

export default function SongPage() {
  const teluguTitle = "నీ స్నేహము"
  const englishTitle = "Nee Snehamu."
  const teluguLyrics = `నీ స్నేహము ఎంతో సత్యము
ఆద్యంతము నా హృదిలో పదిలము (2)
నా సఖుడా ప్రియ యేసయ్య
నా హితుడా స్నేహితుడా (2)
నీవెంత గొప్ప వాడివయ్యా
నను ఆదరించినావయ్యా (2)
సింహాల బోనులో నా ప్రాణానికి
ప్రాణమైన నా విభుడవు
చెరసాలలోన సంకెళ్ళు విరచి
విడుదల నిచ్చిన రక్షక (2)
కన్న తల్లి కూడా నన్నెరుగక మునుపే
నన్నెరిగిన నా తండ్రివి
||నా సఖుడా||

గొల్యాతయినా ఏ యుద్ధమైనా
విజయము నిచ్చిన వీరుడవు
పదివేలమంది నా వైపు కూలినా
నాతో నిలచిన ధీరుడవు (2)
నా దోశములను నీదు రక్తముతో
తుడిచివేసిన పరిశుద్ధుడవు
||నా సఖుడా||

ఏ ఎన్నిక లేని నను ప్రేమించిన కృపామయుడవు
అందరు విడిచిన నన్నెన్నడు విడువని కరుణామయుడవు (2)
నిస్సారమైన నా జీవితములో
సారము పోసిన సజీవుడవు (2)
||నా సఖుడా||


`
  const englishLyrics = `Nee Snehamu Entho Sathyamu
Aadyanthamu Naa Hrudilo Padilamu (2)
Naa Sakhudaa Priya Yesayya
Naa Hithudaa Snehithudaa (2)
Neeventha Goopavaadivayyaa
Nanu Aadarinchinaavayyaa (2)
Simhaala Bonulo Naa Praanaaniki
Praanamaina Naa Vibhudavu
Cherasaalalona Sankellu Virachi
Vidudala Nicchina Rakshaka (2)
Kanna Thalli Kooda Nannerugaka Munupe
Nannerigina Naa Thandrivi
||Naa Sakhudaa||

Golyaathayinaa Ae Yuddhamaina
Vijayamu Nicchina Veerudavu
Padivelamandi Naa Vaipu Koolinaa
Naatho Nilachina Dheerudavu (2)
Naa Doshamulanu Needu Rakthamutho
Thudichivesina Parishuddhudavu
||Naa Sakhudaa||

Ae Ennikaleni Nanu Preminchina Krupaamayudavu
Andaru Vidichina Nannennadu Viduvani Karunaamayudavu (2)
Nissaramaina Naa Jeevithamulo
Saaramu Posina Sajeevudavu (2)
||Naa Sakhudaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Nee Snehamu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Nee Snehamu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
