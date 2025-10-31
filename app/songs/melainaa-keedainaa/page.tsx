import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Melainaa Keedainaa."
}

export default function SongPage() {
  const teluguTitle = "మేలైనా కీడైనా "
  const englishTitle = "Melainaa Keedainaa."
  const teluguLyrics = `మేలైనా కీడైనా నీతోనే యేసయ్యా
చావైనా బ్రతుకైనా నీ కోసమేనయ్యా (2)
నేనెల్లప్పుడు యెహోవా నిను సన్నుతించెదను (2)
నిత్యము నీ కీర్తి నా నోట నుండును (2)
||మేలైనా||

కలిమి చేజారి నను ముంచినా
స్థితిని తలక్రిందులే చేసినా (2)
రెండింతలుగా దయచేసెదవని (2)
నాకు తెలుసునయ్యా మంచి యేసయ్యా (2)
||మేలైనా||

పరుల ఎగతాళి శృతి మించినా
కలవరము పొంది నే కృంగినా (2)
నా మొర విని కృప చూపెదవని (2)
నాకు తెలుసునయ్యా మంచి యేసయ్యా (2)
||మేలైనా||

శ్రమలు చెలరేగి బెదిరించినా
ఎముకలకు చేటునే తెచ్చినా (2)
ఆపదలలో విడిపించెదవని (2)
నాకు తెలుసునయ్యా మంచి యేసయ్యా (2)
||మేలైనా||


`
  const englishLyrics = `Melainaa Keedainaa Neethone Yesayyaa
Chaavainaa Brathukainaa Nee Kosamenayyaa (2)
Nenellappudu Yehovaa Ninu Sannuthinchedanu (2)
Nithyamu Nee Keerthi Naa Nota Nundunu (2)
||Melainaa||

Kalimi Chejaari Nanu Munchinaa
Sthithini Thalakrinudle Chesinaa (2)
Rendinthalugaa Dayachesedavani (2)
Naaku Thelusunayyaa Manchi Yesayyaa (2)
||Melainaa||

Parula Egathaali Shruthi Minchinaa
Kalavaramu Pondi Ne Krunginaa (2)
Naa Mora Vini Krupa Choopedavani (2)
Naaku Thelusunayyaa Manchi Yesayyaa (2)
||Melainaa||

Shramalu Chelaregi Bedirinchinaa
Emukalaku Chetune Thechchinaa (2)
Aapadalalo Vidipinchedavani (2)
Naaku Thelusunayyaa Manchi Yesayyaa (2)
||Melainaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Melainaa Keedainaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Melainaa Keedainaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
