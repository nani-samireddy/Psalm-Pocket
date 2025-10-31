import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Mahaa Ghanudavu Mahonnathudavu."
}

export default function SongPage() {
  const teluguTitle = "మహాఘనుడవు మహోన్నతుడవు"
  const englishTitle = "Mahaa Ghanudavu Mahonnathudavu."
  const teluguLyrics = `
మహాఘనుడవు మహోన్నతుడవు
పరిశుద్ధ స్థలములోనే నివసించువాడవు (2)
కృపా సత్య సంపూర్ణమై
మా మధ్యలో నివసించుట న్యాయమా
నను పరిశుద్ధపరచుటే నీ ధర్మమా (2)
వినయముగల వారిని
తగిన సమయములో హెచ్చించువాడవని (2)
నీవు వాడు పాత్రనై నేనుండుటకై
నిలిచియుందును పవిత్రతతో (2)
హల్లెలూయా యేసయ్యా నీకే స్తోత్రమయా (2)
||మహా||

దీన మనస్సు గలవారికే
సమృద్ధిగా కృపను దయచేయువాడవని (2)
నీ సముఖములో సజీవ సాక్షినై
కాపాడుకొందును మెళకువతో (2)
హల్లెలూయా యేసయ్యా నీకే స్తోత్రమయా (2)
||మహా||

శోధింపబడు వారికి
మార్గము చూపించి తప్పించువాడవని (2)
నా సిలువ మోయుచు నీ సిలువ నీడను
విశ్రమింతును అంతము వరకు (2)
హల్లెలూయా యేసయ్యా నీకే స్తోత్రమయా (2)
||మహా||



`
  const englishLyrics = `
Mahaa Ghanudavu Mahonnathudavu
Parishuddha Sthalamulone Nivasinchuvaadavu (2)
Krupaa Sathya Sampoornamai
Maa Madhyalo Nivasinchuta Nyaayamaa
Nanu Parishuddhaparachute Nee Dharmamaa (2)
Vinayamugala Vaarini
Thagina Samayamulo Hechchinchuvaadavani (2)
Neevu Vaadu Paathranai Nenundutakai
Nilichiyundunu Pavithrathatho (2)
Hallelooyaa Yesayyaa Neeke Sthothramayaa (2)
||Mahaa||

Deena Manassu Galavaarike
Samruddhigaa Krupanu Dayacheyuvaadavani (2)
Nee Samukhamulo Sajeeva Saakshinai
Kaapaadukondunu Melakuvatho (2)
Hallelooyaa Yesayyaa Neeke Sthothramayaa (2)
||Mahaa||

Shodhimpabadu Vaariki
Maargamu Choopinchi Thappinchuvaadavani (2)
Naa Siluva Moyuchu Nee Siluva Needanu
Vishraminthunu Anthamu Varaku (2)
Hallelooyaa Yesayyaa Neeke Sthothramayaa (2)
||Mahaa||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Mahaa Ghanudavu Mahonnathudavu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Mahaa Ghanudavu Mahonnathudavu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
