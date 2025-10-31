import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Ammaa Ani Ninnu Piluvanaa."
}

export default function SongPage() {
  const teluguTitle = "అమ్మా అని నిన్ను పిలువనా"
  const englishTitle = "Ammaa Ani Ninnu Piluvanaa."
  const teluguLyrics = `
అమ్మా అని నిన్ను పిలువనా
యేసయ్యా.. నాన్నా అని నిన్ను తలువనా (2)
అమ్మా… నాన్నా… (2)
(నా) అమ్మా నాన్నా నీవేనయ్యా (2)
||అమ్మా||

కన్నీరే నాకు మిగిలెను యేసయ్యా
ఓదార్చే వారు ఎవరూ లేరయ్యా (2)
అమ్మా… నాన్నా… (2)
అమ్మా నాన్నా నీవేనయ్యా (2)
||అమ్మా||

ఎవరూ లేని ఒంటరి నేనయ్యా
ఎవరూ లేని అనాథను నేనయ్యా (2)
అమ్మా… నాన్నా… (2)
అమ్మా నాన్నా నీవేనయ్యా (2)
||అమ్మా||

నేనున్నాను భయమేలను అని
నాకభయమిచ్చిన నా యేసు రాజా (2)
అమ్మా… నాన్నా… (2)
అమ్మా నాన్నా నీవేనయ్యా (2)
||అమ్మా||



`
  const englishLyrics = `
Ammaa Ani Ninnu Piluvanaa
Yesayyaa.. Naannaa Ani Ninnu Thaluvanaa (2)
Ammaa… Naannaa… (2)
(Naa) Ammaa Naannaa Neevenayyaa (2)
||Ammaa||

Kanneere Naaku Migilenu Yesayyaa
Odaarche Vaaru Evaru Lerayyaa (2)
Ammaa… Naannaa… (2)
Ammaa Naannaa Neevenayyaa (2)
||Ammaa||

Evaru Leni Ontari Nenayyaa
Evaru Leni Anaathanu Nenayyaa (2)
Ammaa… Naannaa… (2)
Ammaa Naannaa Neevenayyaa (2)
||Ammaa||

Nenunnaanu Bhayamelanu Ani
Naakabhayamichchina Naa Yesu Raajaa (2)
Ammaa… Naannaa… (2)
Ammaa Naannaa Neevenayyaa (2)
||Ammaa||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Ammaa Ani Ninnu Piluvanaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Ammaa Ani Ninnu Piluvanaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
