import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Raakadane Railu Bandi."
}

export default function SongPage() {
  const teluguTitle = "రాకడనే రైలు బండి"
  const englishTitle = "Raakadane Railu Bandi."
  const teluguLyrics = `రాకడనే రైలు బండి వస్తున్నది
రెండవ రాకడనే రైలు బండి వస్తున్నది
పరిశుద్ధులకందులో చోటున్నది మంచి చోటున్నది
భలే చోటున్నది చక్కని చోటున్నది
నీతియనే ద్వారము దానికున్నది
పాపులను క్షమించే బ్రేకులున్నవి
సడన్ బ్రేకులున్నవి
||రాకడనే||

రక్షణనే టిక్కెట్లు దానికున్నవి
మారు మారుమనస్సు పొంది మీరు
ముందుకు రండి టిక్కెట్టు కొనండి
||రాకడనే||

పాపులున్న స్టేషనులో బండి ఆగదు
పరిశుద్ధుల స్టేషనులో బండి ఆగును
||రాకడనే||


`
  const englishLyrics = `Raakadane Railu Bandi Vasthunnadi
Rendava Raakadane Railu Bandi Vasthunnadi
Parishuddhulakandulo Chotunnadi – Manchi Chotunnadi
Bhale Chotunnadi – Chakkani Chotunnadi
Neethiyane Dwaaramu Daanikunnadi
Paapulanu Kshaminche Brekulunnavi
Sadan Brekulunnavi
||Raakadane||

Rakshanane Tikketlu Daanikunnavi
Maarumanassu Pondi Meeru
Munduku Randi Tikkettu Konandi
||Raakadane||

Paapulunna Steshanulo Bandi Aagadu
Parishuddhula Steshanulo Bandi Aagunu
||Raakadane||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Raakadane Railu Bandi."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Raakadane Railu Bandi."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
