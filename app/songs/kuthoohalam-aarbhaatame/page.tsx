import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Kuthoohalam Aarbhaatame."
}

export default function SongPage() {
  const teluguTitle = "కుతూహలం ఆర్భాటమే"
  const englishTitle = "Kuthoohalam Aarbhaatame."
  const teluguLyrics = `కుతూహలం ఆర్భాటమే – నా యేసుని సన్నిధిలో
ఆనందమానందమే – నా యేసుని సన్నిధిలో (2)
||కుతూహలం||
_x0097_
పాపమంత పోయెను – రోగమంత పోయెను
యేసుని రక్తములో
క్రీస్తునందు జీవితం – కృప ద్వారా రక్షణ
పరిశుద్ధ ఆత్మలో (2)
||కుతూహలం ||
_x0097_
దేవాది దేవుడు – ప్రతిరోజు నివసించు
దేవాలయం మనమే
ఆత్మయైన దేవుడు – మన సొంతమాయెను
ఆశ్చర్యమాశ్చర్యమే (2)
||కుతూహలం||
_x0097_
శక్తినిచ్చు యేసు – జీవమిచ్చు యేసు
జయంపై జయం ఇచ్చును
ఏకముగా కూడి – హోసన్నా పాడి
ఊరంతా చాటెదము (2)
||కుతూహలం||



`
  const englishLyrics = `Kuthoohalam Aarbhaatame Naa Yesuni Sannidhilo
Aanandamaanandame Naa Yesuni Sannidhilo (2)

||Kuthoohalam||

Paapamantha Poyenu Rogamantha Poyenu
Yesuni Rakthamulo
Kreesthunandu Jeevitham Krupa Dvaaraa Rakshana
Parishudhdha Aathmalo (2)
||Kuthoohalam||

Devaadhi Devudu Prathi Roju Nivasinche
Devaalayam Nene
Aathma Aina Devudu Mana Sonthamaayenu
Aascharyamaascharyame (2)
||Kuthoohalam||

Shakthi Nichchu Yesu Jeevamichchu Yesu
Jayampai Jayam Ichchunu
Ekamugaa Koodi Hosanna Paadi
Ooranthaa Chaatedamu (2)
||Kuthoohalam||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Kuthoohalam Aarbhaatame."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Kuthoohalam Aarbhaatame."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
