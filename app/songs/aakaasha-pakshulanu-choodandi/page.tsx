import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Aakaasha Pakshulanu Choodandi."
}

export default function SongPage() {
  const teluguTitle = "ఆకాశ పక్షులను చూడండి"
  const englishTitle = "Aakaasha Pakshulanu Choodandi."
  const teluguLyrics = `ఆకాశ పక్షులను చూడండి
అవి విత్తవు అవి కోయవు
గరిసెలలో దాచుకోవూ
కొట్లలో కూర్చుకోవు
||ఆకాశ||

అనుదినము కావలసిన ఆహారము
అందజేయును వాటికి ఆ దేవుడు
కలసికట్టుగా అవి ఎగిరి పోతాయి
కడుపు నింపుకొనిపోయి మరల తిరిగి వస్తాయి
||ఆకాశ||

స్వార్ధము వంచన వాటికుండదు
సాటివాని దోచుకొనే మనసు ఉండదు
రేపటిని గూర్చిన చింత ఉండదు
పూట ఎలా గడపాలని బాధ ఉండదు
||ఆకాశ||

పక్షులను పోషించే ఆ దేవుడు
మనుష్యులను పోషించుట మానివేయునా
సృష్టిలోన మనిషి బ్రతుకు శ్రేష్టము కదా
ప్రభువు తోడు ఉండగా మనకు ఎందుకు బాధ
||ఆకాశ||


`
  const englishLyrics = `Aakaasha Pakshulanu Choodandi
Avi Vitthavu Avi Koyavu
Gariselalo Daachukovu..
Kotlalo Koorchukovu
||Aakaasha||

Anudinamu Kaavalasina Aahaaramu
Andajeyunu Vaatiki Aa Devudu
Kalasikattugaa Avi Egiri Pothaayi
Kadupu Nimpukonipoyi Marala Thirigi Vasthaayi
||Aakaasha||

Swaardhamu Vanchana Vaatikundadu
Saativaani Dochukone Manasu Undadu
Repatini Goorchina Chintha Undadu
Poota Elaa Gadapaalani Baadha Undadu
||Aakaasha||

Pakshulanu Poshinche Aa Devudu
Manushyulanu Poshinchuta Maaniveyunaa
Srushtilona Manishi Brathuku Shreshtamu Kadaa
Prabhuvu Thodu Undagaa Manaku Enduku Baadha
||Aakaasha||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Aakaasha Pakshulanu Choodandi."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Aakaasha Pakshulanu Choodandi."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
