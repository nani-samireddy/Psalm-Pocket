import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Raajaadhi Raaja."
}

export default function SongPage() {
  const teluguTitle = "రాజాధి రాజ"
  const englishTitle = "Raajaadhi Raaja."
  const teluguLyrics = `
రాజాధి రాజ రవి కోటి తేజ
రమణీయ సామ్రాజ్య పరిపాలక (2)
విడువని కృప నాలో స్థాపించెనే
సీయోనులో నున్న స్తుతుల సింహాసనమును (2)
||రాజాధి||

వర్ణనకందని పరిపూర్ణమైన నీ
మహిమ స్వరూపమును – నా కొరకే త్యాగము చేసి (2)
కృపా సత్యములతో కాపాడుచున్నావు
దినమెల్ల నీ కీర్తి మహిమలను – నేను ప్రకటించెద (2)
||రాజాధి||

ఊహలకందని ఉన్నతమైన నీ
ఉద్దేశములను – నా యెడల సఫలపరచి (2)
ఊరేగించుచున్నావు విజయోత్సవముతో
యేసయ్య నీ కన్నా తోడెవ్వరు – లేరు ఈ ధరణిలో (2)
||రాజాధి||

మకుటము ధరించిన మహారాజువై నీ
సౌభాగ్యమును – నా కొరకే సిద్ధపరచితివి (2)
నీ పరిశుద్ధమైన మార్గములో నడిచి
నీ సాక్షినై కాంక్షతో పాడెద – స్తోత్ర సంకీర్తనలే (2)
||రాజాధి||



`
  const englishLyrics = `
Raajaadhi Raaja Ravi Koti Theja
Ramaneeya Saamraajya Paripaalaka (2)
Viduvani Krupa Naalo Sthaapinchene
Seeyonulo Nunna Sthuthula Simhaasanmunu (2)
||Raajaadhi||

Varnanakandani Paripoornamaina Nee
Mahima Swaroopamunu – Naa Korake Thyaagamu Chesi (2)
Krupaa Sathyamulatho Kaapaaduchunnaavu
Dinamella Nee Keerthi Mahimalanu – Nenu Prakatincheda (2)
||Raajaadhi||

Oohalakandani Unnathamaina Nee
Uddeshamulanu Naa Yedala Saphalaparachi (2)
Ooreginchuchunnaavu Vijayothsavamutho
Yesayya Nee Kanna Thodevvaru – Leru Ee Dharanilo (2)
||Raajaadhi||

Makutamu Dharinchina Maharaajuvai Nee
Soubhaagyamunu – Naa Korake Siddhaparachithivi (2)
Nee Parishuddhamaina Maargamulo Nadichi
Nee Saakshinai Kaankshatho Paadeda – Sthothra Samkeerthanale (2)
||Raajaadhi||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Raajaadhi Raaja."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Raajaadhi Raaja."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
