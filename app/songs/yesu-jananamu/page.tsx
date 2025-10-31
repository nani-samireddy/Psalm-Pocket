import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Yesu Jananamu."
}

export default function SongPage() {
  const teluguTitle = "యేసు జననము"
  const englishTitle = "Yesu Jananamu."
  const teluguLyrics = `యేసు జననము లోకానికెంతో వరము
ఆనంద గానాల క్రిస్మస్ దినము (2)
ఆహాహహా హల్లెలూయా… ఓహోహొహో హోసన్నా (2)
బెత్లెహేములో పశులపాకలో
పొత్తిళ్ళలో మరియ ఒడిలో (2)
పవళించినాడు ఆనాడు
నీ హృదిని కోరాడు నేడు (2)
||ఆహాహహా||

గొల్లలంతా పూజించిరి
జ్ఞానులంతా ఆరాధించిరి (2)
అర్పించుము నీ హృదయం
ఆరాధించుము ప్రభు యేసున్ (2)
||ఆహాహహా||


`
  const englishLyrics = `Yesu Jananamu Lokaanikentho Varamu
Aananda Gaanaala Christmas Dinamu (2)
Aahaahahaa Hallelooyaa… Ohohohoo Hosannaa (2)
Bethlehemulo Pashulapaakalo
Poththillalo Mariya Odilo (2)
Pavalinchinaadu Aanaadu
Nee Hrudini Koraadu Nedu (2)
||Aahaahahaa||

Gollalanthaa Poojinchiri
Gnaanulanthaa Aaraadhinchiri (2)
Arpinchumu Nee Hrudayam
Aaraadhinchumu Prabhu Yesun (2)
||Aahaahahaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Yesu Jananamu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Yesu Jananamu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
