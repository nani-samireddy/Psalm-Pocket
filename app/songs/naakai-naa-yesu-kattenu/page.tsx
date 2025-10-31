import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Naakai Naa Yesu Kattenu."
}

export default function SongPage() {
  const teluguTitle = "నాకై నా యేసు కట్టెను"
  const englishTitle = "Naakai Naa Yesu Kattenu."
  const teluguLyrics = `నాకై నా యేసు కట్టెను
సుందరము బంగారిల్లు
కన్నీరును కలతలు లేవు
యుగయుగములు పరమానందం
సూర్య చంద్రులుండవు
రాత్రింబగులందుండవు
ప్రభు యేసు ప్రకాశించును
ఆ వెలుగులో నేను నడచెదను
జీవ వృక్షమందుండు
జీవ మకుట మందుండు
ఆకలి లేదు దాహం లేదు
తిని త్రాగుట యందుడదు

`
  const englishLyrics = `Naakai Naa Yesu Kattenu
Sundaramu Bangaarillu
Kanneerunu Kalathalu Levu
Yugayugamulu Paramaanandam
Soorya Chandrulundavu
Raathrimbagalandundavu
Prabhu Yesu Prakaashinchunu
Aa Velugulo Nenu Nadachedanu
Jeeva Vrukshamandundu
Jeeva Makuta Mandundu
Aakali Ledu Daaham Ledu
Thini Thraaguta Yandudadu

`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Naakai Naa Yesu Kattenu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Naakai Naa Yesu Kattenu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
