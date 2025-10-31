import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Yesayyaa Naa Praana Naathaa Ninu."
}

export default function SongPage() {
  const teluguTitle = "యేసయ్యా నా ప్రాణనాథా  నిను"
  const englishTitle = "Yesayyaa Naa Praana Naathaa Ninu."
  const teluguLyrics = `యేసయ్యా నా ప్రాణనాథా నిను
ఆడి పాడి కీర్తించెదను
నీవే నా జీవదాత అని
లోకమంతా చాటించెదను
||యేసయ్యా||

సర్వశక్తిమంతుడా సర్వాధికారి
సర్వలోకమును సృష్టించిన సుందరుడా (2)
స్తుతి మహిమా ఘనతా నీకే అని
సంతసించి స్తోత్రించెదను
||యేసయ్యా||

పాపమే ఎరుగని నీతిమంతుడా
పాపిని రక్షించిన నీతిసూర్యుడా (2)
పరిశుద్ధ పరలోక తండ్రి అని
పరవశించి నే పాడెదను
||యేసయ్యా||

ఆది అంతమైన అల్ఫా ఒమేగా
మేఘముపై రానున్న మహిమోన్నతుడా (2)
ఉన్నవాడవు అనువాడవు నీవని
ఉల్లసించి ఆరాధింతును
||యేసయ్యా||


`
  const englishLyrics = `Yesayyaa Naa Praana Naathaa Ninu
Aadi Paadi Keerthinchedanu
Neeve Naa Jeevadaatha Ani
Lokamanthaa Chaatinchedanu
||Yesayyaa||

Sarvashakthimanthudaa Sarvaadhikaari
Sarvalokamunu Srushtinchina Sundarudaa (2)
Sthuthi Mahimaa Ghanathaa Neeke Ani
Santhasinchi Sthothrinchedanu
||Yesayyaa||

Paapame Erugani Neethimanthudaa
Paapini Rakshinchina Neethisooryudaa (2)
Parishuddha Paraloka Thandri Ani
Paravashinchi Ne Paadedanu
||Yesayyaa||

Aadi Anthamaina Alphaa Omegaa
Meghamupai Raanunna Mahimonnathudaa (2)
Unnavaadavu Anuvaadavu Neevani
Ullasinchi Aaraadhinthun
||Yesayyaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Yesayyaa Naa Praana Naathaa Ninu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Yesayyaa Naa Praana Naathaa Ninu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
