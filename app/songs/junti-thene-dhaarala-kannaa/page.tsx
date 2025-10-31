import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Junti Thene Dhaarala Kannaa."
}

export default function SongPage() {
  const teluguTitle = "జుంటి తేనె ధారల కన్నా"
  const englishTitle = "Junti Thene Dhaarala Kannaa."
  const teluguLyrics = `జుంటి తేనె ధారల కన్నా
యేసు నామమే మధురం
యేసయ్య సన్నిధినే మరువజాలను (2)
జీవితకాలమంతా ఆనందించెదా
యేసయ్యనే ఆరాధించెదా (2)
||జుంటి తేనె||

యేసయ్య నామమే బహు పూజనీయము
నాపై దృష్టి నిలిపి సంత్రుష్టిగా నను ఉంచి (2)
నన్నెంతగానో దీవించి
జీవజలపు ఊటలతో ఉజ్జీవింపజేసెనే (2)
||జుంటి తేనె||

యేసయ్య నామమే బలమైన దుర్గము
నా తోడై నిలిచి క్షేమముగా నను దాచి (2)
నన్నెంతగానో కరుణించి
పవిత్ర లేఖనాలతో ఉత్తేజింపజేసెనే (2)
||జుంటి తేనె||

యేసయ్య నామమే పరిమళ తైలము
నాలో నివసించే సువాసనగా నను మార్చి (2)
నన్నెంతగానో ప్రేమించి
విజయోత్సవాలతో ఊరేగింపజేసెనే (2)
||జుంటి తేనె||


`
  const englishLyrics = `Junti Thene Dhaarala Kannaa
Yesu Naamame Madhuram
Yesayya Sannidhine Maruvajaalanu (2)
Jeevithakaalamanthaa Aanandinchedaa
Yesayyane Aaraadhinchedaa (2)
||Junti Thene||

Yesayya Naamame Bahu Poojaneeyamu
Naapai Drushti Nilipi Santhrushtiga Nanu Unchi (2)
Nannenthagaano Deevinchi
Jeevajalapu Ootalatho Ujjeevimpajesene (2)
||Junti Thene||

Yesayya Naamame Balamaina Durgamu
Naa Thodai Nilichi Kshemamugaa Nanu Daachi (2)
Nannenthagaano Karuninchi
Pavithra Lekhanaalatho Uththejimpajesene (2)
||Junti Thene||

Yesayya Naamame Parimala Thailamu
Naalo Nivasinche Suvaasanagaa Nanu Maarchi (2)
Nannenthagaano Preminchi
Vijayothsavaalatho Ooregimpajesene (2)
||Junti Thene||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Junti Thene Dhaarala Kannaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Junti Thene Dhaarala Kannaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
