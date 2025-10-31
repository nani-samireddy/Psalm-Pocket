import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Viluvainadhi Samayamu."
}

export default function SongPage() {
  const teluguTitle = "విలువైనది సమయము"
  const englishTitle = "Viluvainadhi Samayamu."
  const teluguLyrics = `విలువైనది సమయము ఓ నేస్తమా
ఘనమైనది జీవితం ఓ ప్రియతమా (2)
సమయము పోనివ్వక సద్భక్తితో
సంపూర్ణతకై సాగెదము (2)
||విలువైనది||

క్రీస్తుతో మనము లెపబడిన వారమై
పైనున్నవాటినే వెదకిన యెడల (2)
గొర్రెపిల్లతొ కలిసి
సీయోను శిఖరముపై నిలిచెదము (2)
||విలువైనది||

శోధన మనము సహించిన వారమై
క్రీస్తుతొ మనము శ్రమించిన యెడల (2)
సర్వాధికారియైన
ప్రభువుతో కలిసి ఏలెదము (2)
||విలువైనది||

క్రీస్తుతో మనము సింహాసనముపై
పాలించుటకై జయమొందుటకు (2)
సమర్పణ కలిగి
పరిశుద్దతలో నిలిచెదము (2)
||విలువైనది||


`
  const englishLyrics = `Viluvainadhi Samayamu O Nesthamaa
Ghanamainadhi Jeevitham O Priyathamaa (2)
Samayamu Ponivvaka Sadhbhakthitho
Sampoornathakai Saagedhamu (2)
||Viluvainadhi||

Kreesthutho Manamu Lepabadinavaaramai
Painunna Vaatine Vedakina Yedala (2)
Gorrepillatho Kalisi
Seeyonu Shikharamupai Nilichedhamu (2)
||Viluvainadhi||

Shodhana Manamu Sahinchina Vaaramai
Kreesthutho Manamu Shraminchina Yedala (2)
Sarvaadhikaariyaina
Prabhuvutho Kalisi Aeledhamu (2)
||Viluvainadhi||

Kreesthutho Manamu Simhaasanamupai
Paalinchutakai Jayamondhutaku (2)
Samarpana Kaligi
Parishuddhathalo Nilichedhamu (2)
||Viluvainadhi||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Viluvainadhi Samayamu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Viluvainadhi Samayamu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
