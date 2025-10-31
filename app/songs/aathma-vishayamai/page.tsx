import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Aathma Vishayamai."
}

export default function SongPage() {
  const teluguTitle = "ఆత్మ విషయమై"
  const englishTitle = "Aathma Vishayamai."
  const teluguLyrics = `
ఆత్మ విషయమై దీనులైన వారు ధన్యులు
పరలోక రాజ్యము వారిది (2)
దుఃఖ పడు వారలు ధన్యులు
వారు ఓదార్చబడుదురు (2)
సాత్వికులైన వారు ధన్యులు
వారు భూలోకమును స్వతంత్రించుకొందురు  (2)
||ఆత్మ||

నీతిని ఆశించువారు ధన్యులు
వారు తృప్తిపరచబడుదురు (2)
కనికరము గలవారు ధన్యులు
వారు దేవుని కనికరము పొందుదురు (2)
||ఆత్మ||

హృదయ శుద్ధి గలవారు ధన్యులు
వారు దేవుని చూచెదరు (2)
సమాధాన పరచువారు ధన్యులు
వారు దేవుని కుమారులనబడుదురు (2)
||ఆత్మ||



`
  const englishLyrics = `
Aathma Vishayamai Deenulaina Vaaru Dhanyulu
Paraloka Raajyamu Vaaridi (2)
Dukha Padu Vaaralu Dhanyulu
Vaaru Odaarchabaduduru (2)
Saathvikulaina Vaaru Dhanyulu
Vaaru Bhoolokamunu Swathanthrinchukonduru (2)
||Aathma||

Neethini Aashinchuvaaru Dhanyulu
Vaaru Thrupthiparachabaduduru (2)
Kanikaramu Galavaaru Dhanyulu
Vaaru Devuni Kanikaramu Ponduduru (2)
||Aathma||

Hrudaya Shuddhi Galavaaru Dhanyulu
Vaaru Devuni Choochedaru (2)
Samaadhaana Parachuvaaru Dhanyulu
Vaaru Devuni Kumaarulanabaduduru (2)
||Aathma||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Aathma Vishayamai."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Aathma Vishayamai."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
