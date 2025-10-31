import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Naa Pere Theliyani Prajalu."
}

export default function SongPage() {
  const teluguTitle = "నా పేరే తెలియని ప్రజలు"
  const englishTitle = "Naa Pere Theliyani Prajalu."
  const teluguLyrics = `నా పేరే తెలియని ప్రజలు – ఎందరో ఉన్నారు
నా ప్రేమను వారికి ప్రకటింప – కొందరే ఉన్నారు
ఎవరైనా – మీలో ఎవరైనా (2)
వెళతారా – నా ప్రేమను చెబుతారా (2)
రక్షణ పొందని ప్రజలు – లక్షల కొలది ఉన్నారు
మారుమూల గ్రామాల్లో – ఊరి లోపలి వీధుల్లో (2)
||ఎవరైనా||

నేను నమ్మిన వారిలో – కొందరు మోసం చేసారు
వెళతామని చెప్పి – వెనుకకు తిరిగారు (2)
||ఎవరైనా||

వెళ్ళగలిగితే మీరు – తప్పక వెళ్ళండి
వెళ్ళలేకపోతే – వెళ్ళేవారిని పంపండి (2)
||ఎవరైనా||


`
  const englishLyrics = `Naa Pere Theliyani Prajalu – Endaro Unnaaru
Naa Premanu Vaariki Prakatimpa – Kondare Unnaaru
Evarainaa – Meelo Okarainaa (2)
Velathaaraa – Naa Premanu Chebuthaaraa (2)
||Naa Pere||

Rakshana Pondani Prajalu – Lakshala Koladiga Unnaaru
Maarumoolala Graamaallo Oori Lopali Veedhulalo (2)
||Evarainaa ||

Nenu Nammina Vaarilo – Kondaru Mosam Chesaaru
Velathaamani Cheppi – Venukaku Thirigaaru (2)
||Evarainaa ||

Vellagaligithe Meeru – Thappaka Vellandi
Vellalekapothe – Velle Vaarini Pampandi (2)
||Evarainaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Naa Pere Theliyani Prajalu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Naa Pere Theliyani Prajalu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
