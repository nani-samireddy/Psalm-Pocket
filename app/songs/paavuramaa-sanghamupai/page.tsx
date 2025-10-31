import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Paavuramaa Sanghamupai."
}

export default function SongPage() {
  const teluguTitle = "పావురమా సంఘముపై"
  const englishTitle = "Paavuramaa Sanghamupai."
  const teluguLyrics = `పావురమా సంఘముపై వ్రాలుమిదే జ్వాలలుగా (2)
హల్లెలూయా – హల్లేలూయా (2)
తొలకరి వానలు కురిసే ఫలభరితంబై వెలిసే (2)
కడవరి చినుకులు పడగా పొలములో (2)
ఫలియించెను దీవెనలే
||పావురమా||

అభిషేకాలంకృతమై అపవాదిని కూల్చెనులే (2)
సభకే జయమౌ ఉబికే జీవం (2)
ప్రబలెను ప్రభు హృదయములో
||పావురమా||

బలహీనతలో బలమా బహుమానములో మహిమా (2)
వెలిగే వరమా ఓ పావురమా (2)
దిగిరా దిగిరా త్వరగా
||పావురమా||


`
  const englishLyrics = `Paavuramaa Sanghamupai Vraalumide Jwaalalugaa (2)
Hallelooyaa – Hallelooyaa (2)
Tholakari Vaanalu Kurise – Phalabharithambai Velise (2)
Kadavari Chinukulu Padagaa Polamulo (2)
Phaliyinchenu Deevenale
||Paavuramaa||

Abhishekaalankruthamai – Apavaadini Koolchenule (2)
Sabhake Jayamou Ubike Jeevam (2)
Prabalenu Prabhu Hrudayamulo
||Paavuramaa||

Balaheenathalo Balamaa – Bahumaanamulo Mahimaa (2)
Velige Varamaa O Paavuramaa (2)
Digiraa Digiraa Thvaragaa
||Paavuramaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Paavuramaa Sanghamupai."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Paavuramaa Sanghamupai."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
