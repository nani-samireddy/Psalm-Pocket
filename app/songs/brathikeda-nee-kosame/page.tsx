import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Brathikeda Nee Kosame."
}

export default function SongPage() {
  const teluguTitle = "బ్రతికెద నీ కోసమే"
  const englishTitle = "Brathikeda Nee Kosame."
  const teluguLyrics = `బ్రతికెద నీ కోసమే
నా ఊపిరి నీ ధ్యానమే
నా జీవితమే నీకంకితమై – (2)
నీదు సేవ జేతు పుణ్యమాని భావింతు
నేను చివర శ్వాస వరకు
||బ్రతికెద||

శ్రమయును బాధయు నాకు కలిగినా
వైరులు ఎల్లరు నన్ను చుట్టినా
నీదు న్యాయ శాసనమునే పాటింతు (2)
నాలోని బలము నన్ను విడిచినా
నా కన్ను దృష్టి తప్పిపోయినా (2)
నిన్ను చేరి నీదు శక్తి పొంద
నీదు ఆత్మ తోడ లోక రక్షకా
||బ్రతికెద||

వాక్యమే మ్రోగుట విశ్వాసము వెల్లడి చేయుట
ఇహమందున యోగ్యమైన కార్యముగా నే తలచి (2)
నీదు రుధిరంబు చేత నేను
కడగబడిన నీదు సొత్తు కాదా (2)
నిన్ను జూప లోకంబులోన
నీదు వెలుగు దీపముగా నాథా
||బ్రతికెద||


`
  const englishLyrics = `Brathikeda Nee Kosame
Naa Oopiri Nee Dhyaaname
Naa Jeevithame Neekankithamai – (2)
Needu Seva Jethu Punyamani Bhaavinthu
Nenu Chivara Shwaasa Varaku
||Brathikeda||

Shramayunu Baadhayu Naaku Kaliginaa
Vairulu Ellaru Nannu Chuttinaa
Needu Nyaaya Shaasanamune Paatinthu (2)
Naaloni Balamu Nannu Vidichinaa
Naa Kannu Drushti Thappipoyinaa (2)
Ninnu Cheri Needu Shakthi Ponda
Needu Aathma Thoda Loka Rakshakaa
||Brathikeda||

Vaakyame Mroguta Vishwaasamu Velladi Cheyuta
Ihamanduna Yogyamaina Kaaryamugaa Ne Thalachi (2)
Needu Rudhirambu Chetha Nenu
Kadagabadina Needu Sotthu Kaadaa (2)
Ninnu Joopa Lokambulona
Needu Velugu Deepamugaa Naathaa
||Brathikeda||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Brathikeda Nee Kosame."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Brathikeda Nee Kosame."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
