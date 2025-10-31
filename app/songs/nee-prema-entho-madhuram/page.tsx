import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Nee Prema Entho Madhuram."
}

export default function SongPage() {
  const teluguTitle = "నీ ప్రేమ ఎంతో మధురం"
  const englishTitle = "Nee Prema Entho Madhuram."
  const teluguLyrics = `నీ ప్రేమ ఎంతో మధురం యేసయ్యా
నీ మాట ఎంతో శ్రేష్టం యేసయ్యా
యేసయ్యా యేసయ్యా
యేసయ్యా యేసయ్యా (2)
||నీ ప్రేమ||

రాతి గుండెలే మారును
నీ మాట సెలవిస్తే (2)
రమణీయము నీ మాటలే
వెదజల్లును సుమగంధమే (2)
||యేసయ్యా||

వ్యాధి బాధలే పోవును
నీ మాట సెలవిస్తే (2)
బలమైనది నీ మాటయే
తొలగించును కారు చీకటులే (2)
||యేసయ్యా||


`
  const englishLyrics = `Nee Prema Entho Madhuram Yesayyaa
Nee Maata Entho Shreshtam Yesayyaa (2)
Yesayyaa Yesayyaa
Yesayyaa Yesayyaa (2)
||Nee Prema||

Raathi Gundele Maarunu
Nee Maata Selavisthe (2)
Ramaneeyamu Nee Maatale
Vedajallunu Sumagandhame (2)
||Yesayyaa||

Vyaadhi Baadhale Povunu
Nee Maata Selavisthe (2)
Balamainadi Nee Maataye
Tholaginchunu Kaaru Cheekatule (2)
||Yesayyaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Nee Prema Entho Madhuram."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Nee Prema Entho Madhuram."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
