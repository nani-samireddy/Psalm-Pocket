import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Aadhaaram Neevenayyaa."
}

export default function SongPage() {
  const teluguTitle = "ఆధారం నీవేనయ్యా"
  const englishTitle = "Aadhaaram Neevenayyaa."
  const teluguLyrics = `ఆధారం నీవేనయ్యా (2)
కాలం మారినా కష్టాలు తీరినా
కారణం నీవేనయ్యా
యేసయ్యా కారణం నీవేనయ్యా
||ఆధారం||

లోకంలో ఎన్నో జయాలు
చూసాను నేనింత కాలం (2)
అయినను ఎందుకో నెమ్మది లేదు (2)
సమాధానం కొదువైనది
యేసయ్యా సమాధానం కొదువైనది
||ఆధారం||

ఐశ్వర్యం కొదువేమి లేదు
కుటుంబములో కలతేమి లేదు (2)
అయినను ఎందుకో నెమ్మది లేదు (2)
సమాధానం కొదువైనది
యేసయ్యా సమాధానం కొదువైనది
||ఆధారం||

నీ సేవకునిగా జీవింప
హృదయంలో ఉన్నకోర్కెలను (2)
హృదయము నిచ్చావు నెమ్మది నొందా (2)
సాక్షిగా జీవింతును
హల్లేలూయ సాక్షిగా జీవింతును
||ఆధారం||


`
  const englishLyrics = `Aadhaaram Neevenayyaa (2)
Kaalam Maarinaa Kashtaalu Theerinaa
Kaaranam Neevenayyaa
Yesayyaa Kaaranam Neevenayyaa
||Aadhaaram||

Lokamlo Enno Jayaalu
Choosanu Nenintha Kaalam (2)
Ainanu Enduko Nemmadi Ledu (2)
Samaadhanam Koduvainadi
Yesayyaa Samaadhanam Koduvainadi
||Aadhaaram||

Aishwaryam Koduvemi Ledu
Kutumbamulo Kalathemi Ledu (2)
Ainanu Enduko Nemmadi Ledu (2)
Samaadhanam Koduvainadi
Yesayyaa Samaadhanam Koduvainadi
||Aadhaaram||

Nee Sevakunigaa Jeevimpa
Hrudayamlo Unna Korkelanu (2)
Hrudayamu Nichchaavu Nemmadi Nondaa (2)
Saakshigaa Jeevinthunu
Hallelooyaa Saakshigaa Jeevinthunu
||Aadhaaram||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Aadhaaram Neevenayyaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Aadhaaram Neevenayyaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
