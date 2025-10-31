import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Priya Yesu Nirminchithivi."
}

export default function SongPage() {
  const teluguTitle = "ప్రియ యేసు నిర్మించితివి"
  const englishTitle = "Priya Yesu Nirminchithivi."
  const teluguLyrics = `ప్రియ యేసు నిర్మించితివి
ప్రియమార నా హృదయం
మృదమార వసియించునా
హృదయాంతరంగమున
నీ రక్త ప్రభావమున
నా రోత హృదయంబును (2)
పవిత్రపరచుము తండ్రి
ప్రతి పాపమును కడిగి (2)
||ప్రియ యేసు||

అజాగరూకుడనైతి
నిజాశ్రయమును విడచి (2)
కరుణారసముతో నాకై
కనిపెట్టితివి తండ్రి (2)
||ప్రియ యేసు||

వికసించె విశ్వాసంబు
వాక్యంబును చదువగనే (2)
చేరితి నీదు దారి
కోరి నడిపించుము (2)
||ప్రియ యేసు||

ప్రతి చోట నీ సాక్షిగా
ప్రభువా నేనుండునట్లు (2)
ఆత్మాభిషేకమునిమ్ము
ఆత్మీయ రూపుండా (2)
||ప్రియ యేసు||


`
  const englishLyrics = `Priya Yesu Nirminchithivi
Priyamaara Naa Hrudayam
Mudamaara Vasiyinchunaa
Hrudayaantharangamuna
Nee Raktha Prabhaavamuna
Naa Rotha Hrudayambunu (2)
Pavithraparachumu Thandri
Prathi Paapamunu Kadigi (2)
||Priya Yesu||

Ajaagarookudanaithi
Nijaashrayamunu Vidachi (2)
Karunaarasamutho Naakai
Kanipettithivi Thandri (2)
||Priya Yesu||

Vikasinche Vishwaasambu
Vaakyambunu Chaduvagane (2)
Cherithi Needu Daari
Kori Nadipinchumu (2)
||Priya Yesu||

Prathi Chota Nee Saakshigaa
Prabhuvaa Nenundunatlu (2)
Aathmaabhishekamunimmu
Aathmeeya Roopundaa (2)
||Priya Yesu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Priya Yesu Nirminchithivi."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Priya Yesu Nirminchithivi."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
