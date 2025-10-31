import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Naa Devuni Gudaaramulo."
}

export default function SongPage() {
  const teluguTitle = "నా దేవుని గుడారములో"
  const englishTitle = "Naa Devuni Gudaaramulo."
  const teluguLyrics = `
నా దేవుని గుడారములో – నా యేసుని నివాసములో (2)
ఎంతో సంతోషం – ఎంతో ఆనందం (2)
నా యేసుని నివాసములో (2)
||నా దేవుని||

సీయోను మార్గములందు – సహాయకుడవు నీవే కదా
రాత్రి జాముల యందు- నా తోడు నీడవు నీవే కదా (2)
నా కొండ నీవేగా – నా కోట నీవేగా (2)
నా యేసు రక్షకా నీవే కదా (2)
||నా దేవుని||

నా యేసు సన్నిధి యందు – నేను పరవశమొందెదను
నా యేసు స్వరమును వినుచు – నేను కాలము మరచెదను (2)
నా గానమాయెనే – నా ధ్యానమాయెనే (2)
నాదు స్వరము నా ప్రభువే (2)
||నా దేవుని||

ఆనంద తైలము నందు – నన్ను అభిషేకించెనుగా
నాదు వస్త్రము నందు – అగరు వాసన నింపెనుగా (2)
నా ప్రాణ నాథుడా – నా ప్రేమ పాత్రుడా (2)
నా యేసు నాథుడా నీవే కదా (2)
||నా దేవుని||



`
  const englishLyrics = `
Naa Devuni Gudaaramulo – Naa Yesuni Nivaasamulo (2)
Entho Santhosham – Entho Aanandam (2)
Naa Yesuni Nivaasamulo (2)
||Naa Devuni||

Seeyonu Maargamulandu – Sahaayakudavu Neeve Kadaa
Raathri Jaamula Yandu – Naa Thodu Needavu Neeve Kadaa (2)
Naa Konda Neevegaa – Naa Kota Neevegaa (2)
Naa Yesu Rakshakaa Neeve Kadaa (2)
||Naa Devuni||

Naa Yesu Sannidhi Yandu – Nenu Paravashamondedanu
Naa Yesu Swaramunu Vinuchu – Nenu Kaalamu Marachedanu (2)
Naa Gaanamaayene – Naa Dhyaanamaayene (2)
Naadu Swaramu Naa Prabhuve (2)
||Naa Devuni||

Aananda Thailamu Nandu – Nannu Abhishekinchenugaa
Naadu Vasthramu Nandu – Agaru Vaasana Nimpenugaa (2)
Naa Praana Naathudaa – Naa Prema Paathrudaa (2)
Naa Yesu Naathudaa Neeve Kadaa (2)
||Naa Devuni||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Naa Devuni Gudaaramulo."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Naa Devuni Gudaaramulo."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
