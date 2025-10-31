import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Choodare Siluvanu."
}

export default function SongPage() {
  const teluguTitle = "చూడరే సిలువను"
  const englishTitle = "Choodare Siluvanu."
  const teluguLyrics = `చూడరే సిలువను వ్రే-లాడు యేసయ్యను
పాడు లోకంబునకై – గోడు జెందె గదా
||చూడరే||

నా చేతులు చేసినట్టు – దోషంబులే గదా
నా రాజు చేతులలో ఘోరంపు జీలలు
||చూడరే||

దురితంపు దలఁపులే – పరమ గురిని శిరముపై
నెనరు లేక మొత్తెనయ్యొ – ముండ్ల కిరీటమై
||చూడరే||

పరుగెత్తి పాదములు – చేసిన పాపంబులు
పరమ రక్షకుని – పాదములలో మేకులు
||చూడరే||

పాపేఛ్చ తోడ గూడు – నాడు చెడ్డ పడకలే
పరమ గురుని ప్రక్కలోని – బల్లెంపు పోటులు
||చూడరే||


`
  const englishLyrics = `Choodare Siluvanu Vre-laadu Yesayyanu
Paadu Lokambunakai – Godu Jende Gadaa
||Choodare||

Naa Chethulu Chesinatti – Doshambule Gadaa
Naa Raaju Chethulalo Ghorampu Jeelalu
||Choodare||

Durithampu Dalapule – Parama Gurini Shiramupai
Nenaru Leka Motthenayyo – Mundla Kireetamai
||Choodare||

Parugetthi Paadamulu – Chesina Paapambulu
Parama Rakshakuni – Paadamulalo Mekulu
||Choodare||

Paapechcha Thoda Goodu – Naadu Chedda Padakale
Parama Guruni Prakkaloni – Ballempu Potulu
||Choodare||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Choodare Siluvanu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Choodare Siluvanu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
