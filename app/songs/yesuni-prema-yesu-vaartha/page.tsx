import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Yesuni Prema Yesu Vaartha."
}

export default function SongPage() {
  const teluguTitle = "యేసుని ప్రేమ యేసు వార్త"
  const englishTitle = "Yesuni Prema Yesu Vaartha."
  const teluguLyrics = `యేసుని ప్రేమ యేసు వార్త
వాసిగ చాటను వెళ్ళెదము
ఆశతో యేసు సజీవ సాక్షులై
దిశలన్నిటను వ్యాపించెదము
వినుము ప్రభుని స్వరము (2)
ప్రభు యేసు సన్నిధి తోడు రాగా
కడుదూర తీరాలు చేరెదము
||యేసుని||

మరణ ఛాయ లోయలలో
నాశన కూపపు లోతులలో (2)
చితికెను బ్రతుకులెన్నో (2)
ప్రేమ తోడను చేరి వారిని
ప్రభు యేసు కొరకై గెలిచెదము
||యేసుని||

కాపరి లేని గొర్రెలుగా
వేసారెనుగ సమూహములే (2)
ప్రజలను చూచెదమా (2)
ప్రేమ తోడను చేరి వారిని
ప్రభు యేసు కొరకై గెలిచెదము
||యేసుని||


`
  const englishLyrics = `Yesuni Prema Yesu Vaartha
Vaasiga Chaatanu Velledamu
Aashatho Yesu Sajeeva Saakshulai
Dishalannitanu Vyaapinchedamu
Vinumu Prabhuni Swaramu (2)
Prabhu Yesu Sannidhi Thodu Raagaa
Kadudoora Theeraalu Cheredamu
||Yesuni||

Marana Chaaya Loyalalo
Naashana Koopapu Lothulalo (2)
Chithikenu Brathukulenno (2)
Prema Thodanu Cheri Vaarini
Prabhu Yesu Korakai Gelichedamu
||Yesuni||

Kaapari Leni Gorrelugaa
Vesaarenuga Samoohamule (2)
Prajalanu Choochedamaa (2)
Prema Thodanu Cheri Vaarini
Prabhu Yesu Korakai Gelichedamu
||Yesuni||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Yesuni Prema Yesu Vaartha."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Yesuni Prema Yesu Vaartha."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
