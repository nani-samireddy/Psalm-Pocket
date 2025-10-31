import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Snehithudaa Naa Hithudaa."
}

export default function SongPage() {
  const teluguTitle = "స్నేహితుడా నా హితుడా"
  const englishTitle = "Snehithudaa Naa Hithudaa."
  const teluguLyrics = `
స్నేహితుడా నా హితుడా
నన్ను మరువని బహు ప్రియుడా
నన్ను విడువని నా హితుడా
ఏమని నిన్ను వర్ణింతును
నీ ప్రేమకు నేను ఏమిత్తును (2)
||స్నేహితుడా||

కారుచున్న కన్నీరు తుడిచి
పగిలియున్న గుండెను ఓదార్చి (2)
ఆదరించిన స్నేహితుడా
నన్నోదార్చిన నా హితుడా (2)
నన్ను ఓదార్చిన నా హితుడా
||స్నేహితుడా||

మోడుగున్న బ్రతుకును చిగురించి
గూడు చెదరిన నన్ను దరి చేర్చి (2)
కృపను చూపిన స్నేహితుడా
కనికరించిన నా హితుడా (2)
నన్ను కరుణించిన నా హితుడా
||స్నేహితుడా||



`
  const englishLyrics = `
Snehithudaa Naa Hithudaa
Nannu Maruvani Bahu Priyudaa
Nannu Viduvani Naa Hithudaa
Emani Ninnu Varninthunu
Nee Premaku Nenu Aemitthunu (2)
||Snehithudaa||

Kaaruchunna Kanneeru Thudichi
Pagiliyunna Gundenu Odaarchi (2)
Aadarinchina Snehithudaa
Nannodaarchina Naa Hithudaa (2)
Nannu Odaarchina Naa Hithudaa
||Snehithudaa||

Modugunna Brathukunu Chigurinchi
Goodu Chedarina Nannu Dari Cherchi (2)
Krupanu Choopina Snehithudaa
Kanikarinchina Naa Hithudaa (2)
Nannu Karuninchina Naa Hithudaa
||Snehithudaa||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Snehithudaa Naa Hithudaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Snehithudaa Naa Hithudaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
