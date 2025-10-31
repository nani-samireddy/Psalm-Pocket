import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Kalanainaa Ilanainaa."
}

export default function SongPage() {
  const teluguTitle = "కలనైనా ఇలనైనా"
  const englishTitle = "Kalanainaa Ilanainaa."
  const teluguLyrics = `
కలనైనా ఇలనైనా నన్ను ఏనాడైనా
విడువని దేవుడా నా యేసయ్యా
శ్రమయైనా బాధైనా ఏ కన్నీరైనా
ఓదార్చే దేవుడా యేసయ్యా
ప్రేమించే వారే లేకున్నా
నన్ను కరుణించే వారే లేకున్నా
ఆదరించే యేసు నన్ను
తల్లి కన్న మిన్నయై
||కలనైనా||

జిగటగల ఊబిలో నుండి లేవనెత్తినావు
లోకమంత నను విడచినను విడువనన్న యేసయ్యా
నీకేమి చెల్లింతు యేసయ్యా
నిన్నెలా వర్ణింతు (2)
||కలనైనా||

పరిశుద్ధాత్మతో నను నింపి శుద్ధిపరచువాడవు
లేమి లేక నా హృదయమును తృప్తిపరచువాడవు
నీకేమి చెల్లింతు యేసయ్యా
నిన్నెలా వర్ణింతు (2)
||కలనైనా||



`
  const englishLyrics = `
Kalanainaa Ilanainaa Nannu Enaadainaa
Viduvani Devudaa Naa Yesayyaa
Shramayainaa Baadhainaa Ae Kanneerainaa
Odaarche Devudaa Yesayyaa
Preminche Vaare Lekunnaa
Nannu Karuninche Vaare Lekunnaa
Aadarinche Yesu Nannu
Thalli Kanna Minnayai
||Kalanainaa||

Jigatagala Oobhilo Nundi Levanetthinaavu
Lokamantha Nanu Vidachinanu Viduvananna Yesayyaa
Neekemi Chellinthu Yesayyaa
Ninnelaa Varninthu (2)
||Kalanainaa||

Parishuddhathmatho Nanu Nimpi Shuddhiparachuvaadavu
Lemi Leka Naa Hrudayamunu Thrupthiparachuvaadavu
Neekemi Chellinthu Yesayyaa
Ninnelaa Varninthu (2)
||Kalanainaa||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Kalanainaa Ilanainaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Kalanainaa Ilanainaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
