import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Aruna Kaanthi Kiranamai."
}

export default function SongPage() {
  const teluguTitle = "అరుణ కాంతి కిరణమై"
  const englishTitle = "Aruna Kaanthi Kiranamai."
  const teluguLyrics = `అరుణ కాంతి కిరణమై
కరుణ చూప ధరణిపై
నరుని రూపు దాల్చెను
పరమ దేవ తనయుడు
అదే అదే క్రిస్మస్ – హ్యాపీ క్రిస్మస్
ఇదే ఇదే క్రిస్మస్ – మెర్రీ క్రిస్మస్
||అరుణ||

యజ్ఞ యాగాదులు – బలి కర్మకాండలు (2)
దోషంబులు కడుగలేవు
దోషుల రక్షింప లేవు (2)
పరిశుద్ధుని రక్తమునందే
పాపులకిల ముక్తి కలుగును
అందుకే.. అందుకే
||అరుణ||

పుణ్య కార్యములు – మరి తీర్థయాత్రలు (2)
దోషంబులు కడుగలేవు
దోషుల రక్షింప లేవు (2)
పరిశుద్ధుని రక్తమునందే
పాపులకిల ముక్తి కలుగును
అందుకే.. అందుకే
||అరుణ||


`
  const englishLyrics = `Aruna Kaanthi Kiranamai
Karuna Choopa Dharanipai
Naruni Roopu Daalchenu
Parama Deva Thanayudu
Ade Ade Christmas – Happy Christmas
Ide Ide Christmas – Merry Christmas
||Aruna||

Yagna Yaagaadulu
Bali Karma Kaandalu (2)
Doshambulu Kadugalevu
Doshula Rakshimpa Levu (2)
Parishuddhuni Rakthamunande
Paapulakila Mukthi Kalugunu
Anduke.. Anduke
||Aruna||

Punya Kaaryamulu
Mari Theertha Yaathralu (2)
Doshambulu Kadugalevu
Doshula Rakshimpa Levu (2)
Parishuddhuni Rakthamunande
Paapulakila Mukthi Kalugunu
Anduke.. Anduke
||Aruna||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Aruna Kaanthi Kiranamai."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Aruna Kaanthi Kiranamai."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
