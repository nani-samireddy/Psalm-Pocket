import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Naa Yesu Prabhuvaa."
}

export default function SongPage() {
  const teluguTitle = "నా యేసు ప్రభువా"
  const englishTitle = "Naa Yesu Prabhuvaa."
  const teluguLyrics = `
నా యేసు ప్రభువా నిన్ను నేను
ఆరాధించెదను స్తుతియింతును (2)
నీ ప్రేమా సన్నిధిలో నీ ముఖము నేను చూచుచు
ఆనందించెదను చిరకాలము నీలో (2)
నీ స్నేహమే నా బలము
నీ ఊపిరే నా జీవము
నీ వాక్యమే ఆధారము
నాకు ధైర్యమిచ్చును (2)
||నీ ప్రేమా||

నా ప్రాణమైన యేసయ్యా
నీవుంటే నాకు చాలును
నీ కోసమే నే జీవింతున్
నిజమైన ప్రేమికుడా (2)
||నీ ప్రేమా||

యేసయ్యా నా రక్షకా
యేసయ్యా నా జీవమా
యేసయ్యా నా స్నేహమా
నాదు ప్రాణ ప్రియుడా (2)
||నీ ప్రేమా||



`
  const englishLyrics = `
Naa Yesu Prabhuvaa Ninnu Nenu
Aaraadhinchedanu Sthuthiyinthunu (2)
Nee Premaa Sannidhilo Nee Mukhamu Nenu Choochuchu
Aanandinchedanu Chirakaalamu Neelo (2)
Nee Snehame Naa Balamu
Nee Oopire Naa Jeevamu
Nee Vaakyame Aadhaaramu
Naaku Dhairyamichchunu (2)
||Nee Premaa||

Naa Praanamaina Yesayyaa
Neevunte Naaku Chaalunu
Nee Kosame Ne Jeevinthun
Nijamaina Premikudaa (2)
||Nee Premaa||

Yesayyaa Naa Rakshakaa
Yesayyaa Naa Jeevamaa
Yesayyaa Naa Snehamaa
Naadu Praana Priyudaa (2)
||Nee Premaa||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Naa Yesu Prabhuvaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Naa Yesu Prabhuvaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
