import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Neeku Saati Evaru Leru."
}

export default function SongPage() {
  const teluguTitle = "నీకు సాటి ఎవరు లేరు"
  const englishTitle = "Neeku Saati Evaru Leru."
  const teluguLyrics = `
నీకు సాటి ఎవరు లేరు (యేసయ్యా)
ఇలలో నీవే ఏకైక దేవుడవు (2)
ఆత్మతో సత్యముతో ఆరాధింతును
నీదు క్రియలు కొనియాడెదను (2)
అత్యున్నతుడా నా యేసయ్యా
నీవే నాకు నిజ రక్షకుడవు (2)
||నీకు||

పరమందు దూతలు నిను పొగడుచుందురు
నీవే ప్రభువుల ప్రభువని (2)
నీ ఘన కీర్తిని వివరించగలనా
నా ప్రియుడా నా యేసయ్యా (2)
||అత్యున్నతుడా||

ఆకాశమనాడు ఆసీనుడైనవాడా
నీ తట్టు కన్నులెత్తుచున్నాను (2)
ఊహించువాటి కంటే అత్యధికముగా
దయచేయువాడవు నీకే స్తోత్రం (2)
||అత్యున్నతుడా||



`
  const englishLyrics = `
Neeku Saati Evaru Leru (Yesayyaa)
Ilalo Neeve Ekaika Devudavu (2)
Aathmatho Sathyamutho Aaraadhinthunu
Needu Kriyalu Koniyaadedanu (2)
Athyunnathudaa Naa Yesayyaa
Neeve Naaku Nija Rakshakudavu (2)
||Neeku||

Paramandu Doothalu Ninu Pogaduchunduru
Neeve Prabhuvula Prabhuvani (2)
Nee Ghana Keerthini Vivarinchagalanaa
Naa Priyudaa Naa Yesayyaa (2)
||Athyunnathudaa||

Aakaashmanadu Aaseenudainavaadaa
Nee Thattu Kannuletthuchunnaanu (2)
Oohinchuvaati Kante Athyadhikamugaa
Dayacheyuvaadavu Neeke Sthothram (2)
||Athyunnathudaa||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Neeku Saati Evaru Leru."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Neeku Saati Evaru Leru."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
