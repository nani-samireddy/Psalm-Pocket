import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Vidheyathake Ardhamu Cheppina."
}

export default function SongPage() {
  const teluguTitle = "విధేయతకే అర్ధము చెప్పిన"
  const englishTitle = "Vidheyathake Ardhamu Cheppina."
  const teluguLyrics = `విధేయతకే అర్ధము చెప్పిన వినయ మనస్కుడా
విధేయులుగా ఉండ మాదిరి చూపిన మనుజ కొమరుడా
అవిధేయత తొలగించుమయ్యా
నీ దీన మనస్సు కలిగించుమయ్యా (2)
||విధేయతకే||

పరిచర్య చేయుటకే ధరణికి వచ్చిన త్యాగమూర్తివి
ప్రతి చర్య జరిగించక పగవారిని క్షమియించిన ప్రేమ దీప్తివి (2)
సిలువ మరణము పొందునంతగా నీవే తగ్గించుకొంటివి (2)
అధికముగా హెచ్చింపబడితివి (2)
||అవిధేయత||

పరిపూర్ణమైన భయ భక్తులతో తండ్రికి లోబడితివి
ప్రతి విషయములో పంపిన వాని చిత్తము నెరవేర్చితివి (2)
శ్రమలు పొంది యాజకుడని దేవునిచే పిలువబడితివి (2)
రక్షణకు కారకుడవైతివి (2)
||అవిధేయత||


`
  const englishLyrics = `
Vidheyathake Ardhamu Cheppina Vinaya Manaskudaa
Vidheyulugaa Unda Maadiri Choopina Manuja Komarudaa
Avidheyatha Tholaginchumayyaa
Nee Deena Manassu Kaliginchumayyaa (2)
||Vidheyathake||

Paricharya Cheyutake Dharaniki Vachchina Thyaagamoorthivi
Prathi Charya Jariginchaka Pagavaarini Kshamiyinchina Prema Deepthivi (2)
Siluva Maranamu Pondunanthagaa Neeve Thagginchukontivi (2)
Adhikamugaa Hechchimpabadithivi (2)
||Avidheyatha||

Paripoornamaina Bhaya Bhakthulatho Thandriki Lobadithivi
Prathi Vishayamulo Pampina Vaani Chitthamu Neraverchithivi (2)
Shramalu Pondi Yaajakudani Devuniche Piluvabadithivi (2)
Rakshanaku Kaarakudavaithivi (2)
||Avidheyatha||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Vidheyathake Ardhamu Cheppina."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Vidheyathake Ardhamu Cheppina."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
