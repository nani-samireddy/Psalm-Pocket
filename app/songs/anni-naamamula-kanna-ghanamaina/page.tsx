import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Anni Naamamula Kanna Ghanamaina."
}

export default function SongPage() {
  const teluguTitle = "అన్ని నామముల కన్న ఘనమైన"
  const englishTitle = "Anni Naamamula Kanna Ghanamaina."
  const teluguLyrics = `అన్ని నామముల కన్న ఘనమైన నామము నీది యేసు నాథా
అందరిని ప్రేమించు ఆదరణ కర్తవయ్యా ప్రాణ నాథా
యెహోవ ఈరే అని పిలువబడినవాడ (2)
నీకే స్తోత్రములు నీకే స్తోత్రములు (2)
||అన్ని నామముల||

దేవతలకన్నా దయగలవాడవు
క్షమించు మనసున్న మహారాజువు (2)
ప్రేమామయుడవు ప్రభువగు దేవుడవు
ప్రాణము పెట్టిన ప్రభు యేసువు
||అన్ని నామముల||

గాలి తుఫానులను ఆపినవాడవు
నీటిపై నడచిన నిజ దేవుడవు (2)
జానతో ఆకాశాన్ని కొలిచినవాడవు
శాంతి సమాధానం నొసగే దేవుడవు
||అన్ని నామముల||


`
  const englishLyrics = `Anni Naamamula kanna Ghanamaina Naamamu Needi Yesu Naathaa
Andarini Preminchu Aadarana Karthavayyaa Praana Naathaa
Yehova Eere Ani Piluvabadinavaada (2)
Neeke Sthothramulu Neeke Sthothramulu (2)
||Anni Naamamula||

Devathalakannaa Dayagalavaadavu
Kshaminchu Manasunna Maharaajuvu (2)
Premaamayudavu Prabhuvagu Devudavu
Praanamu Pettina Prabhu Yesuvu
||Anni Naamamula||

Gaali Thuphaanulanu Aapinavaadavu
Neetipai Nadachina Nija Devudavu (2)
Jaanatho Aakaashaanni Kolichinavaadavu
Shaanthi Samaadhanam Nosage Devudavu
||Anni Naamamula||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Anni Naamamula Kanna Ghanamaina."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Anni Naamamula Kanna Ghanamaina."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
