import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Mukthi Dhilaaye Yeeshu Naam."
}

export default function SongPage() {
  const teluguTitle = "ముక్తి దిలాయే యీషు నామ్"
  const englishTitle = "Mukthi Dhilaaye Yeeshu Naam."
  const teluguLyrics = `ముక్తి దిలాయే యీషు నామ్
శాంతి దిలాయే యీషు నామ్ (2)
ధరణి మే తూనే జన్మ లియా యీషు (2)
సూలి పర్ హువాఁ విశ్రామ్ (2)
||ముక్తి||

క్రూస్ పర్ అప్నా కోన్ బహాయ (2)
సారా చుకాయ దామ్ (2)
||ముక్తి||

యీషు దయాక బెహతా సాగర్ (2)
యీషు హై దాత మహాన్ (2)
||ముక్తి||

హమ్ సబ్ కే పాపోంకో మిటానే (2)
యీషు హువాఁ బలిదాన్ (2)
||ముక్తి||

హమ్ పర్ భీ యీషు క్రిపా కర్ నా (2)
హమ్ హై పాపి నాదాన్ (2)
||ముక్తి||


`
  const englishLyrics = `Mukthi Dhilaaye Yeeshu Naam
Shaanthi Dhilaaye Yeeshu Naam (2)
Dharani Me Thoone Janma Loyaa Yeeshu (2)
Sooli Par Huwaa Vishraam (2)
||Mukthi||

Kroos Par Apana Koon Bahaaya (2)
Saara Chukaaya Dhaam (2)
||Mukthi||

Yeeshu Dhayaaka Behathaa Saagar (2)
Yeeshu Hai Dhaatha Mahaan (2)
||Mukthi||

Hum Sab Ke Paaponko Mitaane (2)
Yeeshu Huwaa Balidhaan (2)
||Mukthi||

Hum Par Bhee Yeeshu Kripaa Karna (2)
Hum Hai Paapi Naadhaan (2)
||Mukthi||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Mukthi Dhilaaye Yeeshu Naam."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Mukthi Dhilaaye Yeeshu Naam."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
