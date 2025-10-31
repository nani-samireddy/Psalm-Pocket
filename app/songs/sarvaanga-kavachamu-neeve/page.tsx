import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Sarvaanga Kavachamu Neeve."
}

export default function SongPage() {
  const teluguTitle = "సర్వాంగ కవచము నీవే"
  const englishTitle = "Sarvaanga Kavachamu Neeve."
  const teluguLyrics = `
సర్వాంగ కవచము నీవే
ప్రాణాత్మ దేహము నీవే
నా అంతరంగము నీవే దేవా (2)
నీ పోలికగ చేసి – నీ జీవమును పోసి
నా పాపమును తీసీ
నా భారమును మోసావయ్యా… యేసయ్యా
నా సర్వము నీవే నా యేసయ్యా ఓ.. ఓ..
నా ప్రాణము నీవే నా యేసయ్యా (2)
వాక్యమను ఖడ్గము నీవై – రక్షణను శిరస్త్రాణమై
సత్యమను దట్టివి నీవై నా యేసయ్యా
నీతియను మైమరువునై విశ్వాసమను డాలునై
సమాధాన సువార్త నీవై నా యేసయ్యా
||నా సర్వము||

దుఃఖమునకు ప్రతిగా ఉల్లాస వస్త్రము నీవై
బూడిదెనకు ప్రతిగా పూదండవై
దుఃఖమునకు ప్రతిగా ఆనందతైలము నీవై
భారభరితమైన ఆత్మకు స్తుతివస్త్రమై
||నా సర్వము||



`
  const englishLyrics = `
Sarvaanga Kavachamu Neeve
Praanaathma Dehamu Neeve
Naa Antharangamu Neeve Devaa (2)
Nee Polikaga Chesi – Nee Jeevamunu Posi
Naa Paapamunu Theesi
Naa Bhaarmunu Mosaavayyaa.. Yesayyaa
Naa Sarvamu Neeve Naa Yesayyaa O..O..
Naa Praanamu Neeve Naa Yesayyaa (2)
Vaakyamanu Khadgamu Neevai – Rakshananu Shirasthraanamai
Sathyamanu Dattivi Neevai Naa Yesayyaa
Neethiyanu Maimaruvunai – Vishwaasamanu Daalunai
Samaadhaana Suvaartha Neevai Naa Yesayyaa
||Naa Sarvamu||

Dukhamunaku Prathigaa Ullaasa Vasthramu Neevai
Boodideku Prathigaa Poodandavai
Dukhamunaku Prathigaa Aananda Thailamu Neevai
Bhaara Bharithamaina Aathmaku Sthuthi Vasthramai
||Naa Sarvamu||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Sarvaanga Kavachamu Neeve."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Sarvaanga Kavachamu Neeve."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
