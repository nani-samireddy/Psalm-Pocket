import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Ae Reethi Nee Runam."
}

export default function SongPage() {
  const teluguTitle = "ఏ రీతి నీ ఋణం"
  const englishTitle = "Ae Reethi Nee Runam."
  const teluguLyrics = `
ఏ రీతి నీ ఋణం తీర్చుకొందు యేసయ్యా (2)
ఏ దిక్కు లేని నన్ను ప్రేమించినావయ్యా
ఎంతో కృపను చూపి దీవించినావయ్యా
||ఏ రీతి||

పాపాల సంద్రమందున పయనించు వేళలో (2)
పాశాన మనసు మార్చి పరిశుద్ధుని చేసావయ్యా
||ఏ రీతి||

నా పాప శిక్ష సిలువపై భరియించినావయ్యా (2)
నా దోషములను గ్రహియించి క్షమియించినావయ్యా
||ఏ రీతి||


`
  const englishLyrics = `
Ae Reethi Nee Runam Theeerchukondu Yesayyaa (2)
Ae Dikku Leni Nannu Preminchinaavayyaa
Entho Krupanu Choopi Deevinchinaavayyaa
||Ae Reethi||

Paapaala Sandramanduna Payaninchu Velalo (2)
Paashaana Manasu Maarchi Parishuddhuni Chesaavayyaa
||Ae Reethi||

Naa Paapa Shiksha Siluvapai Bhariyinchinaavayyaa (2)
Naa Doshamulanu Grahiyinchi Kshamiyinchinaavayyaan
||Ae Reethi||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Ae Reethi Nee Runam."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Ae Reethi Nee Runam."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
