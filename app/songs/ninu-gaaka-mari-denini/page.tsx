import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Ninu Gaaka Mari Denini."
}

export default function SongPage() {
  const teluguTitle = "నిను గాక మరి దేనిని"
  const englishTitle = "Ninu Gaaka Mari Denini."
  const teluguLyrics = `నిను గాక మరి దేనిని – నే ప్రేమింపనీయకు (2)
నీ కృపలో నీ దయలో – నీ మహిమ సన్నిధిలో
నను నిలుపుమో యేసు
||నిను గాక||

నా తలపులకు అందనిది – నీ సిలువ ప్రేమా
నీ అరచేతిలో నా జీవితం – చెక్కించుకొంటివే
వివరింప తరమా నీ కార్యముల్
ఇహ పరములకు నా ఆధారం – నీవై యుండగా
నా యేసువా – నా యేసువా
||నిను గాక||

రంగుల వలయాల ఆకర్షణలో – మురిపించే మెరుపులలో
ఆశా నిరాశల కోటలలో నడివీధు ఈ లోకంలో
చుక్కాని నీవే నా దరి నీవే
నా గమ్యము నీ రాజ్యమే – నీ రాజ్యమే
నా యేసువా – నా యేసువా
||నిను గాక||


`
  const englishLyrics = `Ninu Gaaka Mari Denini – Ne Premimpaneeyaku (2)
Nee Krupalo Nee Dayalo – Nee Mahima Sannidhilo
Nanu Nilupumo Yesu
||Ninu Gaaka||

Naa Thalapulaku Andanidi – Nee Siluva Premaa
Nee Arachethilo Naa Jeevitham – Chekkinchukuntive
Vivarimpa Tharamaa Nee Kaaryamul
Iha Paramulaku Naa Aadhaaram – Neevai Yundagaa
Naa Yesuvaa – Naa Yesuvaa
||Ninu Gaaka||

Rangula Valayaala Aakarshanalo – Muripinche Merupulalo
Aashaa Niraashala Kotalalo Nadi Veedhu Ee Lokamlo
Chukkaani Neeve Naa Dari Neeve
Naa Gamyamu Nee Raajyame – Nee Raajyame
Naa Yesuvaa – Naa Yesuvaa
||Ninu Gaaka||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Ninu Gaaka Mari Denini."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Ninu Gaaka Mari Denini."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
