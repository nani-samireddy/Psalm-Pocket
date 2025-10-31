import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Andaru Mechchina Andaala."
}

export default function SongPage() {
  const teluguTitle = "అందరు మెచ్చిన అందాల"
  const englishTitle = "Andaru Mechchina Andaala."
  const teluguLyrics = `అందరు మెచ్చిన అందాల తార
అవనికి తెచ్చెను వెలుగుల మేడ (2)
క్రిస్మస్.. హ్యాపీ క్రిస్మస్
హ్యాపీ హ్యాపీ క్రిస్మస్
క్రిస్మస్.. మెర్రి క్రిస్మస్
మెర్రి మెర్రి క్రిస్మస్ (2)
||అందరు||

సృష్టికర్తయే మరియ తనయుడై
పశుల పాకలో పరుండినాడు (2)
నీతి జీవితం నీవు కోరగా
నీకై రక్షణ తెచ్చినాడు (2)
నీకై రక్షణ తెచ్చినాడు
||క్రిస్మస్||

ఇంటిని విడిచి తిరిగిన నాకై
ఎదురు చూపులే చూచినాడు (2)
తప్పును తెలిసి తిరిగి రాగా
క్షమియించి కృప చూపినాడు (2)
ఎన్నో వరములు ఇచ్చినాడు
||క్రిస్మస్||

పాత దినములు క్రొత్తవి చేసి
నీలో జీవము నింపుతాడు (2)
కటిక చీకటే వేకువ కాగా
అంబరమందు సంబరమాయే (2)
హృదయమునందు హాయి నేడు
||క్రిస్మస్||


`
  const englishLyrics = `Andaru Mechchina Andaala Thaara
Avaniki Thechchenu Velugula Meda (2)
Christmas.. Happy Christmas
Happy Happy Christmas
Christmas.. Merry Christmas
Merry Merry Christmas (2)
||Andaru||

Srushtikarthaye Mariya Thanayudai
Pashula Paakalo Parundinaadu (2)
Neethi Jeevitham Neevu Koragaa
Neekai Rakshana Thechchinaadu (2)
Neekai Rakshana Thechchinaadu
||Christmas||

Intini Vidichi Thirigina Naakai
Eduru Choopule Choochinaadu (2)
Thappunu Thelisi Thirigi Raagaa
Kshamiyinchi Krupa Choopinaadu (2)
Enno Varamulu Ichchinaadu
||Christmas||

Paatha Dinamulu Krotthavi Chesi
Neelo Jeevamu Nimputhaadu (2)
Katika Cheekate Vekuva Kaagaa
Ambaramandu Sambaramaaye (2)
Hrudayamunandu Haayi Nedu
||Christmas||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Andaru Mechchina Andaala."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Andaru Mechchina Andaala."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
