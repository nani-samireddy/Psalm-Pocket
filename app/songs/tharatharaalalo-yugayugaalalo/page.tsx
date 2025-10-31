import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Tharatharaalalo Yugayugaalalo."
}

export default function SongPage() {
  const teluguTitle = "తరతరాలలో యుగయుగాలలో"
  const englishTitle = "Tharatharaalalo Yugayugaalalo."
  const teluguLyrics = `తరతరాలలో యుగయుగాలలో జగజగాలలో
దేవుడు దేవుడు యేసే దేవుడు
హల్లెలూయా హల్లెలూయా హల్లెలూయా హల్లెలూయా
భూమిని పుట్టించకమునుపు
లోకము పునాది లేనపుడు
||దేవుడు||

సృష్టికి శిల్పకారుడు
జగతికి ఆదిసంభూతుడు
||దేవుడు||

తండ్రి కుమార ఆత్మయు
ఒకడైయున్న రూపము
||దేవుడు||


`
  const englishLyrics = `Tharatharaalalo Yugayugaalalo Jagajagaalalo
Devudu Devudu Yese Devudu
Hallelooyaa Hallelooyaa Hallelooyaa Hallelooyaa
Bhoomini Puttinchakamunupu
Lokamu Punaadi Lenapudu
||Devudu||

Srushtiki Shilpakaarudu
Jagathiki Aadisambhoothudu
||Devudu||

Thandri Kumaara Aathmayu
Okadaiyunna Roopamu
||Devudu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Tharatharaalalo Yugayugaalalo."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Tharatharaalalo Yugayugaalalo."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
