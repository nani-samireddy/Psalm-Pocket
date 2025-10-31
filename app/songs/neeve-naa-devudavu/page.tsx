import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Neeve Naa Devudavu."
}

export default function SongPage() {
  const teluguTitle = "నీవే నా దేవుడవు"
  const englishTitle = "Neeve Naa Devudavu."
  const teluguLyrics = `నీవే నా దేవుడవు ఆరాధింతును
నీవే నా రాజువు కీర్తించెదను (2)
మరణమును జయించిన మృత్యుంజయుడవు నీవే
మరణమునుండి జీవముకు నను దాటించావు
పరలోకమునుండి వెలుగుగా వచ్చి మార్గము చూపితివి
చీకటినుండి వెలుగునకు నను నడిపించావు
హోసన్నా మహిమా నీకే
హోసన్నా ప్రభావము రాజునకే (2)
నీవే నీవే నీవే నీవే (2)
||మరణమును||


`
  const englishLyrics = `Neeve Naa Devudavu Aaraadhinthunu
Neeve Naa Raajuvu Keerthinchedanu (2)
Maranamunu Jayinchina Mruthyunjayudavu Neeve
Maranamunundi Jeevamuku Nanu Dhaatinchaavu
Paralokamunundi Veluguga Vachchi Maargamu Choopithivi
Cheekatinundi velugunaku Nanu Nadipinchaavu
Hosanna Mahima Neeke
Hosanna Prabhaavamu Raajunake (2)
Neeve Neeve Neeve Neeve (2)
||Maranamunu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Neeve Naa Devudavu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Neeve Naa Devudavu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
