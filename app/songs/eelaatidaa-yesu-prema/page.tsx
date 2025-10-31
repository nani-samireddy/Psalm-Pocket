import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Eelaatidaa Yesu Prema."
}

export default function SongPage() {
  const teluguTitle = "ఈలాటిదా యేసు ప్రేమ"
  const englishTitle = "Eelaatidaa Yesu Prema."
  const teluguLyrics = `
ఈలాటిదా యేసు ప్రేమ -నన్ను
తూలనాడక తనదు జాలి చూపినదా
||ఈలాటిదా||

ఎనలేని పాప కూపమున – నేను
తనికి మిణుకుచును నే దరి గానకుండన్
కనికరము పెంచి నాయందు – వేగ
గొనిపోవ నా మేలు కొరికిందు వచ్చె
||ఈలాటిదా||

పెనుగొన్న దుఃఖాబ్ధిలోన – నేను
మునిగి కుములుచు నేడు పునగుండు నపుడు
నను నీచుడని త్రోయలేక – తనదు
నెనరు నా కగుపరచి నీతి జూపించె
||ఈలాటిదా||

నెమ్మి రవ్వంతైనా లేక – చింత
క్రమ్మిపొగలుచు నుండ-గా నన్ను జూచి
సమ్మతిని నను బ్రోవ దలచి – కరము
జాచి నా చేయి బట్టి చక్కగా పిలిచె
||ఈలాటిదా||

పనికిమాలిన వాడనైన – నేను
కనపరచు నా దోష కపటవర్తనము
మనసు నుంచక తాపపడక యింత
ఘనమైన రక్షణ-మును నాకు చూపె
||ఈలాటిదా||

నా కోర్కెలెల్ల సమయములన్ – క్రింది
లోక వాంఛల భ్రమసి లొంగెడు వేళన్
చేకూర్చి ధృడము చిత్తమునన్ – శుభము
నా కొసంగె జీవింప నా రక్షకుండు
||ఈలాటిదా||

శోధనలు నను చుట్టినప్పుడు – నీతి
బోధ నా మనసులో పుట్టించి పెంచి
బాధలెల్లను బాపి మాపి – యిట్టి
యాదరణ జూపిన యహాఁహాఁ యేమందు
||ఈలాటిదా||



`
  const englishLyrics = `
Eelaatidaa Yesu Prema -Nannu
Thoolanaadaka Thanadu Jaali Choopinadaa
||Eelaatidaa||

Enaleni Paapa Koopamuna – Nenu
Thaniki Minukuchunu Ne Dari Gaanakundan
Kanikaramu Penchi Naayandu – Vega
Gonipova Naa Melu Korakindu Vachche
||Eelaatidaa||

Penugonna Dukhaabdilona – Nenu
Munigi Kumuluchu Nedu Punagundu Napudu
Nanu Neechudani Throyaleka – Thanadu
nenau Naa Kaguparachi Neethi Joopinche
||Eelaatidaa||

Nemmi Ravvanthaina Leka – Chintha
Krammipogaluchu Nunda-gaa Nannu Joochi
Sammathini Nanu Brova Dalachi – Karamu
Jaachi Naa Cheyi Batti Chakkagaa Piliche
||Eelaatidaa||

Panikimaalina Vaadanaina – Nenu
Kanaparachu Naa Dosha Kapatavarthanamu
Manasu Nunchaka Thaapapadaka Yintha
Ghanamaina Rakshana-munu Naaku Choope
||Eelaatidaa||

Naa Korkelella Samayamulan – Krindi
Loka Vaanchala Bhramasi Longedu Velan
Chekoorchi Dhrudamu Chitthamunan – Shubhamu
Naa Kosange Jeevimpa Naa Rakshakundu
||Eelaatidaa||

Shodhanalu Nanu Chuttinappudu – Neethi
Bodha Naa Manasulo Puttinchi Penchi
Baadhalellanu Baapi Maapi – Yitti
Yaadaran Joopenaa Yahaha Yemandu
||Eelaatidaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Eelaatidaa Yesu Prema."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Eelaatidaa Yesu Prema."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
