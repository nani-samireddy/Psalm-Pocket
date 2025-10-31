import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Nivu leka nenu emaiyunnano"
}

export default function SongPage() {
  const teluguTitle = "నీవు లేక నేను ఏమైయున్నానో"
  const englishTitle = "Nivu leka nenu emaiyunnano"
  const teluguLyrics = `నీవు లేక నేను ఏమైయున్నానో
నీ కృపలేని క్షణము ఏమైపోతానో

నీవే నా ప్రాణం... నీవే నా గమ్యం
నీవే నా జీవం... నీవే నా మార్గం


1 ఆదుకునే వారులేక అలసిపోయి నేనున్నా
నా అన్నవారు రాక సొమ్మసిల్లి పడియున్న"2"

నేనున్నా నీతో అంటూ నాతో నడిచావా "2"

2 నాతో ఉన్నవారిచేత మోసపోయి నేనున్నా
నమ్మిన స్నేహమే నను మోసం చేసినా "2"

నేనున్నా నీతో అంటూ నాతో నడిచావా "2"

3 గమ్యము తెలియక ఒంటరినై నేనున్నా
తీరము చేరలేనని నను హేళన చేసిన "2"

నేనున్నా నీతో అంటూ నాతో నడిచావా "2"
`
  const englishLyrics = `Nivu leka nenu emaiyunnano
ni kr̥paleni ksanamu emaipotano

nive na pranam... Nive na gamyam
nive na jivam... Nive na margam


1 adukune varuleka alasipoyi nenunna
na annavaru raka som'masilli padiyunna"2"

nenunna nito antu nato nadicava"2"

2 nato unnavariceta mosapoyi nenunna
nam'mina snehame nanu mosam cesina"2"

nenunna nito antu nato nadicava"2"

3 gamyamu teliyaka ontarinai nenunna
tiramu ceralenani nanu heḷana cesina"2"

nenunna nito antu nato nadicava"2"
`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Nivu leka nenu emaiyunnano"} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Nivu leka nenu emaiyunnano"}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
