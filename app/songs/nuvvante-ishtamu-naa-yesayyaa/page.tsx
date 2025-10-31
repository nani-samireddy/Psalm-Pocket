import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Nuvvante Ishtamu Naa Yesayyaa."
}

export default function SongPage() {
  const teluguTitle = "నువ్వంటే ఇష్టము నా యేసయ్యా"
  const englishTitle = "Nuvvante Ishtamu Naa Yesayyaa."
  const teluguLyrics = `నీకు ఇష్టముగా ఇలలో నే ఉండాలని
ఎంత కష్టమైనా నీలోనే ఉండాలని
ఆశతో ఉన్నాను నా యేసయ్యా
ఆశలు తీర్చే నా మెస్సయ్యా (2)
నువ్వంటే ఇష్టము నా యేసయ్యా
నాతో నువ్వుంటే ఇష్టము నా మెస్సయ్యా (2)
నీ వెంటే నేను నడవాలని
నీ ఇంటిలోనికి రావాలని (2)
నీ వాక్యపు రుచి నాకు చూపావయ్యా
నీ వాత్సల్యతతో నను నింపావయ్యా (2)
అందుకేనయ్యా నువ్వంటే నాకిష్టం
అందుకోవయ్యా నాలోని నీ ఇష్టం (2)
||నువ్వంటే||

ఎన్నో శోధనలు ఎన్నెన్నో శ్రమలతో
ఈ లోకంలో నే పడియుండగా (2)
నీ కృపచేత నను నీవు నిలిపావయ్యా
నీ కరుణతో నను నీవు నడిపావయ్యా (2)
అందుకేనయ్యా నువ్వంటే నాకిష్టం
అందుకోవయ్యా నాలోని నీ ఇష్టం (2)
||నువ్వంటే||


`
  const englishLyrics = `Neeku Ishtamugaa Ilalo Ne Undaalani
Entha Kashtamainaa Neelone Undaalani
Aashatho Unnaanu Naa Yesayyaa
Aashalu Theerche Naa Messaiah (2)
Nuvvante Ishtamu Naa Yesayya
Naatho Nuvvunte Ishtamu Naa Messaiah (2)
Nee Vente Nenu Nadavaalani
Nee Intiloniki Raavaalani (2)
Nee Vaakyapu Ruchi Naaku Choopaavayyaa
Nee Vaathsalyathatho Nanu Nimpaavayyaa (2)
Andukenayyaa Nuvvante Naakishtam
Andukovayyaa Naaloni Nee Ishtam (2)
||Nuvvante||

Enno Shodhanalu Ennenno Shramalatho
Ee Lokamlo Ne Padiyundagaa (2)
Nee Krupachetha Nanu Neevu Nilipaavayyaa
Nee Karunatho Nanu Neevu Nadipaavayyaa (2)
Andukenayyaa Nuvvante Naakishtam
Andukovayyaa Naaloni Nee Ishtam (2)
||Nuvvante||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Nuvvante Ishtamu Naa Yesayyaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Nuvvante Ishtamu Naa Yesayyaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
