import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Yesayya Naamamu."
}

export default function SongPage() {
  const teluguTitle = "యేసయ్య నామము"
  const englishTitle = "Yesayya Naamamu."
  const teluguLyrics = `యేసయ్య నామము నా ప్రాణ రక్ష
గొర్రెపిల్ల రక్తము నా ఇంటి సురక్ష (2)
నాశనకరమైన తెగులుకైనా
భయపడను నేను భయపడను (2)
||యేసయ్య||

రోగ భయం – మరణ భయం
తొలగిపోవును యేసు నామములో (2)
||యేసయ్య||

అపాయమేమియు దరికి రాదు
కీడేదియు నా గదికి రాదు (2)
||యేసయ్య||

పరలోక సేన నన్ను కాయును
పరలోక తండ్రి నా తోడుండును (2)
||యేసయ్య||

యేసుని నామమే స్తుతించెదము
వ్యాధుల పేరులు మరిచెదము (2)
||యేసయ్య||


`
  const englishLyrics = `Yesayya Naamamu Naa Praana Raksha
Gorrepilla Rakthamu Naa Inti Suraksha (2)
Naashanakaramaina Thegulukainaa
Bhayapadanu Nenu Bhayapadanu (2)
||Yesayya||

Roga Bhayam – Marana Bhayam
Tholagipovunu Yesu Naamamulo (2)
||Yesayya||

Apaayamemiyu Dariki Raadu
Keedediyu Naa Gadiki Raadu (2)
||Yesayya||

Paraloka Sena Nannu Kaayunu
Paraloka Thandri Naa Thodundunu (2)
||Yesayya||

Yesuni Naamame Sthuthinchedamu
Vyaadhula Perulu Marichedamu (2)
||Yesayya||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Yesayya Naamamu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Yesayya Naamamu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
