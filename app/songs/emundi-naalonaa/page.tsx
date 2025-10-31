import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Emundi Naalonaa."
}

export default function SongPage() {
  const teluguTitle = "ఏముంది నాలోనా"
  const englishTitle = "Emundi Naalonaa."
  const teluguLyrics = `ఏ యోగ్యతా లేని నన్ను ఎందుకు ఎన్నుకున్నావు
ఏ అర్హతా లేని నన్ను ఎందుకు ప్రత్యేకించావు (2)
ఏముంది నాలోనా – ఏమైనా ఇవ్వగలనా (2)
||ఏ యోగ్యత||

మలినమైన దేహం
మార్పులేని మనస్సు
మనిషిగానే చేయరాని
కార్యములే చేసినానే (2)
||ఏముంది||

పుట్టుకలోనే పాపం
పాపులతో సహవాసం
పలుమారులు నీ హృదయమును
గాయపరచితినయ్యా (2)
||ఏముంది||


`
  const englishLyrics = `Ae Yogyathaa Leni Nannu Enduku Ennukunnaavu
Ae Arhathaa Leni Nannu Enduku Prathyekinchaavu (2)
Emundi Naalona – Emainaa Ivvagalanaa (2)
||Ae Yogyathaa||

Malinamaina Deham
Maarpuleni Manassu
Manishigaane Cheyaraani
Kaaryamule Chesinaane (2)
||Emundi||

Puttukalone Paapam
Paapulatho Sahavaasam
Palumaarulu Nee Hrudayamunu
Gaayaparachithinayyaa (2)
||Emundi||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Emundi Naalonaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Emundi Naalonaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
