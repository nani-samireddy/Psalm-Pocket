import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Tharaalu Maarinaa Yugaalu Maarinaa."
}

export default function SongPage() {
  const teluguTitle = "తరాలు మారినా యుగాలు మారినా"
  const englishTitle = "Tharaalu Maarinaa Yugaalu Maarinaa."
  const teluguLyrics = `తరాలు మారినా యుగాలు మారినా
మారని దేవుడు మారని దేవుడు
మన యేసుడు
||తరాలు||

మారుచున్న లోకములో
దారి తెలియని లోకములో (2)
మారని దేవుడు మన యేసుడు (2)
||తరాలు||

సూర్యచంద్రులు గతించినా
భూమ్యాకాశముల్ నశించినా (2)
మారని దేవుడు మన యేసుడు (2)
||తరాలు||

నీతి న్యాయ కరుణతో
నిశ్చలమైన ప్రేమతో (2)
మారని దేవుడు మన యేసుడు (2)
||తరాలు||

నిన్న నేడు నిరంతరం
ఒకటైయున్న రూపము (2)
మారని దేవుడు మన యేసుడు (2)
||తరాలు||


`
  const englishLyrics = `Tharaalu Maarinaa Yugaalu Maarinaa
Maarani Devudu Maarani Devudu
Mana Yesudu
||Tharaalu||

Maaruchunna Lokamulo
Daari Theliyani Lokamulo (2)
Maarani Devudu Mana Yesudu (2)
||Tharaalu||

Soorya Chandrulu Gathinchinaa
Bhoomyaakaashamul Nashinchinaa (2)
Maarani Devudu Mana Yesudu (2)
||Tharaalu||

Neethi Nyaaya Karunatho
Nischalamaina Prematho (2)
Maarani Devudu Mana Yesudu (2)
||Tharaalu||

Ninna Nedu Nirantharam
Okataiyunna Roopamu (2)
Maarani Devudu Mana Yesudu (2)
||Tharaalu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Tharaalu Maarinaa Yugaalu Maarinaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Tharaalu Maarinaa Yugaalu Maarinaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
