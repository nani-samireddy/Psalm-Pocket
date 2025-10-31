import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Raaraaju Janminche Ilalona."
}

export default function SongPage() {
  const teluguTitle = "రారాజు జన్మించే ఇలలోన "
  const englishTitle = "Raaraaju Janminche Ilalona."
  const teluguLyrics = `
రారాజు జన్మించే ఇలలోన
యేసు రారాజు జన్మించే ఇలలోన (2)
ఈ శుభ సంగతిని – ఊరూ వాడంతా
రండీ మనమంతా చాటి చెప్పుదాం (2)
ఓ సోదరా… ఓ సోదరీ… (2)
విష్ యు హాప్పీ క్రిస్మస్
అండ్ వెల్కమ్ యు టు క్రిస్మస్ (2)
||రారాజు||

అదిగదిగో తూర్పున ఆ చుక్కేమిటి సోదరా
గ్రంథాలను విప్పి దాని అర్దమేంటో చూడరా (2)
రాజులకు రారాజు పుడతాడంటూ
లేఖనాలు చెప్పినట్టు జరిగిందంటూ (2)
రాజాధి రాజుని చూడాలంటూ
(తూర్పు) జ్ఞానులంత ప్రభు యేసుని చూడవచ్చిరి – (2)
||ఓ సోదరా||

అదిగదిగో తెల్లని ఆ వెలుగేమిటి సోదరా
(అని) గొల్లలంత భయపడుతూ వణికిపోతు ఉండగా (2)
రక్షకుడు మీకొరకు పుట్టాడంటూ
గొల్లలతో దేవదూత మాట్లాడేనూ (2)
ఈ లోక రక్షకుని చూడాలంటూ
(ఆ) గొల్లలంత ప్రభు యేసుని చూడవచ్చిరి – (2)
||ఓ సోదరా||



`
  const englishLyrics = `
Raaraaju Janminche Ilalona
Yesu Raaraaju Janminche Ilalona (2)
Ee Shubha Sangathini – Ooru Vaadanthaa
Randee Manamanthaa Chaati Cheppudaam (2)
O Sodaraa.. O Sodaree (2)
Wish you Happy Christmas
And welcome you to Christmas (2)
||Raaraaju||

Adigadigo Thoorpuna Aa Chukkemiti Sodaraa
Grandhaalanu Vippi Daani Ardhamento Choodaraa (2)
Raajulaku Raaraaju Pudathaadantu
Lekhanaalu Cheppinattu Jarigindantu (2)
Raajaadhi Raajuni Choodaalantu
Thoorpu Gnaanulantha Prabhu Yesuni Chooda Vachchiri – (2)
||O Sodaraa||

Adigadigo Thellani Aa Velugemiti Sodaraa
Ani Gollalanthaa Bhayapaduthu Vanakipothu Undagaa (2)
Rakshakudu Mee Koraku Puttaadantu
Gollalatho Deva Dootha Maatlaadenu (2)
Ee Loka Rakshakuni Choodaalantu
Aa Gollalantha Prabhu Yesuni Chooda Vachchiri – (2)
||O Sodaraa||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Raaraaju Janminche Ilalona."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Raaraaju Janminche Ilalona."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
