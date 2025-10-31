import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Yesayya Rakthamu."
}

export default function SongPage() {
  const teluguTitle = "యేసయ్య రక్తము"
  const englishTitle = "Yesayya Rakthamu."
  const teluguLyrics = `
యేసయ్య రక్తము అతి మధురము
ఎంతో విలువైన రక్తము
నీ పాపములను నా పాపములను
క్షమియించిన రక్తము (2)
యేసు రక్తము – యేసు రక్తము
యేసు రక్తము జయం (2)
||యేసయ్య రక్తము||

ప్రతి బంధకమును ప్రతి కాడియును
విరగగొట్టును – యేసయ్య రక్తము (2)
యేసు రక్తము – యేసు రక్తము
యేసు రక్తము జయం (2)
||యేసయ్య రక్తము||

ప్రతి నాలుకయు ప్రతి మోకాలు
లోబరచును నా – యేసయ్య రక్తము (2)
యేసు రక్తము – యేసు రక్తము
యేసు రక్తము జయం (2)
||యేసయ్య రక్తము||

ప్రతి శాపములకు ప్రతి రోగములకు
విడుదలనిచ్చుఁను – యేసయ్య రక్తము (2)
యేసు రక్తము – యేసు రక్తము
యేసు రక్తము జయం (2)
||యేసయ్య రక్తము||



`
  const englishLyrics = `
Yesayya Rakthamu Athi Madhuramu
Entho Viluvaina Rakthamu
Nee Paapamulanu Naa Paapamulanu
Kshamiyinchina Rakthamu (2)
Yesu Rakthamu – Yesu Rakthamu
Yesu Rakthamu Jayam (2)
||Yesayya Rakthamu||

Prathi Bandhakamunu Prathi Kaadiyunu
Viragagottunu – Yesayya Rakthamu (2)
Yesu Rakthamu – Yesu Rakthamu
Yesu Rakthamu Jayam (2)
||Yesayya Rakthamu||

Prathi Naalukayu Prathi Mokaalu
Lobarachunu Naa – Yesayya Rakthamu (2)
Yesu Rakthamu – Yesu Rakthamu
Yesu Rakthamu Jayam (2)
||Yesayya Rakthamu||

Prathi Shaapamulaku Prathi Rogamulaku
Vidudalanichchunu – Yesayya Rakthamu (2)
Yesu Rakthamu – Yesu Rakthamu
Yesu Rakthamu Jayam (2)
||Yesayya Rakthamu||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Yesayya Rakthamu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Yesayya Rakthamu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
