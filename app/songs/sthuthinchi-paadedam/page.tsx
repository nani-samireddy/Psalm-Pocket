import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Sthuthinchi Paadedam."
}

export default function SongPage() {
  const teluguTitle = "స్తుతించి పాడెదం"
  const englishTitle = "Sthuthinchi Paadedam."
  const teluguLyrics = `స్తుతించి పాడెదం – స్తుతుల స్తోత్రార్హుడా
ఉత్సాహించి పాడెదం – ఉదయ సాయంత్రముల్
స్తుతుల సింహాసనం మీదాసీనుడా
మా స్తుతి ఆరాధన నీకే చెల్లింతుము (2)
||స్తుతించి||

గతకాలమంతా నీవు – మము కాచి కాపాడావు
వ్యధలన్ని తీసావు (2)
గతి లేని మాపై నీవు
మితిలేని ప్రేమ చూపి (2)
శత సంఖ్యగా మమ్ము దీవించావు
||స్తుతించి||

కరుణా కటాక్షములను కిరీటములగాను
ఉంచావు మా తలపై (2)
పక్షి రాజు యవ్వనమువలె
మా యవ్వనమునంతా (2)
ఉత్తేజపరిచి తృప్తిని ఇచ్చావు
||స్తుతించి||



`
  const englishLyrics = `Sthuthinchi Paadedam – Sthuthula Sthothraarhudaa
Uthsaahinchi Paadedam – Udaya Saayanthramul
Sthuthula Simhaasanam Meedaaseenudaa
Maa Sthuthi Aaraadhana Neeke Chellinthumu (2)
||Sthuthinchi||

Gathakaalamantha Neevu – Mamu Kaachi Kaapaadaavu
Vyadhalanni Theesaavu (2)
Gathi Leni Maapai Neevu
Mithileni Prema Choopi (2)
Shatha Sankhyagaa Mammu Deevinchaavu
||Sthuthinchi||

Karunaa Kataakshamulanu Kireetamulagaanu
Unchaavu Maa Thalapai (2)
Pakshi Raaju Yavvanamuvale
Maa Yavvanamunanthaa (2)
Utthejaparachi Thrupthini Ichchaavu
||Sthuthinchi||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Sthuthinchi Paadedam."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Sthuthinchi Paadedam."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
