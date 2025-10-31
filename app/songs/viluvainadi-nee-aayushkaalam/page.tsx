import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Viluvainadi Nee Aayushkaalam."
}

export default function SongPage() {
  const teluguTitle = "విలువైనది నీ ఆయుష్కాలం"
  const englishTitle = "Viluvainadi Nee Aayushkaalam."
  const teluguLyrics = `విలువైనది నీ ఆయుష్కాలం
తిరిగిరానిది దేవుడు నీకిచ్చిన కాలం (2)
దేవునితో ఉండుటకు బహు దీర్ఘ కాలం
దేవునికై అర్పించవా ఈ స్వల్ప కాలం (2)
||విలువైనది||

బంగారు సంపదలను దొంగలెత్తుకెళ్లినా
దొరుకునేమో ఒకనాడు నిరీక్షణతో వెదకినా
నీ కడుపున పుట్టిన కుమారుడు తప్పిపోయిన
నీ కొరకు వస్తాడేమో వెదకుచు ఒక రోజున
పరలోకపు దేవుడు నీకిచ్చిన కాలము (2)
క్షణమైనా వచ్చుఁనా పోయిన నీ కాలము (2)
||విలువైనది||

మనిషి సగటు జీవితం డెబ్బది సంవత్సరములు
అధిక బలము ఉన్న యెడల ఎనుబది సంవత్సరములు
ఆయాసము దుఃఖమే నీ కడవరి కాలము
ఆదరించువారు లేని కన్నీటి క్షణములు
దేవునికి క్రీస్తులా అర్పిస్తే ఈ కాలము (2)
దేవునితో క్రీస్తు వలె ఉండెదవు కలకాలము (2)
||విలువైనది||


`
  const englishLyrics = `Viluvainadi Nee Aayushkaalam
Thirigiraanidi Devudu Neekichchina Kaalam (2)
Devunitho Undutaku Bahu Deergha Kaalam
Devunikai Arpinchavaa Ee Swalpa Kaalam (2)
||Viluvainadi||

Bangaaru Sampadalanu Dongaletthukellinaa
Dorukunemo Okanaadu Nireekshanatho Vedakinaa
Nee Kadupuna Puttina Kumaarudu Thappipoyinaa
Nee Koraku Vasthaademo Vedakuchu Oka Rojuna
Paralokapu Devudu Neekichchina Kaalamu (2)
Kshanamainaa Vachchunaa Poyina Nee Kaalamu (2)
||Viluvainadi||

Manishi Sagatu Jeevitham Debbadi Samvathsaramulu
Adhika Balamu Unna Yedala Enubadi Samvathsaramulu
Aayaasamu Dukhame Nee Kadavari Kaalamu
Aadarinchuvaaru Leni Kanneeti Kshanamulu
Devuniki Kreesthulaa Arpisthe Ee Kaalamu (2)
Devunitho Kreesthu Vale Undedavu Kalakaalamu (2)
||Viluvainadi||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Viluvainadi Nee Aayushkaalam."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Viluvainadi Nee Aayushkaalam."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
