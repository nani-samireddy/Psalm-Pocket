import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Siluvanu Gelichina."
}

export default function SongPage() {
  const teluguTitle = "సిలువను గెలిచిన"
  const englishTitle = "Siluvanu Gelichina."
  const teluguLyrics = `సిలువను గెలిచిన సజీవుని త్యాగము
విలువను తెలిపెను పరిశుద్ధుని రక్తము (2)
ముందే తెలియును – తన బలియాగము
తెలిసే చేసెను స్వ బలిదానము
తండ్రేర్పరచిన ఆజ్ఞానుసారము
తననే వంచెను తనువే అర్పించెను
దేవా నీ త్యాగము మము రక్షించెను
పాపము నుండి విడిపించెను
దేవా నీ త్యాగము మమ్ము బ్రతికించెను
ఇల సజీవులుగా మేము నిలిపెను
||సిలువను||


`
  const englishLyrics = `Siluvanu Gelichina Sajeevuni Thyaagamu
Viluvanu Thelipenu Parishuddhuni Rakthamu (2)
Munde Theliyunu – Thana Baliyaagamu
Thelise Chesenu Swa Balidaanamu
Thandrerparachina Aagnanusaaramu
Thanane Vanchenu Thanuve Arpinchenu
Devaa Nee Thyaagamu Mamu Rakshinchenu
Paapamu Nundi Vidipinchenu
Devaa Nee Thyaagamu Mammu Brathikinchenu
Ila Sajeevulugaa Mamu Nilipenu
||Siluvanu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Siluvanu Gelichina."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Siluvanu Gelichina."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
