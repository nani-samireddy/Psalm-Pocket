import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Intha Kaalam."
}

export default function SongPage() {
  const teluguTitle = "ఇంత కాలం"
  const englishTitle = "Intha Kaalam."
  const teluguLyrics = `ఇంత కాలం నీదు కృపలో కాచిన దేవా (2)
ఇకను కూడా మాకు తోడు నీడ నీవే కదా (2)
||ఇంత కాలం||

ఎన్ని ఏళ్ళు గడచినా – ఎన్ని తరాలు మారినా (2)
మారని వీడని ప్రేమే నీదయ్యా
మార్చిన నా జీవితం నీకే యేసయ్యా (2)
||ఇంత కాలం||

నీవు చేసిన మేలులు – తలచుకుందును అనుదినం (2)
నా స్తుతి స్తోత్రము నీకే యేసయ్యా
వేరుగా ఏమియు చెల్లించలేనయ్యా (2)
||ఇంత కాలం||

దూరమైతిరి ఆప్తులు – విడచిపోతిరి నా హితులు (2)
శోధన వేదన తీర్చిన యేసయ్యా
తల్లిలా తండ్రిలా కాచిన యేసయ్యా (2)
||ఇంత కాలం||



`
  const englishLyrics = `Intha Kaalam Needu Krupalo – Kaachina Devaa (2)
Ikanu Kooda Maaku Thodu – Needa Neeve Kadaa (2)
||Intha Kaalam||

Enni Aellu Gadachinaa – Enni Tharaalu Maarinaa (2)
Maarani Veedani Preme Needayyaa
Maarchina Naa Jeevitham Neeke Yesayyaa (2)
||Intha Kaalam||

Neevu Chesina Melulu – Thalachukundunu Anudinam (2)
Naa Sthuthi Sthothramu Neeke Yesayyaa
Verugaa Emiyu Chellinchalenayyaa (2)
||Intha Kaalam||

Dooramaithiri Aapthulu – Vidachi Pothiri Naa Hithulu (2)
Shodhana Vedana Theerchina Yesayyaa
Thalli laa Thandrilaa Kaachina Yesayyaa (2)
||Intha Kaalam||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Intha Kaalam."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Intha Kaalam."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
