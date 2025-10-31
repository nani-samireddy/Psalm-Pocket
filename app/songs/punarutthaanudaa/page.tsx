import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Punarutthaanudaa."
}

export default function SongPage() {
  const teluguTitle = "పునరుత్థానుడా"
  const englishTitle = "Punarutthaanudaa."
  const teluguLyrics = `పునరుత్థానుడా నా యేసయ్యా (2)
మరణము గెలిచి బ్రతికించితివి నన్ను (2)
స్తుతి పాడుచు నిన్నే ఘనపరచుచు
ఆరాధించెద నీలో జీవించుచు (2)
నీ కృప చేతనే నాకు
నీ రక్షణ భాగ్యము కలిగిందనీ (2)
పాడనా… ఊపిరి నాలో ఉన్నంతవరకు (2)
నా విమోచకుడవు నీవేనని
రక్షణానందం నీ ద్వార కలిగిందనీ (2)
||స్తుతి||

నే ముందెన్నడు వెళ్ళని
తెలియని మార్గం నాకు ఎదురాయెనే (2)
సాగిపో …. నా సన్నిధి తోడుగా వచ్చుననినా (2)
నీ వాగ్ధానమే నన్ను బలపరచెనే
పరిశుద్ధాత్ముని ద్వార నడిపించెనే (2)
||స్తుతి||

చెరలోనైన స్తుతి పాడుచు
మరణము వరకు నిను ప్రకటించెదా (2)
ప్రాణమా … కృ౦గిపోకే ఇంకొంత కాలం (2)
యేసు మేఘాలపై త్వరగా రానుండగా
నిరీక్షణ కోల్పోకు నా ప్రాణమా (2)
||స్తుతి||


`
  const englishLyrics = `Punarutthaanudaa Naa Yesayyaa (2)
Maranamu Gelichi Brathikinchithivi Nannu (2)
Sthuthi Paaduchu Ninne Ghanaparachuchu
Aaraahdincheda Neelo Jeevinchuchu (2)
Nee Krupa Chethane Naaku
Nee Rakshana Bhaagyamu Kaligindani (2)
Paadanaa.. Oopiri Naalo Unnanthavaraku (2)
Naa Vimochakudavu Neevenani
Rakshanaandam Nee Dwaara Kaligindani (2)
||Sthuthi||

Ne Mundennadu Vellani
Theliyani Maargam Naaku Eduraayene (2)
Saagipo.. Naa Sannidhi Thodugaa Vachchunaninaa (2)
Nee Vaagdhaaname Nannu Balaparachene
Parishuddhaathmuni Dwaaraa Nadipinchene (2)
||Sthuthi||

Cheralonainaa Sthuthi Paaduchu
Maranamu Varaku Ninu Prakatinchedaa (2)
Praanamaa.. Krungipoke Inkontha Kaalam (2)
Yesu Meghaalapai Thvaragaa Raanundagaa
Nireekshana Kolpoku Naa Praanamaa (2)
||Sthuthi||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Punarutthaanudaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Punarutthaanudaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
