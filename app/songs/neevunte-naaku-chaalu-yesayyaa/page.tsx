import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Neevunte Naaku Chaalu Yesayyaa."
}

export default function SongPage() {
  const teluguTitle = "నీవుంటే నాకు చాలు యేసయ్యా"
  const englishTitle = "Neevunte Naaku Chaalu Yesayyaa."
  const teluguLyrics = `నీవుంటే నాకు చాలు యేసయ్యా
నీవెంటే నేను ఉంటానేసయ్యా (2)
నీ మాట చాలయ్యా నీ చూపు చాలయ్యా
నీ తోడు చాలయ్యా నీ నీడ చాలయ్యా (2)
||నీవుంటే||

ఎన్ని బాధలున్ననూ ఇబ్బందులైననూ
ఎంత కష్టమొచ్చినా నిష్టూరమైననూ (2)
||నీ మాట||

బ్రతుకు నావ పగిలినా కడలి పాలైననూ
అలలు ముంచి వేసినా ఆశలు అనగారినా (2)
||నీ మాట||

ఆస్తులన్నీ పోయినా అనాథగా మిగిలినా
ఆప్తులే విడనాడినా ఆరోగ్యం క్షీణించినా (2)
||నీ మాట||

నీకు ఇలలో ఏదియు లేదు అసాధ్యము
నీదు కృపతో నాకేమియు కాదిల సమానము (2)
||నీ మాట||


`
  const englishLyrics = `Neevunte Naaku Chaalu Yesayyaa
Neevente Nenu Untaanesayyaa (2)
Nee Maata Chaalayyaa Nee Choopu Chaalayyaa
Nee Thodu Chaalayyaa Nee Needa Chaalayyaa (2)
||Neevunte||

Enni Bhaadhalunnanoo Ibbandulainanoo
Entha Kashtamochchinaa Nishtooramainanoo (2)
||Nee Maata||

Brathuku Naava Pagilinaa Kadali Paalainanoo
Alalu Munchi Vesinaa Aashalu Anagaarinaa (2)
||Nee Maata||

Aasthulanni Poyinaa Anaathagaa Migilinaa
Aapthule Vidanaadinaa Aarogyam Ksheeninchinaa (2)
||Nee Maata||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Neevunte Naaku Chaalu Yesayyaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Neevunte Naaku Chaalu Yesayyaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
