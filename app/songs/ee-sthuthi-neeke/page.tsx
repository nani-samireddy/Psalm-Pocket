import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Ee Sthuthi Neeke."
}

export default function SongPage() {
  const teluguTitle = "ఈ స్తుతి నీకే"
  const englishTitle = "Ee Sthuthi Neeke."
  const teluguLyrics = `ఈ స్తుతి నీకే మా యేసు దేవా
(మా) మనసారా నిన్నే సేవింతుము – (2)
పరలోక దూతాలి స్తోత్రాలతోనే\`
మా స్తోత్ర గానాలు గైకొనుమా (2)
||ఈ స్తుతి||

జగతికి పునాది నీవని
మాలోన ఊపిరి నీదేనని (2)
మా పోషకుడవు నీవేనని
మా కాపరివి నీవేనని (2)
మా హృదయాలలో ఉండాలని
నీ సాక్షిగా మేము బ్రతకాలని
||ఈ స్తుతి||

మనసారా నీ దరి చేరగా
మాకెంతో సంతోషమాయెగా (2)
హల్లెలూయా స్తుతి మధుర గీతాలతో
మా హృది ప్రవహించే సెలయేరులా (2)
నీ మధుర ప్రేమను చాటాలని
నీ జీవ బాటలో నడవాలని
||ఈ స్తుతి||


`
  const englishLyrics = `Ee Sthuthi Neeke Maa Yesu Devaa
(Maa) Manasaaraa Ninne Sevinthumu – (2)
Paraloka Doothaali Sthothraalathone
Maa Sthothra Gaanaalu Gaikonumaa (2)
||Ee Sthuthi||

Jagathiki Punaadi Neevani
Maalona Oopiri Needenani (2)
Maa Poshakudavu Neevenani
Maa Kaaparivi Neevenani (2)
Maa Hrudayaalalo Undaalani
Nee Saakshigaa Memu Brathakaalani
||Ee Sthuthi||

Manasaaraa Nee Dari Cheragaa
Maakentho Santhoshamaayegaa (2)
Hallelooya Sthuthi Madhura Geethaalatho
Maa Hrudi Pravahinche Selayerulaa (2)
Nee Madhura Premanu Chaataalani
Nee Jeeva Baatalo Nadavaalani
||Ee Sthuthi||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Ee Sthuthi Neeke."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Ee Sthuthi Neeke."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
