import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Viduvanu Ninu Edabaayanani."
}

export default function SongPage() {
  const teluguTitle = "విడువను నిను ఎడబాయనని"
  const englishTitle = "Viduvanu Ninu Edabaayanani."
  const teluguLyrics = `విడువను నిను ఎడబాయనని నా
కభయ మొసంగిన దేవా
నా కభయ మొసంగిన దేవా
నేరములెన్నో చేసి చేసి – దారి తప్పి తిరిగితినయ్యా (2)
నేరము బాపుము దేవా – నీ దారిని నడుపుము దేవా
||విడువను||

పందులు మేపుచు ఆకలి బాధలో – పొట్టును కోరిన నీచుడనయ్యా (2)
నీ దరి చేరితినయ్యా నా తండ్రివి నీవెగదయ్యా
||విడువను||

మహిమ వస్త్రము సమాధానపు జోడును నాకు తొడిగితివయ్యా (2)
గొప్పగు విందులో చేర్చి నీ కొమరునిగా చేసితివి
||విడువను||

సుందరమైన విందులలో పరిశుద్దులతో కలిపితివయ్యా (2)
నిండుగా నా హృదయముతో దేవ వందనమర్పించెదను
||విడువను||


`
  const englishLyrics = `Viduvanu Ninu Edabaayanani Naa
Kabhaya Mosangina Devaa
Naa Kabhaya Mosangina Devaa
Neramulenno Chesi Chesi – Daari Thappi Thirigithinayyaa (2)
Neramu Baapumu Devaa – Nee Daarini Nadupumu Devaa
||Viduvanu||

Pandulu Mepuchu Aakali Baadhalo – Pottunu Korina Neechudanayyaa (2)
Nee Dari Cherithinayyaa Naa Thandrivi Neeve Gadayyaa
||Viduvanu||

Mahima Vasthramu Samaadhaanapu Jodunu Naaku Thodigithivayyaa (2)
Goppagu Vindulo Cherchi Nee Komarunigaa Chesithivi
||Viduvanu||

Sundaramaina Vindulalo Parishuddhulatho Kalipithivayyaa (2)
Nindugaa Naa Hrudayamutho Deva Vandanamarpinchedanu
||Viduvanu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Viduvanu Ninu Edabaayanani."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Viduvanu Ninu Edabaayanani."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
