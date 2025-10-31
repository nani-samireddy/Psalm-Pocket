import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Thrithvaikamaa."
}

export default function SongPage() {
  const teluguTitle = "త్రిత్వైకమా "
  const englishTitle = "Thrithvaikamaa."
  const teluguLyrics = `త్రిత్వైకమా సకలేశ్వరా
పూజ్యుడౌ శ్రేయస్కరా (2)
ధ్యానించెద హృది వాంఛతో
గళమెత్తెద మృదు భాషతో
నా సుతుడా సర్వే సుతుడా
నా జనకా సర్వే జనకా
||త్రిత్వైకమా||

దోష భావముకు బంధునవ్వగా
దేహ ఇఛ్చలలో స్థిరమవ్వగా (2)
వాక్యపు వెలుగై నాకిల వెలుగై
ముక్తినిచ్చిన నీకు వందనం (2)
||త్రిత్వైకమా||

క్షితియందు ఎరకు మోసిపోతిని
క్షమలేక ఇలలో మృతమైతిని (2)
వెల దాతవై జీవ దాతవై
స్థితి మార్చిన నీకు వందనం (2)
||త్రిత్వైకమా||


`
  const englishLyrics = `Thrithvaikamaa Sakaleshwaraa
Poojyundau Shreyaskaraa (2)
Dhyaanincheda Hrudi Vaanchatho
Galamettheda Mrudu Bhaashatho
Naa Suthudaa Sarve Suthudaa
Naa Janakaa Sarve Janakaa
||Thrithvaikamaa||

Dosha Bhaavamuku Bandhunavvagaa
Deha Ichchalalo Sthiramavvagaa (2)
Vaaktapu Velugai Naakila Velugai
Mukthinichchina Neeku Vandanam (2)
||Thrithvaikamaa||

Kshithiyandu Eraku Mosipothini
Kshamaleka Ilalo Mruthamaithini (2)
Vela Daathavai Jeeva Daathavai
Sthithi Maarchina Neeku Vandanam (2)
||Thrithvaikamaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Thrithvaikamaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Thrithvaikamaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
