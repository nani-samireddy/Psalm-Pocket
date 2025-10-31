import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Jeevamaa Yesayyaa."
}

export default function SongPage() {
  const teluguTitle = "జీవమా యేసయ్యా"
  const englishTitle = "Jeevamaa Yesayyaa."
  const teluguLyrics = `
జీవమా… యేసయ్యా…
ఆత్మతో నింపుమా – అభిషేకించుమా
స్తోత్రము స్తోత్రము యేసయ్యా (3)
స్తోత్రము యేసయ్యా
ఆరాధనా ఆరాధనా ఆరాధనా నీకే (2)
||జీవమా||

మేడ గది మీద అపోస్తులపై
కుమ్మరించినాత్మ వలె
పరిశుద్ధాగ్ని జ్వాల వలె
నీ ప్రేమను కుమ్మరించుము (2)
||స్తోత్రము||

అనుదినం నీ దివ్య సేవలో
అభిషేకం దయచేయుమా
పలు దిశల సువార్త ప్రకటింప
నీ ఆత్మను కుమ్మరించుము (2)
||స్తోత్రము||



`
  const englishLyrics = `
Jeevamaa… Yesayyaa…
Aathmatho Nimpumaa – Abhishekinchumaa
Sthothramu Sthothramu Yesayyaa (3)
Sthothramu Yesayyaa
Aaraadhanaa Aaraadhanaa Aaraadhanaa Neeke (2)
||Jeevamaa||

Meda Gadi Meeda Aposthulupai
Kummarinchinaathma Vale
Parishuddhaagni Jwaala Vale
Nee Premanu Kummarinchumu (2)
||Sthothramu||

Anudinam Nee Divya Sevalo
Abhishekam Dayacheyumaa
Palu Dishala Suvaartha Prakatimpa
Nee Aathmanu Kummarinchumu  (2)
||Sthothramu||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Jeevamaa Yesayyaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Jeevamaa Yesayyaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
