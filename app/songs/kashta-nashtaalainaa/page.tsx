import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Kashta Nashtaalainaa."
}

export default function SongPage() {
  const teluguTitle = "కష్ట నష్టాలైనా"
  const englishTitle = "Kashta Nashtaalainaa."
  const teluguLyrics = `
కష్ట నష్టాలైనా కడగండ్ల బ్రతుకైనా
ఈ జీవి నీ తోడు ఎడబాసి పోదులే (2)
నిను ఎడబాసినపుడు – నా బ్రతుకే దండగా
బ్రతికున్న మూన్నాళ్ళ – నీతోనే పండుగా
యేసయ్య మార్గమే నడువర ఓరన్న
||కష్ట||

కొండగా అండగా – నీవుండగ లోకాన
ఎండిన ఎముకలయినా – ఉండగా జీవంగా
యేసయ్య మార్గమే నడువర ఓరన్న
||కష్ట||

కారు మబ్బు కమ్మినా – కాలమెదురు తిరిగినా
నీ సిలువ నెత్తుకొని – నే సాగిపోతాను
||కష్ట||



`
  const englishLyrics = `
Kashta Nashtaalainaa Kadagandla Brathukainaa
Ee Jeevi Nee Thodu Edabaasi Podule (2)
Ninu Edabaasinapudu – Naa Brathuke Dandagaa
Brathikunna Moonnaallu – Neethone Pandugaa
Yesayya Maargame Naduvara Oranna
||Kashta||

Kondagaa Andagaa – Neevundaga Lokaana
Endina Emukalainaa – Undugaa Jeevamgaa
Yesayya Maargame Naduvara Oranna
||Kashta||

Kaaru Mabbu Kamminaa – Kaalameduru Thiriginaa
Nee Siluva Netthukoni – Ne Saagipothaanu
||Kashta||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Kashta Nashtaalainaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Kashta Nashtaalainaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
