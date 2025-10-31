import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Yesu Raajaa Neeke."
}

export default function SongPage() {
  const teluguTitle = "యేసు రాజా నీకే"
  const englishTitle = "Yesu Raajaa Neeke."
  const teluguLyrics = `యేసు రాజా నీకే
ఈ స్తుతి ఆరాధన
నా యేసు రాజా నీకే
నా స్తుతి సంకీర్తన
ఆరాధన స్తుతి ఆరాధన
సంకీర్తన స్తుతి స్తోత్రార్పణ (2)
||యేసు||

నీ మాటలో కరుణ
నీ చూపులో ఆదరణ
నీ ప్రేమలో రక్షణ
నీ కుడి చేతిలో దీవెన (2)
నీతోనే నిత్యానుబంధము
నీవే నా జీవిత గమ్యము (2)
||ఆరాధన||

జలములలో నే వెళ్లినా
అగ్నిలో నడిచినా
సుడి గాలులే ఎదురైనా
పెను తుఫానే చెలరేగినా (2)
నీ నామమే నను ధైర్యపరచును
నీ మాటలే నన్నాదరించును (2)
||ఆరాధన||


`
  const englishLyrics = `Yesu Raajaa Neeke
Ee Sthuthi Aaraadhana
Naa Yesu Raajaa Neeke
Naa Sthuthi Sankeerthana
Aaraadhana Sthuthi Aaraadhana
Sankeerthana Sthuthi Sthothraarpana (2)
||Yesu||

Nee Maatalo Karuna
Nee Choopulo Aadharana
Nee Premalo Rakshana
Nee Kudi Chethilo Deevna (2)
Neethone Nithyaanubandhamu
Neeve Naa Jeevitha Gamyamu (2)
||Aaraadhana||

Jalamulalo Ne Vellinaa
Agnilo Nadachinaa
Sudi Gaalule Edurainaa
Penu Thuphaane Chelareginaa (2)
Nee Naamame Nanu Dhairyaparachunu
Nee Maatale Nannaadharinchunu (2)
||Aaraadhana||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Yesu Raajaa Neeke."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Yesu Raajaa Neeke."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
