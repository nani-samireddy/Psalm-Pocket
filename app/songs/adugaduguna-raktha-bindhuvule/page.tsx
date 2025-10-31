import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Adugaduguna Raktha Bindhuvule."
}

export default function SongPage() {
  const teluguTitle = "అడుగడుగున రక్త బింధువులే"
  const englishTitle = "Adugaduguna Raktha Bindhuvule."
  const teluguLyrics = `
అడుగడుగున రక్త బింధువులే
అణువణువున కొరడా దెబ్బలే (2)
నా యేసుకు ముళ్ల కిరీటం
భుజములపై సిలువ భారం (2)
భుజములపై సిలువ భారం
||అడుగడుగున||

సిలువ మోయుచు వీపుల వెంట
రక్త ధరలే నిన్ను తడిపెను (2)
నా ప్రజలారా ఏడవకండి
మీ కోసము ప్రార్ధించండి (2)
||అడుగడుగున||

కలువరిలోన నీ రూపమే
నలిగిపోయెను నా యేసయ్యా (2)
చివరి రక్త బిందువు లేకుండా
నా కోసమే కార్చినావు (2)
||అడుగడుగున||

మరణము గెలిచి తిరిగి లేచిన
మృత్యుంజయుడా నీకే స్తోత్రం (2)
మహిమ స్వరూపా మా యేసయ్యా
మహిమగా నన్ను మార్చినావా (2)
||అడుగడుగున||


`
  const englishLyrics = `
Adugaduguna Raktha Bindhuvule
Anuvanuvuna Korada Debbale (2)
Naa Yesuku Mulla Kireetam
Bhujamulapai Siluva Bhaaram (2)
Bhujamulapai Siluva Bhaaram
||Adugaduguna||

Siluva Moyuchu Veepula Venta
Raktha Dhaarale Ninnu Thadipenu (2)
Naa Prajalaaraa Aedavakandi
Mee Kosamu Praardhinchandi (2)
||Adugaduguna||

Kaluvarilona Nee Roopame
Naligipoyenu Naa Yesayyaa (2)
Chivari Raktha Bindhuvu Lekundaa
Naa Kosame Kaarchinaavu (2)
||Adugaduguna||

Maranamu Gelichi Thirigi Lechina
Mruthyunjayudaa Neeke Sthothram (2)
Mahima Swaroopaa Maa Yesayyaa
Mahimagaa Nannu Maarchinaavaa (2)
||Adugaduguna||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Adugaduguna Raktha Bindhuvule."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Adugaduguna Raktha Bindhuvule."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
