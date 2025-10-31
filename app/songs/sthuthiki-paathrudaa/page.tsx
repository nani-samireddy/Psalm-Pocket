import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Sthuthiki Paathrudaa."
}

export default function SongPage() {
  const teluguTitle = "స్తుతికి పాత్రుడా"
  const englishTitle = "Sthuthiki Paathrudaa."
  const teluguLyrics = `స్తుతికి పాత్రుడా సత్య శీలుడా (2)
నిరతము నీలో సాగె కృపను ఇమ్మయ్యా
నిరతము నిన్ను సేవించే శక్తిని ఇమ్మయ్యా (2)
||స్తుతికి పాత్రుడా||

ప్రేమధ్వజమును సిలువలో నిలిపి
అనంతప్రేమను చూపితివి
పాపమునుండి విడిపించి
రక్షణవస్త్రం నొసగితివి (2)
నీ ప్రేమ మధురం నీ ప్రేమ అమరం
వర్ణించలేనిది వివరించలేనిది (2)
||స్తుతికి పాత్రుడా||

యోగ్యతలేని మాకై నీ
పౌరసత్వాన్ని ఇచ్చితివి
పరిశుద్దాత్మను మాకొసగి
బలవంతులుగా చేసితివి (2)
ఎలాగు మరువను ఎలాగు విడువను
నీ స్నేహము నీ బంధము (2)
||స్తుతికి పాత్రుడా||


`
  const englishLyrics = `Sthuthiki Paathrudaa Sathya Sheeludaa (2)
Nirathamu Neelo Sage Krupanu Immayyaa
Nirathamu Ninnu Sevinche Shakthini Immayyaa (2)
||Sthuthiki||

Prema Dhwajamunu Siluvalo Nilipi
Anantha Premanu Choopithivi
Paapamu Nundi Vidipinchi
Rakshana Vasthram Nosagithivi (2)
Nee Prema Madhuram Nee Prema Amaram
Varninchalenidhi Vivarinchalenidhi (2)
||Sthuthiki||

Yogyathaleni Maakai Nee
Pourasathvaanni Ichchithivi
Parishuddhaathmanu Maakosagi
Balavanthulugaa Chesithivi (2)
Elaagu Maruvanu Elaagu Viduvanu
Nee Snehamu Nee Bandhamu (2)
||Sthuthiki||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Sthuthiki Paathrudaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Sthuthiki Paathrudaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
