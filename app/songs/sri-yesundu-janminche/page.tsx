import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Sri Yesundu Janminche."
}

export default function SongPage() {
  const teluguTitle = "శ్రీ యేసుండు జన్మించే"
  const englishTitle = "Sri Yesundu Janminche."
  const teluguLyrics = `శ్రీ యేసుండు జన్మించె రేయిలో (2)
నేడు పాయక బెత్లెహేము ఊరిలో (2)
||శ్రీ యేసుండు||

ఆ కన్నియ మరియమ్మ గర్భమందున (2)
ఇమ్మానుయేలనెడి నామమందున (2)
||శ్రీ యేసుండు||

సత్రమందున పశువులశాల యందున (2)
దేవపుత్రుండు మనుజుండాయెనందునా (2)
||శ్రీ యేసుండు||

పట్టి పొత్తి గుడ్డలతో చుట్టబడి (2)
పశుల తొట్టిలో పరుండ బెట్టబడి (2)
||శ్రీ యేసుండు||

గొల్లలెల్లరు మిగుల భీతిల్లగా (2)
దెల్పె గొప్ప వార్త దూత చల్లగా (2)
||శ్రీ యేసుండు||

మన కొరకొక్క శిశువు పుట్టెను (2)
ధరను మన దోషములబోగొట్టెను (2)
||శ్రీ యేసుండు||


`
  const englishLyrics = `Sri Yesundu Janminche Reyilo (2)
Nedu Paayaka Bethlehemu Oorilo (2)
||Sri Yesundu||

Aa Kanniya Mariyamma Garbhamanduna (2)
Immaanuyelanedi Naamamandunaa (2)
||Sri Yesundu||

Sathramanduna Pashuvulashaala Yanduna (2)
Devaputhrundu Manujundaayenandunaa (2)
||Sri Yesundu||

Mana Koraku Oka Shishuvu Puttenu (2)
Dharanu Mana Doshamulabogettenu (2)
||Sri Yesundu||

Gollalellaru Migula Bheethillagaa (2)
Thelpe Goppa Vaartha Dootha Challaga (2)
||Sri Yesundu||

Akshayundagu Yesu Puttenu (2)
Manaku Rakshanambu Sidhdhaparachenu (2)
||Sri Yesundu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Sri Yesundu Janminche."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Sri Yesundu Janminche."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
