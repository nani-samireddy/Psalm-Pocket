import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Yesu Neeve Chaalu Naaku."
}

export default function SongPage() {
  const teluguTitle = "యేసు నీవే చాలు నాకు"
  const englishTitle = "Yesu Neeve Chaalu Naaku."
  const teluguLyrics = `యేసు నీవే చాలు నాకు – వేరెవ్వరు అక్కరలేదు
మనుషులు నను మరచినా – నా వారే విడిచినా
||యేసు||

నింగి నేల మారినా – స్థితి గతులు మారినా (2)
ఎన్నడెన్నడు మారానిది యేసు నీ ప్రేమ
ఎన్నడైనను వీడనిది క్రీస్తు నీ ప్రేమ
కంటి పాపవలె కాయు నీవుండగా
||యేసు||

దారి తొలగి యుండగా – మార్గమును చూపించిన (2)
ముళ్ల కిరీటము శిరముగ ధరియించినా – మారని ప్రేమ
రక్తము నాకై చిందించినా – రక్షకుని ప్రేమ
నిత్య జీవమొసగె నీవుండగా
||యేసు||


`
  const englishLyrics = `Yesu Neeve Chaalu Naaku – Verevvaru Akkaraledu
Manushulu Nanu Marachinaa – Naa Vaare Vidichinaa
||Yesu||

Ningi Nela Maarinaa – Sthithi Gathulu Maarinaa (2)
Ennadennadu Maaranidi – Yesu Nee Prema
Ennadainanu Veedanidi – Kreesthu Nee Prema
Kanti Paapavale Kaayu Neevundagaa
||Yesu||

Daari Tholagi Yundagaa – Maargamunu Choopinchina (2)
Mulla Kireetamug Shiramuga Dhariyinchinaa – Maarani Prema
Rakthamu Naakai Chindinchinaa – Rakshakuni Prema
Nithya Jeevamosage Neevundagaa
||Yesu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Yesu Neeve Chaalu Naaku."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Yesu Neeve Chaalu Naaku."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
