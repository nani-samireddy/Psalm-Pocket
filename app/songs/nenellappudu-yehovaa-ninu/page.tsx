import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Nenellappudu Yehovaa Ninu."
}

export default function SongPage() {
  const teluguTitle = "నేనెల్లప్పుడు యెహోవా నిను"
  const englishTitle = "Nenellappudu Yehovaa Ninu."
  const teluguLyrics = `నేనెల్లప్పుడు యెహోవా నిను సన్నుతించెదను (2)
నిత్యము నా కీర్తి నా నోట నుండును (2)
మేలైనా కీడైనా నీతోనే యేసయ్యా
చావైనా బ్రతుకైనా నీకోసమేనయ్యా (2)
||నేనెల్లప్పుడు||

కలిమి చేజారి నను వంచినా
స్థితిని తలకిందులే చేసినా (2)
రెండింతలుగా దయచేసెదవని (2)
నాకు తెలుసునయ్యా.. మంచి యేసయ్యా
||మేలైనా||

పరుల ఎగతాళి శృతి మించినా
కలవరము గుండెనే పిండినా (2)
నా మొఱ విని కృప చూపెదవని (2)
నాకు తెలుసునయ్యా.. మంచి యేసయ్యా
||మేలైనా||

శ్రమలు చెలరేగి బెదిరించినా
ఎముకలకు చేటునే తెచ్చినా (2)
ఆపదలలో విడిపించెదవని (2)
నాకు తెలుసునయ్యా.. మంచి యేసయ్యా
||మేలైనా||


`
  const englishLyrics = `Nenellappudu Yehovaa Ninu Sannuthinchedanu (2)
Nithyamu Naa Keerthi Naa Nota Nundunu (2)
Melainaa Keedainaa Neethone Yesayyaa
Chaavainaa Brathukainaa Neekosamenayyaa (2)
||Nenellappudu||

Kalimi Chejaari Nanu Vanchinaa
Sthithini Thalakindule Chesinaa (2)
Rendinthalugaa Dayachesedavani (2)
Naaku Thelusunayyaa.. Manchi Yesayyaa
||Melainaa||

Parula Egathaali Shruthi Minchinaa
Kalavaramu Gundene Pindinaa (2)
Naa Mora Vini Krupa Choopedavani (2)
Naaku Thelusunayyaa.. Manchi Yesayyaa
||Melainaa||

Shramalu Chelaregi Bedirinchinaa
Emukalaku Chetune Thechchinaa (2)
Aapadalalo Vidipinchedavani (2)
Naaku Thelusunayyaa.. Manchi Yesayyaa
||Melainaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Nenellappudu Yehovaa Ninu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Nenellappudu Yehovaa Ninu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
