import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Naa Samasthamu."
}

export default function SongPage() {
  const teluguTitle = "నా సమస్తము"
  const englishTitle = "Naa Samasthamu."
  const teluguLyrics = `యేసు స్వామీ నీకు నేను
నా సమస్త మిత్తును
నీ సన్నిధి-లో వసించి
ఆశతో సేవింతును
నా సమస్తము – నా సమస్తము
నా సురక్షకా నీ కిత్తు – నా సమస్తము
యేసు స్వామీ నీకు నేను
ద్రోసి లొగ్గి మ్రొక్కెదన్
తీసివేతు లోక యాశల్
యేసు చేర్చుమిప్పుడే
||నా సమస్తము||

నేను నీ వాడను యేసు
నీవును నా వాడవు
నీవు నేను నేకమాయే
నీ శుద్ధాత్మ సాక్ష్యము
||నా సమస్తము||

యేసు నీదే నా సర్వాస్తి
హా సుజ్వాలన్ పొందితి
హా సురక్షణానందమా
హల్లెలూయా స్తోత్రము
||నా సమస్తము||


`
  const englishLyrics = `Yesu Swaami Neeku Nenu
Naa Samastha Miththunu
Nee Sannidhi-lo Vasinchi
Aashatho Sevinthunu
Naa Samasthamu – Naa Samasthamu
Naa Surakshakaa Nee Kiththu – Naa Samasthamu
Yesu Swaami Neeku Nenu
Drosi Loggi Mrokkedan
Theesivethu Loka Yaashal
Yesu Cherchumippude
||Naa Samasthamu||

Nenu Nee Vaadanu Yesu
Neevunu Naa Vaadavu
Neevu Nenu Nekamaaye
Nee Shudhdhaathma Saakshyamu
||Naa Samasthamu||

Yesu Neede Naa Sarvaasthi
Haa Sujvaalan Pondithi
Haa Surakshanaanandamaa
Hallelujah Sthothramu
||Naa Samasthamu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Naa Samasthamu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Naa Samasthamu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
