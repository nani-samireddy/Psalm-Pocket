import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Shatha Koti Raagaalu Vallinchina."
}

export default function SongPage() {
  const teluguTitle = "శత కోటి రాగాలు వల్లించిన"
  const englishTitle = "Shatha Koti Raagaalu Vallinchina."
  const teluguLyrics = `
శత కోటి రాగాలు వల్లించిన
నా యేసుకే నేను స్తుతి పాడనా
దినమెల్ల ప్రభు సాక్ష్యమే చాటగా
ఈ నూతన వత్సరాన అడుగు పెట్టిన – ఆనందించనా
హ్యాపీ న్యూ ఇయర్ (2)
మై విషెస్ టు ఆల్ హియర్ (2)
నా కంటి పాపై నా ఇంటి వెలుగై
నన్నాదరించాడు నా యేసుడే
నా మంచి కోరి నా మేలు కోరి
నను పెంచుతున్నాడు నా యేసుడే
నా వల్ల ప్రభుకేమి ఒరిగేది లేదు (2)
అయినా నను ప్రేమిస్తాడు
కన్న తల్లిలా నను లాలిస్తాడు
||హ్యాపీ||

నా ఆశ తానై – నా శ్వాస తానై
నన్ను నడుపుతున్నాడు నా యేసుడే
నాలోన యుక్తయి – నాలోన బలమై
నను దరికి చేర్చాడు నా యేసుడే
ఏమైనా నేనేమి ప్రభుకివ్వగలను (2)
వరదలా దీవిస్తాడు
కన్న తండ్రిలా నను మెప్పిస్తాడు
||హ్యాపీ||



`
  const englishLyrics = `
Shatha Koti Raagaalu Vallinchina
Naa Yesuke Nenu Sthuthi Paadanaa
Dinamella Prabhu Saakshyame Chaatagaa
Ee Noothana Vathsaraana Adugu Pettina – Aanandinchanaa
Happy New Year (2)
My wishes to all here (2)
Naa Kanti Paapai Naa Inti Velugai
Nannaadarinchaadu Naa Yesude
Naa Manchi Kori Naa Melu Kori
Nanu Penchuthunnaadu Naa Yesude
Naa Valla Prabhukemi Origedi Ledu (2)
Ainaa Nanu Premisthaadu
Kanna Thallilaa Nanu Laalisthaadu
||Happy||

Naa Aasha Thaanai – Naa Shwaasa Thaanai
Nannu Naduputhunnaadu Naa Yesude
Naalona Yukthai – Naalona Balamai
Nanu Dariki Cherchaadu Naa Yesude
Emaina Nenemi Prabhukivvagalanu (2)
Varadalaa Deevisthaadu
Kanna Thandrilaa Nanu Meppisthaadu
||Happy||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Shatha Koti Raagaalu Vallinchina."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Shatha Koti Raagaalu Vallinchina."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
