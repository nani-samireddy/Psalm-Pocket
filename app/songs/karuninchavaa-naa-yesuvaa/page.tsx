import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Karuninchavaa Naa Yesuvaa."
}

export default function SongPage() {
  const teluguTitle = "కరుణించవా నా యేసువా"
  const englishTitle = "Karuninchavaa Naa Yesuvaa."
  const teluguLyrics = `
కరుణించవా నా యేసువా
ఓదార్చవా నజరేతువా (2)
నీ కృపలో అనుదినము రక్షించవా
నీ ప్రేమలో ప్రతి క్షణము లాలించవా (2)
||కరుణించవా||

నిరాశ నిస్పృహలతో కృంగిన వేళ
బలమైన శోధన నను తరిమిన వేళ (2)
మిత్రులే శత్రువులై దూషించిన వేళ (2)
లోకమే విరోధమై బాధించిన వేళ (2)
||కరుణించవా||

ఆత్మీయ యాత్రలో నీరసించు వేళ
నీ సిలువ పయనంలో అలసిపోవు వేళ (2)
సాతాను పోరాటమే అధికమైన వేళ (2)
విశ్వాస జీవితమే సన్నగిల్లు వేళ (2)
||కరుణించవా||



`
  const englishLyrics = `
Karuninchavaa Naa Yesuvaa
Odaarchavaa Najarethuvaa (2)
Nee Krupalo Anudinamu Rakshinchavaa
Nee Premalo Prathi Kshanamu Laalinchavaa (2)
||Karuninchavaa||

Niraasha Nispruhalatho Krungina Vela
Balamaina Shodhana Nanu Tharimina Vela (2)
Mithrule Shathruvulai Dooshinchina Vela (2)
Lokame Virodhamai Baadhinchina Vela (2)
||Karuninchavaa||

Aathmeeya Yaathralo Neerasinchu Vela
Nee Siluva Payanamlo Alasipovu Vela (2)
Saathaanu Poraatame Adhikamaina Vela (2)
Vishwaasa Jeevithame Sannagillu Vela (2)
||Karuninchavaa||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Karuninchavaa Naa Yesuvaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Karuninchavaa Naa Yesuvaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
