import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Prakaashinche Aa Divya."
}

export default function SongPage() {
  const teluguTitle = "ప్రకాశించే ఆ దివ్య"
  const englishTitle = "Prakaashinche Aa Divya."
  const teluguLyrics = `ప్రకాశించే ఆ దివ్య సీయోనులో
ఘనుడా నిన్ను దర్శింతును (2)
కలలోనైనా అనుకోలేదు
నాకింత భాగ్యము కలదని (2)
ఆరాధన ఆరాధన
ఆరాధన నీకే ఆరాధన (2)
ఆరాధన నీకే ఆరాధన (2)
||ప్రకాశించే||

వేవేల దూతలతో నిత్యము
పరిశుద్ధుడు పరిశుద్ధుడని (2)
నా తండ్రీ నీ సన్నిధిలో
దీనుడనై నిను దర్శింతును (2)
||ఆరాధన||

నను దాటిపోని సౌందర్యుడా
నా తట్టు తిరిగిన సమరయుడా (2)
నా తండ్రీ నీ సన్నిధిలో
నీవలె ప్రకాశింతును (2)
||ఆరాధన||


`
  const englishLyrics = `Prakaashinche Aa Divya Seeyonulo
Ghanudaa Ninnu Darshinthunu (2)
Kalalonainaa Anukoledu
Naakintha Bhaagyamu Kaladani (2)
Aaraadhana Aaraadhana
Aaraadhana Neeke Aaraadhana (2)
Aaraadhana Neeke Aaraadhana (2)
||Prakaashinche||

Vevela Doothalatho Nithyamu
Parishuddhudu Parishuddhudani (2)
Naa Thandree Nee Sannidhilo
Deenudanai Ninu Darshinthunu (2)
||Aaraadhana||

Nanu Daatiponi Soundaryudaa
Naa Thattu Thirigina Samarayudaa (2)
Naa Thandree Nee Sannidhilo
Neevale Prakaashinthunu (2)
||Aaraadhana||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Prakaashinche Aa Divya."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Prakaashinche Aa Divya."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
