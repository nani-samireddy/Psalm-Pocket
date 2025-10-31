import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Christmas Vachchindayyaa."
}

export default function SongPage() {
  const teluguTitle = "క్రిస్మస్ వచ్చిందయ్యా"
  const englishTitle = "Christmas Vachchindayyaa."
  const teluguLyrics = `క్రిస్మస్ వచ్చిందయ్యా నేడు
రక్షణ తెచ్చిందయ్యా చూడు (2)
ఆనందం వెల్లి విరిసే
జగతిలో జ్యోతిగా నేడు (2)
క్రీస్తుకు ఆరాధన – ప్రభవుకు స్తోత్రార్పణ
యేసుకు చెల్లించెదం – హల్లెలూయా హల్లెలూయా
||క్రిస్మస్||

లోక పాపం తొలగింప
జీవితాలను వెలిగింప (2)
ఈ లోకానికి వచ్చెనండి ప్రభువు
విడుదల కలిగించె మనకు (2)
||క్రీస్తుకు||

యేసుకు మనలో చోటిస్తే
మానమొక తారగ కనిపిస్తాం (2)
పరలోక మార్గం క్రీస్తే
సమస్తము ఆయనకు అర్పిద్దాం (2)
||క్రీస్తుకు||


`
  const englishLyrics = `Christmas Vachchindayyaa Nedu
Rakshana Thechchindayyaa Choodu (2)
Aanandam Velli Virise
Jagathilo Jyothigaa Nedu (2)
Kreesthuku Aaraadhana – Prabhvuku Sthothraarpana
Yesuku Chellinchedam – Hallelooyaa Hallelooyaa
||Christmas||

Loka Paapam Tholagimpa
Jeevithaalanu Veligimpa (2)
Ee Lokaaniki Vachchenandi Prabhuvu
Vidudala Kaliginche Manaku (2)
||Kreesthuku||

Yesuku Manalo Chotisthe
Manamoka Thaaraga Kanipisthaam (2)
Paraloka Maargam Kreesthe
Samasthamu Aayanaku Arpiddaam (2)
||Kreesthuku||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Christmas Vachchindayyaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Christmas Vachchindayyaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
