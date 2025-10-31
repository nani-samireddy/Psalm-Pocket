import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Shaashwathamaa Ee Deham."
}

export default function SongPage() {
  const teluguTitle = "శాశ్వతమా ఈ దేహం"
  const englishTitle = "Shaashwathamaa Ee Deham."
  const teluguLyrics = `శాశ్వతమా ఈ దేహం
త్వరపడకే ఓ మనసా…
శాశ్వతమా ఈ దేహం
త్వరపడకే ఓ మనసా (2)
క్షణికమైన ఈ మనుగడలో
పరుగులేలనో అనుక్షణము
నీటిపైన చిరు బుడగ వోలె – (2)
దేహము ఏ వేళా చితికిపోవునో
||శాశ్వతమా||

ఈ లోకములో భోగములెన్నో
అనుభవించగా తనవి తీరేనా
నీ తనువే రాలిపోయినా – (2)
నీ గతి ఏమో నీకు తెలియునా
||శాశ్వతమా||

దేహ వాంఛలను దూరము చేసి
ఆ ప్రభు యేసుని శరణము కోరి
నీతి మార్గమున నడుచుకొందువో – (2)
చిరజీవముతో తరియించేవు
||శాశ్వతమా||


`
  const englishLyrics = `Shaashwathamaa Ee Deham
Thvarapadake O Manasaaa…
Shaashwathamaa Ee Deham
Thvarapadake O Manasaaa (2)
Kshanikamaina Ee Manugadalo
Parugulelano Anukshanamu
Neetipaina Chiru Budaga Vole – (2)
Dehamu Ae Vela Chithikipovuno
||Shaashwathamaa||

Ee Lokamulo Bhogamulenno
Anubhavinchagaa Thanivi Theerenaa
Nee Thanuve Raalipoyinaa – (2)
Nee Gathi Emo Neeku Theliyunaa
||Shaashwathamaa||

Deha Vaanchalanu Dooramu Chesi
Aa Prabhu Yesuni Sharanamu Kori
Neethi Maargamuna Naduchukonduvo – (2)
Chirajeevamutho Thariyinchevu
||Shaashwathamaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Shaashwathamaa Ee Deham."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Shaashwathamaa Ee Deham."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
