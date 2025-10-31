import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Neeve Nannu Korukunnaavu."
}

export default function SongPage() {
  const teluguTitle = "నీవే నన్ను కోరుకున్నావు"
  const englishTitle = "Neeve Nannu Korukunnaavu."
  const teluguLyrics = `
నీవే నన్ను కోరుకున్నావు
నీవే నన్ను చేరుకున్నావు
నీవే నన్ను విడిపించావు
నీవే నన్ను విడువనన్నావు
ఎంత ప్రేమ యేసయ్యా
వింత ప్రేమ నీడయ్యా (2)
||నీవే||

నీ అరచేతిలో నను చెక్కుకున్నావు
నీ కృపలో నన్ను ఎన్నుకున్నావు
నీ రాజ్యములో నను దాచి ఉంచావు
నీ నామములో నను రక్షించావు
||ఎంత||

నీ వాక్యముతో నను శుద్ధి చేసావు
నీ రక్తముతో నను కడిగివేసావు
నీ వాగ్ధానముతో నన్ను స్థిరపరచావు
నీ ఆత్మతో నను నింపివేసావు
||ఎంత||



`
  const englishLyrics = `
Neeve Nannu Korukunnaavu
Neeve Nannu Cherukunnaavu
Neeve Nannu Vidipinchaavu
Neeve Nannu Viduvanannaavu
Entha Prema Yesayyaa
Vintha Prema Needayyaa (2)
||Neeve||

Nee Arachethilo Nanu Chekkukunnaavu
Nee Krupalo Nannu Ennukunnaavu
Nee Raajyamulo Nanu Daachi Unchaavu
Nee Naamamulo Nanu Rakshinchaavu
||Entha||

Nee Vaakyamutho Nanu Shuddhi Chesaavu
Nee Rakthamutho Nanu Kadigivesaavu
Nee Vaagdhaanamutho Nannu Sthiraparachaavu
Nee Aathmatho Nanu Nimpivesaavu
||Entha||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Neeve Nannu Korukunnaavu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Neeve Nannu Korukunnaavu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
