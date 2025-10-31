import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Samayamide Samayamide."
}

export default function SongPage() {
  const teluguTitle = "సమయమిదే సమయమిదే"
  const englishTitle = "Samayamide Samayamide."
  const teluguLyrics = `సమయమిదే సమయమిదే
సంఘమా సమయమిదే
సీయోనులో చేరుటకు
సంఘమా సమయమిదే
||సమయమిదే||

చూడుము భూమి మీద
పాప చీకటి క్రమ్మియున్నది
జ్యోతివలె జీవించుము
జీవ వాక్యం పట్టుకొని
||సమయమిదే||

సీయోనులో వశించు
సర్వశక్తుడు నీ ద్వారా
శోధింప ఈ దినము
మార్పునొందుము స్ఫటికముగా
||సమయమిదే||

పిలుపుకు తగినట్లుగా
నీవు నడువుము ప్రభు యేసుతో
ప్రేమలోనే నిలువుము
నిత్యజీవము చేపట్టుము
||సమయమిదే||

సీయోను రారాజు
నిన్ను చూచి ఏతెంచెదరు
మహిమగల కిరీటము
నీకు ఆయన ఇచ్చెదరు
||సమయమిదే||


`
  const englishLyrics = `Samayamide Samayamide
Sanghamaa Samayamide
Seeyonulo Cherutaku
Sanghamaa Samayamide
||Samayamide||

Choodumu Bhoomi Meeda
Paapa Cheekati Krammiyunnadi
Jyothivale Jeevinchumu
Jeeva Vaakyam Pattukoni
||Samayamide||

Seeyonulo Vasinchu
Sarvashakthudu Nee Dwaaraa
Shodimpa Ee Dinamu
Maarpunondumu Spatikamugaa
||Samayamide||

Pilupuku Thaginatlugaa
Neevu Naduvumu Prabhu Yesutho
Premalone Niluvumu
Nithyajeevamu Chepattumu
||Samayamide||

Seeyonu Raaraaju
Ninnu Choochi Ethenchedaru
Mahimagala Kireetamu
Neeku Aayana Ichchedaru
||Samayamide||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Samayamide Samayamide."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Samayamide Samayamide."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
