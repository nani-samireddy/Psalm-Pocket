import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Nee Needalona."
}

export default function SongPage() {
  const teluguTitle = "నీ నీడలోన"
  const englishTitle = "Nee Needalona."
  const teluguLyrics = `
నీ నీడలోన నీ జాడలోన
బ్రతుకంత సాగాలని
దీవించు ప్రభువా – చూపించు త్రోవ
నీ ప్రేమ కురిపించుమా ప్రభు (2)
||నీ నీడలోన||

పగలు రేయి నిలవాలి మనసే ప్రభువా నీ సేవలో
తోడు నీడై నీవున్న వేళ లోటుండునా దైవమా (2)
నీ ఆరాధనలో సుఖ శాంతులన్ని
ఇలానే కదా నీ సేవలోన (2)
కలకాలముండాలని ప్రభు
||నీ నీడలోన||

నిన్నే మరచి తిరిగేటి వారి దరి చేర్చుమా ప్రాణమా
ప్రేమే నీవై వెలిగేటి దేవా చేయూతనందించుమా (2)
మా శ్వాస నీవే మా ధ్యాస నీవే
మా దేహం మా ప్రాణం మా సర్వం నీవే (2)
నీ చూపు సారించుమా ప్రభు
||నీ నీడలోన||

హల్లెలూయా హల్లెలూయా – హల్లెలూయా హల్లెలూయా (4)
హల్లెలూయా… హల్లెలూయా…. (2)
హల్లెలూయా హల్లెలూయా – హల్లెలూయా హల్లెలూయా (4)
ఆ… హల్లెలూయా.. హల్లెలూయా హల్లెలూయా


`
  const englishLyrics = `
Nee Needalona Nee Jaadalona
Brathukantha Saagaalani
Deevinchu Prabhuvaa – Choopinchu Throva
Nee Prema Kuripinchumaa Prabhu (2)
||Nee Needalona||

Pagalu Reyi Nilavaali Manase Prabhuvaa Nee Sevalo
Thodu Needai Neevunna Vela Lotundunaa Daivamaa (2)
Nee Aaraadhanalo Sukha Shaanthulanni
Ilaane Kadaa Nee Sevalona (2)
Kalakaalamundaalani Prabhu
||Nee Needalona||

Ninne Marachi Thirigeti Vaari Dari Cherchumaa Praanamaa
Preme Neevai Veligeti Devaa Cheyoothanandinchumaa (2)
Maa Shwaasa Neeve Maa Dhyaasa Neeve
Maa Deham Maa Praanam Maa Sarvam Neeve (2)
Nee Choopu Saarinchumaa Prabhu
||Nee Needalona||

Hallelooyaa Hallelooyaa – Hallelooyaa Hallelooyaa (4)
Hallelooyaa… Hallelooyaa…. (2)
Hallelooyaa Hallelooyaa – Hallelooyaa Hallelooyaa (4)
Aa… Hallelooyaa.. Hallelooyaa Hallelooyaaa


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Nee Needalona."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Nee Needalona."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
