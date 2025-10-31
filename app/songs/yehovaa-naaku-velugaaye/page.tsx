import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Yehovaa Naaku Velugaaye."
}

export default function SongPage() {
  const teluguTitle = "యెహోవా నాకు వెలుగాయె"
  const englishTitle = "Yehovaa Naaku Velugaaye."
  const teluguLyrics = `యెహోవా నాకు వెలుగాయె
యెహోవా నాకు రక్షణయే
నా ప్రాణ దుర్గమయ్యె
నేను ఎవరికీ ఎన్నడు భయపడను – (2)
నాకు మార్గమును ఉపదేశమును
ఆలోచన అనుగ్రహించే (2)
నే నెల్లప్పుడు ప్రభు సన్నిధిలో
స్తుతి గానము చేసెదను (2)
||యెహోవా||

నా కొండయు నా కోటయు
నా ఆశ్రయము నీవే (2)
నే నెల్లప్పుడు ప్రభు సన్నిధిలో
స్తుతి గానము చేసెదను (2)
||యెహోవా||

నా తల్లియు నా తండ్రియు
ఒకవేళ విడచినను (2)
ఆపత్కాలములో చేయి విడువకను
యెహోవా నన్ను చేరదీయును (2)
||యెహోవా||


`
  const englishLyrics = `Yehovaa Naaku Velugaaye
Yehovaa Naaku Rakshanaye
Naa Praana Durgamayye
Nenu Evariki Ennadu Bhayapadanu – (2)
Naaku Maargamunu Upadeshamunu
Aalochana Anugrahinche (2)
Nenellappudu Prabhu Sannidhilo
Sthuthi Gaanamu Chesedhanu (2)
||Yehovaa||

Naa Kondayu Naa Kotayu
Naa Aashrayamu Neeve (2)
Nenellappudu Prabhu Sannidhilo
Sthuthi Gaanamu Chesedhanu (2)
||Yehovaa||

Naa Thalliyu Naa Thandriyu
Okavela Vidachinanu (2)
Aapathkaalamulo Cheyi Viduvakanu
Yehovaa Nannu Cheradheeyunu (2)
||Yehovaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Yehovaa Naaku Velugaaye."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Yehovaa Naaku Velugaaye."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
