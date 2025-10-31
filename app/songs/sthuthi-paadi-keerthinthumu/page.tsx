import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Sthuthi Paadi Keerthinthumu."
}

export default function SongPage() {
  const teluguTitle = "స్తుతి పాడి కీర్తింతుము"
  const englishTitle = "Sthuthi Paadi Keerthinthumu."
  const teluguLyrics = `స్తుతి పాడి కీర్తింతుము – ఘనుడైన మన దేవుని
మనసార మన దేవుని – ఘనపరచి పూజింతుము (2)
ఆశ్చర్య కరుడాయెనే – ఆలోచన కర్తాయనే (2)
ఆది అంతము లేనివాడు (2)
మార్పు చెందని – మహనీయుడు (2)
||స్తుతి పాడి||

జీవ…హారము ఆయనే – జీవ జలము ఆయనే (2)
ఆకలి గొనిన వారిని – పోషించే – దయమాయుడు (2)
||స్తుతి పాడి||

గుండె చెదరిన వారిని – గాయపడిన వారినెల్ల (2)
తన బాహుబలము చేత (2) – బాగుచేయు బలవంతుడు (2)
||స్తుతి పాడి||


`
  const englishLyrics = `Sthuthi Paadi Keerthinthumu – Ghanudaina Mana Devuni
Manasaara Mana Devuni – Ghanaparachi Poojinthumu (2)
Aascharyakarudaayene – Aalochana Karthaayene (2)
Aadi Anthamu Lenivaadu (2)
Maarpu Chendani – Mahaneeyudu (2)
||Sthuthi Paadi||

Jeeva Haaramu Aayane – Jeeva Jalamu Aayane (2)
Aakali Gonina Vaarini – Poshinche- Dayaamayudu (2)
||Sthuthi Paadi||

Gunde Chedarina Vaarini – Gaayapadina Vaarinella (2)
Thana Baagu Balamu Chetha (2) – Baagucheyu Balavanthudu (2)
||Sthuthi Paadi||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Sthuthi Paadi Keerthinthumu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Sthuthi Paadi Keerthinthumu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
