import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Kalvari Girilona Silvalo."
}

export default function SongPage() {
  const teluguTitle = "కల్వరిగిరిలోన సిల్వలో"
  const englishTitle = "Kalvari Girilona Silvalo."
  const teluguLyrics = `కల్వరిగిరిలోన సిల్వలో శ్రీయేసు
పలు బాధలొందెను – ఘోరబాధలు పొందెను (2)
నీ కోసమే అది నా కోసమే (2)
ప్రతివానికి రూపు నిచ్చె
అతనికి రూపు లేదు (2)
పదివేలలో అతిప్రియుడు
పరిహాసములనొందినాడు (2)
||నీ కోసమే||

వధ చేయబడు గొర్రెవలె
బదులేమీ పలుకలేదు (2)
దూషించు వారిని చూచి
దీవించి క్షమియించె చూడు (2)
||నీ కోసమే||

సాతాను మరణమున్ గెల్చి
పాతాళ మందు గూల్చి (2)
సజీవుడై లేచినాడు
స్వర్గాన నిను చేర్చినాడు (2)
||నీ కోసమే||


`
  const englishLyrics = `Kalvari Girilona Silvalo Shree Yesu
Palu Baadhalondenu – Ghora Baadhalu Pondednu (2)
Nee Kosame Adi Naa Kosame (2)
Prathivaaniki Roopu Nichche
Athaniki Roopu Ledu (2)
Padivelalo Athipriyudu
Parihaasamulanondinaadu (2)
||Nee Kosame||

Vadha Cheyabadu Gorre Vale
Badulemi Palukaledu (2)
Dooshinchu Vaarini Choochi
Deevinchi Kshamiyinche Choodu (2)
||Nee Kosame||

Saathaanu Maranamun Gelchi
Paathaalamandu Goolchi (2)
Sajeevudai Lechinaadu
Swargaana Ninu Cherchinaadu (2)
||Nee Kosame||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Kalvari Girilona Silvalo."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Kalvari Girilona Silvalo."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
