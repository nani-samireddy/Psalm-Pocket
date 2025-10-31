import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Vijayaseeludaa."
}

export default function SongPage() {
  const teluguTitle = "విజయశీలుడా"
  const englishTitle = "Vijayaseeludaa."
  const teluguLyrics = `
విజయశీలుడా నా ప్రాణ ప్రియుడా
కృతజ్ఞతతో నిను స్తుతించెదను (2)
నా యేసయ్యా నిను వేడుకొనగా
నా కార్యములన్నియు సఫలము చేసితివి (2)
||విజయశీలుడా||

అలసిన సమయమున – నా ప్రాణములో త్రాణ పుట్టించినావు – (2)
ఆదరణ కలిగించి పిలుపును స్థిరపరచి ధైర్యముతో నింపినావు (2)
నిత్యానందము కలిగించె నీ
శుభ వచనములతో – నెమ్మదినిచ్చితివి (2)
||విజయశీలుడా||

ఆశ్చర్యకరముగ – నీ బాహువు చాపి విడుదల కలిగించినావు – (2)
అరణ్య మార్గమున విడువక తోడై విజయముతో నడిపినావు (2)
నీ స్వాస్థ్యమునకు తండ్రిగ నిలిచి
వాగ్ధాన భూమిలో – చేర్చిన దేవా (2)
||విజయశీలుడా||

ఆరోగ్యకరమైన నీ – రెక్కల నీడలో ఆశ్రయమిచ్చితివి నాకు – (2)
అక్షయుడా నా సంపూర్ణతకై మహిమాత్మతో నింపినావు (2)
నిత్యము నీతో నేనుండుటకై
నూతన యెరూషలేము నిర్మించుచున్నావు (2)
||విజయశీలుడా||



`
  const englishLyrics = `
Vijayaseeludaa Naa Praana Priyudaa
Kruthagnathatho Ninu Sthuthinchedanu (2)
Naa Yesayyaa Ninu Vedukonagaa
Naa Kaaryamulanniyu Saphalamu Chesithivi (2)
||Vijayaseeludaa||

Alasina Samayamuna – Naa Praanamulo Thraana Puttinchinaavu – (2)
Aadarana Kaliginchi Pilupunu Sthiraparachi Dhairyamutho Nimpinaavu (2)
Nithyaanandamu Kaliginche Nee
Shubha Vachanamulatho – Nemmadinichchithivi (2)
||Vijayaseeludaa||

Aascharyakaramuga – Nee Baahuvu Chaapi Vidudala Kaliginchinaavu – (2)
Aranya Maargamuna Viduvaka Thodai Vijayamutho Nadipinaavu (2)
Nee Swaasthyamunaku Thandriga Nilachi
Vaagdhaana Bhoomilo – Cherchina Devaa(2)
||Vijayaseeludaa||

Aarogyakaramaina Nee – Rekkala Needalo Aashrayamichchithivi Naaku – (2)
Akshayudaa Naa Sampoornathakai Mahimaathmatho Nimpinaavu (2)
Nithyamu Neetho Nenundutakai
Noothana Yerushalem Nirminchuchunnaavu (2)
||Vijayaseeludaa||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Vijayaseeludaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Vijayaseeludaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
