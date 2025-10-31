import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Naa Krupa Neeku Chaalani."
}

export default function SongPage() {
  const teluguTitle = "నా కృప నీకు చాలని"
  const englishTitle = "Naa Krupa Neeku Chaalani."
  const teluguLyrics = `నా కృప నీకు చాలని
నా దయ నీపై ఉన్నదని
నా అరచేత నిన్ను భద్రపరచుకున్నానని
నా ఆత్మ శక్తితో నింపి నడుపుచున్నానని
నాతో మాట్లాడిన మహోన్నతుడా
నన్నాదరించిన నజరేయ (2)
||నా కృప||

నేను నీకు తోడైయున్నానని
పొంగే జలములు నిన్నేమి చేయలేవని (2)
నీ అరికాలు మోపు చోటు అలలన్ని అణిగిపోవును (2)
పొంగి పొర్లే దీవెనలను నీయందు ఉంచానని (2)
||నాతో||

పరిశుద్ధాత్మను నాయందు ఉంచానని
ఆత్మ శక్తితో నన్ను వాడుచున్నాని (2)
నీ వాక్కు శక్తిని నా నోట ఉంచానని (2)
జనుల కాపరిగా నన్ను ఎన్నుకున్నానని (2)
||నాతో||


`
  const englishLyrics = `Naa Krupa Neeku Chaalani
Naa Daya Neepai Unnadani
Naa Arachetha Ninnu Bhadraparachukunnaanani
Naa Aathma Shakthitho Nimpi Nadupuchunnaanani
Naatho Maatlaadina Mahonnathudaa
Nannaadarinchina Najareya (2)
||Naa Krupa||

Nenu Neeku Thodaiyunnaanani
Ponge Jalamulu Ninnemi Cheyalevani (2)
Nee Arikaalu Mopu Chotu Alalanni Anigipovunu (2)
Pongi Porle Deevenalanu Neeyandu Unchaanani (2)
||Naatho||

Parishuddhaathmanu Naayandu Unchaanani
Aathma Shakthitho Nannu Vaaduchunnaani (2)
Nee Vaakku Shakthini Naa Nota Unchaanani (2)
Janula Kaaparigaa Nannu Ennukunnaanani (2)
||Naatho||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Naa Krupa Neeku Chaalani."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Naa Krupa Neeku Chaalani."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
