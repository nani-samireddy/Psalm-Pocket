import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Sweekarinchumayaa Naathaa."
}

export default function SongPage() {
  const teluguTitle = "స్వీకరించుమయా నాథా"
  const englishTitle = "Sweekarinchumayaa Naathaa."
  const teluguLyrics = `స్వీకరించుమయా నాథా స్వీకరించుమయా
ఈ దీన జనుల కానుకలను స్వీకరించుమయా
స్వంతమేది నాది లేదు నిజాము నా దేవా
నీ దానమైన జీవితమునే నీకు అర్పింతు
||స్వీకరించుమయా||

నా కృతజ్ఞత దివ్య బలిగా హృదయమర్పింతు
నీవు చేసిన మేలంతా మదిని తలచుకొని (2)
జీవదాయక ఈ బలిలో పాలి భాగ్యము నీవొసగి
ప్రేమ యినెడి భాగ్యమును పంచిపెట్టుమయా
||స్వీకరించుమయా||

సుతుని ద్వారా పితకు నేనిల బలిని అర్పింతు
ఆత్మ దేహములత్యంత అయోగ్యమైనవి (2)
అమరమైన నీ ప్రేమతో నన్ను నింపుమయా
పుణ్య జీవిత భాగ్యమును పంచిపెట్టుమయా
||స్వీకరించుమయా||


`
  const englishLyrics = `Sweekarinchumayaa Naathaa Sweekarinchumayaa
Ee Deena Janula Kaanukalanu Sweekarinchumayaa
Swanthamedi Naadi Ledu Nijamu Naa Deva
Nee Daanamaina Jeevithamune Neeku Arpinthu
||Sweekarinchumayaa||

Naa Kruthagnatha Divya Baligaa Hrudayamarpinthu
Neevu Chesina Melanthaa Madini Thalachukoni (2)
Jeevadaayaka Ee Balilo Paali Bhaagyamu Neevosagi
Prema Yinedi Bhaagyamunu Panchipettumayaa
||Sweekarinchumayaa||

Suthuni Dwaaraa Pithaku Nenila Balini Arpinthu
Aathma Dehamulathyantha Ayogyamainavi (2)
Amaramaina Nee Prematho Nannu Nimpumayaa
Punya Jeevitha Bhaagyamunu Panchipettumayaa
||Sweekarinchumayaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Sweekarinchumayaa Naathaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Sweekarinchumayaa Naathaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
