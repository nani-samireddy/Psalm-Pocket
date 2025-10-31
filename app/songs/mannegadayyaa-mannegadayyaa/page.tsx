import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Mannegadayyaa Mannegadayyaa."
}

export default function SongPage() {
  const teluguTitle = "మన్నేగదయ్యా మన్నేగదయ్యా"
  const englishTitle = "Mannegadayyaa Mannegadayyaa."
  const teluguLyrics = `మన్నేగదయ్యా మన్నేగదయ్యా (2)
మహిలోని ఆత్మ జ్యోతియు తప్ప
మహిలోనిదంతా మన్నేగదయ్యా (2)
||మన్నేగదయ్యా||

మంచిదంచు ఒకని యించు సంచిలోనే ఉంచినా
మించిన బంగారము మించిన నీ దేహము (2)
ఉంచుము ఎన్నాళ్ళకుండునో
మరణించగానే మన్నేగదయ్యా (2)
||మన్నేగదయ్యా||

ఎన్ని నాళ్ళు లోకమందు ఉన్నతముగా నిలిచినా
నిన్ను చూచి లోకులంతా ధన్యుడవని పిలిచినా (2)
మెల్లని పుష్పంబు పోలినా
పుష్పంబుతోనే ఊడిపడినది (2)
||మన్నేగదయ్యా||

మిక్కిలి సౌందర్యమగు చక్కని నీ దేహము
ఒక్కనాడు ఆరిపోగా నీలో ఆత్మ దీపము (2)
కుక్క శవంతో సమమేగా
నిక్కముగనదియు మన్నేగదయ్యా (2)
||మన్నేగదయ్యా||

మానవునికి మరణమింత ఎంచనంత మన్నిల
మరణమును జయించుచున్న కాలమింత మన్నిల (2)
మరణ విజయుడేసు క్రీస్తుడే
మది నమ్ము నిత్య జీవమిచ్చ్చును (2)
||మన్నేగదయ్యా||


`
  const englishLyrics = `Mannegadayyaa Mannegadayyaa (2)
Mahiloni Aathma Jyothiyu Thappa
Mahilonidantha Mannegadayyaa (2)
||Mannegadayyaa||

Manchidanchu Okani Yinchu Sanchilone Unchinaa
Minchina Bangaaramu Minchina Nee Dehamu (2)
Unchumu Ennaallakunduno
Maraninchagaane Mannegadayyaa (2)
||Mannegadayyaa||

Enni Naallu Lokamandu Unnathamugaa Nilachinaa
Ninnu Choochi Lokulantha Dhanyudavani Pilachinaa (2)
Mellani Pushpambu Polinaa
Pushpambuthone Oodipadinadi (2)
||Mannegadayyaa||

Mikkili Soundaryamagu Chakkani Nee Dehamu
Okkanaadu Aaripoga Neelo Aathma Deepamu (2)
Kukka Shavamutho Samamegaa
Nikkamuganadiyu Mannegadayyaa (2)
||Mannegadayyaa||

Maanavuniki Maranamintha Enchanantha Mannila
Maranamunu Jayinchuchunna Kaalamintha Mannila (2)
Marana Vijayudesu Kreesthude
Madi Nammu Nithya Jeevamichchunu (2)
||Mannegadayyaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Mannegadayyaa Mannegadayyaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Mannegadayyaa Mannegadayyaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
