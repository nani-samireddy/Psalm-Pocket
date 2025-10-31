import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Maa Sarvaanidhi Neevayyaa."
}

export default function SongPage() {
  const teluguTitle = "మా సర్వానిధి నీవయ్యా"
  const englishTitle = "Maa Sarvaanidhi Neevayyaa."
  const teluguLyrics = `
మా సర్వానిధి నీవయ్యా – నీ సన్నిధికి వచ్చామయ్యా
బహు బలహీనులము యేసయ్యా
మము బలపరచుము యేసయ్యా
మా రక్షకుడవు – మా స్నేహితుడవు – పరిశుద్ధుడవు – మా యేసయ్యా
పరిశుద్ధమైన నీ నామమునే (2)
స్తుతియింప వచ్చామయ్యా – మా స్తుతులందుకో యేసయ్యా (2)
యేసయ్యా – యేసయ్యా – మా ప్రియమైన యేసయ్యా (2)
||మా సర్వానిధి||

నీవే మార్గము – నీవే సత్యము – నీవే జీవము – మా యేసయ్యా
జీవపు దాత శ్రీ యేసునాథ (2)
స్తుతియింప వచ్చామయ్యా – మా స్తుతులందుకో యేసయ్యా (2)
యేసయ్యా – యేసయ్యా – మా ప్రియమైన యేసయ్యా (2)
||మా సర్వానిధి||

విరిగితిమయ్యా – నలిగితిమయ్యా – కలువరిలో ఓ – మా యేసయ్యా
విరిగి నలిగిన హృదయాలతో (2)
స్తుతియింప వచ్చామయ్యా – మా స్తుతులందుకో యేసయ్యా (2)
యేసయ్యా – యేసయ్యా – మా ప్రియమైన యేసయ్యా (2)
||మా సర్వానిధి||



`
  const englishLyrics = `
Maa Sarvaanidhi Neevayyaa – Nee Sannidhiki Vahcchaamayyaa
Bahu Balaheenulamu Yesayyaa
Mamu Balaparachumu Yesayyaa
Maa Rakshakudavu – Maa Snehithudavu – Parishuddhudavu – Maa Yesayyaa
Parishuddhamaina Nee Naamamune (2)
Sthuthiyimpa Vachchaamayyaa – Maa Sthuthulanduko Yesayyaa (2)
Yesayyaa – Yesayyaa – Maa Priyamaina Yesayyaa (2)
||Maa Sarvaanidhi||

Neeve Maargamu – Neeve Sathyamu – Neeve Jeevamu – Maa Yesayyaa
Jeevapu Daatha Shree Yesunaatha (2)
Sthuthiyimpa Vachchaamayyaa – Maa Sthuthulanduko Yesayyaa (2)
Yesayyaa – Yesayyaa – Maa Priyamaina Yesayyaa (2)
||Maa Sarvaanidhi||

Virigithimayyaa – Naligithimayyaa – Kaluvarilo O – Maa Yesayyaa
Virigi Naligina Hrudayaalatho (2)
Sthuthiyimpa Vachchaamayyaa – Maa Sthuthulanduko Yesayyaa (2)
Yesayyaa – Yesayyaa – Maa Priyamaina Yesayyaa (2)
||Maa Sarvaanidhi||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Maa Sarvaanidhi Neevayyaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Maa Sarvaanidhi Neevayyaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
