import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Ninnu Thalachi."
}

export default function SongPage() {
  const teluguTitle = "నిన్ను తలచి"
  const englishTitle = "Ninnu Thalachi."
  const teluguLyrics = `నిన్ను తలచి నను నేను మరచి
నీ సాక్షిగా ఇల నే బ్రతుకుచుంటిని (2)
యేసయ్యా.. నీ కృప లేక నే బ్రతుకలేను (2)
||నిను తలచి||

జీవము లేని దైవారాధనలో
నిర్జీవ క్రియలతో మృతుడనైతిని (2)
జీవాధిపతివై నా జీవితానికి
నిత్య జీవము నొసగిన యేసయ్యా (2)
||నిను తలచి||

దారే తెలియని కారు చీకటిలో
బ్రతుకే భారమై నలిగిపోతిని (2)
నీతి సూర్యుడా ఎదలో ఉదయించి
బ్రతుకే వెలుగుతో నింపిన యేసయ్యా (2)
||నిను తలచి||

సద్గుణ శీలుడా సుగుణాలు చూచి
హృదిలో నేను మురిసిపోతిని (2)
సుగుణాలు చూచుటకే నీవు
సిలువలో నాకై నలిగిన యేసయ్యా (2)
||నిను తలచి||


`
  const englishLyrics = `Ninnu Thalachi Nanu Nenu Marachi
Nee Saakshigaa Ila Ne Brathukuchuntini (2)
Yesayyaa.. Nee Krupa Leka Ne Brathukalenu (2)
||Ninu Thalachi||

Jeevamu Leni Daivaaraadhanalo
Nirjeeva Kriyalatho Mruthudanaithini (2)
Jeevadhipathivai Naa Jeevithaaniki
Nithya Jeevamu Nosagina Yesayyaa (2)
||Ninu Thalachi||

Daare Theliyani Kaaru Cheekatilo
Brathuke Bhaaramai Naligipothini (2)
Neethi Sooryudaa Edalo Udayinchi
Brathuke Velugutho Nimpina Yesayyaa (2)
||Ninu Thalachi||

Sadguna Sheeluda Sugunaalu Choochi
Hrudilo Nenu Murisipothini (2)
Sugunaalu Choochutake Neevu
Siluvalo Naakai Naligina Yesayyaa (2)
||Ninu Thalachi||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Ninnu Thalachi."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Ninnu Thalachi."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
