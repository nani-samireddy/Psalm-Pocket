import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Yehovaaku Sthuthulu Paadandi."
}

export default function SongPage() {
  const teluguTitle = "యెహోవాకు స్తుతులు పాడండి"
  const englishTitle = "Yehovaaku Sthuthulu Paadandi."
  const teluguLyrics = `యెహోవాకు స్తుతులు పాడండి – మీరు
సమాజములో ప్రభు ప్రశంస పాడి
సభలో పాడండి మీరు యెహోవాకు
ఇశ్రాయేలు తమ సృష్టికర్తను
సీయోను వాసులు తమ రాజును
స్మరియించుకొని సంతోషింతురు
నాట్యమాడి తన స్తుతి పాడండి – మీరు
||యెహోవాకు||


తంబురతోను సితారతోను
తనను గూర్చి గానము చేసి
దేవుని ప్రేమరసమును గ్రోలి
పావనాలంకారమును బొంది – మీరు
||యెహోవాకు||


భక్తులై ఘనులై హర్షింతురు
ఉత్సాహమున ఊప్పొంగెదరు
పడకల మీద ప్రభువును కోరి
పాడి పాడి ప్రభువును దలచెదరు – మీరు
||యెహోవాకు||


అన్య జనులను శిక్షించుటకు
రాజుల గొలుసుతో బంధించుటకు
రెండంచుల ఖడ్గమును ధరించిరి
దైవ భక్తులకు ఘనత యునిదే – మీరు
||యెహోవాకు||


`
  const englishLyrics = `Yehovaaku Sthuthulu Paadandi – Meeru
Samaajamulo Prabhu Prashamsa Paadi
Sabhalo Paadandi Meeru Yehovaaku
Ishraayelu Thama Srushtikarthanu
Seeyonu Vaasulu Thama Raajunu
Smariyinchukoni Santhoshinthuru
Naatyamaadi Thana Sthuthi Paadandi – Meeru
||Yehovaaku||

Thamburathonu Sithaarathonu
Thananu Goorchi Gaanamu Chesi
Devuni Premarasamunu Groli
Paavanaalankaaramunu Bondi – Meeru
||Yehovaaku||

Bhakthulai Ghanulai Harshinthuru
Utsaahamuna Uppongedaru
Padakala Meeda Prabhuvunu Kori
Paadi Paadi Prabhuvunu Dalachedaru – Meeru
||Yehovaaku||

Anya Janulanu Shikshinchutaku
Raajula Golusutho Bandhinchutaku
Rendanchula Khadgamunu Dharinchiri
Daiva Bhakthulaku Ghanatha Yunide – Meeru
||Yehovaaku||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Yehovaaku Sthuthulu Paadandi."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Yehovaaku Sthuthulu Paadandi."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
