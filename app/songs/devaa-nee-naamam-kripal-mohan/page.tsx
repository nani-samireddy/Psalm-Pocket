import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Devaa Nee Naamam (Kripal Mohan)."
}

export default function SongPage() {
  const teluguTitle = "దేవా నీ నామం (క్రిపల్ మోహన్)"
  const englishTitle = "Devaa Nee Naamam (Kripal Mohan)."
  const teluguLyrics = `దేవా నీ నామం
బలమైనది నీ నామం (2)
స్తుతియింతును నీ నామం
ఘనపరతును నీ నామం (2)
అన్నిటి కన్న పై నామం
యేసయ్యా నీ నామం (2)
ఆశ్రయ దుర్గము నీ నామం
నా కొండా నా కోట (2)
స్తుతియింతును నీ నామం
ఘనపరతును నీ నామం (2)
అన్నిటి కన్న పై నామం
యేసయ్యా నీ నామం (4)

`
  const englishLyrics = `Devaa Nee Naamam
Balamainadi Nee Naamam (2)
Sthuthiyinthunu Nee Naamam
Ghanaparathunu Nee Naamam (2)
Anniti Kanna Pai Naamam
Yesayyaa Nee Naamam (2)
Aashraya Durgamu Nee Naamam
Naa Kondaa Naa Kota (2)
Sthuthiyinthunu Nee Naamam
Ghanaparathunu Nee Naamam (2)
Anniti Kanna Pai Naamam
Yesayyaa Nee Naamam (4)

`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Devaa Nee Naamam (Kripal Mohan)."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Devaa Nee Naamam (Kripal Mohan)."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
