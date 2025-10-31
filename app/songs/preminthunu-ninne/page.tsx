import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Preminthunu Ninne."
}

export default function SongPage() {
  const teluguTitle = "ప్రేమింతును నిన్నే"
  const englishTitle = "Preminthunu Ninne."
  const teluguLyrics = `
ప్రేమింతును నిన్నే – జీవింతును నీకై
ధ్యానింతును నిన్నే – ప్రకటింతును నీకై
యేసూ… నీవే…
అతి సుందరుడా – అతి శ్రేష్టుడా
నీవే… అతి కాంక్షనీయుడా
నా ప్రాణ ప్రియుడా – నా యేసయ్యా
||ప్రేమింతును||

నీతోనే నేనెల్లప్పుడు జీవింతును యేసయ్యా
ప్రతి దినము నీ రాకడకై నేనెదురు చూచెదనయ్యా (2)
నీ రెక్కల నీడలో నన్ను కాపాడావు
నా జీవిత కాలమంతా నిన్నే కీర్తింతునయ్యా (2)
||యేసూ||

నీ ముఖము అతి మనోహరం సూర్య కాంతి మించినది
నీ స్వరము అతి మధురం తేనె కంటె తీయనిది (2)
షాలేము రాజా సమాధాన కర్తా
రక్షణ పాత్ర చేత బూని ఆరాధింతునయ్యా (2)
||యేసూ||



`
  const englishLyrics = `
Preminthunu Ninne – Jeevinthunu Neekai
Dhyaanithunu Ninne – Prakatinthunu Neekai
Yesu… Neeve…
Athi Sundarudaa – Athi Shreshtudaa
Neeve… Athi Kaankshaneeyudaa
Naa Praana Priyudaa – Naa Yesayyaa
||Preminthunu||

Neethone Nenellappudu Jeevinthunu Yesayyaa
Prathi Dinamu Nee Raakadakai Neneduru Choochedanayyaa (2)
Nee Rekkala Needalo Nannu Kaapaadaavu
Naa Jeevitha Kaalamanthaa Ninne Keerthinthunayyaa (2)
||Yesu||

Nee Mukhamu Athi Manohram Soorya Kaanthi Minchinadi
Nee Swaramu Athi Madhuram Thene Kante Theeyanidi (2)
Shaalemu Raajaa Samaadhaana Karthaa
Rakshana Paathra Chetha Booni Aaraadhinthunayyaa (2)
||Yesu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Preminthunu Ninne."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Preminthunu Ninne."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
