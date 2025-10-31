import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Naa Deva Prabhuvaa."
}

export default function SongPage() {
  const teluguTitle = "నా దేవ ప్రభువా"
  const englishTitle = "Naa Deva Prabhuvaa."
  const teluguLyrics = `నా దేవ ప్రభువా నీ చెంతను
సదా వసింపను నా కిష్టము
ఏవైనా శ్రమలు తటస్థమైనను
నీ చెంత నుందును నా ప్రభువా
ప్రయాణకుండను నడవిలో
నా త్రోవ జీకటి కమ్మినను
నిద్రించుచుండగా స్వప్నంబునందున
నీ చెంత నుందును నా ప్రభువా
యాకోబు రీతిగా ఆ మెట్లను
స్వర్గంబు జేరను జూడనిమ్ము
నీ దివ్య రూపము ప్రోత్సాహపర్చగా
నీ చెంత నుందును నా ప్రభువా
నే నిద్రలేవగా నా తండ్రి నే
నీకుం గృతజ్ఞత జెల్లింతును
నే చావునొందగా ఇదే నా కోరిక
నీ చెంత నుందును నా ప్రభువా

`
  const englishLyrics = `Naa Deva Prabhuvaa Nee Chenthanu
Sadaa Vasimpanu Naa Kishtamu
Evaina Shramalu Thatasthamainanu
Nee Chentha Nundunu Naa Prabhuvaa
Prayaanakundanu Nadavilo
Naa Throva Jeekati Kamminanu
Nidrinchuchundagaa Swapnambunanduna
Nee Chentha Nundunu Naa Prabhuvaa
Yaakobu Reethigaa Aa Metlanu
Swargambu Jeranu Joodanimmu
Nee Divya Roopamu Prothsaahaparchagaa
Nee Chentha Nundunu Naa Prabhuvaa
Ne Nidralevagaa Naa Thandri Ne
Neekun Gruthagnatha Jellinthunu
Ne Chaavunondagaa Ide Naa Korika
Nee Chentha Nundunu Naa Prabhuvaa

`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Naa Deva Prabhuvaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Naa Deva Prabhuvaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
