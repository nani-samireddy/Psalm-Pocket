import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Needhu Prema Naalo."
}

export default function SongPage() {
  const teluguTitle = "నీదు ప్రేమ నాలో"
  const englishTitle = "Needhu Prema Naalo."
  const teluguLyrics = `నీదు ప్రేమ నాలో ఉంచి జీవమునిచ్చావు
నీదు రూపమే నాలో ఉంచి నన్ను చేసావు
మంటివాడను నన్ను నీవు మహిమపరిచావు
మరణపాత్రుడనైన నన్ను పరము చేర్చావు
ఎంత ప్రేమ యేసయ్యా – నీకెంత నాపై కరుణయో
మరువగలనా నీ కృప – బ్రతుకంతయు (2)
తోడువైనావు నా నీడవైనావు
నీవు నాకు ఉండగా నాకు ఈ దిగులెందుకు
మంచి కాపరి నీవేనయ్యా నా యేసయ్యా
ఎంచలేనయ్యా నీ వాత్సల్యం ఓ మెస్సయ్యా
జీవితమంతా మరువలేనయ్యా
||నీదు ప్రేమ||

ప్రాణమైనావు నీవే ధ్యానమైనావు
అన్నీ నీవై చేరదీసి ఆశ్రయమైనావు
నీతిసూర్యుడా పరిపూర్ణుడా నిత్య దేవుడా
కీర్తనీయుడా కృపాపూర్ణుడా సత్యజీవుడా
నేను నిన్ను విడువలేనయ్యా
||నీదు ప్రేమ||


`
  const englishLyrics = `Needhu Prema Naalo Unchi Jeevamunichchaavu
Needhu Roopame Naalo Unchi Nannu Chesaavu
Mantivaadanu Nannu Neevu Mahimaparichaavu
Maranapaathrudanaina Nannu Paramu Cherchaavu
Entha Prema Yesayyaa – Neekentha Naapai Karunayo
Maruvagalanaa Nee Krupa – Brathukanthayu (2)
Thoduvainaavu Naa Needavainaavu
Neevu Naaku Undagaa Naaku Ee Digilenduku
Manchi Kaapari Neevenayyaa Naa Yesayyaa
Enchalenayyaa Nee Vaathsalyam O Messayyaa
Jeevithamanthaa Maruvalenayyaa
||Needhu Prema||

Praanamainaavu Neeve Dhyaanamainaavu
Annee Neevai Cheradeesi Aashrayamainaavu
Neethisooryudaa Paripoornudaa Nithya Devudaa
Keerthaneeyudaa Krupapoornudaa Sathyajeevudaa
Nenu Ninnu Viduvalenayyaa
||Needhu Prema||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Needhu Prema Naalo."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Needhu Prema Naalo."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
