import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Endaro Endaru Endaro."
}

export default function SongPage() {
  const teluguTitle = "ఎందరో ఎందరు ఎందరో"
  const englishTitle = "Endaro Endaru Endaro."
  const teluguLyrics = `ఎందరో… ఎందరు ఎందరో…
యేసుని ఎరుగనివారు చెబుతారా వారికి మీరు
రాయబారులై బారులు తీరి తరలండి
క్రీస్తుకు రాయబారులై సిలువ ధ్వజం చేబూనండి
వందలు వేలు ఏళ్ళు గడుస్తున్నాయి
సువార్త అందని స్థలాలు ఎన్నో ఉన్నాయి (2)
||ఎందరో||

పల్లె పల్లెలో పట్టణాలలో క్రీస్తు మార్గమే చూపుదాం
పల్లె పల్లెలో పట్టణాలలో యేసు వార్తనే చాటుదాం
వాగులు వంకలు దాటుదాం
యేసు సిలువ ప్రేమనే చాటుదాం (2)
||వందలు||



`
  const englishLyrics = `Endaro.. Endaru Endaro..
Yesuni Erugani Vaaru Chebuthaaraa Vaariki Meeru
Raayabaarulai Baarulu Theeri Tharalandi
Kreesthuku Raayabaarulai Siluva Dhwajam Cheboonandi
Vandalu Velu Aellu Gadusthunnaayi
Suvaartha Andani Sthalaalu Enno Unnaayi (2)
||Endaro||

Palle Pallelo Pattanaalalo Kreesthu Maargame Chaatudaam
Palle Pallelo Pattanaalalo Yesu Vaarthane Chaatudaam
Vaagulu Vankalu Daatudaam
Yesu Siluva Premane Chaatudaam (2)
||Vandalu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Endaro Endaru Endaro."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Endaro Endaru Endaro."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
