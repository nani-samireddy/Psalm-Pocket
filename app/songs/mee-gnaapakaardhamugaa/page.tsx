import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Mee Gnaapakaardhamugaa."
}

export default function SongPage() {
  const teluguTitle = "మీ జ్ఞాపకార్థముగా"
  const englishTitle = "Mee Gnaapakaardhamugaa."
  const teluguLyrics = `
యేసువా.. యేసువా..
యేసువా నా యేసువా (2)
మీ జ్ఞాపకార్థముగా భుజించుచున్నాము
మీ దివ్య దేహమును
తమ ఆజ్ఞానుసారముగా పానము చేసెదము
మీ తీరు రుధిరమును
||యేసువా||

ఆనాడు మీ దేహమును హింసించి చంపితిమి (2)
ఈనాడు ఆ దేహమే మేము గాచుచుండెనుగా (2)
మేము గాచుచుండెనుగా
||యేసువా||

ఆనాడు మీ రక్తమును చిందింప చేసితిమి (2)
ఈనాడు ఆ రక్తమే మేము శుద్ధి పరచెనుగా (2)
మేము శుద్ధి పరచెనుగా
||యేసువా||

మా పాప భారమును సిలువగ మోసితివి (2)
మార్గము చూపితివి రక్షణ నొసగితివి (2)
రక్షణ నొసగితివి
||యేసువా||



`
  const englishLyrics = `
Yesuvaa.. Yesuvaa..
Yesuvaa Naa Yesuvaa (2)
Mee Gnaapakaardhamugaa Bhujinchuchunnaamu
Mee Divya Dehamunu
Thama Aagnaanusaaramugaa Paanamu Chesedamu
Mee Thiru Rudhiramunu
||Yesuvaa||

Aanaadu Mee Dehamun Himsinchi Champithimi (2)
Eenaadu Aa Dehame Mamu Gaachuchundenugaa (2)
Mamu Gaachuchundenugaa
||Yesuvaa||

Aanaadu Mee Rakthamun Chindimpa Chesithimi (2)
Eenaadu Aa Rakthame Mamu Shuddhi Parachenugaa (2)
Mamu Shuddhi Parachenugaa
||Yesuvaa||

Maa Paapa Bhaaramunu Siluvaga Mosithivi (2)
Maargamu Choopithivi Rakshana Nosagithivi (2)
Rakshana Nosagithivi
||Yesuvaa||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Mee Gnaapakaardhamugaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Mee Gnaapakaardhamugaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
