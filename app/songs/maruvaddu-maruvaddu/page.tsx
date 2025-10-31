import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Maruvaddu Maruvaddu."
}

export default function SongPage() {
  const teluguTitle = "మరువద్దు మరువద్దు"
  const englishTitle = "Maruvaddu Maruvaddu."
  const teluguLyrics = `మరువద్దు మరువద్దు
తండ్రి ప్రేమ మరువద్దు
జీవితాన్ని వ్యర్ధించకుమా
విడువద్దు విడువద్దు
ప్రేమ బంధం విడువద్దు
నీదు స్థానం మరువద్దుమా
తిరిగి రావా తిరిగి రావా
తిరిగి రావా ఇంటికి (చెంతకు) రావా
||మరువద్దు||

నీకై నీతో జీవాన్ని పంచిన
నీలా నీతో స్నేహించిన (2)
కాచెను కనురెప్పలా
కాపాడెన్ దైవముగా (2)
ఆ ప్రేమే నిన్ను పిలిచే
||మరువద్దు||

లోకం స్నేహం సుఖ భోగ పాపాలు
అంతా మలినం మిగిలిందిగా (2)
ఆలస్యం చేయకుమా
వేగమే పరుగెత్తుమా (2)
నీ తండ్రి వేచియుండే
||మరువద్దు||


`
  const englishLyrics = `Maruvaddu Maruvaddu
Thandri Prema Maruvaddu
Jeevithaanni Vyardhinchakumaa
Viduvaddu Viduvaddu
Prema Bandham Viduvaddu
Needu Sthaanam Maruvaddumaa
Thirigi Raavaa Thirigi Raavaa
Thirigi Raavaa Intiki (Chenthaku) Raavaa
||Maruvaddu||

Neekai Neetho Jeevaanni Panchina
Neelaa Neetho Snehinchina (2)
Kaachenu Kanureppalaa
Kaapaaden Daivamugaa (2)
Aa Preme Ninnu Piliche
||Maruvaddu||

Lokam Sneham Sukha Bhoga Paapaalu
Anthaa Malinam Migilindigaa (2)
Aalasyam Cheyakumaa
Vegamae Parugetthumaa (2)
Nee Thandri Vechiyunde
||Maruvaddu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Maruvaddu Maruvaddu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Maruvaddu Maruvaddu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
