import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Nenu Thaggaali Yesu."
}

export default function SongPage() {
  const teluguTitle = "నేను తగ్గాలి యేసు"
  const englishTitle = "Nenu Thaggaali Yesu."
  const teluguLyrics = `
నేను తగ్గాలి యేసు – నీవే హెచ్చాలి (2)
నేను పూర్తిగా మరుగై – నీవే కనబడాలి (2)
ఇదియే నా ప్రార్థన – నీ చిత్తము (2)
||నేను||

నేను యేసుతో కూడా సిలువ వేయబడాలి (2)
నా స్వార్ధ్య జీవితమంతా లయమైపోవాలి (2)
యేసూ నీ స్వభావము నాలో అధికమౌతు ఉండాలి (2)
పరలోక జీవము నాలో అభివృద్ధి చెందాలి (2)
||ఇదియే||

ఆదాము పాపము నాలో వసియించియుండగా (2)
యేసూ నీ రక్తమే దాని నశియింప చేయును (2)
ఆటంకమేమియు లేక జీవధారలుండాలి (2)
యేసూ నీ జీవము నాలో నింపబడుతు పోవాలి (2)
||ఇదియే||



`
  const englishLyrics = `
Nenu Thaggaali Yesu – Neeve Hechchaali (2)
Nenu Poorthigaa Marugai – Neeve Kanabadaali (2)
Idiye Naa Praarthana – Nee Chitthamu (2)
||Nenu||

Nenu Yesutho Koodaa Siluva Veyabadaali (2)
Naa Swaardhya Jeevithamanthaa Layamaipovaali (2)
Yesu Nee Swabhaavamu Naalo Adhikamauthu Undaali (2)
Paraloka Jeevamu Naalo Abhivruddhi Chendaali (2)
||Idiye||

Aadaamu Paapamu Naalo Vasiyinchiyundagaa (2)
Yesu Nee Rakthame Daani Nashiyimpa Cheyunu (2)
Aatankamemiyu Leka Jeevadhaaralundaali (2)
Yesu Nee Jeevamu Naalo Nimpabaduthu Povaali (2)
||Idiye||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Nenu Thaggaali Yesu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Nenu Thaggaali Yesu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
