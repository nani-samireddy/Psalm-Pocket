import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Noothana Samvathsaramulo."
}

export default function SongPage() {
  const teluguTitle = "నూతన సంవత్సరములో"
  const englishTitle = "Noothana Samvathsaramulo."
  const teluguLyrics = `నూతన సంవత్సరములో
యేసు.. నూతన పరచుము నన్ను
నూతన జీవమిచ్చి
నూతన కృపనిమ్మయా (2)
ఆనందమే సంతోషమే
యేసయ్యలో నాకు సంబరమే (2)
||నూతన||

పాపమంత మన్నించయ్యా
పరిశుద్ధ మనసు నాకు ఇమ్మయ్యా (2)
ప్రభు నీతో నడుచుటకు
నీ సన్నిధిలో ఉండుటకు (2)
||నూతన||

వాక్యముతో కడుగుమయా
పరిశుద్ధ ఆత్మను నాకిమ్మయ్యా (2)
ప్రభు నీతో నడుచుటకు
నీ సన్నిధిలో ఉండుటకు (2)
||నూతన||

సత్యముతో నింపుమయా
నీ సాక్షిగ నేనుండుటకు (2)
ప్రభు నీతో నడుచుటకు
నీ సన్నిధిలో ఉండుటకు (2)
||నూతన||


`
  const englishLyrics = `Noothana Samvathsaramulo
Yesu.. Noothana Parachumu Nannu
Noothana Jeevamichchi
Noothana Krupanimmayaa (2)
Aanandame Santhoshame
Yesayyalo Naaku Sambarame (2)
||Noothana||

Paapamantha Manninchayyaa
Parishuddha Manasu Naaku Immayyaa (2)
Prabhu Neetho Naduchutaku
Nee Sannidhilo Undutaku (2)
||Noothana||

Vaakyamutho Kadugumayaa
Parishuddha Aathmanu Naakimmayya (2)
Prabhu Neetho Naduchutaku
Nee Sannidhilo Undutaku (2)
||Noothana||

Sathyamutho Nimpumayaa
Nee Sakshiga Nenundutaku (2)
Prabhu Neetho Naduchutaku
Nee Sannidhilo Undutaku (2)
||Noothana||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Noothana Samvathsaramulo."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Noothana Samvathsaramulo."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
