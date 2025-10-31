import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Nesthamaa Priyanesthamaa."
}

export default function SongPage() {
  const teluguTitle = "నేస్తమా ప్రియ నేస్తమా"
  const englishTitle = "Nesthamaa Priyanesthamaa."
  const teluguLyrics = `నేస్తమా ప్రియ నేస్తమా మధురమైన బంధమా
మరువలేను నీదు ప్రేమను యేసు దైవమా (2)
వేదన బాధలలో కృంగిన సమయములో
నీ ప్రేమతో నన్ను తాకి ఆదరించినావు
చీకటి తొలగించి మహిమతో నింపినావు
పరిశుద్ధాత్మతో అభిషేకించి నను విమోచించినావు
||నేస్తమా||


`
  const englishLyrics = `Nesthamaa Priyanesthamaa Madhuramaina Bandhamaa
Maruvalenu Needu Premanu Yesu Daivamaa (2)
Vedana Baadhalalo Krungina Samayamulo
Nee Prematho Nannu Thaaki Aadarinchinaavu
Cheekati Tholaginchi Mahimatho Nimpinaavu
Parishuddhaathamtho Abhishekinchi Nanu Vimochinchinaavu
||Nesthamaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Nesthamaa Priyanesthamaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Nesthamaa Priyanesthamaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
