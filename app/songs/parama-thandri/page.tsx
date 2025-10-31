import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Parama Thandri."
}

export default function SongPage() {
  const teluguTitle = "పరమ తండ్రి"
  const englishTitle = "Parama Thandri."
  const teluguLyrics = `పరమ తండ్రి కుమారుడా
పరిశుద్ధాత్ముడా నీకే స్తోత్రం
నీతిమంతుడా మేఘారూఢుడా
స్తుతి పాత్రుడా నీకే మహిమ
హల్లెలూయా హల్లెలూయా
హల్లెలూయా హల్లెలూయా (2)
నీ స్వస్థతల కన్నా
నీ సన్నిధియే మిన్న
నీ అద్భుతములు కన్నా
నీ కృపయే మిన్న (2)
నను నే ఉపేక్షించి
నిను నేను హెచ్చించి
కొనియాడి కీర్తింతును (2)
పరిశుద్ధుడా పరమాత్ముడా
పునరుత్తానుడా నీకే ఘనత
సృష్టికర్త బలియాగమా
స్తోత్రార్హుడా నీకే ఆరాధన
ఆరాధన ఆరాధన
ఆరాధన ఆరాధన (2)

`
  const englishLyrics = `Parama Thandri Kumaarudaa
Parishuddhaathmudaa Neeke Sthothram
Neethimanthudaa Meghaaroodudaa
Sthuthi Paathrudaa Neeke Mahima
Hallelooyaa Hallelooyaa
Hallelooyaa Hallelooyaa (2)
Nee Swasthathala Kannaa
Nee Sannidhiye Minna
Nee Adbhuthamula Kannaa
Nee Krupaye Minna (2)
Nanu Ne Upekshinchi
Ninu Nenu Hechchinchi
Koniyaadi Keerthinthunu (2)
Parishuddhudaa Paramaathmudaa
Punarutthaanudaa Neeke Ghanatha
Srushtikartha Baliyaagamaa
Sthothraarhudaa Neeke Aaraadhana
Aaraadhana Aaraadhana
Aaraadhana Aaraadhana (2)

`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Parama Thandri."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Parama Thandri."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
