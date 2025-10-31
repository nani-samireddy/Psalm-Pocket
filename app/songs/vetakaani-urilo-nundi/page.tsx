import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Vetakaani Urilo Nundi."
}

export default function SongPage() {
  const teluguTitle = "వేటకాని ఉరిలో నుండి"
  const englishTitle = "Vetakaani Urilo Nundi."
  const teluguLyrics = `వేటకాని ఉరిలో నుండి
నా ప్రాణాన్ని రక్షించావు
బలమైన రెక్కల క్రింద
నాకు ఆశ్రయమిచ్చావు (2)
లేనే లేదయ్యా వేరే ఆధారం
నా శృంగామా నా కేడెమా (2)
ఆరాధన ఆరాధన
నా తండ్రి నీకే ఆరాధన
ఆరాధన ఆరాధన
నా యేసు నీకే ఆరాధన (2)
రాత్రి వేళ భయముకైననూ
పగటి వేళ బానమైననూ (2)
రోగము నన్నేమి చేయదు
నా గుడారాన్ని సమీపించదు (2)
||లేనే లేదయ్యా||

మానవుల కాపాడుటకు
దూతలను ఏర్పరచాడు (2)
రాయి తగులకుండా
ఎత్తి నన్ను పట్టుకొనును (2)
||లేనే లేదయ్యా||


`
  const englishLyrics = `Vetakaani Urilo Nundi
Naa Praananni Rakshinchaavu
Balamaina Rekkala Krinda
Naaku Aashrayamichchaavu (2)
Lene Ledayyaa Vere Aadhaaram
Naa Shrungamaa Naa Kedemaa (2)
Aaraadhana Aaraadhana
Naa Thandri Neeke Aaraadhana
Aaraadhana Aaraadhana
Naa Yesu Neeke Aaraadhana (2)
Raathri Vela Bhayamukainanoo
Pagati Vela Baanamainanoo (2)
Rogamu Nannemi Cheyadu
Naa Gudaaraanni Sameepinchadu (2)
||Lene Ledayya||

Maanavula Kaapaadutaku
Doothalanu Erparachaadu (2)
Raayi Thagulakundaa
Etthi Nannu Pattukonunu (2)
||Lene Ledayya||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Vetakaani Urilo Nundi."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Vetakaani Urilo Nundi."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
