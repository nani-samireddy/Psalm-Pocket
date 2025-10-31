import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Yesayya Maata Bangaaru Moota."
}

export default function SongPage() {
  const teluguTitle = "యేసయ్య మాట బంగారు మూట"
  const englishTitle = "Yesayya Maata Bangaaru Moota."
  const teluguLyrics = `యేసయ్య మాట బంగారు మూట
ఎన్నటికి మారని మాటేనన్న
ఎన్నటెన్నటికి మారని మాటేనన్న
నిత్యజీవానికి సత్యమైనది
పరలోక రాజ్యానికి మార్గమైనది
పదరా పదరా పోదాం పదరా
(మన) యేసయ్య చెంతకు పోదాం పదరా – (2)
చెట్టు పైకి చక్కగా చూసాడయ్యా
పొట్టి జక్కయ్యను పిలిచాడయ్యా
తిన్నగా ఇంటికి వేళ్ళాడయ్యా
అబ్రహాము బిడ్డగా మార్చాడయ్యా
||పదరా||

సమరయ స్త్రీని చూసాడయ్యా
కుండను బద్దలు కొట్టాడయ్యా
జీవపు ఊటలు ఇచ్చాడయ్యా
జీవితాన్నే మార్చివేసాడయ్యా
||పదరా||


`
  const englishLyrics = `Yesayya Maata Bangaaru Moota
Ennatiki Maarani Maatenanna
Ennatennatiki Maarani Maatenanna
Nithyajeevaaniki Sathyamainadi
Paraloka Raajyaaniki Maargamainadi
Padaraa Padaraa Podaam Padaraa
(Mana) Yesayya Chenthaku Podaam Padaraa – (2)
Chettu Paiki Chakkagaa Choosaadayyaa
Potti Jakkayyanu Pilichaadayyaa
Thinnagaa Intiki Vellaadayyaa
Abrahaamu Biddagaa Maarachaadayyaa
||Padaraa||

Samaraya Sthreeni Choosaadayyaa
Kundanu Baddalu Kottaadayyaa
Jeevapu Ootalu Ichchaadayyaa
Jeevithaanne Maarchivesaadayyaa
||Padaraa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Yesayya Maata Bangaaru Moota."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Yesayya Maata Bangaaru Moota."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
