import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Raajulaku Raaju Puttenannayya."
}

export default function SongPage() {
  const teluguTitle = "రాజులకు రాజు పుట్టేనయ్య"
  const englishTitle = "Raajulaku Raaju Puttenannayya."
  const teluguLyrics = `రాజులకు రాజు పుట్టెనన్నయ్య (2)
రారే చూడ మనమేగుదామన్నయ్య (2)
||రాజులకు||

యుదాయనే దేశమందన్నయ్య (2)
యూదులకు గొప్ప రాజు పుట్టెనన్నయ్య (2)
||రాజులకు||

తారన్ జూచి తూర్పు జ్ఞానులన్నయ్య (2)
తరలినారే వారు బెత్లెహేమన్నయ్య (2)
||రాజులకు||

బంగారము సాంబ్రాణి బోళమన్నయ్య (2)
బాగుగాను శ్రీ యేసు కీయరన్నయ్య (2)
||రాజులకు||

ఆడుదాము పాడుదామన్నయ్య (2)
వేడుకతో మనమేగుదామన్నయ్య (2)
||రాజులకు||


`
  const englishLyrics = `Raajulaku Raaju Puttenannayya (2)
Raare Chooda Manamelludaamannayya (2)
||Raajulaku||

Yudaayane Deshamandannayya (2)
Yudulaku Goppa Raaju Puttenannayya (2)
||Raajulaku||

Thaaran Joochi Thoorpu Gnaanulannayya (2)
Tharalinaare Vaaru Bethlehemannayya (2)
||Raajulaku||

Bangaaramu Saambraani Bolamannayya (2)
Baagugaanu Sree Yesu Keeyarannayya (2)
||Raajulaku||

Aadudaamu Paadudaamannayya (2)
Vedukatho Manamelludaamannayya (2)
||Raajulaku||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Raajulaku Raaju Puttenannayya."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Raajulaku Raaju Puttenannayya."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
