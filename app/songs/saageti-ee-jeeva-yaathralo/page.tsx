import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Saageti Ee Jeeva Yaathralo."
}

export default function SongPage() {
  const teluguTitle = "సాగేటి ఈ జీవ యాత్రలో"
  const englishTitle = "Saageti Ee Jeeva Yaathralo."
  const teluguLyrics = `
సాగేటి ఈ జీవ యాత్రలో
రేగేను పెను తుఫానులెన్నో (2)
ఆదరించవా నీ జీవ వాక్కుతో
సేదదీర్చవా నీ చేతి స్పర్శతో (2)
యేసయ్యా.. ఓ మెసయ్యా
హల్లెలూయా నీకే స్తోత్రమయా (2)
||సాగేటి||

సుడి గాలులెన్నో లోక సాగరాన
వడిగా నను లాగి పడద్రోసే సమయాన (2)
నడిపించగలిగిన నా చుక్కాని నీవే (2)
విడిపించగలిగిన నాకున్న దిక్కు నీవే (2)
||యేసయ్యా||

వడ గాటులెన్నో నా పయనములోన
నడవలేక సొమ్మసిల్ల చేసే సమయాన (2)
తడబాటును సరి చేసే ప్రేమ మూర్తి నీవే (2)
కడవరకు నడిపే ఇమ్మానుయేలు నీవే (2)
||యేసయ్యా||

అలల శ్రమలెన్నో బ్రతుకు నావపైన
చెలరేగి విలవిలలాడించే సమయాన (2)
నిలబెట్టి బలపరిచే బలవంతుడ నీవే (2)
కలవరమును తొలగించే కన్న తండ్రి నీవే (2)
||యేసయ్యా||



`
  const englishLyrics = `
Saageti Ee Jeeva Yaathralo
Regenu Penu Thuphaanulenno (2)
Aadarinchavaa Nee Jeeva Vaakkutho
Sedadeerchavaa Nee Chethi Sparshatho (2)
Yesayyaa.. O Mesayyaa
Hallelooyaa Neeke Sthothramayaa (2)
||Saageti||

Sudi Gaalulenno Loka Saagaraana
Vadigaa Nanu Laagi Padadrose Samayaana (2)
Nadipinchagaligina Naa Chukkaani Neeve (2)
Vidipinchagaligina Naakunna Dikku Neeve (2)
||Yesayyaa||

Vada Gaatulenno Naa Payanamulona
Nadavaleka Sommasilla Chese Samayaana (2)
Thadabaatunu Sari Chese Prema Moorthi Neeve (2)
Kadavaraku Nadipe Immaanuyelu Neeve (2)
||Yesayyaa||

Alala Shramalenno Brathuku Naavapaina
Chelaregi Vilavilalaadinche Samayaana (2)
Nilabetti Balapariche Balavanthuda Neeve (2)
Kalavaramunu Tholginche Kanna Thandri Neeve (2)
||Yesayyaa||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Saageti Ee Jeeva Yaathralo."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Saageti Ee Jeeva Yaathralo."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
