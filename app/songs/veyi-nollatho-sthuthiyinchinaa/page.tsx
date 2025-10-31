import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Veyi Nollatho Sthuthiyinchinaa."
}

export default function SongPage() {
  const teluguTitle = "వేయి నోళ్లతో స్తుతియించినా"
  const englishTitle = "Veyi Nollatho Sthuthiyinchinaa."
  const teluguLyrics = `
వేయి నోళ్లతో స్తుతియించినా
నీ ఋణమును నే తీర్చగలనా
యేసయ్యా యేసయ్యా నా యేసయ్యా
నా రోగములను భరియించి
నా వ్యసనములను వహియించి
నా దోషములను క్షమియించి
స్వస్థత నొసగిన నా దేవా
||యేసయ్యా||

శోధనలో నాకు జయమిచ్చి
బాధలలో నను ఓదార్చి
బలహీనతలో బలమిచ్చి
నెమ్మది నొసగిన నా దేవా
||యేసయ్యా||



`
  const englishLyrics = `
Veyi Nollatho Sthuthiyinchinaa
Nee Runamunu Ne Theerchagalanaa
Yesayyaa Yesayyaa Naa Yesayyaa
Naa Rogamulanu Bhariyinchi
Naa Vyasanamulanu Vahiyinchi
Naa Doshamulanu Kshamiyinchi
Swasthatha Nosagina Naa Devaa
||Yesayyaa||

Shodhanalo Naaku Jayamichchi
Baadhalalo Nanu Odaarchi
Balaheenathalo Balamichchi
Nemmadi Nosagina Naa Devaa
||Yesayyaa||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Veyi Nollatho Sthuthiyinchinaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Veyi Nollatho Sthuthiyinchinaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
