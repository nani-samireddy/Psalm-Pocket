import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Keerthinthunu Nee Naamamu."
}

export default function SongPage() {
  const teluguTitle = "కీర్తింతును నీ నామము"
  const englishTitle = "Keerthinthunu Nee Naamamu."
  const teluguLyrics = `కీర్తింతును నీ నామము
మనసారా యేసయ్యా (2)
మదిలో ధ్యానించి (2)
తరియింతు నేనయ్యా.. నా యేసయ్యా
||కీర్తింతును||

ఏలేశమైన కరుణకు
ఈ దోషి పాత్రమా (2)
కల్వరిలో కృప చూపి
కలుషాలు బాపిన.. నా యేసయ్యా
||కీర్తింతును||

వేనోళ్ళతోను పొగిడినా
నీ ఋణము తీరునా (2)
ఇన్నాళ్లు కన్నీళ్లు (2)
తుడిచావు జాలితో.. నా యేసయ్యా
||కీర్తింతును||

జీవింతు నేను నీ కొరకే
నీ సాక్షిగా ఇలలో (2)
సేవించి పూజింతు (2)
నీ పాద సన్నిధిలో.. నా యేసయ్యా
||కీర్తింతును||


`
  const englishLyrics = `Keerthinthunu Nee Naamamu
Manasaaraa Yesayyaa (2)
Madilo Dhyaaninchi (2)
Thariyinthu Nenayyaa.. Naa Yesayyaa
||Keerthinthunu||

Aeleshamaina Karunaku
Ee Doshi Paathramaa (2)
Kalvarilo Krupa Choopi (2)
Kalushaalu Baapina.. Naa Yesayyaa
||Keerthinthunu||

Venollathonu Pogadinaa
Nee Runamu Theerunaa (2)
Innaallu Kanneellu (2)
Thudichaavu Jaalitho.. Naa Yesayyaa
||Keerthinthunu||

Jeevinthu Nenu Nee Korake
Nee Saakshigaa Ilalo (2)
Sevinchi Poojinthu (2)
Nee Paada Sannidhilo.. Naa Yesayyaa
||Keerthinthunu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Keerthinthunu Nee Naamamu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Keerthinthunu Nee Naamamu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
