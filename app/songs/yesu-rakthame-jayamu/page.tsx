import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Yesu Rakthame Jayamu."
}

export default function SongPage() {
  const teluguTitle = "యేసు రక్తమే జయము జయమురా"
  const englishTitle = "Yesu Rakthame Jayamu."
  const teluguLyrics = `యేసు రక్తమే జయము జయమురా
సిలువ రక్తమే జయము జయమురా
ధైర్యాన్ని శౌర్యాన్ని నింపెనురా
తన పక్షము నిలబడిన గెలుపు నీదేరా (2)
||యేసు||

బలహీనులకు బలమైన దుర్గము – ముక్తి యేసు రక్తము
వ్యాధి బాధలకు విడుదల కలిగించును – స్వస్థత యేసు రక్తము (2)
శాంతికి స్థావరం శ్రీ యేసుని రక్తం
నీతికి కవచం పరిశుద్ధుని రక్తం (2)
మృత్యువునే గెలుచు రక్తము
పాతాలం మూయు రక్తము
నరకాన్ని బంధించిన
జయశీలి అధిపతి రారాజు యేసయ్యే
||యేసు||

పాపికి శరణం యేసు రక్తము – రక్షణ ప్రాకారము
అపవిత్రాత్మను పారద్రోలును – ఖడ్గము యేసు రక్తము (2)
శత్రువు నిలువడు విరోధి ఎవ్వడు?
ఏ ఆయుధము నీపై వర్ధిల్లదు (2)
సాతాన్నే నలగ్గొట్టిన
వాడి తలనే చితగ్గొట్టిన
కొదమ సింహమై మేఘారూఢిగా
తీర్పు తీర్చవచ్చు రారాజు యేసయ్యే
||యేసు||


`
  const englishLyrics = `Yesu Rakthame Jayamu Jayamuraa
Siluva Rakthame Jayamu Jayamuraa
Dhairyaanni Shouryaanni Nimpenuraa
Thana Pakshamu Nilabadina Gelupu Neederaa (2)
||Yesu||

Balaheenulaku Balamaina Durgamu – Mukthi Yesu Rakthamu
Vyaadhi Baadhalaku Vidudalanu Kaliginchunu – Swasthatha Yesu Rakthamu (2)
Shaanthiki Sthaavaram Shree Yesuni Raktham
Neethiki Kavacham Parishuddhuni Raktham (2)
Mruthyuvune Geluchu Rakthamu
Paathaalam Mooyu Rakthamu
Narakaanni Bandhinchina
Jayasheeli Adhipathi Raaraaju Yesayye
||Yesu||

Paapiki Sharanam Yesu Rakthamu – Rakshana Praakaaramu
Apavithraathmanu Paaradrolunu – Khadgamu Yesu Rakthamu (2)
Shathruvu Niluvadu Virodhi Evvadu?
Ae Aayudhamu Neepai Vardhilladu (2)
Saathaanne Nalaggottina
Vaadi Thalane Chithaggottina
Kodama Simhamai Meghaaroodigaa
Theerpu Theerchavachhu Raaraaju Yesayye
||Yesu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Yesu Rakthame Jayamu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Yesu Rakthame Jayamu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
