import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Yesayyaa Nee Poola Thota."
}

export default function SongPage() {
  const teluguTitle = "యేసయ్యా నీ పూల తోట"
  const englishTitle = "Yesayyaa Nee Poola Thota."
  const teluguLyrics = `యేసయ్యా నీ పూల తోట
పుష్పించ లేదెందు చేత – (2)
రకరకాల విత్తనాల
ప్రేమ మీద చల్లినావు (2)
మోసులెత్తినా – చిగురాకు లేచినా
పూవులెందుకు పూయలేదు
ఫలమెందుకు పండలేదు
||యేసయ్యా||

సంఘాల స్థాపించినావు
సదుపాయములిచ్చినావు (2)
సంఘమెదిగినా – సంఖ్య పెరిగినా (2)
సాంగత్య ప్రశాంతి లేదు
సౌరభ్యము నిండలేదు
||యేసయ్యా||

స్వార్ధ రహితుల కాపు లేదు
ఆత్మ జీవికి పెంపు లేదు (2)
సేవ చేసినా – సువార్త సాగినా (2)
పూలెందుకు పూయలేదు (2)
ఫలమెందుకు పండలేదు
||యేసయ్యా||


`
  const englishLyrics = `Yesayyaa Nee Poola Thota
Pushipincha Ledendu Chetha – (2)
Rakarakaala Vitthanaala
Prema Meeda Challinaavu (2)
Mosuletthinaa – Chiguraaku Lechinaa
Poovulenduku Pooyaledu
Phalamenduku Pandaledu
||Yesayyaa||

Sanghaala Sthaapinchinaavu
Sadupaayamulichchinaavu (2)
Sanghamediginaa – Sankhya Periginaa (2)
Saangathya Prashaanthi Ledu
Sourabhyamu Nindaledu
||Yesayyaa||

Swaardha Rahithula Kaapu Ledu
Aathma Jeeviki Pempu Ledu (2)
Seva Chesinaa – Suvaartha Saaginaa (2)
Poolenduku Pooyaledu (2)
Phalamenduku Pandaledu
||Yesayyaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Yesayyaa Nee Poola Thota."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Yesayyaa Nee Poola Thota."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
