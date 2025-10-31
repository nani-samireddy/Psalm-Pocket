import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Aananda Thailaabhishekamu."
}

export default function SongPage() {
  const teluguTitle = "ఆనంద తైలాభిషేకము"
  const englishTitle = "Aananda Thailaabhishekamu."
  const teluguLyrics = `ఆనంద తైలాభిషేకము నిమ్ము – ఆత్మ స్వరూపుడా
నాకు ఆనంద తైలాభిషేకము నిమ్ము – ఆత్మ స్వరూపుడా
ఆత్మ స్వరూపుడా – నా ప్రేమ పూర్ణుడా
పరిశుద్ధాత్ముడా – నా ప్రేమ పూర్ణుడా
ఎండిన ఎముకలు జీవింప జేయుము
ఆత్మ స్వరూపుడా – పరమాత్మ స్వరూపుడా (2)
||ఆనంద||

అరణ్య భూమిని ఫలియింప జేయుము
ఆత్మ స్వరూపుడా – నా ప్రేమ పూర్ణుడా (2)
||ఆనంద||

యవ్వనులకు నీ దర్శన మిమ్ము
ఆత్మ స్వరూపుడా – నా ప్రేమ పూర్ణుడా (2)
||ఆనంద||


`
  const englishLyrics = `Aananda Thailaabhishekamu Nimmu – Aathma Swaroopudaa
Naaku Aananda Thailaabhishekamu Nimmu – Aathma Swaroopudaa
Aathma Swaroopudaa – Naa Prema Poornudaa
Parishuddhaathmudaa – Naa Prema Poornudaa
Endina Emukalu Jeevimpa Jeyumu
Aathma Swaroopudaa – Paramaathma Swaroopudaa (2)
||Aananda||

Aranya Bhoomini Phaliyimpa Jeyumu
Aathma Swaroopudaa – Naa Prema Poornudaa (2)
||Aananda||

Yavvanulaku Nee Darshana Mimmu
Aathma Swaroopudaa – Naa Prema Poornudaa (2)
||Aananda||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Aananda Thailaabhishekamu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Aananda Thailaabhishekamu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
