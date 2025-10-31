import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Ninnantha Devaru."
}

export default function SongPage() {
  const teluguTitle = "నిన్నంత దేవరు"
  const englishTitle = "Ninnantha Devaru."
  const teluguLyrics = `నిన్నంత దేవరు యారు ఇల్ల
నిన్న హాగె ప్రీతిసువవరు ఒబ్బరు ఇల్ల (2)
యేసయ్యా యేసయ్యా నీనిల్లదే నానిల్లయ్యా (2)
||నిన్నంత||

పాపదా మరణదల్లి ఇద్దంతా నన్నా
ప్రీతి మాడి ప్రాణ కొట్టు బదుకిసిడే దేవా (2)
నిన్న కృపే శాశ్వతా ఎందెందు దేవా (2)
నిన్న ప్రీతియింద నాను జీవిసువే దేవా (2)
||యేసయ్యా||

నన్నయ జీవితవెల్లవన్ను తిలిదిరువే నీను
నన్నయ కురితు హితవాగి చింతిసువే నీను (2)
నిన్నయ కరది హిడిదు నన్న నడిసిరువే దేవా (2)
నన్న సహాయ నన్న బండె నీనే యేసయ్యా (2)
||యేసయ్యా||

కష్టగలల్లి దుఃఖగలల్లి జొతేయాగిరువవను
రోగదల్లి సంకటదల్లి బలవా కొడువవను (2)
కొరితెగలన్ను నీగిసువవను నీనే యేసయ్యా (2)
సోలుగలల్లి జయవను కొడువ దేవా నీనయ్యా (2)
||యేసయ్యా||


`
  const englishLyrics = `Ninnantha Devaru Yaaru Illa
Ninna Haage Preethisuvavaru Obbaru Illa (2)
Yesayyaa Yesayyaa Neenilladhe Naanillayyaa (2)
||Ninnantha||

Paapadhaa Maranadhalli Iddanthaa Nannaa
Preethi Maadi Praana Kottu Badhukiside Devaa (2)
Ninna Krupe Shaashwathaa Endhendhu Devaa (2)
Ninna Pritiyindha Naanu Jeevisuve Devaa (2)
||Yesayyaa||

Nannaya Jeevithavellavannu Thilidhiruve Neenu
Nannaya Kurithu Hithavaagi Chinthisuve Neenu (2)
Ninnaya Karadhi Hididhu Nanna Nadisiruve Devaa (2)
Nanna Sahaaya Nanna Bande Neene Yesayyaa (2)
||Yesayyaa||

Kashtagalalli Dukhagalalli Jotheyaagiruvavanu
Rogadhalli Sankatadhalli Balavaa Koduvavanu (2)
Korithegalannu Neegisuvavanu Neene Yesayyaa (2)
Solugalalli Jayavanu Koduva Devaa Neenayyaa (2)
||Yesayyaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Ninnantha Devaru."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Ninnantha Devaru."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
