import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Saagi Saagi Pommu."
}

export default function SongPage() {
  const teluguTitle = "సాగి సాగి పొమ్ము"
  const englishTitle = "Saagi Saagi Pommu."
  const teluguLyrics = `సాగి సాగి పొమ్ము నీవు ఆగిపోక (2)
యేసుతోనే కడవరకు పరముదాక
యేసయ్యతోనే కడవరకు పరముదాక
వెనుతిరిగి చూడక వెనుకంజ వేయక (2)
విశ్వాసకర్త అయిన యేసు వైపు చూడుమా
నా హృదయమా
||సాగి||

ఇశ్రాయేలు యాత్రలో ఎర్ర సముద్రం
ఇబ్బంది కలిగినే ఎదురు నిలువగా (2)
ఇమ్మానుయేలు నీకు తోడుండగా (2)
విడిపోయి త్రోవనిచ్చే ఎంతో వింతగా
ఎంతో వింతగా
||సాగి||

పాపమందు నిలచిన పడిపోదువు
పరలోక యాత్రలో సాగకుందువు (2)
ప్రభు యేసు సిలువ చెంత నీవు నిలిచినా (2)
నిత్య జీవ మార్గమందు సాగిపోదువు
కొనసాగిపోదువు
||సాగి||

విశ్వాస పోరాటంలో విజయ జీవితం
విజయుడేసు సన్నిధిలో మనకు దొరుకును (2)
విలువైన ఆత్మతో బలము నొందుము (2)
వింత లోకం ఎదురాడిన పడక నిలుతువు
పడిపోక నిలుతువు
||సాగి||


`
  const englishLyrics = `Saagi Saagi Pommu Neevu Aagipoka (2)
Yesuthone Kadavaraku Paramu Daaka
Yesayyathone Kadavaraku Paramu Daaka
Venu Thirigi Choodaka Venukanja Veyaka (2)
Vishwaasakartha Aina Yesu Vaipu Choodumaa
Naa Hrudayamaa
||Saagi||

Ishraayelu Yaathralo Erra Samudram
Ibbandi Kaligene Eduru Niluvagaa (2)
Immaanuyelu Neeku Thodundagaa (2)
Vidipoyi Throvanichche Entho Vinthagaa
Entho Vinthagaa
||Saagi||

Paapamandu Nilachina Padipoduvu
Paraloka Yaathralo Saagakunduvu (2)
Prabhu Yesu Siluva Chentha Neevu Nilichinaa (2)
Nithya Jeeva Maargamandu Saagipoduvu
Konasaagipoduvu
||Saagi||

Vishwaasa Poraatamlo Vijaya Jeevitham
Vijayudesu Sannidhilo Manaku Dorukunu (2)
Viluvaina Aathmatho Balamu Nondumu (2)
Vintha Lokameduraadina Padaka Niluthuvu
Padipoka Niluthuvu
||Saagi||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Saagi Saagi Pommu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Saagi Saagi Pommu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
