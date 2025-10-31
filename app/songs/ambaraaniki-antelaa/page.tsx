import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Ambaraaniki Antelaa."
}

export default function SongPage() {
  const teluguTitle = "అంబరానికి అంటేలా"
  const englishTitle = "Ambaraaniki Antelaa."
  const teluguLyrics = `
లాల లాలలలా లాలలలా లా లా లా… లాల లాలలలాలా (2)
అంబరానికి అంటేలా మనమంతా సంబరాలు చేసేద్దాం (2)
సంగీత స్వరాలతో ఈ మాట అందరికి చక్కగ చాటి చెప్పుదాం (2)
||లాల||

దివి నుండి దీనుడిగా భువికి ఏతెంచినాడు
దీనులను రక్షించే దేవ తనయుడు (2)
దీనుల శ్రమలు వ్యాధి బాధలలో విడుదలిచ్చె
విజయ వీరుడై ఉద్భవించెనే (2)
పశుల పాకలో పరుండియుండెనే
||లాల||

ఆ నాడు ఒక తార జ్ఞానులకు తెలియజేసే
లోకానికి రక్షకుడు వెలిసెనని (2)
తార వెంబడి వెళ్లి వారు
కానుకలర్పించి ఆరాధించారు (2)
ఆత్మ పూర్ణులై తిరిగి వెళ్లిరి
||లాల||

ఆశ్చర్యకరుడు ఆలోచనకర్త
సమాధానమిచ్ఛే ఈ చిన్ని బాలుడే (2)
పొత్తి గుడ్డలలో చుట్టబడే పరమాత్ముడు
దూత గణములే జోల పాడగా (2)
సృష్టికి బహు సంబరమాయెగా
||లాల||



`
  const englishLyrics = `
Laala Laalalalaa Laalalalaa Laa Laa Laa… Laala Laalalalaalaa (2)
Ambaraaniki Antelaa Manamanthaa Sambaraalu Cheseddaam (2)
Sangeetha Swaraalatho Ee Maata Andariki Chakkaga Chaati Cheppudam (2)
||Laala||

Divi Nundi Deenudigaa Bhuviki Ethenchinaadu
Deenulanu Rakshinche Deva Thanayudu (2)
Deenula Shramalu Vyaadhi Baadhalalo Vidudalichche
Vijaya Veerudai Udbhavinchene (2)
Pashula Paakalo Parundiyundene
||Laala||

Aa Naadu Oka Thaara Gnaanulaku Theliyajese
Lokaaniki Rakshakudu Velisenani (2)
Thaara Vembadi Velli Vaaru
Kaanukalarpinchi Aaraadhinchaaru (2)
Aathma Poornulai Thirigi Velliri
||Laala||

Aascharyakarudu Aalochana Kartha
Samaadhanamichche Ee Chinni Baalude (2)
Potthi Guddalalo Chuttabade Paramaathmudu
Dootha Ganamule Jola Paadagaa (2)
Srushtiki Bahu Samabaramaayegaa
||Laala||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Ambaraaniki Antelaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Ambaraaniki Antelaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
