import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Nede Priyaraagam."
}

export default function SongPage() {
  const teluguTitle = "నేడే ప్రియరాగం"
  const englishTitle = "Nede Priyaraagam."
  const teluguLyrics = `
నేడే ప్రియరాగం పలికే నవ గీతం
ప్రేమే మన కోసం వెలసే
లోకాన శాంతి మురిసింది
మన మనసుల్లో రాగాల కాంతి విరిసింది
||నేడే||

దివినేలు దేవుడు ఉదయించగానే
ఇలలోన ప్రకృతి పులకించెగా
పరలోక దూతలు స్తుతియించగానే
జగమంతా ఉప్పొంగి నర్తించెగా
||నేడే||

మనిషైన సుతుడు జనియించగానే
విశ్వాన గోళాలు విభవించెగా
చిన్నారి యేసుని చిరునవ్వుతోనే
నవ కాంతి లోకాన ప్రభవించెగా
||నేడే||

హ్యాప్పీ క్రిస్మస్ మెర్రీ క్రిస్మస్
హ్యాప్పీ క్రిస్మస్ టు యు…
లోకాన శాంతి మురిసింది
మన మనస్సులో రాగాల కాంతి విరిసింది


`
  const englishLyrics = `
Nede Priyaraagam Palike Nava Geetham
Preme Mana Kosam Velase
Lokaana Shaanthi Murisindi
Mana Manasullo Raagaala Kaanthi Virisindi
||Nede||

Divinelu Devudu Udayinchagaane
Ilalona Prakruthi Pulakinchegaa
Paraloka Doothalu Sthuthiyinchagaane
Jagamanthaa Uppongi Narthinchegaa
||Nede||

Manishaina Suthudu Janiyinchagaane
Vishwaana Golaalu Vibhavinchegaa
Chinnaari Yesuni Chirunavvuthone
Nava Kaanthi Lokaana Prabhavinchegaa
||Nede||

Happy Christmas Merry Christmas
Happy Christmas to you…
Lokaana Shaanthi Murisindi
Mana Manasullo Raagaala Kaanthi Virisindi


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Nede Priyaraagam."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Nede Priyaraagam."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
