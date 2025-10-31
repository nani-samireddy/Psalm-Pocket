import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Nee Krupanu Goorchi."
}

export default function SongPage() {
  const teluguTitle = "నీ కృపను గూర్చి "
  const englishTitle = "Nee Krupanu Goorchi."
  const teluguLyrics = `నీ కృపను గూర్చి నే పాడెదా
నీ ప్రేమను గూర్చి ప్రకటించెదా (2)
నిత్యము నే పాడెదా
నా ప్రభుని కొనియాడెదా (2)
మహిమా ఘనతా
ప్రభావము చెల్లించెదా (2)
||నీ కృపను||

ఇరుకులో ఇబ్బందిలో ఇమ్మానుయేలుగా
నిందలో అపనిందలో నాకు తోడు నీడగా (2)
నా యేసు నాకుండగా
నా క్రీస్తే నా అండగా
భయమా దిగులా
మనసా నీకేలా (2)
||నీ కృపను||

వాక్యమై వాగ్ధానమై నా కొరకై ఉదయించినా
మరణమే బాలియాగమై నన్ను విడిపించినా (2)
నా యేసు నాకుండగా
నా క్రీస్తే నా అండగా
భయమా దిగులా
మనసా నీకేలా (2)
||నీ కృపను||


`
  const englishLyrics = `Nee Krupanu Goorchi Ne Paadedaa
Nee Premanu Goorchi Prakatinchedaa (2)
Nithyamu Ne Paadedaa
Naa Prabhuni Koniyaadedaa (2)
Mahimaa Ghanathaa
Prabhaavamu Chellinchedaa (2)
||Nee Krupanu||

Irukulo Ibbandilo Immaanuyelugaa
Nindalo Apanindalo Naaku Thodu Needagaa (2)
Naa Yesu Naakundagaa
Naa Kreesthe Naa Andagaa
Bhayamaa Digulaa
Manasaa Neekelaa (2)
||Nee Krupanu||

Vaakyamai Vaagdhaanamai Naa Korakai Udayinchinaa
Maranamai Baliyaagamai Nannu Vidipinchinaa (2)
Naa Yesu Naakundagaa
Naa Kreesthe Naa Andagaa
Bhayamaa Digulaa
Manasaa Neekelaa (2)
||Nee Krupanu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Nee Krupanu Goorchi."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Nee Krupanu Goorchi."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
