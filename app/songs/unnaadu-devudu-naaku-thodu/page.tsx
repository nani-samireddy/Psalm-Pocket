import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Unnaadu Devudu Naaku Thodu."
}

export default function SongPage() {
  const teluguTitle = "ఉన్నాడు దేవుడు నాకు తోడు"
  const englishTitle = "Unnaadu Devudu Naaku Thodu."
  const teluguLyrics = `
ఉన్నాడు దేవుడు నాకు తోడు
విడనాడడెన్నడు ఎడబాయడు (2)
కష్టాలలోన నష్టాలలోన
వేదనలోన శోధనలోన
||ఉన్నాడు||

గాఢాంధకారములో సంచరించినా
కన్నీటి లోయలో మునిగి తేలినా (2)
కరుణ లేని లోకము కాదన్ననూ (2)
కన్నీరు తుడుచును నను కొన్నవాడు
||ఉన్నాడు||

యెహోవ సన్నిధిలో నివసింతును
చిరకాలమాయనతో సంతసింతును (2)
కృపా మధుర క్షేమములే నా వెంటె ఉండును (2)
బ్రతుకు కాలమంతయు హర్షింతును
||ఉన్నాడు||



`
  const englishLyrics = `
Unnaadu Devudu Naaku Thodu
Vidanaadadennadu Edabaayadu (2)
Kashtaalalona Nashtaalalona
Vedhanalona Shodhanalona
||Unnaadu||

Gaadaandhakaaramulo Sancharinchinaa
Kanneeti Loyalo Munigi Thelinaa (2)
Karuna Leni Lokamu Kaadannanu (2)
Kanneeru Thuduchunu Nanu Konnavaadu
||Unnaadu||

Yehova Sannidhilo Nivasinthunu
Chirakaalamaayanatho Santhasinthunu (2)
Krupaa Madhura Kshemamule Naa Vente Undunu (2)
Brathuku Kaalamathayu Harshinthunu
||Unnaadu||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Unnaadu Devudu Naaku Thodu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Unnaadu Devudu Naaku Thodu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
