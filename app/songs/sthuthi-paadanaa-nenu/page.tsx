import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Sthuthi Paadanaa Nenu."
}

export default function SongPage() {
  const teluguTitle = "స్తుతి పాడనా నేను"
  const englishTitle = "Sthuthi Paadanaa Nenu."
  const teluguLyrics = `స్తుతి పాడనా నేను
నన్ను కాచే యేసయ్యా
నా జీవాన్నదాతకు
నను నడిపే ప్రభువుకు
పాపములో పడియున్న వేళ
వదలకనే దరి చేర్చిన దాత
నీ దివ్య కాంతిలో నడిపించుము యేసయ్యా
||స్తుతి||

సోలిపోయి తూలుతున్న వేళ
జాలితో నను పిలచిన నా దేవా
నా హృదయ ధ్యానము నీకే అర్పింతును
||స్తుతి||

భూమినేలే రారాజు నీవని
ధరణిలోని నీ మహిమను ప్రకటించ
నీ రెక్కల చాటున నను దాచే నీడవని
||స్తుతి||


`
  const englishLyrics = `Sthuthi Paadanaa Nenu
Nannu Kaache Yesayyaa
Naa Jeevaanna Dhaathaku
Nanu Nadipe Prabhuvuku
Paapamulo Padiyunna Vela
Vadhalakane Dhari Cherchina Dhaatha
Nee Divya Kaanthilo Nadipinchumu Yesayyaa
||Sthuthi||

Solipoyi Thooluthunna Vela
Jaalitho Nanu Pilachina Naa Devaa
Naa Hrudhaya Dhyaanamu Neeke Arpinthunu
||Sthuthi||

Bhoominele Raaraaju Neevani
Dharaniloni Nee Mahimanu Prakatincha
Nee Rekkala Chaatuna Nanu Dhaache Needavani
||Sthuthi||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Sthuthi Paadanaa Nenu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Sthuthi Paadanaa Nenu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
