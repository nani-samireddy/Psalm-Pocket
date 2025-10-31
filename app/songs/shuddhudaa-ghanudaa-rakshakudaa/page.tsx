import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Shuddhudaa Ghanudaa Rakshakudaa."
}

export default function SongPage() {
  const teluguTitle = "శుద్దుడా ఘనుడా రక్షకుడా"
  const englishTitle = "Shuddhudaa Ghanudaa Rakshakudaa."
  const teluguLyrics = `శుద్దుడా ఘనుడా రక్షకుడా
నా కాపరి నీవే నా దేవుడా
శక్తి లేని నాకు బలమిచు వాడా
నా స్నేహితుడా బలవంతుడా
హర్షింతును నిన్ను ఆరాధింతును
స్తుతియింతును నే కీర్తింతును
శక్తి లేని నాకు బలమిచ్చు వాడా
నా స్నేహితుడా బలవంతుడా
రక్షణా ఆధారం నీవే
విమోచనా నీవే యేసయ్యా
నా స్నేహితుడా బలవంతుడా

`
  const englishLyrics = `Shuddhudaa Ghanudaa Rakshakudaa
Naa Kaapari Neeve Naa Devudaa
Shakthi Leni Naaku Balamichchu Vaadaa
Naa Snehitudaa Balavanthudaa
Harshinthunu Ninnu Aaradhintunu
Sthutiyinthunu Ne Keerthinthunu
Shakthi Leni Naaku Balamichchu Vaadaa
Naa Snehithudaa Balavanthudaa
Rakshanaa Aadharam Neeve
Vimochana Neeve Yesayyaa
Naa Snehithudaa Balavanthudaa

`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Shuddhudaa Ghanudaa Rakshakudaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Shuddhudaa Ghanudaa Rakshakudaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
