import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Aakaashamandunna Aaseenudaa."
}

export default function SongPage() {
  const teluguTitle = "ఆకాశమందున్న ఆసీనుడా"
  const englishTitle = "Aakaashamandunna Aaseenudaa."
  const teluguLyrics = `ఆకాశమందున్న ఆసీనుడా
నీ తట్టు కనులెత్తుచున్నాను
నేను నీ తట్టు కనులెత్తుచున్నాను
||ఆకాశ||

దారి తప్పిన గొర్రెను నేను
దారి కానక తిరుగుచున్నాను (2)
కరుణించుమా యేసు కాపాడుమా
||నీ తట్టు||

గాయపడిన గొర్రెను నేను
బాగు చేయుమా పరమ వైద్యుడా (2)
కరుణించుమా యేసు కాపాడుమా
||నీ తట్టు||

పాప ఊభిలో పడియున్నాను
లేవనెత్తుమా నన్ను బాగు చేయుమా (2)
కరుణించుమా యేసు కాపాడుమా
||నీ తట్టు||


`
  const englishLyrics = `Aakaashamandunna Aaseenudaa
Nee Thattu Kanuleththuchunnaanu
Nenu Nee Thattu Kanuleththuchunnaanu
||Aakaasha||

Daari Thappina Gorrenu Nenu
Daari Kaanaka Thiruguchunnaanu (2)
Karuninchumaa Yesu Kaapaadumaa
||Nee Thattu||

Gaayapadina Gorrenu Nenu
Baagu Cheyumaa Parama Vaidyudaa (2)
Karuninchumaa Yesu Kaapaadumaa
||Nee Thattu||

Paapa Oobhilo Padiyunnaanu
Levaneththumaa Nannu Baagu Cheyumaa (2)
Karuninchumaa Yesu Kaapaadumaa
||Nee Thattu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Aakaashamandunna Aaseenudaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Aakaashamandunna Aaseenudaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
