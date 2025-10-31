import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Bhajiyinthumu Raare Yesuni."
}

export default function SongPage() {
  const teluguTitle = "భజియింతుము రారే యేసుని"
  const englishTitle = "Bhajiyinthumu Raare Yesuni."
  const teluguLyrics = `భజియింతుము రారే యేసుని స్తోత్ర గీతముతో
గళములెత్తి కీర్తింతుము శ్రేష్ఠ గానముతో (2)
కొనియాడి పాడెదము కీర్తించి పొగడెదము (4)
||భజియింతుము||

రారాజు క్రీస్తు రమ్యముగా సేవించి
ప్రభువుల ప్రభువును పూజించి స్తుతియించి (2)
సుందరుడగు యేసు నామం (2)
స్తుతించి భజించి పాడెదము
||భజియింతుము||

పాపములను బాపును ప్రభు యేసుని రక్త ధారలు
పరమున నిన్ను చేర్చును ప్రభుని దివ్య వాక్కులు (2)
పాపముల వీడి యేసుని (2)
స్తుతించి భజించి పాడెదము
||భజియింతుము||


`
  const englishLyrics = `Bhajiyinthumu Raare Yesuni Sthothra Geethamutho
Galamuletthi Keerthinthumu Shreshta Gaanamutho (2)
Koniyaadi Paadedamu Keerthinchi Pogadedamu (4)
||Bhajiyinthumu||

Raaraaju Kreesthu Ramyamugaa Sevinchi
Prabhuvula Prabhuvunu Poojinchi Sthuthiyinchi (2)
Sundarudagu Yesu Naamam (2)
Sthuthinchi Bhajinchi Paadedamu
||Bhajiyinthumu||

Paapamulanu Baapunu Prabhu Yesuni Raktha Dhaaralu
Paramuna Ninnu Cherchunu Prabhuni Divya Vaakkulu (2)
Paapamula Veedi Yesuni (2)
Sthuthinchi Bhajinchi Paadedamu
||Bhajiyinthumu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Bhajiyinthumu Raare Yesuni."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Bhajiyinthumu Raare Yesuni."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
