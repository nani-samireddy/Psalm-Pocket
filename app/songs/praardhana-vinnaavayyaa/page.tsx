import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Praardhana Vinnaavayyaa."
}

export default function SongPage() {
  const teluguTitle = "ప్రార్ధన విన్నావయ్యా"
  const englishTitle = "Praardhana Vinnaavayyaa."
  const teluguLyrics = `
ప్రార్ధన విన్నావయ్యా – విజయం నిచ్చావయ్యా (2)
తొట్రిల్ల నియ్యలేదు – తోడుండి నడిపించావు (2)
పొగడెద పాటపాడి – పెనుతుఫానాగిపోయె
పరవశించి పాడెదా (2)
తండ్రి దేవా మంచివాడా – నిరంతరం గొప్పవాడా (2)
నిరంతరం గొప్పవాడా (2)
కన్నీరు చూసావయ్యా – కరం పట్టి నడిపావయ్యా (2)
విన్నపం విన్నావయ్యా – విడుదల నిచ్చావయ్యా (2)
||పొగడెద||

ఎబినేజర్ నీవేనయ్యా – సహాయం చేసావయ్యా (2)
ఎల్రోయి నీవేనయ్యా – నన్నిల చూసావయ్యా (2)
||పొగడెద||

నిన్నే నమ్ముకొనెదన్ – నీపై ఆనుకొనెదన్ (2)
శాంతి నొసగువాడా – నీ సన్నిధి చాలునయ్యా (2)
||పొగడెద||



`
  const englishLyrics = `
Praardhana Vinnaavayyaa – Vijayam Nichchaavayyaa (2)
Thotrilla Niyyaledu – Thodundi Nadipinchaavu (2)
Pogadeda Paata Paadi – Penu Thuphaanaagipoye
Paravashinchi Paadedaa (2)
Thandri Devaa Manchivaadaa – Nirantharam Goppavaadaa (2)
Nirantharam Goppavaadaa (2)
Kanneeru Choosaavayyaa – Karam Patti Nadipaavayyaa (2)
Vinnapam Vinnaavayyaa – Vidudala Nichchaavayyaa (2)
||Pogadeda||

Ebinejar Neevenayyaa – Sahaayam Chesaavayyaa (2)
Elroyi Neevenayyaa – Nannila Choosaavayyaa (2)
||Pogadeda||

Ninne Nammukonedan – Neepai Aanukonedan (2)
Shaanthi Nosaguvaadaa – Nee Sannidhi Chaalunayyaa (2)
||Pogadeda||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Praardhana Vinnaavayyaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Praardhana Vinnaavayyaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
