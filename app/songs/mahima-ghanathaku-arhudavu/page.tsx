import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Mahima Ghanathaku Arhudavu."
}

export default function SongPage() {
  const teluguTitle = "మహిమ ఘనతకు అర్హుడవు"
  const englishTitle = "Mahima Ghanathaku Arhudavu."
  const teluguLyrics = `మహిమ ఘనతకు అర్హుడవు
నీవే నా దైవము
సృష్టికర్త ముక్తి దాత (2)
మా స్తుతులకు పాత్రుడా
ఆరాధనా నీకే ఆరాధనా నీకే
ఆరాధనా స్తుతి ఆరాధనా ఆరాధనా నీకే (2)
ఆరాధనా నీకే ఆరాధనా నీకే
మన్నాను కురిపించినావు
బండనుండి నీల్లిచ్చినావు (2)
యెహోవా ఈరే చూచుకొనును
సర్వము సమకూర్చును
||ఆరాధనా||

వ్యాధులను తొలగించినావు
మృతులను మరి లేపినావు (2)
యెహోవా రాఫా స్వస్థపరచును
నను స్వస్థపరచును
||ఆరాధనా||



`
  const englishLyrics = `Mahima Ghanathaku Arhudavu
Neeve Naa Daivamu
Srushtikartha Mukthi Daatha (2)
Maa Sthuthulaku Paathrudaa
Aaraadhanaa Neeke Aaraadhanaa Neeke
Aaraadhanaa Sthuthi Aaraadhanaa Aaraadhanaa Neeke (2)
Aaraadhanaa Neeke Aaraadhanaa Neeke
Mannaanu Kuripinchinaavu
Bandanundi Neellichchinaavu (2)
Yehovaa Eerae Choochukonunu (2)
Sarvamu Samakoorchunu
||Aaraadhanaa||

Vyaadhulanu Tholaginchinaavu
Mruthulanu Mari Lepinaavu (2)
Yehovaa Raaphaa Swasthaparachunu (2)
Nanu Swasthaparachunu
||Aaraadhanaa||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Mahima Ghanathaku Arhudavu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Mahima Ghanathaku Arhudavu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
