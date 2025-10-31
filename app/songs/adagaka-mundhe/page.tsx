import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Adagaka Mundhe."
}

export default function SongPage() {
  const teluguTitle = "అడగక ముందే"
  const englishTitle = "Adagaka Mundhe."
  const teluguLyrics = `అడగక ముందే అక్కరలెరిగి
అవసరాలు తీర్చిన ఆత్మీయుడా
ఎందరు ఉన్నా బంధువు నీవే
బంధాలను పెంచిన భాగ్యవంతుడా
పదే పదే నేను పాడుకోనా
ప్రతి చోట నీ మాట నా పాటగా
మరి మరి నే చాటుకోనా
మనసంతా పులకించని సాక్షిగా
నా జీవిత గమనానికి గమ్యము నీవే
చితికిన నా గుండెకు ప్రాణం నీవే (2)

||పదే పదే||


మమతల మహా రాజా(నా)
యేసు రాజా (4)

అడగక ముందే అక్కరలెరిగి
అవసరాలు తీర్చిన ఆత్మీయుడా
ఎందరు ఉన్నా బంధువు నీవే
బంధాలను పెంచిన భాగ్యవంతుడా (2)
అవసరాలు తీర్చిన ఆత్మీయుడా
బంధాలను పెంచిన భాగ్యవంతుడా (2)

||మమతల||


`
  const englishLyrics = `Adagaka Mundhe AkkaralerigiAvasaraalu Theerchina AathmeeyudaaEndaru Unaa Bandhuvu NeeveBandhaalanu Penchina Bhaagyavanthudaa
Padhe Padhe Nenu PaadukonaaPrathi Chota Nee Maata Naa PaatagaaMari Mari Ne ChaatukonaaManasantha Pulakinchani SaakshigaaNaa Jeevitha Gamanaaniki Gamyamu NeeveChithikina Naa Gundeku Praanam Neeve (2)
||Padhe Padhe||

Mamathala Maha Raajaa(Naa) Yesu Raajaa (4)
Adagaka Mundhe AkkaralerigiAvasaraalu Theerchina AathmeeyudaaEndaru Unaa Bandhuvu NeeveBandhaalanu Penchina Bhaagyavanthudaa (2)Avasaraalu Theerchina AathmeeyudaaBandhaalanu Penchina Bhaagyavanthudaa (2)
||Mamathala||

Adigina Vela Akkuna CheriAnuraagam Panchina Ammavu NeeveNaligina Vela Naa Dari CheriNammakaanni Penchina Naannavu Neeve (2)Anuraagam Panchina Ammavu NeeveNammakaanni Penchina Naannavu Neeve (2)
||Padhe Padhe||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Adagaka Mundhe."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Adagaka Mundhe."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
