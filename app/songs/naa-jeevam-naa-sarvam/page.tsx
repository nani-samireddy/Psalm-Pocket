import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Naa Jeevam Naa Sarvam."
}

export default function SongPage() {
  const teluguTitle = "నా జీవం నా సర్వం"
  const englishTitle = "Naa Jeevam Naa Sarvam."
  const teluguLyrics = `నా జీవం నా సర్వం నీవే దేవా (2)
నా కొరకే బలి అయిన గొర్రెపిల్ల
నా కొరకే రానున్న ఓ మెస్సయ్యా
||నా జీవం||

తప్పిపోయిన నన్ను వెదకి రక్షించి
మంచి కాపరి నాకై ప్రాణమిచ్చితివే (2)
ఏమివ్వగలను నీ ఎనలేని ప్రేమకై
విరిగి నలిగిన హృదయమే నేనర్పింతును (2)
||నా జీవం||

నీవే నీవే నీవే దేవా (4)


`
  const englishLyrics = `Naa Jeevam Naa Sarvam Neeve Devaa
Naa Korake Bali Aina Gorrepilla
Naa Korake Raanunna O Messayya
||Naa Jeevam||

Thappipoyina Nannu Vedaki Rakshinchi
Manchi Kaaparivai Naakai Praanamichchithivi (2)
Emivvagalanu Nee Enaleni Premakai
Virigi Naligina Hrudayame Nenarpinthunu (2)
||Naa Jeevam||

Neeve Neeve Neeve Devaa (4)

`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Naa Jeevam Naa Sarvam."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Naa Jeevam Naa Sarvam."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
