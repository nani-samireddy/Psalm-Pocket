import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Karthaa Mammunu."
}

export default function SongPage() {
  const teluguTitle = "కర్తా మమ్మును"
  const englishTitle = "Karthaa Mammunu."
  const teluguLyrics = `కర్తా మమ్మును దీవించి
క్షేమమిచ్చి పంపుము
జీవాహార వార్త నిచ్చి
మమ్మును పోషించుము
ఇహ నిన్ను వేడుకొని
బహుగా స్తుతింతుము
పరమందు చేరి యింక
స్తోత్రము చెల్లింతుము

`
  const englishLyrics = `Karthaa Mammunu Deevinchi
Kshemamichchi Pampumu
Jeevaahaara Vaartha Nichchi
Mammunu Poshinchumu
Iha Ninnu Vedukoni
Bahugaa Sthuthinthumu
Paramandu Cheri Yinka
Sthothramu Chellinthumu

`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Karthaa Mammunu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Karthaa Mammunu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
