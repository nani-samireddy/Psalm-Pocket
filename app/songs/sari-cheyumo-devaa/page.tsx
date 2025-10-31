import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Sari Cheyumo Devaa."
}

export default function SongPage() {
  const teluguTitle = "సరి చేయుమో దేవా"
  const englishTitle = "Sari Cheyumo Devaa."
  const teluguLyrics = `
సరి చేయుమో దేవా
నన్ను బలపరచుమో ప్రభువా (2)
నీ ఆత్మతో నను అభిషేకించి
సరి చేయుమో దేవా (2)
||సరి||

దూరమైతి నీ సన్నిధి విడచి
పారిపోతి నీ గాయము రేపి
లోకమునే స్నేహించితి నేను
పాపము మదిలో నింపుకున్నాను (2)
అది తప్పని తెలిసి తిరిగి వచ్చి
నీ సన్నిధిలో నే మోకరించి (2)
బ్రతిమాలుచున్నాను
నన్ను సరి చేయుమో దేవా (2)
||సరి||

నింపుము నీ వాక్యము మదిలో
పెంచుము నను నీ పాలనలో
శోధనను గెలిచే ప్రతి మార్గం
ఇవ్వుము నాకు ప్రతి క్షణమందు (2)
నీ సన్నిధిలో ఒక దినమైనను
వేయి దినములకంటే బహుశ్రేష్టము (2)
అని తెలుసుకున్నాను
నన్ను సరి చేయుమో దేవా (2)
||సరి||



`
  const englishLyrics = `
Sari Cheyumo Devaa
Nannu Balaparachumo Prabhuvaa (2)
Nee Aathmatho Nanu Abhishekinchi
Sari Cheyumo Devaa (2)
||Sari||

Dooramaithi Nee Sannidhi Vidachi
Paaripothi Nee Gaayamu Repi
Lokamune Snehinchithi Nenu
Paapamu Madilo Nimpukunnaanu (2)
Adi Thappani Thelasi Thirigi Vachchi
Nee Sannidhilo Ne Mokarinchi (2)
Brathimaaluchunnaanu
Nannu Sari Cheyumo Devaaa (2)
||Sari||

Nimpumu Nee Vaakyamu Madilo
Penchumu Nanu Nee Paalanalo
Shodhananu Geliche Prathi Maargam
Ivvumu Naaku Prathi Kshanamandu (2)
Nee Sannidhilo Oka Dinamainanu
Veyi Dinamulakante Bahu Shreshtamu (2)
Ani Thelusukunnaanu
Nannu Sari Cheyumo Devaa (2)
||Sari||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Sari Cheyumo Devaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Sari Cheyumo Devaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
