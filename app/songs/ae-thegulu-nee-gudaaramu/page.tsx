import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Ae Thegulu Nee Gudaaramu."
}

export default function SongPage() {
  const teluguTitle = "ఏ తెగులు నీ గుడారము"
  const englishTitle = "Ae Thegulu Nee Gudaaramu."
  const teluguLyrics = `ఏ తెగులు నీ గుడారము సమీపించదయ్యా
అపాయమేమియు రానే రాదు రానే రాదయ్యా (2)
లలల్లాలాలల్లా లలల్లాలాలల్లా
లలల్లాలాలల్లా లలల్లా (2)
ఉన్నతమైన దేవుని నీవు
నివాసముగా గొని
ఆశ్చర్యమైన దేవుని నీవు
ఆదాయ పరచితివి (2)
||ఏ తెగులు||

గొర్రెపిల్ల రక్తముతో
సాతానున్ జయించితిని
ఆత్మతోను వాక్యముతో
అనుదినము జయించెదను (2)
||ఏ తెగులు||

మన యొక్క నివాసము
పరలోక-మందున్నది
రానైయున్న రక్షకుని
ఎదుర్కొన సిద్ధపడుమా (2)
||ఏ తెగులు||


`
  const englishLyrics = `Ae Thegulu Nee Gudaaramu Sameepinchadayyaa
Apaayamemiyu Raane Raadu Raane Raadayyaa (2)
Lalallaalaalallaa Lalallaalaalallaa
Lalallaalaalallaa Lalallaa
Unnathamaina Devuni Neevu
Nivaasamugaa Goni
Aascharyamaina Devuni Neevu
Aadhaya Parachithivi (2)
||Ae Thegulu||

Gorrepilla Rakthamutho
Saathaanun Jayinchithini
Aathmathonu Vaakyamutho
Anudinamu Jayinchedhanu (2)
||Ae Thegulu||

Mana Yokka Nivaasamu
Paralokamandunnadi
Raanaiyunna Rakshakuni
Edurkona Siddhapadumaa (2)
||Ae Thegulu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Ae Thegulu Nee Gudaaramu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Ae Thegulu Nee Gudaaramu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
