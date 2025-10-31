import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Chettu Choosthe Pachchagundi."
}

export default function SongPage() {
  const teluguTitle = "చెట్టు చూస్తే పచ్చగుంది"
  const englishTitle = "Chettu Choosthe Pachchagundi."
  const teluguLyrics = `చెట్టు చూస్తే పచ్చగుంది
పూత లేదు కాత లేదు (2)
వేసినెరువు వ్యర్ధమాయెనా నా యేసయ్యా
రెక్కల కష్టం వృథా ఆయేనా నా యేసయ్యా (2)
కాపు గాసి కలుపు తీసి నీరు కట్టి పెంచితే (2)
కండ్లెర్రికి చెట్టు పెరిగెనా నా యేసయ్యా
కాత లేదు పూత లేదుగా నా యేసయ్యా (2)
||చెట్టు||

కాపెంతో గాస్తదని కలలెన్నో కన్నాను (2)
ఫలములెన్నో ఇస్తదని పరవశించి పాడినాను (2)
పూతకంత పురుగు తగిలెనా నా యేసయ్యా
కలలన్ని కల్లలాయెనా నా యేసయ్యా (2)
||చెట్టు||

పందిరెలుపు తీగ ఉంది కాయ లేదు పండు లేదు (2)
ప్రేమతోని పెంచుకుంటిని నా యేసయ్యా
నరకనీకి ప్రాణమొప్పదు నా యేసయ్యా (2)
||చెట్టు||

కొత్త కొత్త ఎరువులేసి కొన్ని నాళ్ళు మళ్ళి జూస్తి (2)
పనికిరాని తీగలొచ్చెనా నా యేసయ్యా
పరికి కంపకు పాకిపాయెనా నా యేసయ్యా (2)
||చెట్టు||

పనికిరాని తీగలన్ని పట్టి కత్తిరించేస్తి (2)
పాడు నాటి పందిరేసి ప్రభుకు అంటు కట్టినాను (2)
కాత పూత ఇవ్వమని కన్నీళ్ళతో ప్రభునడిగితి (2)
పూత కాత బలముగాయెనా నా యేసయ్యా
ఫలాలన్నీ పంచబట్టెనా నా యేసయ్యా (2)
||చెట్టు||


`
  const englishLyrics = `Chettu Choosthe Pachchagundi
Pootha Ledu Kaatha Ledu (2)
Vesineruvu Vyardhamaayenaa Naa Yesayyaa
Rekkala Kashtam Vrudhaa Aayenaa Naa Yesayyaa (2)
Kaapu Gaasi Kalupu Theesi Neeru Katti Penchithe (2)
Kandlerriki Chettu Perigenaa Naa Yesayyaa
Kaatha Ledu Pootha Ledugaa Naa Yesayyaa (2)
||Chettu||

Kaapentho Gaasthadani Kalalenno Kannaanu (2)
Phalamulenno Isthadani Paravashinchi Paadinaanu (2)
Poothakanthaa Purugu Thagilenaa Naa Yesayyaa
Kalalanni Kallalaayenaa Naa Yesayyaa (2)
||Chettu||

Pandirelupu Theega Undi Kaaya Ledu Pandu ledu (2)
Premathoni Penchukuntini Naa Yesayyaa
Narakaneeki Praanamoppadu Naa Yesayyaa (2)
||Chettu||

Kotha Kotha Eruvulesi Konni Naallu Malli Joosthi (2)
Panikiraani Theegalochchenaa Naa Yesayyaa
Pariki Kampaku Paakipaayenaa Naa Yesayyaa (2)
||Chettu||

Panikiraani Theegalanni Patti Kaththirinchesthi (2)
Paadu Naati Pandiresi Prabhuku Antu Kattinaanu (2)
Kaatha Pootha Ivvamani Kanneellatho Prabhunadigithi (2)
Pootha Kaatha Balamugaayenaa Naa Yesayyaa
Phalaalanni Panchabattenaa Naa Yesayyaa (2)
||Chettu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Chettu Choosthe Pachchagundi."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Chettu Choosthe Pachchagundi."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
