import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Bhaasillenu Siluvalo."
}

export default function SongPage() {
  const teluguTitle = "భాసిల్లెను సిలువలో"
  const englishTitle = "Bhaasillenu Siluvalo."
  const teluguLyrics = `భాసిల్లెను సిలువలో పాపక్షమా
యేసు ప్రభూ నీ దివ్య క్షమా
||భాసిల్లెను||

కలువరిలో నా పాపము పొంచి
సిలువకు నిన్ను యాహుతి చేసి
కలుషహరా కరుణించితివి (2)
||భాసిల్లెను||

దోషము చేసినది నేనెకదా
మోసముతో బ్రతికిన నేనెకదా
మోసితివా నా శాపభారం (2)
||భాసిల్లెను||

పాపము చేసి గడించితి మరణం
శాపమెగా నేనార్జించినది
కాపరివై నను బ్రోచితివి (2)
||భాసిల్లెను||

నీ మరణపు వేదన వృధా గాదు
నా మది నీ వేదనలో మునిగెను
క్షేమము కలిగెను హృదయములో (2)
||భాసిల్లెను||

ఎందులకో నాపై ఈ ప్రేమ
అందదయ్యా స్వామీ నా మదికి
అందులకే భయమొందితిని (2)
||భాసిల్లెను||

నమ్మిన వారిని కాదన వనియు
నెమ్మది నొసగెడి నా ప్రభుడవని
నమ్మితి నీ పాదంబులను (2)
||భాసిల్లెను||


`
  const englishLyrics = `Bhaasillenu Siluvalo Paapa Kshamaa
Yesu Prabhu Nee Divya Kshamaa
||Bhaasillenu||

Kaluvarilo Naa Paapamu Ponchi
Siluvaku Ninnu Yaahuthi Chesi
Kalusha Haraa Karuninchithivi (2)
||Bhaasillenu||

Doshamu Chesinadi Nene Kadaa
Mosamutho Brathikina Nene Kadaa
Mosithivaa Naa Shaapa Bhaaram (2)
||Bhaasillenu||

Paapamu Chesi Gadinchithi Maranam
Shaapamegaa Nenaarjinchinadi
Kaaparivai Nanu Brochithivi (2)
||Bhaasillenu||

Nee Maranapu Vedana Vrudhaa Gaadu
Naa Madi Nee Vedanalo Munigenu
Kshemamu Kaligenu Hrudayamulo (2)
||Bhaasillenu||

Endulako Naapai Ee Prema
Andadayyaa Swamee Naa Madiki
Andulake Bhayamondithini (2)
||Bhaasillenu||

Nammina Vaarini Kaadana Vaniyu
Nemmadi Nosagedi Naa Prabhudavani
Nammithi Nee Paadambulanu (2)
||Bhaasillenu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Bhaasillenu Siluvalo."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Bhaasillenu Siluvalo."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
