import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Sthuthi Mahima Yesu Neeke."
}

export default function SongPage() {
  const teluguTitle = "స్తుతి మహిమ యేసు నీకే"
  const englishTitle = "Sthuthi Mahima Yesu Neeke."
  const teluguLyrics = `
స్తుతి మహిమ యేసు నీకే
స్తుతి ఘనత ప్రభు నీకే (2)
ఆరాధన స్తుతి ఆరాధన (8)
||స్తుతి||

కళ్ళల్లో కన్నీరు తుడిచావు
గుండె బరువును దింపావు (2)
వ్యధలో ఆదరించావు
హృదిలో నెమ్మదినిచ్చావు (2)
యెహోవా షాలోమ్ ఆరాధన (8)
||స్తుతి||

నీవొక్కడవే దేవుడవు
మిక్కిలిగా ప్రేమించావు (2)
రక్తము నాకై కార్చావు
రక్షణ భాగ్యమునిచ్చావు (2)
యెహోవా రూహీ ఆరాధన (8)
||స్తుతి||

నను బ్రతికించిన దేవుడవు
నాకు స్వస్థత నిచ్చావు (2)
నా తలను పైకెత్తావు
నీ చిత్తము నెరవేర్చావు (2)
యెహోవా రాఫా ఆరాధన (8)
||స్తుతి||



`
  const englishLyrics = `
Sthuthi Mahima Yesu Neeke
Sthuthi Ghanatha Prabhu Neeke (2)
Aaraadhana Sthuthi Aaraadhana (8)
||Sthuthi||

Kallallo Kanneeru Thudichaavu
Gunde Baruvunu Dimpaavu (2)
Vyadhalo Aadarinchaavu
Hrudilo Nemmadinichchaavu (2)
Yehovaa Shaalom Aaraadhana (8)
||Sthuthi||

Neevokkadave Devudavu
Mikkilgaa Preminchaavu (2)
Rakthamu Naakai Kaarchaavu
Rakshana Bhaagyamunichchaavu (2)
Yehovaa Ruhee Aaraadhana (8)
||Sthuthi||

Nanu Brathikinchina Devudavu
Naaku Swasthatha Nichchaavu (2)
Naa Thalanu Paiketthaavu
Nee Chitthamu Neraverchaavu (2)
Yehovaa Raaphaa Aaraadhana (8)
||Sthuthi||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Sthuthi Mahima Yesu Neeke."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Sthuthi Mahima Yesu Neeke."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
