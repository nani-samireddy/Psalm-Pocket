import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Anthya Dinamula Yandu."
}

export default function SongPage() {
  const teluguTitle = "అంత్య దినములయందు"
  const englishTitle = "Anthya Dinamula Yandu."
  const teluguLyrics = `అంత్య దినములయందు ఆత్మను
మనుష్యులందరి మీద కుమ్మరించుమయా (2)
దేవా యవ్వనులకు దర్శనము
కలుగజేయుము (2)
||అంత్య||

కోతెంతో విస్తారము
కోసేడి వారు లేరు
యవ్వనులకు నీ పిలుపునిచ్చి
సేవకు తరలింపుము (2)
||దేవా||

సౌలు లాంటి యవ్వనులు
దమస్కు మార్గము వెళ్లుచుండగా (2)
నీ దర్శనము వారికిచ్చి
పౌలు వలె మార్చుము (2)
||దేవా||

సంసోను లాంటి యవ్వనులు
బలమును వ్యర్ధ పరచుచుండగా (2)
నీ ఆత్మ బలమును వారికిచ్చి
నీ దాసులుగా మార్చుము (2)
||దేవా||


`
  const englishLyrics = `Anthya Dinamulayandu Aathmanu
Manushyulandari Meeda Kummarinchumayaa (2)
Devaa Yavvanulaku Darshanamu Kalugajeyumu (2)
||Anthya||

Kothentho Visthaaramu
Kosedi Vaaru Leru
Yavvanulaku Nee Pilupunichchi
Sevaku Tharalimpumu (2)
||Devaa||

Soulu Laanti Yavvanulu
Damasku Maargamu Velluchundagaa (2)
Nee Darshanamu Vaarikichchi
Poulu Vale Maarchumu (2)
||Devaa||

Samsonu Laanti Yavvanulu
Balamunu Vyardhaparachuchundagaa (2)
Nee Aathma Balamunu Vaarikichchi
Nee Daasulugaa Maarchumu (2)
||Devaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Anthya Dinamula Yandu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Anthya Dinamula Yandu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
