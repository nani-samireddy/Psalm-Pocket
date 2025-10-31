import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Naakenno Melulu Chesithive."
}

export default function SongPage() {
  const teluguTitle = "నాకెన్నో మేలులు చేసితివే"
  const englishTitle = "Naakenno Melulu Chesithive."
  const teluguLyrics = `
నాకెన్నో మేలులు చేసితివే
నీకేమి చెల్లింతును – దేవా నీకేమి అర్పింతును (2)
హల్లెలూయా యేసునాథా – కృతజ్ఞతా స్తుతులివే (2)
||నాకెన్నో||

కృప చేత నన్ను రక్షించినావే
కృప వెంబడి కృపతో – నను బలపరచితివే
నన్నెంతగానో ప్రేమించినావే
నా పాపమును కడిగి – పరిశద్ధపరచితివే (2)
||హల్లెలూయా||

నాకిక ఆశలు లేవనుకొనగా
నా ఆశ నీవైతివే – ఆశలు తీర్చితివే
నలుదిశల నన్ను భయమావరింప
నా పక్షమందుంటివే – నాకభయమిచ్చితివే (2)
||హల్లెలూయా||

నా కాడి మోసి నా తోడు నీవే
నీ చేతి నీడలో – నను దాచియున్నావే
ఏ కీడు నాకు రాకుండ చేసి
నీ జాడలో నన్ను- నడిపించుచున్నావే (2)
||హల్లెలూయా||

నీ రాజ్యమందు నను చేర్చుకొందువు
రానున్న రారాజువు – నా రాజువు నీవు
నీ వధువు సంఘమున నను చేర్చుకొన్నావు
నను కొన్నవాడవు – నా వరుడవు నీవు (2)
||హల్లెలూయా||



`
  const englishLyrics = `
Naakenno Melulu Chesithive
Neekemi Chellinthunu – Devaa Neekemi Arpinthunu (2)
Hallelooyaa Yesunaathaa
Kruthagnathaa Sthuthulive (2)
||Naakenno||

Krupa Chetha Nannu Rakshinchinaave
Krupa Vembadi Krupatho – Nanu Balaparachithive
Nannenthagaano Preminchinaave
Naa Paapamunu Kadigi – Parishuddhaparachithive (2)
||Hallelooyaa||

Naakika Aashalu Levanukonagaa
Naa Aasha Neevaithive – Aashalu Theerchithive
Nalu Dishala Nannu Bhayamaavarimpa
Naa Pakshamanduntive – Naakabhayamichchithive (2)
||Hallelooyaa||

Naa Kaadi Mosi Naa Thodu Neeve
Nee Chethi Needalo – Nanu Daachiyunnaave
Ae Keedu Naaku Raakunda Chesi
Nee Jaadalo Nannu – Nadipinchuchunnaave (2)
||Hallelooyaa||

Nee Raajyamandu Nanu Cherchukonduvu
Raanunna Raaraajuvu – Naa Raajuvu Neevu
Nee Vadhuvu Sanghamuna Nanu Cherchukonnaavu
Nanu Konnavaadavu – Naa Varudavu Neevu (2)
||Hallelooyaa||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Naakenno Melulu Chesithive."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Naakenno Melulu Chesithive."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
