import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Yesayyaa Ninnu Choodaalani."
}

export default function SongPage() {
  const teluguTitle = "యేసయ్యా నిన్ను చూడాలని"
  const englishTitle = "Yesayyaa Ninnu Choodaalani."
  const teluguLyrics = `యేసయ్యా నిన్ను చూడాలని ఆశ
మెస్సయ్యా నిన్ను చేరాలని ఆశ (2)
ఎవరు ఉన్నారు నాకు ఈ లోకంలో
ఎవరు ఉంటారు తోడు నా జీవితమందు
ఇమ్మానుయేలైన నా దైవం నీవేగా (2)
||యేసయ్యా||

అందరు ఉన్నారని అందరు నావారని (2)
తలచితిని భ్రమచితిని చివరికి ఒంటరి నేనైతిని (2)
చివరికి ఒంటరి నేనైతిని
నా గానం నీవయ్యా నా ధ్యానం నీవయ్యా
నా ప్రాణం నీవయ్యా నా సర్వం నీవయ్యా
||యేసయ్యా||

అంధకారములో అంధుడ నేనైతిని (2)
నిను చూచే నేత్రములు నాకొసగుమా నజరేయుడా (2)
నాకొసగుమా నజరేయుడా
నా ఆశ నీవయ్యా నా ధ్యాస నీవయ్యా
నా భాష నీవయ్యా నా శ్వాస నీవయ్యా
||యేసయ్యా||


`
  const englishLyrics = `Yesayyaa Ninnu Choodaalani Aasha
Messaiah Ninnu Cheraalani Aasha (2)
Evaru Unnaaru Naaku Ee Lokamlo
Evaru Untaaru Thodu Naa Jeevithamandu
Immaanuyelaina Naa Daivam Neevegaa (2)
||Yesayyaa||

Andaru Unnaarani Andaru Naavaarani (2)
Thalachithini Bhramachithini
Chivariki Ontari Nenaithini (2)
Chivariki Ontari Nenaithini
Naa Gaanam Neevayyaa Naa Dhyaanam Neevayyaa
Naa Praanam Neevayyaa Naa Sarvam Neevayyaa
||Yesayyaa||

Andhakaaramulo Andhuda Nenaithini (2)
Ninu Chooche Nethramulu
Naakosagumaa Najareyudaa (2)
Naakosagumaa Najareyudaa
Naa Aasha Neevayyaa Naa Dhyaasa Neevayyaa
Naa Baasha Neevayyaa Naa Shwaasa Neevayyaa
||Yesayyaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Yesayyaa Ninnu Choodaalani."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Yesayyaa Ninnu Choodaalani."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
