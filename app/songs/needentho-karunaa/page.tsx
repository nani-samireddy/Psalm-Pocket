import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Needentho Karunaa."
}

export default function SongPage() {
  const teluguTitle = "నీదెంతో కరుణా"
  const englishTitle = "Needentho Karunaa."
  const teluguLyrics = `
నీదెంతో కరుణా కరుణామయా
నీదెంతో జాలి నజరేయా (2)
మా పాపమంతా గాయాలుగా
దాల్చావు నీ మీన పూమాలగా (2)
మా కర్మమంతా ఆ సిలువగా
మోసేవు తండ్రి నీ మోపున
||నీదెంతో||

ప్రభువా మా పాప ప్రక్షాళనముకై
వెలపోసినావు నీ రుధిరమే (2)
దేవా మా ఆత్మ పరిశుద్ధికై
బలి పెట్టినావు నీ ప్రాణమే
||నీదెంతో||



`
  const englishLyrics = `
Needentho Karunaa Karunaamayaa
Needentho Jaali Najareyaa (2)
Maa Paapamanthaa Gaayaalugaa
Daalchaavu Nee Meena Poomaalagaa (2)
Maa Karmamanthaa Aa Siluvagaa
Mosevu Thandri Nee Mopuna
||Needentho||

Prabhuvaa Maa Paapa Prakshaalanamukai
Velaposinaavu Nee Rudhirame (2)
Devaa Maa Aathma Parishuddhikai
Bali Pettinaavu Nee Praaname
||Needentho||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Needentho Karunaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Needentho Karunaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
