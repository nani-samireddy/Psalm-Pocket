import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Kummari O Kummari."
}

export default function SongPage() {
  const teluguTitle = "కుమ్మరి ఓ కుమ్మరి"
  const englishTitle = "Kummari O Kummari."
  const teluguLyrics = `కుమ్మరి ఓ కుమ్మరి జగతుత్పత్తిదారి
జిగట మన్నైన నా వంక చల్లగ చూడుమయ్యా
ఆ ఆ ఆ చల్లగ చూడుమయ్యా
పనికిరాని పాత్రనని – పారవేయకుమా
పొంగి పొరలు పాత్రగా – నన్ను నింపుమా (2)
సువార్తలోని పాత్రలన్నీ – శ్రీ యేసుని పొగడుచుండ
సాక్షిగానుండు పాత్రగజేసి – సత్యముతో నింపుము తండ్రి
ఆ ఆ ఆ సత్యముతో నింపుము తండ్రి
||కుమ్మరి||

విలువలేని పాత్రను నేను – కొనువారు లేరెవ్వరు
వెలలేని నీదు రక్తంబుతో – వెలుగొందు పాత్రగజేసి (2)
ఆటంకములనుండి తప్పించి నన్ను – ఎల్లప్పుడు కావుమయ్యా
పగిలియున్న పాత్రను నేను – సరిచేసి వాడుమయ్యా
ఆ ఆ ఆ సరిచేసి వాడుమయ్యా
||కుమ్మరి||

లోకాశతో నిండి ఉప్పొంగుచూ – మార్గంబు నే దప్పితిన్
మనుషేచ్ఛలన్నియు స్థిరమనుచునే – మనశ్శాంతి కోల్పోతిని (2)
పోగొట్టుకున్న పాత్రయనుచు – పరుగెత్తి నను పట్టితివి
ప్రాణంబు నాలో ఉన్నప్పుడే – నీ పాదంబుల్ పట్టితిన్
ఆ ఆ ఆ నీ పాదంబుల్ పట్టితిన్
||కుమ్మరి||



`
  const englishLyrics = `Kummari O Kummari Jagathuthpaththidaari
Jigata Mannaina Naa Vanka
Challaga Choodumayyaa
Aaa Aaa Aaa Challaga Choodumayyaa
Panikiraani Paathranani Paaraveyakumaa
Pongi Poralu Paathragaa Nannu Nimpumaa (2)
Suvaarthaloni Paathralanni
Sree Yesuni Pogaduchunda
Saakshiga Nundu Paathragajesi
Sathyamutho Nimpumu Thandri
Aaa Aaa Aaa Sathyamutho Nimpumu Thandri
||Kummari||

Viluvaleni Paathranu Nenu
Konuvaaru Lerevvaru
Velaleni Needu Rakthambutho
Velugondu Paathragajesi (2)
Aatankamulanundi Thappinchi Nannu
Ellappudu Kaavumayyaa
Pagiliyunna Paathranu Nenu
Sarichesi Vaadumayyaa
Aaa Aaa Aaa Sarichesi Vaadumayyaa
||Kummari||

Lokaashatho Nindi Upponguchoo
Maargambu Ne Dappithin
Manushechchalanniyu Sthiramanuchune
Manashaanthi Kolpothini (2)
Pogottukunna Pathrayanuchu
Parugeththi Nanu Pattithivi
Praanambu Naalo Unnappude
Nee Paadambul Pattithin
Aaa Aaa Aaa Nee Paadambul Pattithin
||Kummari||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Kummari O Kummari."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Kummari O Kummari."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
