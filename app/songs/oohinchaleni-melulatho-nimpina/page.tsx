import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Oohinchaleni Melulatho Nimpina."
}

export default function SongPage() {
  const teluguTitle = "ఊహించలేని మేలులతో నింపిన"
  const englishTitle = "Oohinchaleni Melulatho Nimpina."
  const teluguLyrics = `ఊహించలేని మేలులతో నింపిన
నా యేసయ్యా నీకే నా వందనం (2)
వర్ణించగలనా నీ కార్యముల్
వివరించగలనా నీ మేలులన్ (2)
||ఊహించలేని||

మేలుతో నా హృదయం తృప్తిపరచినావు
రక్షణ పాత్రనిచ్చి నిను స్తుతియింతును (2)
ఇశ్రాయేలు దేవుడా నా రక్షకా
స్తుతియింతును నీ నామమున్ (2)
||ఊహించలేని||

నా దీనస్థితిని నీవు మార్చినావు
నా జీవితానికి విలువనిచ్చినావు (2)
నీ కృపకు నన్ను ఆహ్వానించినావు
నీ సన్నిధి నాకు తోడునిచ్చినావు (2)
||ఊహించలేని||


`
  const englishLyrics = `Oohinchaleni Melulatho Nimpina
Naa Yesayyaa Neeke Naa Vandanam (2)
Varninchagalanaa Nee Kaaryamul
Vivarinchagalanaa Nee Melulan (2)
||Oohinchaleni||

Melutho Naa Hrudayam Thrupthiparachinaavu
Rakshana Paathranichchi Ninu Sthuthiyinthunu (2)
Israyelu Devudaa Naa Rakshakaa
Sthuthiyinthunu Nee Naamamun (2)
||Oohinchaleni||

Naa Deenasthithini Neevu Maarchinaavu
Naa Jeevithaaniki Viluvanichchinaavu (2)
Nee Krupaku Nannu Aahvaninchinaavu
Nee Sannidhi Naaku Thodunichchinaavu (2)
||Oohinchaleni||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Oohinchaleni Melulatho Nimpina."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Oohinchaleni Melulatho Nimpina."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
