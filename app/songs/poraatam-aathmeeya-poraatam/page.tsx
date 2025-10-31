import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Poraatam Aathmeeya Poraatam."
}

export default function SongPage() {
  const teluguTitle = "పోరాటం ఆత్మీయ పోరాటం"
  const englishTitle = "Poraatam Aathmeeya Poraatam."
  const teluguLyrics = `పోరాటం ఆత్మీయ పోరాటం (2)
చివరి శ్వాస వరకు – ఈ పోరాటం ఆగదు
సాగిపోవుచున్నాను
సిలువను మోసుకొని నా గమ్య స్థానానికి (2)
నా యేసుతో కలిసి పోరాడుచున్నాను
అపజయమే ఎరుగని జయశీలుడాయన (2)
నా యేసు కొరకే సమర్పించుకున్నాను (2)
ఆగిపోను నేను సాగిపోవుచున్నాను
||పోరాటం||

నా యేసు వెళ్ళిన మార్గము లేనని
అవమానములైనా ఆవేదనలైనా (2)
నా యేసు కృపనుండి దూరపరచలేవని (2)
ఆగిపోను నేను సాగిపోవుచున్నాను
||పోరాటం||

ఆదియు అంతము లేనివాడు నా యేసు
ఆసీనుడయ్యాడు సింహాసనమందు (2)
ఆ సింహాసనం నా గమ్యస్థానం (2)
ఆగిపోను నేను సాగిపోవుచున్నాను
||పోరాటం||


`
  const englishLyrics = `Poraatam Aathmeeya Poraatam (2)
Chivari Shwaasa Varaku – Ee Poraatam Aagadu
Saagipovuchunnaanu
Siluvanu Mosukoni Naa Gamya Sthaanaaniki (2)
Naa Yesutho Kalisi Poraaduchunnaanu
Apajayame Erugani Jayasheeludaayana (2)
Naa Yesu Korake Samarpinchukunnaanu (2)
Aagiponu Nenu Saagipovuchunnaanu
||Poraatam||

Naa Yesu Vellina Maargamu Lenani
Avamaanamulainaa Aavedanalainaa (2)
Naa Yesu Krupanundi Dooraparachalevani (2)
Aagiponu Nenu Saagipovuchunnaanu
||Poraatam||

Aadiyu Anthamu Lenivaadu Naa Yesu
Aaseenudayyaadu Simhaasanamandu (2)
Aa Simhaasanam Naa Gamyasthaanam (2)
Aagiponu Nenu Saagipovuchunnaanu
||Poraatam||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Poraatam Aathmeeya Poraatam."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Poraatam Aathmeeya Poraatam."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
