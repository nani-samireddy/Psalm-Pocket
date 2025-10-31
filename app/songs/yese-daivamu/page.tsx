import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Yese Daivamu."
}

export default function SongPage() {
  const teluguTitle = "యేసే దైవము"
  const englishTitle = "Yese Daivamu."
  const teluguLyrics = `
యేసే దైవము – యేసే జీవము
నా క్రీస్తే సర్వము – నిత్య జీవము (2)
మహిమా నీకే ఘనతా నీకే
నిన్నే పూజించి నే ఆరాధింతును
యేసయ్యా నా యేసయ్యా
యేసయ్యా నా యేసయ్యా (3)
||యేసే||



`
  const englishLyrics = `
Yese Daivamu – Yese Jeevamu
Naa Kreesthe Sarvamu – Nithya Jeevamu (2)
Mahimaa Neeke Ghanathaa Neeke
Ninne Poojinchi Ne Aaraadhinthunu
Yesayyaa Naa Yesayyaa
Yesayyaa Naa Yesayyaa (3)
||Yese||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Yese Daivamu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Yese Daivamu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
