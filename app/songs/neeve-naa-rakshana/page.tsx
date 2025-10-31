import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Neeve Naa Rakshana."
}

export default function SongPage() {
  const teluguTitle = "నీవే నా రక్షణ"
  const englishTitle = "Neeve Naa Rakshana."
  const teluguLyrics = `నీవే నా రక్షణ – నీవే నిరీక్షణ
నీవే నా దీవెన – నీవే క్షమాపణ (2)
యేసయ్యా యేసయ్యా ఎంత మంచివాడవయ్యా
యేసయ్యా యేసయ్యా ఎంత మంచి మనసయ్యా (2)
||నీవే నా||

గతమును మన్నించి గుణవంతునిగా చేసి
నన్ను మలచి నన్నే మరిపించి (2)
మనిషిగా మార్చినావు
నీ మనసు నాకిచ్చినావు (2)
||యేసయ్యా||

కన్నీరు తుడచి కష్టాలు తీర్చి
అండగ నిలిచి అడ్డులన్ని తొలగించి (2)
మనిషిగా మార్చినావు
మాదిరిగ చేసినావు (2)
||యేసయ్యా||


`
  const englishLyrics = `Neeve Naa Rakshana Neeve Nireekshana
Neeve Naa Deevena Neeve Kshamaapana (2)
Yesayyaa Yesayyaa Entha Manchivaadavayyaa
Yesayyaa Yesayyaa Entha Manchi Manasayyaa (2)
||Neeve Naa||

Gathamunu Manninchi Gunavanthuniga Chesi
Nannu Malachi Nanne Maripinchi (2)
Manishigaa Maarchinaavu
Nee Manasu Naakichchinaavu (2)
||Yesayyaa||

Kanneeru Thudachi Kashtaalu Theerchi
Andaga Nilachi Addulanni Tholaginchi (2)
Manishigaa Maarchinaavu
Maadiriga Chesinaavu (2)
||Yesayyaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Neeve Naa Rakshana."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Neeve Naa Rakshana."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
