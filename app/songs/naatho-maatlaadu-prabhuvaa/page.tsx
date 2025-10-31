import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Naatho Maatlaadu Prabhuvaa."
}

export default function SongPage() {
  const teluguTitle = "నాతో మాట్లాడు ప్రభువా"
  const englishTitle = "Naatho Maatlaadu Prabhuvaa."
  const teluguLyrics = `నాతో మాట్లాడు ప్రభువా – నీవే మాట్లాడుమయ్యా (2)
నీవు పలికితే నాకు మేలయ్యా (2)
నీ దర్శనమే నాకు చాలయ్యా (2)
||నాతో||

నీ వాక్యమే నన్ను బ్రతికించేది
నా బాధలలో నెమ్మదినిచ్చేది (2)
||నీవు పలికితే||

నీ వాక్యమే స్వస్థత కలిగించేది
నా వేదనలో ఆదరణిచ్చేది (2)
||నీవు పలికితే||

నీ వాక్యమే నన్ను నడిపించేది
నా మార్గములో నాకు వెలుగిచ్చేది (2)
||నీవు పలికితే||


`
  const englishLyrics = `Naatho Maatlaadu Prabhuvaa – Neeve Maatlaadumayyaa (2)
Neevu Palikithe Naaku Melayyaa (2)
Nee Darshaname Naaku Chaalayyaa (2)
||Naatho||

Nee Vaakyame Nannu Brathikinchedi
Naa Baadhalalo Nemmadinichchedi (2)
||Neevu Palikithe||

Nee Vaakyame Swasthatha Kaliginchedi
Naa Vedanalo Aadaranichchedi (2)
||Neevu Palikithe||

Nee Vaakyame Nannu Nadipinchedi
Naa Maargamulo Naaku Velugichchedi (2)
||Neevu Palikithe||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Naatho Maatlaadu Prabhuvaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Naatho Maatlaadu Prabhuvaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
