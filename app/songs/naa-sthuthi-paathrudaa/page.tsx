import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Naa Sthuthi Paathrudaa."
}

export default function SongPage() {
  const teluguTitle = "నా స్తుతి పాత్రుడా"
  const englishTitle = "Naa Sthuthi Paathrudaa."
  const teluguLyrics = `నా స్తుతి పాత్రుడా – నా యేసయ్యా
నా ఆరాధనకు నీవె యోగ్యుడవయ్యా (2)
నీ వాక్యమే నా పరవశము
నీ వాక్యమే నా ఆత్మకు ఆహారము (2)
నీ వాక్యమే నా పాదములకు దీపము (3)
||నా స్తుతి పాత్రుడా||

నీ కృపయే నా ఆశ్రయము
నీ కృపయే నా ఆత్మకు అభిషేకము (2)
నీ కృపయే నా జీవన ఆధారము (3)
||నా స్తుతి పాత్రుడా||

నీ సౌందర్యము యెరూషలేము
నీ పరిపూర్ణత సీయోను శిఖరము (2)
నీ పరిపూర్ణత నా జీవిత గమ్యము (3)
||నా స్తుతి పాత్రుడా||


`
  const englishLyrics = `Naa Sthuthi Paathrudaa – Naa Yesayyaa
Naa Aaraadhanaku Neeve Yogyudavayyaa (2)
Nee Vaakyame Naa Paravashamu
Nee Vaakyame Naa Aathmaku Aahaaramu (2)
Nee Vaakyame Naa Paadamulaku Deepamu (3)
||Naa Sthuthi Paathrudaa||

Nee Krupaye Naa Aashrayamu
Nee Krupaye Naa Aathmaku Abhishekamu (2)
Nee Krupaye Naa Jeevana Aadhaaramu (3)
||Naa Sthuthi Paathrudaa||

Nee Soundaryamu Yerushalemu
Nee Paripoornatha Seeyonu Shikharamu (2)
Nee Paripoornatha Naa Jeevitha Gamyamu (3)
||Naa Sthuthi Paathrudaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Naa Sthuthi Paathrudaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Naa Sthuthi Paathrudaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
