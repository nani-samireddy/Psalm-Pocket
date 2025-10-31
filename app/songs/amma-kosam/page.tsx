import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Amma Kosam."
}

export default function SongPage() {
  const teluguTitle = "అమ్మ కోసం"
  const englishTitle = "Amma Kosam."
  const teluguLyrics = `ఏ భాషకందని భావం నీవు
వెలకట్టలేని ముత్యం నీవు
దేవుడిచ్చిన వరమే నీవు తీర్చలేని ఓ ఋణం
ఎదలో దాగిన పలుకే నీవు నా ప్రేమకు తొలిరూపం
అమ్మా నిను మించిన బంధం ఏదియు లేదే
లోకంలో ఈ తీయని బంధం కానరాలేదే
నవ మాసాలు నీలో నన్ను దాచావు
నా ఊపిరికి ప్రాణం పణంగా పెట్టావు
రేయి పగలంతా నాకై శ్రమపడినా
తీరని అనురాగం నీలో దాచావే
నీ సుఖ సంతోషం వదిలిన నాకై
తరగని మమకారం నీలో చూసానే
యేసయ్య ప్రేమే నిన్ను నాకై సృష్టించిందే
అమ్మా నిను మించిన బంధం ఇలలో లేనే లేదే
లోకంలో ఈ తీయని బంధం కానరానే లేదే
భయ భక్తులే ఉగ్గి పాలుగా పోసావు
దేవుని మాటలే గోరు ముద్దగా చేసావు
తప్పటడుగులే నాలో సరి చేసి
ప్రభు సన్నిధిలో నన్ను సాక్షిగా నిలిపావు
ప్రతి వేకువలో నాకై నీవు
చేసే ప్రార్థనలే పెంచెను నా బలమే
నీలో కలిగిన విశ్వాసం నాతో సహవాసించెనే
అమ్మా నిను మించిన బంధం ఇలలో లేనే లేదే
లోకంలో ఈ తీయని బంధం కానరానే లేదే
||ఏ భాషకందని||


`
  const englishLyrics = `Ae Bhaashakandani Bhaavam Neevu
Velakattaleni Muthyam Neevu
Devudichchina Varame Neevu Theerchaleni O Runam
Edalo Daagina Paluke Neevu Naa Premaku Tholi Roopam
Ammaa Ninu Minchina Bandham Ediyu Lede
Lokamlo Ee Theeyani Bandham Kaanaraalede
Nava Maasaalu Neelo Nannu Daachaavu
Naa Oopirikai Praanam Panangaa Pettaavu
Reyi Pagalanthaa Naakai Shramapadinaa
Theerani Anuraagam Neelo Daachaave
Nee Sukha Santhosham Vadilina Naakai
Tharagani Mamakaaram Neelo Choosaane
Yesayyaa Preme Ninnu Naakai Srushtinchinde
Ammaa Ninu Minchina Bandham Ilalo Lene Lede
Lokamlo Ee Theeyani Bandham Kaanaraane Lede
Bhaya Bhakthule Uggi Paaluga Posaavu
Devuni Maatale Goru Muddaga Chesaavu
Thappatadugule Naalo Sari Chesi
Prabhu Sannidhilo Nannu Saakshiga Nilipaavu
Prathi Vekuvalo Naakai Neevu
Chese Praardhanale Penchenu Naa Balame
Neelo Kaligina Vishwaasam Naatho Sahavaasinchene
Ammaa Ninu Minchina Bandham Ilalo Lene Lede
Lokamlo Ee Theeyani Bandham Kaanaraane Lede
||Ae Bhaashakandani||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Amma Kosam."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Amma Kosam."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
