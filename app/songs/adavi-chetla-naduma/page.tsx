import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Adavi Chetla Naduma."
}

export default function SongPage() {
  const teluguTitle = "అడవి చెట్ల నడుమ"
  const englishTitle = "Adavi Chetla Naduma."
  const teluguLyrics = `అడవి చెట్ల నడుమ
ఒక జల్దరు వృక్షం వలె
పరిశుద్ధుల సమాజములో
యేసు ప్రజ్వలించుచున్నాడు (2)
కీర్తింతున్ నా ప్రభుని
జీవ కాలమెల్ల ప్రభు యేసుని
కృతజ్ఞతతో స్తుతించెదను (2)
షారోను రోజాయనే
లోయ పద్మమును ఆయనే
అతిపరిశుద్ధుడు ఆయనే
పదివేలలో అతిశ్రేష్టుడు (2)
||కీర్తింతున్||

మనోవేదన సహించలేక
సిలువ వైపు నే చూడగా
లేవనెత్తి నన్నెత్తుకొని
భయపడకుమని అంటివి (2)
||కీర్తింతున్||

ఘనమైన నా ప్రభువా
నీ రక్త ప్రభావమున
నా హృదయము కడిగితివి
నీకే నా స్తుతి ఘనత(2)
||కీర్తింతున్||


`
  const englishLyrics = `Adavi Chetla Naduma
Oka Jaldaru Vruksham Vale
Parishuddula Samaajamulo
Yesu Prajvalinchuchunnaadu (2)
Keerthinthun Naa Prabhuni
Jeeva Kaalamella Prabhu Yesuni
Kruthagnathatho Sthuthinchedanu (2)
Shaaronu Rojaayane
Loya Padmamunu Aayane
Athi Parishudhdhudu Aayane
Padi Velalo Athi Shreshtudu (2)
||Keerthinthun||

Manovedana Sahinchaleka
Siluva Vaipu Ne Choodaga
Levanethi Nannethukoni
Bhayapadakumani Antivi (2)
||Keerthinthun||

Ghanamaina Naa Prabhuva
Nee Raktha Prabhaavamuna
Naa Hrudayamu Kadigithivi
Neeke Naa Sthuthi Ghanatha (2)
||Keerthinthun||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Adavi Chetla Naduma."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Adavi Chetla Naduma."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
