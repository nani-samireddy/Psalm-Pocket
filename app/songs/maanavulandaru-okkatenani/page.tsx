import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Maanavulandaru Okkatenani."
}

export default function SongPage() {
  const teluguTitle = "మానవులందరు ఒక్కటేనని"
  const englishTitle = "Maanavulandaru Okkatenani."
  const teluguLyrics = `మానవులందరు ఒక్కటేనని
మదిలో మన దేవుడు ఒక్కడేనని (2)
అందరు అందురు – వీనుల విందుగా (2)
(మరి) లోకాన జరిగేది మార్పుగా (2)
||మానవులందరు||

క్రీస్తు సిలువకు సాక్షులమందురు
సాక్ష్యములిచ్చినా సాకులు మానరు (2)
ప్రార్ధనకొచ్చినా పాపం మానరు (2)
ప్రభువేల వానిని క్షమియించును
మరి వారేల క్షమియింపబడుదురు
||మానవులందరు||

మార్పులు చెందినా మాటలు మారవు
మనుషులు కలిసినా మనసులు కలువవు (2)
చేతులు కలిపినా హృదయం కలవదు (2)
పైపైకి వందనంబులనుదురు
మరి వారేల నీతిమంతులవుదురు
||మానవులందరు||


`
  const englishLyrics = `Maanavulandaru Okkatenani
Madilo Mana Devudu Okkadenani (2)
Andaru Anduru – Veenula Vindugaa (2)
(Mari) Lokaana Jarigedi Maarpugaa (2)
||Maanavulandaru||

Kreesthu Siluvaku Saakshulamanduru
Saakshyamulichchinaa Saakulu Maanaru (2)
Praardhanakochchinaa Paapam Maanaru (2)
Prabhuvela Vaanini Kshamiyinchunu
Mari Vaarela Kshamyimpabaduduru
||Maanavulandaru||

Maarpulu Chendinaa Maatalu Maaravu
Manushulu Kalisinaa Manasulu Jaluvavu (2)
Chethulu Kalipinaa Hrudayam Kaluvadu (2)
Paipaiki Vandanambulanuduru
Mari Vaarela Neethimanthulavuduru
||Maanavulandaru||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Maanavulandaru Okkatenani."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Maanavulandaru Okkatenani."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
