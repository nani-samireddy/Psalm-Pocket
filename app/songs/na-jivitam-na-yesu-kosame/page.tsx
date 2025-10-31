import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Na jivitam na yesu kosame"
}

export default function SongPage() {
  const teluguTitle = "నా జీవితం నా యేసు కోసమే "
  const englishTitle = "Na jivitam na yesu kosame "
  const teluguLyrics = `నా జీవితం నా యేసు కోసమే
నా ఆత్మ  నా యేసు కోసమే   "2"

యేసునే నేను ప్రేమిస్తా
యేసునే నేను ధ్యానిస్తా
యేసులోనే ఆనందిస్తా    "2"

1. స్థితి మార్చినది నా యేసు మాత్రమే
ఘన పరచినది నా యేసు మాత్రమే  "2"

2. స్వస్థ పరిచినది నా యేసు మాత్రమే
వృద్దిపరచినది నా యేసు మాత్రమే   "2"

3. నా రక్షణ నా యేసు మాత్రమే
నా గమ్యము నా యేసు రాజ్యమే    "2"
`
  const englishLyrics = `Na jivitam na yesu kosame
na atma  na yesu kosame   "2"

yesune nenu premista
yesune nenu dhyanista
yesulone anandista    "2"

1. Sthiti marcinadi na yesu matrame
ghana paracinadi na yesu matrame  "2"

2. Svastha paricinadi na yesu matrame
vr̥ddiparacinadi na yesu matrame   "2"

3. Na raksana na yesu matrame
na gamyamu na yesu rajyame    "2"
`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Na jivitam na yesu kosame"} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Na jivitam na yesu kosame"}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
