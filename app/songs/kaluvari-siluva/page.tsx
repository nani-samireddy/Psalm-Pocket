import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Kaluvari Siluva."
}

export default function SongPage() {
  const teluguTitle = "కలువరి సిలువ"
  const englishTitle = "Kaluvari Siluva."
  const teluguLyrics = `కలువరి సిలువ సిలువలో విలువ
నాకు తెలిసెనుగా
కలుషము బాపి కరుణను చూపి
నన్ను వెదికెనుగా (2)
అజేయుడా విజేయుడా
సజీవుడా సంపూర్ణుడా (2)
||కలువరి||

కష్టాలలోన నష్టాలలోన
నన్నాదుకొన్నావయ్యా
వ్యాధులలోన బాధలలోన
కన్నీరు తుడిచావయ్యా (2)
మధురమైన నీ ప్రేమ
మరువగలనా ఆ ప్రేమ (2)
అనుక్షణం నీ ఆలోచన
నిరంతరము నాకు నీవిచ్చిన
||కలువరి||

పాపానికైనా శాపానికైనా
రక్తాన్ని కార్చావయ్యా
దోషానికైనా ద్వేషానికైనా
మరణించి లేచావయ్యా (2)
మధురమైన నీ ప్రేమ
మరువగలనా ఆ ప్రేమ (2)
అనుక్షణం నీ ఆలోచన
నిరంతరము నాకు నీవిచ్చిన
||కలువరి||


`
  const englishLyrics = `Kaluvari Siluva Siluvalo Viluva
Naaku Thelisenugaa
Kalushamu Baapi Karunanu Choopi
Nannu Vedikenugaa (2)
Ajeyudaa Vijeyudaa
Sajeevudaa Sampoornudaa (2)
||Kaluvari||

Kashtaalalona Nashtaalalona
Nanaadukonnavayyaa
Vyaadhulalona Baadhalalona
Kanneeru Thudichaavayyaa (2)
Madhuramaina Nee Prema
Maruvagalanaa Aa Prema (2)
Anukshanam Nee Aalochana
Nirantharamu Naaku Neevichchina
||Kaluvari||

Paapaanikainaa Shaapaanikainaa
Rakthaanni Kaarchaavayyaa
Doshaanikainaa Dweshaanikainaa
Maraninchi Lechaavayyaa (2)
Madhuramaina Nee Prema
Maruvagalanaa Aa Prema (2)
Anukshanam Nee Aalochana
Nirantharamu Naaku Neevichchina
||Kaluvari||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Kaluvari Siluva."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Kaluvari Siluva."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
