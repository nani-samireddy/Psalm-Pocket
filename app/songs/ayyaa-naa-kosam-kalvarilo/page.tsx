import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Ayyaa Naa Kosam Kalvarilo."
}

export default function SongPage() {
  const teluguTitle = "అయ్యా నా కోసం కల్వరిలో"
  const englishTitle = "Ayyaa Naa Kosam Kalvarilo."
  const teluguLyrics = `
అయ్యా నా కోసం కల్వరిలో
కన్నీరును కార్చితివా (2)
నశించిపోవు ఈ పాపి కొరకై
సిలువను మోసితివా
అయ్యా వందనమయ్యా
యేసు వందనమయ్యా (2)
||అయ్యా||

పడిపోయి ఉన్న వేళలో
నా చేయి పట్టి లేపుటకు
గొల్గొతా కొండపై పడిపోయిన
యేసు నా కొరకు తిరిగి లేచితివి (2)
||అయ్యా వందనమయ్యా||

అనాథ నేను కాదని
సిలువపై నాకు చెప్పుటకు
ఒంటరిగా ఉన్న మరియను
యేసు యోహానును అప్పగించితివి (2)
||అయ్యా వందనమయ్యా||



`
  const englishLyrics = `
Ayyaa Naa Kosam Kalvarilo
Kanneerunu Kaarchithivaa (2)
Nashinchipovu Ee Paapi Korakai
Siluvanu Mosithivaa
Ayyaa Vandanamayyaa
Yesu Vandanamayyaa (2)
||Ayyaa||

Padipoyi Unna Velalo
Naa Cheyi Patti Leputaku
Golgotha Kondapai Padipoyinaa
Yesu Naa Koraku Thirigi Lechithivi (2)
||Ayyaa Vandanamayyaa||

Anaatha Nenu Kaadani
Siluvapai Naaku Chepputaku
Ontarigaa Unna Mariyanu
Yesu Yohaanuku Appaginchithivi (2)
||Ayyaa Vandanamayyaa||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Ayyaa Naa Kosam Kalvarilo."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Ayyaa Naa Kosam Kalvarilo."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
