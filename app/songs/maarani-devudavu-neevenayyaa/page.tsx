import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Maarani Devudavu Neevenayyaa."
}

export default function SongPage() {
  const teluguTitle = "మారని దేవుడవు నీవేనయ్యా "
  const englishTitle = "Maarani Devudavu Neevenayyaa."
  const teluguLyrics = `మారని దేవుడవు నీవేనయ్యా
మరుగై ఉండలేదు నీకు యేసయ్యా (2)
సుడులైనా సుడిగుండాలైనా – వ్యధలైనా వ్యాధి బాధలైనా
మరుగై ఉండలేదు నీకు యేసయ్యా (2)
||మారని||

చిగురాకుల కొసల నుండి జారిపడే మంచులా
నిలకడలేని నా బ్రతుకును మార్చితివే (2)
మధురమైన నీ ప్రేమను నే మరువలేనయ్యా (2)
మరువని దేవుడవయ్యా మారని యేసయ్యా (2)
||మారని||

నా జీవిత యాత్రలో మలుపులెన్నో తిరిగినా
నిత్య జీవ గమ్యానికి నను నడిపించితివే (2)
నిలచి ఉందునయ్యా నిజ దేవుడవనుచు (2)
నన్ను చూచినావయ్యా నన్ను కాచినావయ్యా (2)
||మరని||


`
  const englishLyrics = `Maarani Devudavu Neevenayyaa
Marugai Undaledu Neeku Yesayyaa (2)
Sudulainaa Sudigundaalainaa – Vyadhalainaa Vyaadhi Baadhalainaa
Marugai Undaledu Neeku Yesayyaa (2)
||Maarani||

Chiguraakula Kosala Nundi Jaaripade Manchulaa
Nilakadaleni Naa Brathukunu Maarchithive (2)
Madhuramaina Nee Premanu Ne Maruvalenayyaa (2)
Maruvani Devudavayyaa Maarani Yesayyaa (2)
||Maarani||

Naa Jeevitha Yaathralo Malupulenno Thiriginaa
Nithya Jeeva Gamyaaniki Nanu Nadipinchithive (2)
Nilachi Undunayyaa Nija Devudavanuchu (2)
Nannu Choochinaavayyaa Nannu Kaachinaavayyaa (2)
||Maarani||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Maarani Devudavu Neevenayyaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Maarani Devudavu Neevenayyaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
