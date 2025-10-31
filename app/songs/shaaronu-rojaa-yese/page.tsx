import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Shaaronu Rojaa Yese."
}

export default function SongPage() {
  const teluguTitle = "షారోను రోజా యేసే"
  const englishTitle = "Shaaronu Rojaa Yese."
  const teluguLyrics = `షారోను రోజా యేసే – పరిపూర్ణ సుందరుడు (2)
ప్రేమ మూర్తియని – ఆదరించు వాడని
ప్రాణప్రియుని కనుగొంటిని (2)
అడవులైనా లోయలైనా
ప్రభు వెంట నేను వెళ్ళెదను (2)
||షారోను||

యేసుని ఎరుగని వారెందరో
వాంఛతో వెళ్ళుటకు ఎవరువున్నారు (2)
దప్పికతో ఉన్న ప్రభువునకే (2)
సిలువను మోసే వారెవ్వరు (2)
||అడవులైనా||

సీయోను వాసి జడియకుము
పిలిచిన వాడు నమ్మదగినవాడు (2)
చేసిన సేవను మరువకా (2)
ఆదరించి బహుమతులెన్నో ఇచ్చును (2)
||అడవులైనా||


`
  const englishLyrics = `Shaaronu Rojaa Yese – Paripoorna Sundarudu (2)
Prema Moorthiyani – Aadarinchu Vaadani
Praana Priyuni Kanugontini (2)
Adavulainaa Loyalainaa
Prabhu Venta Nenu Velledanu (2)
||Shaaronu||

Yesuni Erugani Vaarendaro
Vaanchatho Vellutaku Evarunnaaru (2)
Dappikatho Unna Prabhuvunake (2)
Siluvanu Mose Vaarevvaru (2)
||Adavulainaa||

Seeyonu Vaasi Jadiyakumu
Pilichina Vaadu Nammadagina Vaadu (2)
Chesina Sevanu Maruvaka (2)
Aadarinchi Bahumathulenno Ichchunu (2)
||Adavulainaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Shaaronu Rojaa Yese."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Shaaronu Rojaa Yese."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
