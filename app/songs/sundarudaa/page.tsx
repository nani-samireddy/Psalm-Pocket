import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Sundarudaa."
}

export default function SongPage() {
  const teluguTitle = "సుందరుడా"
  const englishTitle = "Sundarudaa."
  const teluguLyrics = `సుందరుడా అతి కాంక్షనీయుడా
నా ప్రియా రక్షకుడా
పరిశుద్ధుడా నా ప్రాణ నాథుడా
నాదు విమోచకుడా
నీ స్వరము మధురం
నీ ముఖము మనోహరము (2)
||సుందరుడా||

కనబడనిమ్ము వినబడనిమ్ము
నాదు స్నేహితుడా (2)
స్నేహితుడా నా స్నేహితుడా
నా ప్రియుడా నా ప్రాణ నాథుడా (2)

`
  const englishLyrics = `Sundarudaa Athi Kaankshaneeyudaa
Naa Priya Rakshakudaa
Parishuddhudaa Naa Praana Naathudaa
Naadhu Vimochakudaa
Nee Swaramu Madhuram
Nee Mukhamu Manoharamu (2)
||Sundarudaa||

Kanabadanimmu Vinabadanimmu
Naadhu Snehithudaa (2)
Snehithudaa Naa Snehithudaa
Naa Priyudaa Naa Praana Naathudaa (2)

`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Sundarudaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Sundarudaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
