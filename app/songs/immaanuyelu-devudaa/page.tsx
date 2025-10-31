import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Immaanuyelu Devudaa."
}

export default function SongPage() {
  const teluguTitle = "ఇమ్మానుయేలు దేవుడా"
  const englishTitle = "Immaanuyelu Devudaa."
  const teluguLyrics = `ఇమ్మానుయేలు దేవుడా – మము కన్న దేవుడా (2)
ఇస్సాకు దేవుడా ఇశ్రాయేలు దేవుడా (4)
మాతో ఉండగ వచ్చిన మరియ తనయుడా (2)
లాలి లాలి లాలమ్మ లాలి (2)
మా పాపము బాపి పరమును మము చేర్చగ
దివిని విడిచి భువికి దిగిన దైవ తనయుడా (2)
||ఇస్సాకు||

అశాంతిని తొలగించి శాంతిని నెలకొల్పగ
ప్రేమ రూపివై వెలసిన బాల యేసువా (2)
||ఇస్సాకు||


`
  const englishLyrics = `Immaanuyelu Devudaa – Mamu Kanna Devudaa (2)
Issaaku Devudaa Ishraayelu Devudaa (4)
Maatho Undaga Vachina Mariya Thanayudaa (2)
Laali Laali Laalamma Laali (2)
Maa Paapamu Baapi Paramunu Mamu Cherchaga
Divini Vidichi Bhuviki Digina Daiva Thanayudaa (2)
||Issaaku||

Ashaanthini Tholaginchi Shaanthini Nelakolpaga
Prema Roopivai Velasina Baala Yesuvaa (2)
||Issaaku||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Immaanuyelu Devudaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Immaanuyelu Devudaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
