import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Christmas Aanandam Vachchenu."
}

export default function SongPage() {
  const teluguTitle = "క్రిస్మస్ ఆనందం వచ్చెను"
  const englishTitle = "Christmas Aanandam Vachchenu."
  const teluguLyrics = `క్రిస్మస్ ఆనందం వచ్చెను మన ఇంటికి
దేవాది దేవుడు వెలసెను ఈ ధరణిలో (2)
ఆనందము మహదానందము
సంతోషము బహు సంతోషము (2)
మెర్రి మెర్రి మెర్రి క్రిస్మస్
హ్యాప్పీ హ్యాప్పీ హ్యాప్పీ క్రిస్మస్ (2)
||క్రిస్మస్||

శోధనలేమైనా – బాధలు ఎన్నైనా
రండి క్రీస్తు నొద్దకు…
రక్షణ ఇచ్చెను – ప్రభువైన యేసు నాథుడు (2)
||ఆనందము||

చింతయే నీకున్నా – శాంతియే కరువైనా
రండి క్రీస్తు నొద్దకు…
నెమ్మది ఇచ్చెను – ప్రియమైన దైవ తనయుడు (2)
||ఆనందము||


`
  const englishLyrics = `Christmas Aanandam Vachchenu Mana Intiki
Devaadi Devudu Velasenu Ee Dharanilo (2)
Aanandamu Mahadaanandamu
Santhoshamu Bahu Santhoshamu (2)
Merry Merry Merry Christmas
Happy Happy Happy Christmas (2)
||Christmas||

Shodhanalemainaa – Baadhalu Ennainaa
Randi Kreesthu Noddaku…
Rakshana Ichchenu – Prabhuvaina Yesu Naathudu (2)
||Aanandamu||

Chinthaye Neekunnaa – Shaanthiye Karuvainaa
Randi Kreesthu Noddaku…
Nemmadi Ichchenu – Priyamaina Daiva Thanayudu (2)
||Aanandamu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Christmas Aanandam Vachchenu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Christmas Aanandam Vachchenu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
