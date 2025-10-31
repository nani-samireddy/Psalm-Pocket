import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Yesu Rakshakaa."
}

export default function SongPage() {
  const teluguTitle = "యేసు రక్షకా"
  const englishTitle = "Yesu Rakshakaa."
  const teluguLyrics = `
యేసు రక్షకా శతకోటి స్తోత్రం
జీవన దాత కోటి కోటి స్తోత్రం
యేసు భజియించి పూజించి ఆరాధించెదను (2)
నా సమస్తము అర్పించి ఆరాధించెదను (2)
యేసు ఆరాధించెదను – ఆరాధించెదను
శౌర్యుడు నా ప్రాణ ప్రియుడు
నన్ను రక్షింప నర రూపమెత్తాడు (2)
నా సిల్వ మోసి నన్ను స్వర్గ లోకమెక్కించాడు (2)
చల్లని దేవుడు నా చక్కని యేసుడు (2)
||యేసు రక్షకా||

పిలిచినాడు నీవే నా సొత్తన్నాడు
ఎన్నటికిని ఎడబాయనన్నాడు (2)
తన ప్రేమ చూప నాకు నేల దిగినాడు (2)
నా సేద దీర్చి నన్ను జీవింపజేసాడు (2)
||యేసు రక్షకా||

యేసు ఆరాధించెదను – ఆరాధించెదను
నా సమస్తము అర్పించి – ఆరాధించెదను
నా సర్వము అర్పించి – ఆరాధించెదను
శరణం శరణం యేసు స్వామి శరణం (3)
||యేసు ఆరాధించెదను||



`
  const englishLyrics = `
Yesu Rakshakaa Shathakoti Sthothram
Jeevana Daatha Koti Koti Sthothram
Yesu Bhajiyinchi Poojinchi Aaraadhinchedanu (2)
Naa Samasthamu Arpinchi Aaraadhinchedanu (2)
Yesu Aaraadhinchedanu – Aaraadhinchedanu
Shouryudu Naa Praana Priyudu
Nannu Rakshimpa Nara Roopametthaadu (2)
Naa Silva Mosi Nannu Swarga Lokamekkinchaadu (2)
Challani Devudu Naa Chakkani Yesudu (2)
||Yesu Rakshakaa||

Pilichinaadu Neeve Naa Sotthannaadu
Ennatikini Edabaayanannaadu (2)
Thana Prema Choopa Naaku Nela Diginaadu (2)
Naa Seda Deerchi Nannu Jeevimpajesaadu (2)
||Yesu Rakshakaa||

Yesu Aaraadhinchedanu – Aaraadhinchedanu
Naa Samasthamu Arpinchi -Aaraadhinchedanu
Naa Sarvamu Arpinchi – Aaraadhinchedanu
Sharanam Sharanam Yesu Swaami Sharanam (3)
||Yesu Aaraadhinchedanu||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Yesu Rakshakaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Yesu Rakshakaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
