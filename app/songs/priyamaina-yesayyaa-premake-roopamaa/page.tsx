import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Priyamaina Yesayyaa Premake Roopamaa."
}

export default function SongPage() {
  const teluguTitle = "ప్రియమైన యేసయ్యా ప్రేమకే రూపమా"
  const englishTitle = "Priyamaina Yesayyaa Premake Roopamaa."
  const teluguLyrics = `ప్రియమైన యేసయ్యా ప్రేమకే రూపమా
ప్రియమార నిన్ను చూడనీ
ప్రియమైన యేసయ్యా ప్రేమకే రూపమా
ప్రియమైన నీతో ఉండనీ
నా ప్రియుడా యేసయ్యా ఆశతో ఉన్నానయ్యా (2)
ఆనందము సంతోషము నీవేనయ్యా
ఆశ్చర్యము నీ ప్రేమయే నా యెడ (2)
||ప్రియమైన||

జుంటి తేనె ధారల కన్నా మధురమైన నీ ప్రేమ
అతి సుందరమైన నీ రూపును మరువలేను దేవా (2)
||నా ప్రియుడా||

ఎంతగానో వేచియుంటిని ఎవరు చూపని ప్రేమకై
ఎదుట నీవే హృదిలో నీవే నా మనసులోన నీవే (2)
||నా ప్రియుడా||

ఏదో తెలియని వేదన ఎదలో నిండెను నా ప్రియా
పదములు చాలని ప్రేమకై పరితపించె హృదయం (2)
||నా ప్రియుడా||


`
  const englishLyrics = `Priyamaina Yesayyaa Premake Roopamaa
Priyamaara Ninnu Choodanee
Priyamaina Yesayyaa Premake Roopamaa
Priyamaina Neetho Undanee
Naa Priyudaa Yesayyaa Aashatho Unnaanayyaa (2)
Aanandamu Santhoshamu Neevenayyaa
Aascharyamu Nee Premaye Naa Yeda (2)
||Priyamaina||

Junti Thene Dhaarala Kannaa Madhuramaina Nee Prema
Athi Sundaramaina Nee Roopunu Maruvalenu Devaa (2)
||Naa Priyudaa||

Enthagaano Vechiyuntini Evaru Choopani Premakai
Eduta Neeve Hrudilo Neeve Naa Manasulona Neeve (2)
||Naa Priyudaa||

Edo Theliyani Vedana Edalo Nindenu Naa Priya
Padamulu Chaalani Premakai Parithapinche Hrudayam (2)
||Naa Priyudaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Priyamaina Yesayyaa Premake Roopamaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Priyamaina Yesayyaa Premake Roopamaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
