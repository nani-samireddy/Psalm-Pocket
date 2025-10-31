import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Mahonnathudaa Nee Krupalo."
}

export default function SongPage() {
  const teluguTitle = "మహోన్నతుడా నీ కృపలో"
  const englishTitle = "Mahonnathudaa Nee Krupalo."
  const teluguLyrics = `మహోన్నతుడా
నీ కృపలో నేను నివసించుట
నా జీవిత ధన్యతై యున్నది
మహోన్నతుడా
నీ కృపలో నేను నివసించుట (2)
||మహోన్నతుడా||

మోడుబారిన జీవితాలను
చిగురింప జేయగలవు నీవు (2)
మారా అనుభవం మధురముగా
మార్చగలవు నీవు (2)
||మహోన్నతుడా||

ఆకు వాడక ఆత్మ ఫలములు
ఆనందముతో ఫలియించినా (2)
జీవ జలముల ఊట అయిన
నీ ఓరన నను నాటితివా (2)
||మహోన్నతుడా||

వాడబారని స్వాస్థ్యము నాకై
పరమందు దాచి యుంచితివా (2)
వాగ్ధాన ఫలము అనుభవింప
నీ కృపలో నన్ను పిలచితివా (2)
||మహోన్నతుడా||


`
  const englishLyrics = `Mahonnathudaa
Nee Krupalo Nenu Nivasinchuta
Naa Jeevitha Dhanyathai Yunnadi
Mahonnathudaa
Nee Krupalo Nenu Nivasinchuta (2)
||Mahonnathudaa||

Modubaarina Jeevithaalanu
Chigurimpa Jeyagalavu Neevu (2)
Maaraa Anubhavam Madhuramugaa
Maarchagalavu Neevu (2)
||Mahonnathudaa||

Aaku Vaadaka Aathma Phalamulu
Aanandamutho Phaliyinchanaa (2)
Jeeva Jalamula Oota Ainaa
Nee Orana Nanu Naatithivaa (2)
||Mahonnathudaa||

Vaadabaarani Swaasthyamu Naakai
Paramandu Daachi Yunchithivaa (2)
Vaagdhaana Phalamu Anubhavimpa
Nee Krupalo Nannu Pilachithivaa (2)
||Mahonnathudaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Mahonnathudaa Nee Krupalo."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Mahonnathudaa Nee Krupalo."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
