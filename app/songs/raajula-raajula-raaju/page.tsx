import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Raajula Raajula Raaju."
}

export default function SongPage() {
  const teluguTitle = "రాజుల రాజుల రాజు"
  const englishTitle = "Raajula Raajula Raaju."
  const teluguLyrics = `
రాజుల రాజుల రాజు
సీయోను రారాజు (2)
సీయోను రారాజు నా యేసు
పైనున్న యెరూషలేము నా గృహము (2)
తల్లి గర్భము నుండి వేరు చేసి
తండ్రి ఇంటి నుండి నన్ను పిలచి (2)
సీయోను కొరకే నన్ను ఏర్పరచిన
సీయోను రారాజు నా యేసు (2)
||రాజుల||

నిషేధించబడిన రాయి
సీయోనులో మూల రాయి (2)
ఎన్నిక లేని నన్ను ఎన్నుకొనిన
సీయోను రారాజు నా యేసు (2)
||రాజుల||



`
  const englishLyrics = `
Raajula Raajula Raaju
Seeyonu Raaraaju (2)
Seeyonu Raaraaju Naa Yesu
Painunna Yerushalemu Naa Gruhamu (2)
Thalli Garbhamu Nundi Veru Chesi
Thandri Inti Nundi Nannu Pilachi (2)
Seeyonu Korake Nannu Erparachina
Seeyonu Raaraaju Naa Yesu (2)
||Raajula||

Nishedhinchabadina Raayi
Seeyonulo Moola Raayi (2)
Ennika Leni Nannu Ennukonina
Seeyonu Raaraaju Naa Yesu (2)
||Raajula||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Raajula Raajula Raaju."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Raajula Raajula Raaju."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
