import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Aahaa Aanandame."
}

export default function SongPage() {
  const teluguTitle = "ఆహా ఆనందమే"
  const englishTitle = "Aahaa Aanandame."
  const teluguLyrics = `ఆహా ఆనందమే మహా సంతోషమే
యేసు పుట్టె ఇలలో (2)
ఆనందమే మహా సంతోషమే
యేసు పుట్టె ఇలలో (2)
||ఆహా||

యెషయా ప్రవచనము నేడు రుజువాయే
జన్మించె కుమారుండు కన్య గర్భమందున (2)
||ఆనందమే||

మీకా ప్రవచనము నేడు రుజువాయే
ఇశ్రాయేల్ నేలెడివాడు జన్మించె బెత్లేహేమున (2)
||ఆనందమే||

తండ్రి వాగ్ధానం నేడు నెరవేరే
దేవుని బహుమానం శ్రీ యేసుని జన్మము (2)
||ఆనందమే||


`
  const englishLyrics = `Aahaa Aanandame Mahaa Santhoshame
Yesu Putte Ilalo (2)
Aanandame Mahaa Santhoshame
Yesu Putte Ilalo (2)
||Aahaa||

Yeshayaa Pravachanamu Nedu Rujuvaaye
Janminche Kumaarundu Kanya Garbhamanduna (2)
||Aanandame||

Meekaa Pravachanamu Nedu Rujuvaaye
Ishraayel Neledivaadu Janminche Bethlehemuna (2)
||Aanandame||

Thandri Vaagdhaanam Nedu Neravere
Devuni Bahumaanam Shree Yesuni Janmamu (2)
||Aanandame||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Aahaa Aanandame."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Aahaa Aanandame."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
