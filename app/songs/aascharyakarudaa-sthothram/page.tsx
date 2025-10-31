import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Aascharyakarudaa Sthothram."
}

export default function SongPage() {
  const teluguTitle = "ఆశ్చర్యకరుడా స్తోత్రం"
  const englishTitle = "Aascharyakarudaa Sthothram."
  const teluguLyrics = `
ఆశ్చర్యకరుడా స్తోత్రం
ఆలోచన కర్తా స్తోత్రం (2)
బలమైన దేవా నిత్యుడగు తండ్రి
సమాధాన అధిపతి స్తోత్రం (2)
ఆహాహా.. హల్లెలూయా (7)
ఆహా ఆమెన్
కృపా సత్య సంపూర్ణుడా స్తోత్రం
కృపతో రక్షించితివి స్తోత్రం (2)
నీ రక్తమిచ్చి విమోచించినావే
నా రక్షణ కర్తా స్తోత్రం (2)
ఆహాహా.. హల్లెలూయా (7)
ఆహా ఆమెన్


`
  const englishLyrics = `
Aascharyakarudaa Sthothram
Aalochana Karthaa Sthothram (2)
Balamaina Devaa Nithyudavagu Thandri
Samaadhaana Adhipathi Sthothram (2)
Aahaahaa.. Hallelooyaa (7)
Aahaa Aamen
Krupaa Sathya Sampoornudaa Sthothram
Krupatho Rakshinchithivi Sthothram (2)
Nee Rakthamichchi VimochiAnchinaave
Naa Rakshana Karthaa Sthothram (2)
Aahaahaa.. Hallelooyaa (7)
Aahaa Aamen


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Aascharyakarudaa Sthothram."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Aascharyakarudaa Sthothram."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
