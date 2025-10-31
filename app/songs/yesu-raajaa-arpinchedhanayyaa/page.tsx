import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Yesu Raajaa Arpinchedhanayyaa."
}

export default function SongPage() {
  const teluguTitle = "యేసు రాజా అర్పించెదనయ్యా"
  const englishTitle = "Yesu Raajaa Arpinchedhanayyaa."
  const teluguLyrics = `యేసు రాజా…
అర్పించెదనయ్యా నా జీవితం (2)
||యేసు రాజా||

పాపములో చిక్కిన నన్ను
శిక్షకు పాత్రగా నిలచిన నన్ను (2)
విడిపించెనయ్యా నీ ప్రేమ బంధం (2)
రమ్మని పిలిచావు
అయ్యా.. నీ సన్నిధిలో నిలిపావు
||యేసు రాజా||

నీ ఆత్మతో ఆకర్షించి
నీ కృపతో నను వెంబడించి (2)
ఏర్పరిచితివయ్యా నీ సాక్షిగాను (2)
ఎలుగెత్తి చాటెదను
అయ్యా.. నీ ఆత్మలో సాగెదను
||యేసు రాజా||

అర్పించెదనయ్యా నీకే
నా ఈ శేష జీవితం

`
  const englishLyrics = `Yesu Raajaa…
Arpinchedhanayyaa Naa Jeevitham (2)
||Yesu Raajaa||

Paapamulo Chikkina Nannu
Shikshaku Paathraga Nilachina Nannu (2)
Vidipinchenayyaa Nee Prema Bandham (2)
Rammani Pilichaavu
Ayyaa.. Nee Sannidhilo Nilipaavu
||Yesu Raajaa||

Nee Aathmatho Aakarshinchi
Nee Krupatho Nanu Vembadinchi (2)
Erparichithivayyaa Nee Saakshigaanu (2)
Elugetthi Chaatedhanu
Ayyaa.. Nee Aathmalo Saagedhanu
||Yesu Raajaa||

Arpinchedhanayyaa Neeke
Naa Ee Shesha Jeevitham

`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Yesu Raajaa Arpinchedhanayyaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Yesu Raajaa Arpinchedhanayyaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
