import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Yesu Neeku Kaavaalani."
}

export default function SongPage() {
  const teluguTitle = "యేసూ… నీకు కావాలని"
  const englishTitle = "Yesu Neeku Kaavaalani."
  const teluguLyrics = `యేసూ… నీకు కావాలని
నన్ను కోరుకున్నావా (2)
నే ఘోర పాపిని ప్రభువా
ఆ.. ఆ.. ఎందుకయ్యా నాపై నీ ప్రేమ (2)
కలుషాల్ని కడిగిన కరుణామయుడా
కన్నీటి గాథను మలిచావా ప్రభువా (2)
ఈ పేద బ్రతుకును అరచేతులలో
చెక్కావు నిలిపావు నా యేసు ప్రభువా (2)
నేను నేనే కానయ్యా
నాలో నీవే యేసయ్యా (2)
నీ ప్రేమకుప్పొంగిపోనా
ఆ.. ఆ.. నీ ప్రేమలో మునిగిపోనా (2)
||యేసూ||

దాహముతో ఉన్న నా యేసు ప్రభువా
నీ దాహం తీర్చే భాగ్యమునిమ్మయా (2)
నశియించు ఆత్మల దాహముతో
నను చెక్కావు నిలిపావు నా యేసు ప్రభువా (2)
నేను నేనే కానయ్యా
నాలో నీవే యేసయ్యా (2)
నీ ప్రేమకుప్పొంగిపోనా
ఆ.. ఆ.. నీ ప్రేమలో మునిగిపోనా (2)
||యేసూ||


`
  const englishLyrics = `Yesu… Neeku Kaavaalani
Nannu Korukunnaavaa (2)
Ne Ghora Paapini Prabhuvaa
Aa.. Aa.. Endukayyaa Naapai Nee Prema (2)
Kalushaalni Kadigina Karunaamayudaa
Kanneeti Gaathanu Malichaavaa Prabhuvaa (2)
Ee Peda Brathukunu Arachethulalo
Chekkaavu Nilipaavu Naa Yesu Prabhuvaa (2)
Nenu Nene Kaanayyaa
Naalo Neeve Yesayyaa (2)
Nee Premakuppongiponaa
Aa.. Aa.. Nee Premalo Munigiponaa (2)
||Yesu||

Daahamutho Unna Naa Yesu Prabhuvaa
Nee Daaham Theerche Bhaagyamunimmayaa (2)
Nashiyinchu Aathmala Daahamutho
Nanu Chekkaavu Nilipaavu Naa Yesu Prabhuvaa (2)
Nenu Nene Kaanayyaa
Naalo Neeve Yesayyaa (2)
Nee Premakuppongiponaa
Aa.. Aa.. Nee Premalo Munigiponaa (2)
||Yesu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Yesu Neeku Kaavaalani."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Yesu Neeku Kaavaalani."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
