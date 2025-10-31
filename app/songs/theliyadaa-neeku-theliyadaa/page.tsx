import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Theliyadaa? Neeku Theliyadaa?."
}

export default function SongPage() {
  const teluguTitle = "తెలియదా? నీకు తెలియదా?"
  const englishTitle = "Theliyadaa? Neeku Theliyadaa?."
  const teluguLyrics = `తెలియదా? నీకు తెలియదా?
యేసు తోడుగా ఉన్నాడని (4)
నీవే సాక్షి యేసే దేవుడని
యేసే నీకు సాక్షి ఆయన బిడ్డవని (2)
యేసే నీకు సాక్షి ఆయన బిడ్డవని (2)

తెలియదా? నీకు తెలియదా?
యేసుకున్నదంతా నువ్వేనని (4)
నీ మౌనం పరలోకపు మౌనమని
నీవు మాట్లాడితే పాతాళం వణుకునని (2)
నీవు మాట్లాడితే పాతాళం వణుకునని (2)

తెలియదా? నీకు తెలియదా?
నీవు జత పని వాడవని
తెలియదా? నీకు తెలియదా?
దేవుని జత పని వాడవని (2)
నీ బలహీనతలో యేసే నీ బలం
నీ అవమానములో యేసే నీ ఘనం (2)
నీ అవమానములో యేసే నీ ఘనం (2)

తెలియదా? నీకు తెలియదా?
రాయబారివి అని
తెలియదా? నీకు తెలియదా?
దేవుని రాయబారివి అని (2)
అడుగుము జనములను స్వాస్థ్యముగా ఇచ్చును
భూమిని దిగంతముల వరకు సొత్తుగా మార్చును (2)
నీ శత్రువులందరిని పాదపీఠముగ చేయును (2)

`
  const englishLyrics = `Theliyadaa? Neeku Theliyadaa?
Yesu Thodugaa Unnaadani (4)

Neeve Saakshi Yese Devudani
Yese Neeku Saakshi Aayana Biddavani (2)
Yese Neeku Saakshi Aayana Biddavani (2)

Theliyadaa? Neeku Theliyadaa?
Yesukunnadanthaa Nuvvenani (4)
Nee Mounam Paralokapu Mounamani
Neevu Maatlaadithe Paathaalam Vanukunani (2)
Neevu Maatlaadithe Paathaalam Vanukunani (2)
Theliyadaa? Neeku Theliyadaa?
Neevu Jatha Panivaadavani
Theliyadaa? Neeku Theliyadaa?
Devuni Jatha Panivaadavani (2)

Nee Balaheenathalo Yese Nee Balam
Nee Avamaanamulo Yese Nee Ghanam (2)
Nee Avamaanamulo Yese Nee Ghanam (2)

Theliyadaa? Neeku Theliyadaa?
Raayabhaarivi Ani
Theliyadaa? Neeku Theliyadaa?
Devuni Raayabhaarivi Ani (2)
Adugumu Janamulanu Swaasthyamugaa Ichchunu
Bhoomini Diganthamula Varaku Soththugaa Maarchunu (2)
Nee Shathruvulandarini Paada Peetamuga Cheyunu (2)
Theliyadaa? Neeku Theliyadaa?
Vaarasudu Nuvvenani
Theliyadaa? Neeku Theliyadaa?
Devuni Vaarasudu Nuvvenani (2)
Theliyadaa? Aa Aa Aa (2)
Neeku Theliyadaa? Aa Aa Aa (2)
Neeku Theliyadaa?
Theliyadaa? (4)

`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Theliyadaa? Neeku Theliyadaa?."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Theliyadaa? Neeku Theliyadaa?."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
