import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Neethone Undutaye."
}

export default function SongPage() {
  const teluguTitle = "నీతోనే ఉండుటయే "
  const englishTitle = "Neethone Undutaye."
  const teluguLyrics = `నీతోనే ఉండుటయే
నా జీవిత వాంచయ్యా
నీ చిత్తం నెరవేర్చుటయే
నా హృదయ తపనయ్యా (2)
యేసయ్యా నిన్నే కదా
నా ముందు నిలిపేను (2)
||నీతోనే||

కరుణయు కృపయు నిరంతరం శాంతి
అన్నియు చేయువాడా (2)
నా జీవితం.. నశియింపగా.. (2)
కాపాడువాడా… నా కాపరి… (2)
||యేసయ్యా||

నా కొరకు అన్నియు చేయువాడా
చేసి ముగించువాడా (2)
నా బరువు.. నా బాధ్యత.. (2)
నీ పాద చెంత… నుంచితివి… (2)
||నీతోనే||


`
  const englishLyrics = `Neethone Undutaye
Naa Jeevitha Vaanchayyaa
Nee Chittham Neraverchutaye
Naa Hrudaya Thapanayyaa (2)
Yesayyaa Ninne Kadaa
Naa Mundu Nilipenu (2)
||Neethone||

Karunayu Krupayu Nirantharam Shaanthi
Anniyu Cheyuvaadaa (2)
Naa Jeevitham.. Nashiyimpagaa.. (2)
Kaapaaduvaadaa… Naa Kaapari… (2)
||Yesayyaa||

Naa Koraku Anniyu Cheyuvaadaa
Chesi Muginchuvaadaa (2)
Naa Baruvu.. Naa Baadhyatha.. (2)
Nee Paada Chentha… Nunchithivi… (2)
||Neethone||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Neethone Undutaye."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Neethone Undutaye."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
