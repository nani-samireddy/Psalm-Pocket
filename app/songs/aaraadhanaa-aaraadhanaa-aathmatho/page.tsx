import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Aaraadhanaa Aaraadhanaa - Aathmatho."
}

export default function SongPage() {
  const teluguTitle = "ఆరాధనా ఆరాధనా – ఆత్మతో"
  const englishTitle = "Aaraadhanaa Aaraadhanaa - Aathmatho."
  const teluguLyrics = `ఆరాధనా ఆరాధనా – ఆత్మతో ఆరాధనా
ఆరాధనా ఆరాధనా – కృతజ్ఞత స్తుతి ప్రార్ధనా (2)
నీకే నా దేవా – తండ్రీ అందుకోవా (2)
||ఆరాధనా||

అన్నిటికీ ఆధారమైనవాడా – నీకే ఆరాధనా (2)
ఎన్నటికీ మారని మంచివాడా
కృతజ్ఞత స్తుతి ప్రార్ధనా (2)
||నీకే||

నోటను కపటము లేనివాడా – నీకే ఆరాధనా (2)
మాటతో మహిమలు చేయువాడా
కృతజ్ఞత స్తుతి ప్రార్ధనా (2)
||నీకే||

అంతయు వ్యాపించియున్నవాడా – నీకే ఆరాధనా (2)
చింతలు తీర్చేటి గొప్పవాడా
కృతజ్ఞత స్తుతి ప్రార్ధనా (2)
||నీకే||


`
  const englishLyrics = `Aaraadhanaa Aaraadhanaa – Aathmatho Aaraadhanaa
Aaraadhanaa Aaraadhanaa – Kruthagnatha Sthuthi Praardhanaa (2)
Neeke Naa Devaa – Thandri Andukovaa (2)
||Aaraadhanaa||

Annitiki Aadhaaramainavaadaa – Neeke Aaraadhanaa (2)
Ennatiki Maarani Manchivaadaa
Kruthagnatha Sthuthi Praardhanaa (2)
||Neeke||

Notanu Kapatamu Lenivaadaa – Neeke Aaraadhanaa (2)
Maatatho Mahimalu Cheyuvaadaa
Kruthagnatha Sthuthi Praardhanaa (2)
||Neeke||

Anthayu Vyaapinchiyunnavaadaa – Neeke Aaraadhanaa (2)
Chinthalu Theercheti Goppavaadaa
Kruthagnatha Sthuthi Praardhanaa (2)
||Neeke||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Aaraadhanaa Aaraadhanaa - Aathmatho."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Aaraadhanaa Aaraadhanaa - Aathmatho."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
