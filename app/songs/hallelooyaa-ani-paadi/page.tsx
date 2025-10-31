import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Hallelooyaa Ani Paadi."
}

export default function SongPage() {
  const teluguTitle = "హల్లేలూయా యని పాడి"
  const englishTitle = "Hallelooyaa Ani Paadi."
  const teluguLyrics = `
హల్లేలూయా యని పాడి స్తుతింపను
రారే జనులారా మనసారా ఊరూరా
రారే జనులారా ఊరూరా నోరారా
||హల్లేలూయా||

పాడి పంటలనిచ్చి పాలించు దేవుడని (2)
కూడు గుడ్డలనిచ్చి పోషించు దేవుడని (2)
తోడు నిడగా నిన్ను కాపాడే నాధుడని (2)
పూజించి… పూజించి పాటించి చాటించ రారే
||హల్లేలూయా||

బంధుమిత్రుల కన్నా బలమైన దేవుడని (2)
అన్నాదమ్ముళ్ల కన్నా ప్రియమైన దేవుడని (2)
కన్నాబిడ్డల కన్నా కన్నుల పండుగని (2)
పూజించి… పూజించి పాటించి చాటించ రారే
||హల్లేలూయా||

రాజాధి రాజులకన్నా రాజైన దేవుడని (2)
నీచాతి నీచులను ప్రేమింప వచ్చేనని (2)
నిన్న నేడు ఏక రీతిగా ఉన్నాడని (2)
పూజించి… పూజించి పాటించి చాటించ రారే
||హల్లేలూయా||



`
  const englishLyrics = `
Hallelooyaa Yani Paadi Sthuthimpanu
Raare Janulaaraa Manasaaraa Oorooraa
Raare Janulaaraa Oorooraa Noraaraa
||Hallelooyaa||

Paadi Pantalanichchi Paalinchu Devudani (2)
Koodu Guddalanichchi Poshinchu Devudani (2)
Thodu Needagaa Ninnu Kaapaade Naadhudani (2)
Poojinchi.. Poojinchi Paatinchi Chaatincha Raare
||Hallelooyaa||

Bandhu Mithurla Kannaa Balamaina Devudani (2)
Annaa Dammulla Kannaa Priyamaina Devudani (2)
Kannaa Biddala Kannaa Kannula Pandugani (2)
Poojinchi.. Poojinchi Paatinchi Chaatincha Raare
||Hallelooyaa||

Raajaadhi Raajula Kannaa Raajaina Devudani (2)
Neechaathi Neechulanu Premimpa Vachchenani (2)
Ninna Nedu Aekareethigaa Unnaadani (2)
Poojinchi.. Poojinchi Paatinchi Chaatincha Raare
||Hallelooyaa||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Hallelooyaa Ani Paadi."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Hallelooyaa Ani Paadi."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
