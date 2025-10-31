import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Shudhdha Raathri."
}

export default function SongPage() {
  const teluguTitle = "శుద్ధ రాత్రి"
  const englishTitle = "Shudhdha Raathri."
  const teluguLyrics = `శుద్ధ రాత్రి! సద్ధణంగా
నందరు నిద్రపోవ
శుద్ధ దంపతుల్ మేల్కొనగా
బరిశుద్దుడౌ బాలకుడా!
దివ్య నిద్ర పొమ్మా
దివ్య నిద్ర పొమ్మా
శుద్ధ రాత్రి! సద్ధణంగా
దూతల హల్లెలూయ
గొల్లవాండ్రకు దెలిపెను
ఎందు కిట్టులు పాడెదరు?
క్రీస్తు జన్మించెను
క్రీస్తు జన్మించెను
శుద్ధ రాత్రి! సద్ధణంగా
దేవుని కొమరుడ
నీ ముఖంబున బ్రేమలొల్కు
నేడు రక్షణ మాకు వచ్చె
నీవు పుట్టుటచే
నీవు పుట్టుటచే

`
  const englishLyrics = `Shudhdha Raathri! Sadhdhananga
Nandaru Nidrapova
Shudhdha Dampathul Melkonagaa
Barishudhdhudou Baalakudaa!
Divya Nidra Pommaa
Divya Nidra Pommaa
Shudhdha Raathri! Sadhdhananga
Doothala Hallelooya
Gollavaandraku Delipenu
Endu Kittulu Paadedaru?
Kreesthu Janminchenu
Kreesthu Janminchenu
Shudhdha Raathri! Sadhdhananga
Devuni Komaruda
Nee Mukhambuna Bremalolku
Nedu Rakshana Maaku Vachche
Neevu Puttutache
Neevu Puttutache

`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Shudhdha Raathri."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Shudhdha Raathri."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
