import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Gira Gira Thirigi."
}

export default function SongPage() {
  const teluguTitle = "గిర గిర తిరిగి"
  const englishTitle = "Gira Gira Thirigi."
  const teluguLyrics = `గిర గిర తిరిగి తిరిగి తిరిగి
తిరిగి తిరిగి తిరిగి తిరిగి
నెమలి వలె నే ఆడెద
గల గల పారే పారే పారే
పారే పారే పారే పారే
అలల వలె నే పొంగెద
తెల్లని వస్త్రము ధరియించెద
దేవుని మహిమకై జీవించెద
ఈ సౌందర్యము నా దేవునిదే
నా దేవుని మహిమకే నే వాడెద
గిర గిర తిరిగి తిరిగి తిరిగి
తిరిగి తిరిగి తిరిగి తిరిగి
నెమలి వలె నే ఆడెద
గల గల పారే పారే పారే
పారే పారే పారే పారే
అలల వలె నే పొంగెద
యేసుని శిష్యునిగా ఉండెద
ఆయన సువార్తనే చాటెద
పరలోకముకై వేచియుండెదా
జీవ కిరీటము నే పొందెద
||గిర||


`
  const englishLyrics = `Gira Gira Thirigi Thirigi Thirigi
Thirigi Thirigi Thirigi Thirigi
Nemali Vale Ne Aadeda
Gala Gala Paare Paare Paare
Paare Paare Paare Paare
Alala Vale Ne Pongeda
Thellani Vasthramu Dhariyincheda
Devuni Mahimakai Jeevincheda
Ee Soundaryamu Naa Devunide
Naa Devuni Mahimake Ne Vaadeda
Gira Gira Thirigi Thirigi Thirigi
Thirigi Thirigi Thirigi Thirigi
Nemali Vale Ne Aadeda
Gala Gala Paare Paare Paare
Paare Paare Paare Paare
Alala Vale Ne Pongeda
Yesuni Shishyunigaa Undeda
Aayana Suvaarthane Chaateda
Paralokamukai Vechiyundeda
Jeeva Kireetamu Ne Pondeda
||Gira||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Gira Gira Thirigi."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Gira Gira Thirigi."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
