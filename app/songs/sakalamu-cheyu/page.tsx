import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Sakalamu Cheyu."
}

export default function SongPage() {
  const teluguTitle = "సకలము చేయు"
  const englishTitle = "Sakalamu Cheyu."
  const teluguLyrics = `సకలము చేయు సర్వాధికారి
సర్వ జగతికి ఆధారుడా
నా హృదిలో వసియింప వచ్చినవాడా (2)
ఆరాధ్యుడా నా యేసయ్యా
ఆరాధన నీకే (2)
||సకలము||

జగద్రక్షకుడా విశ్వవిదాత
సర్వ కృపలకు దాతవు నీవే (2)
బలియైతివా మా రక్షణకై
సర్వ ఘనతలు నీకే ప్రభువా (2)
సర్వ ఘనతలు నీకే ప్రభువా
||సకలము||

బల శౌర్యము గల యుద్ధ శూరుడవు
సైన్యములకు అధిపతి నీవే (2)
నా జయములన్ని నీవే ప్రభువా
నా ఘనతలన్ని నీకే ప్రభువా (2)
నా ఘనతలన్ని నీకే ప్రభువా
||సకలము||

కోటి సూర్య కాంతితో వెలుగొందుతున్న
మహిమ గలిగిన రారాజువు నీవే (2)
చీకటి ఎరుగని రాజ్యము నీది
అంతమే లేదు నీ మహిమకు (2)
అంతమే లేదు నీ మహిమకు
||సకలము||


`
  const englishLyrics = `Sakalamu Cheyu Sarvaadhikaari
Sarva Jagathiki Aadhaarudaa
Naa Hrudilo Vasiyimpa Vachchinavaadaa (2)
Aaraadhyudaa Naa Yesayyaa
Aaraadhana Neeke (2)
||Sakalamu||

Jagadrakshakudaa Vishwa Vidhaatha
Sarva Krupalaku Daathavu Neeve (2)
Baliyaithivaa Maa Rakshanakai
Sarva Ghanathalu Neeke Prabhuvaa (2)
Sarva Ghanathalu Neeke Prabhuvaa
||Sakalamu||

Bala Shouryamu Gala Yuddha Shoorudavu
Sainyamulaku Adhipathi Neeve (2)
Naa Jayamulanni Neeve Prabhuvaa
Naa Ghanathalanni Neeke Prabhuvaa (2)
Naa Ghanathalanni Neeke Prabhuvaa
||Sakalamu||

Koti Soorya Kaanthitho Velugonduthunna
Mahima Galigina Raaraajuvu Neeve (2)
Cheekati Erugani Raajyamu Needi
Anthame Ledu Nee Mahimaku (2)
Anthame Ledu Nee Mahimaku
||Sakalamu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Sakalamu Cheyu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Sakalamu Cheyu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
