import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Sthuthi Paadeda Ne Prathi Dinamu."
}

export default function SongPage() {
  const teluguTitle = "స్తుతి పాడెద నే ప్రతి దినము"
  const englishTitle = "Sthuthi Paadeda Ne Prathi Dinamu."
  const teluguLyrics = `
స్తుతి పాడెద నే ప్రతి దినము
స్తుతి పాడుటే నా అతిశయము
దవళవర్ణుడా మనోహరుడా
రక్తవర్ణుడా నా ప్రియుడా
ఆరాధించెద అరుణోదయమున
అమరుడా నిన్నే ఆశ తీరా
ఆశ్రిత జనపాలకా
అందుకో నా స్తుతి మాలికా
గురి లేని నన్ను ఉరి నుండి లాగి
దరి చేర్చినావే పరిశుద్దుడా
ఏమని పాడెద దేవా
ఏమని పొగడెద ప్రభువా
మతి లేని నన్ను శృతి చేసినావే
మృతి నుండి నన్ను బ్రతికించినావే
నీ లతనై పాడెద దేవా
నా పతివని పొగడెద ప్రభువా


`
  const englishLyrics = `
Sthuthi Paadeda Ne Prathi Dinamu
Sthuthi Paadute Naa Athishayamu
Davalavarnudaa Manoharudaa
Raktha Varnudaa Naa Priyudaa
Aaraadhincheda Arunodayamuna
Amarudaa Ninne Aasha Theeraa
Ashritha Janapaalakaa
Anduko Naa Sthuthi Maalikaa
Guri Leni Nannu Uri Nundi Laagi
Dari Cherchinaave Parishuddhudaa
Emani Paadeda Devaa
Emani Pogadeda Prabhuvaa
Mathi Leni Nannu Shruthi Chesinaave
Mruthi Nundi Nannu Brathikinchinaave
Nee Lathanai Paadeda Devaa
Naa Pathivani Pogadeda Prabhuvaa


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Sthuthi Paadeda Ne Prathi Dinamu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Sthuthi Paadeda Ne Prathi Dinamu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
