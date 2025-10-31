import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Vaaduko Naa Yesayyaa."
}

export default function SongPage() {
  const teluguTitle = "వాడుకో నా యేసయ్యా"
  const englishTitle = "Vaaduko Naa Yesayyaa."
  const teluguLyrics = `వాడబారని విశ్వాసం – ఎప్పుడూ.. కోపగించని వాత్సల్యం
పాపమెంచని ఆంతర్యం – నీతో.. వీడదీయని సాంగత్యం
దయచేయుమా నాకు నా యేసయ్యా
సరిచేయుమా నన్ను నా యేసయ్యా
వాడుకో నా యేసయ్యా
అని వేడుకుంటున్నానయ్యా (2)
రాజా రాజా రాజుల రాజా
రాజా రారాజా నా యేసు రాజా (2)

ఏలియా ప్రవక్త
యోర్దాను నదీ సమీపమున
ఆహారమే లేకయుండగా
ఆ మహా కరువు కాలమున (2)
కాకోలముచే ఆహారమును పంపిన దేవా (2)
కాకోలాన్నే వాడిన దేవా
కడుహీనుడనైన నన్నును కూడా
||వాడుకో||


బెయేరు కుమారుడు బిలాము
దైవాజ్ఞను మీరగా
మోయాబుకు పయనమైన వేళ
తన నేత్రాలు మూయబడగా (2)
గాడిదకు మాట్లాడుటకు పలుకిచ్చిన దేవా (2)
గాడిదనే వాడిన దేవా
గతిలేనివాడను నన్నును కూడా
||వాడుకో||


`
  const englishLyrics = `Vaadabaarani Vishwaasam – Eppudu.. Kopaginchani Vaathsalyam
Paapamenchani Aantharyam – Neetho.. Veedadheeyani Saangathyam
Dayacheyumaa Naaku Naa Yesayyaa
Saricheyumaa Nannu Naa Yesayyaa
Vaaduko Naa Yesayyaa
Ani Vedukuntunnaanayyaa (2)
Raajaa Raajaa Raajula Raajaa
Raajaa RaaRaajaa Naa Yesu Raajaa (2)
Eliyaa Pravaktha
Yordaanu Nadi Sameepamuna
Aahaarame Lekayundagaa
Aa Mahaa Karuvu Kaalamuna (2)
Kaakolamuche Aahaaramunu Pampina Devaa (2)
Kaakolaanne Vaadina Devaa
Kaduheenudanaina Nannunu Koodaa
||Vaaduko||

Beyeru Kumaarudu Bilaamu
Daivaaznanu Meeragaa
Moyaabuku Payanamaina Vela
Thana Nethraalu Mooyabadagaa (2)
Gaadidaku Maatlaadutaku Palukichina Devaa (2)
Gaadidane Vaadina Devaa
Gathilenivaadanu Nannunu Koodaa
||Vaaduko||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Vaaduko Naa Yesayyaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Vaaduko Naa Yesayyaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
