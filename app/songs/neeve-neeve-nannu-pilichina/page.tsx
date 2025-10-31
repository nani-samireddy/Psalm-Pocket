import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Neeve Neeve Nannu Pilichina."
}

export default function SongPage() {
  const teluguTitle = "నీవే నీవే నన్ను పిలిచిన"
  const englishTitle = "Neeve Neeve Nannu Pilichina."
  const teluguLyrics = `నీవే నీవే.. నన్ను పిలిచిన స్వరము
నన్ను కలిసిన వరము (2)
స్తుతి గాన సంపద నిన్ను చేరాలని
నా దీన మనస్సు నీవే చూడాలని
ప్రయాసతో ప్రయాణమైతిని
||నీవే||

నీ తోడు నాకుండగా – ఏ దిగులు నాకుండదు
నీ చెలిమి నాకుండగా – కన్నీరే నాకుండదు (2)
ప్రతి కీడు తప్పించు – పరిశుద్ధ గ్రంథం
నా కొరకే పంపావయ్యా
ఏ చోటనైనా – ఏ పల్లెనైనా
నీ పలుకే బంగారమాయెనయా
||నీవే||

నోవాహును నడిపిన – నావికుడు నీవేనయ్యా
సంద్రాన్ని చల్లార్చిన – ఆ శక్తి నీదేనయ్యా (2)
దావీదు ప్రార్ధన – ఆ యోబు వేదన
కనిపెట్టి చూసావయ్యా
నా దుఃఖ భారం – నా శాప భారం
నీలోనే కరగాలయ్యా
||నీవే||


`
  const englishLyrics = `Neeve Neeve.. Nannu Pilichina Swaramu
Nannu Kalisina Varamu (2)
Sthuthi Gaana Samapada Ninnu Cheraalani
Naa Deena Manassu Neeve Choodaalani
Prayaasatho Prayaanamaithini
||Neeve||

Nee Thodu Naakundagaa – Ae Digulu Naakundadu
Nee Chelimi Naakundagaa – Kanneere Naakundadu (2)
Prathi Keedu Thappinchu – Parishuddha Grandham
Naa Korake Pampaavayyaa
Ae Chotanainaa – Ae Pallenainaa
Nee Paluke Bangaaramaayenayaa
||Neeve||

Novaahunu Nadipina – Naavikudu Neevenayyaa
Sandraanni Challaarchina – Aa Shakthi Needenayyaa (2)
Daaveedu Praardhana – Aa Yobu Vedhana
Kanipetti Choosaavayyaa
Naa Dukha Bhaaram – Naa Shaapa Bhaaram
Neelone Karagaalayyaa
||Neeve||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Neeve Neeve Nannu Pilichina."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Neeve Neeve Nannu Pilichina."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
