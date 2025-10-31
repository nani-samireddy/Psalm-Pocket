import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Jyothirmayudaa."
}

export default function SongPage() {
  const teluguTitle = "జ్యోతిర్మయుడా"
  const englishTitle = "Jyothirmayudaa."
  const teluguLyrics = `జ్యోతిర్మయుడా నా ప్రాణ ప్రియుడా
స్తుతి మహిమలు నీకే
నా ఆత్మలో అనుక్షణం
నా అతిశయము నీవే – నా ఆనందము నీవే
నా ఆరాధనా నీవే (2)
||జ్యోతి||

నా పరలోకపు తండ్రి – వ్యవసాయకుడా (2)
నీ తోటలోని ద్రాక్షావల్లితో
నను అంటు కట్టి స్థిరపరచావా (2)
||జ్యోతి||

నా పరలోకపు తండ్రి – నా మంచి కుమ్మరి (2)
నీకిష్టమైన పాత్రను చేయ
నను విసిరేయక సారెపై ఉంచావా (2)
||జ్యోతి||

నా తండ్రి కుమారా – పరిశుద్దాత్ముడా (2)
త్రియేక దేవా ఆదిసంభూతుడా
నిను నేనేమని ఆరాధించెద (2)
||జ్యోతి||


`
  const englishLyrics = `Jyothirmayudaa Naa Praana Priyudaa
Sthuthi Mahimalu Neeke
Naa Aathmalo Anukshanam
Naa Athishayamu Neeve – Naa Aanandamu Neeve
Naa Aaraadhanaa Neeve (2)
||Jyothi||

Naa Paralokapu Thandri – Vyavasaayakudaa (2)
Nee Thotaloni Draakshaavallitho
Nanu Antu Katti Sthiraparachaavaa (2)
||Jyothi||

Naa Paralokapu Thandri – Naa Manchi Kummari (2)
Neekishtamaina Paathranu Cheya
Nanu Visireyaka Saarepai Unchaavaa (2)
||Jyothi||

Naa Thandri Kumaara – Parishudhdhaathmudaa (2)
Thriyeka Devaa Aadisambhoothudaa
Ninu Nenemani Aaraadhincheda (2)
||Jyothi||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Jyothirmayudaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Jyothirmayudaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
