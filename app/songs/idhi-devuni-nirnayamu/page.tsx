import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Idhi Devuni Nirnayamu."
}

export default function SongPage() {
  const teluguTitle = "ఇది దేవుని నిర్ణయము"
  const englishTitle = "Idhi Devuni Nirnayamu."
  const teluguLyrics = `ఇది దేవుని నిర్ణయము
మనుష్యులకిది అసాధ్యము (2)
ఏదేను వనమందు
ప్రభు స్థిరపరచిన కార్యము (2)
ప్రభు స్థిరపరచిన కార్యము
||ఇది||

ఈ జగతి కన్నా మునుపే
ప్రభు చేసెను ఈ కార్యము (2)
ఈ ఇరువురి హృదయాలలో
కలగాలి ఈ భావము (2)
నిండాలి సంతోషము
||ఇది||

వరుడైన క్రీస్తు ప్రభువు
అతి త్వరలో రానుండెను (2)
పరలోక పరిణయమే
మనమెల్లరము భాగమే (2)
మనమెల్లరము భాగమే
||ఇది||


`
  const englishLyrics = `Idhi Devuni Nirnayamu
Manushyulakidhi Asaadhyamu (2)
Aedenu Vanamandhu
Prabhu Sthiraparachina Kaaryamu (2)
Prabhu Sthiraparachina Kaaryamu
||Idhi||

Ee Jagathi Kanna Munupe
Prabhu Chesenu Ee Kaaryamu (2)
Ee Iruvuri Hrudayaalalo
Kalagaali Ee Bhaavamu (2)
Nindaali Santhoshamu
||Idhi||

Varudaina Kreesthu Prabhuvu
Athi Thvaralo Raanundenu (2)
Paraloka Parinayame
Manamellaramu Bhaagame (2)
Manamellaramu Bhaagame
||Idhi||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Idhi Devuni Nirnayamu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Idhi Devuni Nirnayamu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
