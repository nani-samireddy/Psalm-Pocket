import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Nenerugudunu Oka Snehithuni."
}

export default function SongPage() {
  const teluguTitle = "నేనెరుగుదును ఒక స్నేహితుని"
  const englishTitle = "Nenerugudunu Oka Snehithuni."
  const teluguLyrics = `
నేనెరుగుదును ఒక స్నేహితుని
అతడెంతో పరిశుద్ధుడు
ఆ పరిశుద్ధుడే నా జీవన రక్షణ
కారణ భూతుడు (2)
అతడే యేసుడు… అతడే యేసుడు (2)
||నేనెరుగుదును||

చీకటి దారులలో – చితికిన బ్రతుకులకు (2)
వెలుగు కలుగజేసే – జీవ జ్యోతి యేసే (2)
||నేనెరుగుదును||

చెరిగిన మనసులతో – చెదరిన మనుజులకు (2)
శాంతి కలుగజేసే – శక్తిమంతుడేసే (2)
||నేనెరుగుదును||



`
  const englishLyrics = `
Nenerugudunu Oka Snehithuni
Athadentho Parishuddhudu
Aa Parishuddhude Naa Jeevana Rakshana
Kaarana Bhoothudu (2)
Athade Yesudu… Athade Yesudu (2)
||Nenerugudunu||

Cheekati Daarulalo – Chithikina Brathukulaku (2)
Velugu Kalugajese – Jeeva Jyothi Yese (2)
||Nenerugudunu||

Cherigina Manasulatho – Chedarina Manujulaku (2)
Shaanthi Kalugajese – Shakthimanthudese (2)
||Nenerugudunu||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Nenerugudunu Oka Snehithuni."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Nenerugudunu Oka Snehithuni."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
