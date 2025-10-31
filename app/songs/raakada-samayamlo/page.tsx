import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Raakada Samayamlo."
}

export default function SongPage() {
  const teluguTitle = "రాకడ సమయంలో"
  const englishTitle = "Raakada Samayamlo."
  const teluguLyrics = `రాకడ సమయంలో – కడబూర శబ్ధంతో
యేసుని చేరుకునే – విశ్వాసం నీకుందా? (2)
రావయ్య యేసయ్య – వేగరావయ్యా
రావయ్య యేసునాథా – వేగమెరావయ్యా (2)
||రాకడ||

యేసయ్య రాకడ సమయంలో
ఎదురేగె రక్షణ నీకుందా? (2)
లోకాశలపై విజయం నీకుందా? (2)
||రావయ్య||

ఇంపైన ధూపవేదికగా
ఏకాంత ప్రార్థన నీకుందా? (2)
యేసు ఆశించే దీన మనస్సుందా? (2)
||రావయ్య||

దినమంతా దేవుని సన్నధిలో
వాక్యం కొరకు ఆకలి నీకుందా? (2)
యేసునాథునితో సహవాసం నీకుందా? (2)
||రావయ్య||

శ్రమలోన సహనం నీకుందా?
స్తుతియించే నాలుక నీకుందా? (2)
ఆత్మలకొరకైన భారం నీకుందా? (2)
||రావయ్య||

నీ పాత రోత జీవితము
నీ పాప హృదయం మారిందా? (2)
నూతన హృదయంతో ఆరాధన నీకుందా? (2)
||రావయ్య||

అన్నీటికన్నా మిన్నగను
కన్నీటి ప్రార్థన నీకుందా? (2)
ఎల్లవేళలలో స్తుతియాగం నీకుందా? (2)
||రావయ్య||


`
  const englishLyrics = `Raakada Samayamlo – Kadaboora Shabdamtho
Yesuni Cherukune – Vishwaasam Neekundaa? (2)
Raavayya Yesayya – Vega Raavayyaa
Raavayya Yesunaathaa – Vegame Raavayyaa (2)
||Raakada||

Yesayya Raakada Samayamlo
Edurege Rakshana Neekundaa? (2)
Lokaashalapai Vijayam Neekundaa? (2)
||Raavayya||

Impaina Dhoopa Vedikagaa
Ekaantha Praarthana Neekundaa? (2)
Yesu Aashinche Deena Manassundaa? (2)
||Raavayya||

Dinamanthaa Devuni Sannidhilo
Vaakyam Koraku Aakali Neekundaa (2)
Yesunaathunitho Sahavaasam Neekundaa (2)
||Raavayya||

Shramalona Sahanam Neekundaa?
Sthuthiyinche Naaluka Neekundaa? (2)
Aathmala Korakaina Bhaaram Neekundaa? (2)
||Raavayya||

Nee Paatha Rotha Jeevithamu
Nee Paapa Hrudayam Maarindaa? (2)
Noothana Hrudayamutho Aaraadhana Neekundaa? (2)
||Raavayya||

Anneetikannaa Minnaganu
Kanneeti Praarthana Neekundaa? (2)
Ellavelalalo Sthuthiyaagam Neekundaa? (2)
||Raavayya||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Raakada Samayamlo."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Raakada Samayamlo."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
