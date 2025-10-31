import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Amma Kanna Minna."
}

export default function SongPage() {
  const teluguTitle = "అమ్మ కన్న మిన్న"
  const englishTitle = "Amma Kanna Minna."
  const teluguLyrics = `అమ్మ కన్న మిన్న ఓ యేసయ్యా
నాన్న కన్న మిన్న ఓ యేసయ్యా (2)
నీ ప్రేమ కొదువ లేనిది
ఆ.. ఆ.. నీ కృప అంతము కానిది (2)
ఓ తల్లి తన బిడ్డను మరచునా
వారైనా మరచినా నేను మరువను
అని వాగ్ధానమిచ్చిన నా యేసయ్యా – (2)
||నీ ప్రేమ||


`
  const englishLyrics = `Amma Kanna Minna O Yesayyaa
Naanna Kanna Minna O Yesayyaa (2)
Nee Prema Koduva Lenidi
Aa.. Aa.. Nee Krupa Anthamu Kaanidi (2)
O Thalli Thana Biddanu Marachunaa
Vaarainaa Marachinaa Nenu Maruvanu
Ani Vaagdhaanamichchina Naa Yesayyaa – (2)
||Nee Prema||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Amma Kanna Minna."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Amma Kanna Minna."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
