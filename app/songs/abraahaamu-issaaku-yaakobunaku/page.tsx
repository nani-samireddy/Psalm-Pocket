import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Abraahaamu Issaaku Yaakobunaku."
}

export default function SongPage() {
  const teluguTitle = "అబ్రాహాము ఇస్సాకు యాకోబునకు"
  const englishTitle = "Abraahaamu Issaaku Yaakobunaku."
  const teluguLyrics = `అబ్రాహాము ఇస్సాకు యాకోబునకు దేవుడవు
(యేసయ్యా) భూ రాజులందరికి భూ జనులందరికి పూజ్యుడవు – (2)
||అబ్రాహాము||

అబ్రాహాము విశ్వాసులకు తండ్రి అని
ఇస్సాకునకు ప్రతిగా గొరియపిల్లనిచ్చి (2)
యాకోబును ఇశ్రాయేలని దీవించి
ఈ పాపిని నీవు విడువక ప్రేమించి
నా మంచి యేసయ్యా – నీవున్న చాలయ్యా
నీ చేతి నీడలో జీవింతునయ్యా (2)
||అబ్రాహాము||

జీవాహారము నేనే అని పలికితివి
జీవ జలముల ఓరన నను నాటితివి (2)
నిర్జీవమైన నన్ను సజీవునిగా చేసి
హృదయము నుండి జీవ జలములు పుట్టించి
నీ జీవాహారము – నీ జీవజలమును
నాకిచ్చినందుకు స్తోత్రము చెల్లింతును (2)
||అబ్రాహాము||


`
  const englishLyrics = `Abraahaamu Issaaku Yaakobunaku Devudavu
(Yesayyaa) Bhoo Raajulandariki Bhoo Janulandariki Poojyudavu – (2)
||Abraahaamu||

Abraahaamu Vishwaasulaku Thandri Ani
Issakunaku Prathiga Goriyapillanichchi (2)
Yaakobunu Ishraayelani Deevinchi
Ee Paapini Neevu Viduvaka Preminchi
Naa Manchi Yesayyaa – Neevunna Chaalayyaa
Nee Chethi Needalo Jeevinthunayyaa (2)
||Abraahaamu||

Jeevaahaaramu Nene Ani Palikithivi
Jeeva Jalamula Orana Nanu Naatithivi (2)
Nirjeevamaina Nannu Sajeevunigaa Chesi
Hrudayamu Nundi Jeeva Jalumulu Puttinchi
Nee Jeevaahaaramu – Nee Jeevajalamunu
Naakichchinanduku Sthothramu Chellinthunu (2)
||Abraahaamu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Abraahaamu Issaaku Yaakobunaku."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Abraahaamu Issaaku Yaakobunaku."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
