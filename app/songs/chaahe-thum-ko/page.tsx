import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Chaahe Thum Ko."
}

export default function SongPage() {
  const teluguTitle = "చాహే తుమ్ కో"
  const englishTitle = "Chaahe Thum Ko."
  const teluguLyrics = `
చాహే తుమ్ కో దిల్ సే
గాయే యే గీత్ మిల్ కే
తేరే నామ్, యేషు నామ్ కి జై (2)
జిస్ నామ్ మె హై జిందగీ
వో నామ్ హై యేషు మసీహ్
జిస్ నామ్ మె హై బందగీ
వో నామ్ హై యేషు మసీహ్
యేషు నామ్ యేషు నామ్
యేషు నామ్ యేషు నామ్
యేషు నామ్ యేషు నామ్ కి జై (2)
యేషు నామ్ మే మిల్తీ హై క్షమా
యేషు నామ్ మే మిల్తీ హై షిఫా
యేషు నామ్ మే మిల్తీ హై క్రిపా
యేషు నామ్ మే కరుణా దువా
యేషు నామ్ యేషు నామ్ – (2)
||యేషు నామ్||



`
  const englishLyrics = `
Chaahe Thum Ko Dil Se
Gaaye Ye Geeth Mil Ke
There Naam, Yeshu Naam Ki Jai (2)
Jis Naam Mein Hai Zindagi
Wo Naam Hai Yeshu Masih
Jis Naam Mein Hai Bandagi
Wo Naam Hai Yeshu Masih
Yeshu Naam Yeshu Naam
Yeshu Naam Yeshu Naam
Yeshu Naam Yeshu Naam Ki Jai (2)
Yeshu Naam Me Milthi Hai Kshamaa
Yeshu Naam Me Milthi Hai Shifaa
Yeshu Naam Me Milthi Hai Kripaa
Yeshu Naam Me Karunaa Duaa
Yeshu Naam Yeshu Naam – (2)
||Yeshu Naam||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Chaahe Thum Ko."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Chaahe Thum Ko."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
