import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Sthuthulaku Paathrudaa (Anni Velalo)."
}

export default function SongPage() {
  const teluguTitle = "స్తుతులకు పాత్రుడా (అన్ని వేళలో)"
  const englishTitle = "Sthuthulaku Paathrudaa (Anni Velalo)."
  const teluguLyrics = `
స్తుతులకు పాత్రుడా – ఘనతకు అర్హుడా
మహిమ నాథుడా – యేసు నీకే వందనం (2)
అన్ని వేళలో ఎన్నో మేళ్లతో
మమ్ము బ్రోచిన యేసు నీకే వందనం (2)
వందనం వందనం యేసు నీకే వందనం (2)
నమ్మదగిన వాడా – యేసు నీకే వందనం
నీతిమంతుడా – యేసు నీకే వందనం (2)
ఆశ్రయ దుర్గమా – నా విమోచకా (2)
||వందనం||

ప్రేమాపూర్ణుడా – యేసు నీకే వందనం
ప్రాణ నాథుడా – యేసు నీకే వందనం (2)
పాపరహితుడా – పావన నాథుడా (2)
||వందనం||



`
  const englishLyrics = `
Sthuthulaku Paathrudaa – Ghanathaku Arhudaa
Mahima Naathudaa – Yesu Neeke Vandanam (2)
Anni Velalo Enno Mellatho
Mammu Brochina Yesu Neeke Vandanam (2)
Vandanam Vandanam Yesu Neeke Vandanam (2)
Nammadagina Vaadaa – Yesu Neeke Vandanam
Neethimanthudaa – Yesu Neeke Vandanam (2)
Aashraya Durgamaa – Naa Vimochakaa (2)
||Vandanam||

Premaapoornudaa – Yesu Neeke Vandanam
Praana Naathudaa – Yesu Neeke Vandanam (2)
Paaparahithudaa – Paavana Naathudaa (2)
||Vandanam||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Sthuthulaku Paathrudaa (Anni Velalo)."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Sthuthulaku Paathrudaa (Anni Velalo)."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
