import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Parama Jeevamu Naaku Nivva."
}

export default function SongPage() {
  const teluguTitle = "పరమ జీవము"
  const englishTitle = "Parama Jeevamu Naaku Nivva."
  const teluguLyrics = `పరమ జీవము నాకు నివ్వ
తిరిగి లేచెను నాతో నుండ
నిరంతరము నన్ను నడిపించును
మరల వచ్చి యేసు కొని పోవును
యేసు చాలును – యేసు చాలును
యే సమయమైన యే స్థితికైన
నా జీవితములో యేసు చాలును
సాతాను శోధనలధికమైన
సొమ్మసిల్లక సాగి వెళ్ళెదను
లోకము శరీరము లాగినను
లోబడక నేను వెళ్ళెదను
||యేసు||

పచ్చిక బయలులో పరుండజేయున్
శాంతి జలము చెంత నడిపించును
అనిశము ప్రాణము తృప్తిపరచున్
మరణ లోయలో నన్ను కాపాడును
||యేసు||

నరులెల్లరు నన్ను విడిచినను
శరీరము కుళ్ళి కృశించినను
హరించినన్ నా ఐశ్వర్యము
విరోధివలె నన్ను విడచినను
||యేసు||



`
  const englishLyrics = `Parama Jeevamu Naaku Nivva
Thirigi Lechenu Naatho Nunda
Nirantharamu Nannu Nadipinchunu
Marala Vachchi Yesu Konipovunu
Yesu Chaalunu – Yesu Chaalunu
Ae Samayamaina Ae Sthithikaina
Naa Jeevithamulo Yesu Chaalunu
Saathaanu Shodhanaladhikamaina
Sommasillaka Saagi Velledanu
Lokamu Shareeramu Laaginanu
Lobadaka Nenu Velledanu
||Yesu||

Pachchika Bayalulo Parundajeyun
Shaanthi Jalamu Chentha Nadipinchunu
Anishamu Praanamu Thrupthi Parachun
Marana Loyalo Nannu Kaapaadunu
||Yesu||

Narulellaru Nannu Vidichinanu
Shareeramu Kulli Krushinchinanu
Harinchinan Naa Aishwaryamu
Virodhivale Nannu Vidachinanu
||Yesu||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Parama Jeevamu Naaku Nivva."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Parama Jeevamu Naaku Nivva."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
