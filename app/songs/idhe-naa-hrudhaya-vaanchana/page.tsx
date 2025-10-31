import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Idhe Naa Hrudhaya Vaanchana."
}

export default function SongPage() {
  const teluguTitle = "ఇదే నా హృదయ వాంఛన"
  const englishTitle = "Idhe Naa Hrudhaya Vaanchana."
  const teluguLyrics = `ఇదే నా హృదయ వాంఛన
నీవే నా హృదయ స్పందన (2)
నిన్ను చూడాలని – నిన్ను చేరాలని (2)
నా బ్రతుకు నీలో నే సాగని
||ఇదే నా||

నీ యందు నిలిచి ఫలియించాలని
నీ అడుగు జాడలోనే నడవాలని (2)
ఈ లోక ఆశలన్ని విడవాలని (2)
నీ సువార్తను ఇలలో చాటాలని
ఆశతో నీ కొరకై నే వేచియుంటిని – (2)
యేసయ్యా యేసయ్యా నా ప్రాణం నీవయ్యా
నీకన్నా ఈ లోకాన నాకెవరున్నారయ్యా (2)
||ఇదే నా||

ప్రతి వారు నీవైపు తిరగాలని
ప్రతి వారి మోకాలు వంగాలని (2)
ప్రతి నాలుక నిన్నే స్తుతియించాలని (2)
ప్రతి ఆత్మ ప్రార్ధనలో నిండాలని
ఆశతో నీ కొరకై నే వేచియుంటిని – (2)
యేసయ్యా యేసయ్యా నా ప్రాణం నీవయ్యా
నీకన్నా ఈ లోకాన నాకెవరున్నారయ్యా (2)
||ఇదే నా||

ప్రతి చోట నీ పాట పాడాలని
ప్రతి చోట నీ సువార్త చేరాలని (2)
ప్రతి వారికి రక్షణ కావాలని (2)
ప్రతి వారు నీ సన్నిధి చేరాలని
ఆశతో నీ కొరకై నే వేచియుంటిని – (2)
యేసయ్యా యేసయ్యా నా ప్రాణం నీవయ్యా
నీకన్నా ఈ లోకాన నాకెవరున్నారయ్యా (2)
||ఇదే నా||


`
  const englishLyrics = `Idhe Naa Hrudhaya Vaanchana
Neeve Naa Hrudhaya Spandhana (2)
Ninnu Choodaalani – Ninnu Cheraalani (2)
Naa Brathuku Neelo Ne Saagani
||Idhe Naa||

Nee Yandhu Nilichi Phaliyinchaalani
Nee Adugu Jaadalone Nadavaalani (2)
Ee Loka Aashalanni Vidavaalani (2)
Nee Suvaarthanu Ilalo Chaataalani
Aashatho Nee Korakai Ne Vechiyuntini – (2)
Yesayyaa Yesayyaa Naa Praanam Neevayyaa
Neekannaa Ee Lokaana Naakevarunnaarayyaa (2)
||Idhe Naa||

Prathi Vaaru Neevaipu Thiragaalani
Prathi Vaari Mokaalu Vangaalani (2)
Prathi Naaluka Ninne Sthuthiyinchaalani (2)
Prathi Aathma Praardhanalo Nindaalani
Aashatho Nee Korakai Ne Vechiyuntini – (2)
Yesayyaa Yesayyaa Naa Praanam Neevayyaa
Neekannaa Ee Lokaana Naakevarunnaarayyaa (2)
||Idhe Naa||

Prathi Chota Nee Paata Paadaalani
Prathi Chota Nee Suvaartha Cheraalani (2)
Prathi Vaaraiki Rakshana Kaavaalani (2)
Prathi Vaaru Nee Sannidhi Cheraalani
Aashatho Nee Korakai Ne Vechiyuntini – (2)
Yesayyaa Yesayyaa Naa Praanam Neevayyaa
Neekannaa Ee Lokaana Naakevarunnaarayyaa (2)
||Idhe Naa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Idhe Naa Hrudhaya Vaanchana."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Idhe Naa Hrudhaya Vaanchana."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
