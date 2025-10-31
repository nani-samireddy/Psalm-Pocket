import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Edusthunnaademo Yesayya."
}

export default function SongPage() {
  const teluguTitle = "ఏడుస్తున్నాడేమో యేసయ్య"
  const englishTitle = "Edusthunnaademo Yesayya."
  const teluguLyrics = `ఏడుస్తున్నాడేమో యేసయ్య
ఏడుస్తున్నాడేమో – ఏడుస్తున్నాడేమో (2)
(నిను) రక్షించినందుకు క్షమియించినందుకు (2)
ఏడుస్తున్నాడేమో – ఏడుస్తున్నాడేమో
||ఏడుస్తున్నాడేమో||

నాడు నరుని సృష్టించినందుకు
వారు పాపము చేసినందుకు (2)
దేవుడే దీనుడై దుఃఖముతో ఏడ్చెను (2)
నిను సృష్టించినందుకు ఏడుస్తున్నాడేమో (2)
||ఏడుస్తున్నాడేమో||

సౌలును రాజుగా ఏర్పరచినందుకు
సౌలు హృదయము గర్వించినందుకు (2)
దేవుడే దీనుడై దుఃఖముతో ఏడ్చెను (2)
నిను హెచ్చించినందుకు ఏడుస్తున్నాడేమో (2)
||ఏడుస్తున్నాడేమో||


`
  const englishLyrics = `Edusthunnaademo Yesayya
Edusthunnaademo – Edusthunnaademo (2)
(Ninu) Rakshinchinandhuku Kshamiyinchinandhuku (2)
Edusthunnaademo – Edusthunnaademo
||Edusthunnaademo||

Naadu Naruni Srushtinchinandhuku
Vaaru Paapamu Chesinandhuku (2)
Devude Dheenudai Dhukhamutho Edchenu (2)
Ninu Srushtinchinandhuku Edusthunnaademo (2)
||Edusthunnaademo||

Soulunu Raajuga Erparachinandhuku
Soulu Hrudayamu Garvinchinandhuku (2)
Devude Dheenudai Dhukhamutho Edchenu (2)
Ninu Hechchinchinandhuku Edusthunnaademo (2)
||Edusthunnaademo||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Edusthunnaademo Yesayya."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Edusthunnaademo Yesayya."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
