import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Nee Challani Needalo."
}

export default function SongPage() {
  const teluguTitle = "నీ చల్లని నీడలో"
  const englishTitle = "Nee Challani Needalo."
  const teluguLyrics = `నీ చల్లని నీడలో
నీ చక్కని సేవలో (2)
నా బ్రతుకు సాగనిమ్మయ్యా
యేసయ్యా – నా బ్రతుకు సాగనిమ్మయ్యా (2)
||నీ చల్లని||

కష్టాలు ఎన్ని వచ్చినా
వేదనలు ఎదురైనా (2)
నీ కృప నాకు చాలు నీ కాపుదల మేలు
నీ పరిశుద్ధాత్మతో నన్నాదరించవా (2)
||నీ చల్లని||

ఏర్పరచబడిన వంశములో
రాజులైన యాజకులుగా చేసితివి (2)
పరిశుద్ధ జనముగా సొత్తైన ప్రజలుగా
నీ కొరకే జీవించుట నాకు భాగ్యము (2)
||నీ చల్లని||


`
  const englishLyrics = `Nee Challani Needalo
Nee Chakkani Sevalo (2)
Naa Brathuku Saaganimmayyaa
Yesayyaa – Naa Brathuku Saaganimmayyaa (2)
||Nee Challani||

Kashtaalu Enni Vachchinaa
Vedhanalu Edurainaa (2)
Nee Krupa Naaku Chaalu Nee Kaapudala Melu
Nee Parishuddhathmatho Nannaadarinchavaa (2)
||Nee Challani||

Erparachabadina Vamshamulo
Raajulaina Yaajakulugaa Chesithivi (2)
Parishuddha Janamugaa Sotthaina Prajalugaa
Nee Korake Jeevinchuta Naaku Bhaagyamu (2)
||Nee Challani||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Nee Challani Needalo."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Nee Challani Needalo."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
