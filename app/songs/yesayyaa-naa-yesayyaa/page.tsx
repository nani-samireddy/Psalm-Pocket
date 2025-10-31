import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Yesayyaa Naa Yesayyaa."
}

export default function SongPage() {
  const teluguTitle = "యేసయ్యా నా యేసయ్యా (రాకడ)"
  const englishTitle = "Yesayyaa Naa Yesayyaa."
  const teluguLyrics = `యేసయ్యా నా యేసయ్యా ఎపుడయ్యా నీ రాకడ
రమ్ము రమ్ము యేసునాథ వేగమె రారమ్ము
ఆమెన్ ఆమెన్ హల్లెలూయ ఆమెన్ హల్లెలూయ
చూచుటకెన్నో వింతలున్నవి ఈ భువిలోన
చూడగా ఎందరో ఘనులున్నారు ఈ ధరలోన
ఏమి చూచిన ఎవరిని చూచిన ఫలమేమి
నా కన్నులారా నిన్ను చూడాలి యేసయ్యా
||రమ్ము||

నా రూపమే మారునంట నిన్ను చూచువేళ
నిన్ను పోలి ఉండెదనంట నీవు వచ్చు వేళ
అనంతమైన నీ రాజ్యమే నా స్వదేశమయ్యా
అందుండు సర్వ సంపదలన్నీ నా స్వంతమయ్యా
||రమ్ము||

అమూల్యమైన రత్నములతో అలంకరించబడి
గొర్రెపిల్ల దీపకాంతితో ప్రకాశించుచున్న
అంధకారమే లేని ఆ దివ్యనగరమందు
అవధులు లేని ఆనందముతో నీతో నుండెదను
||రమ్ము||


`
  const englishLyrics = `Yesayyaa Naa Yesayyaa Epudayyaa Nee Raakada
Rammu Rammu Yesunaatha Vegame Raarammu
Aamen Aamen Hallelooya Aamen Hallelooya
Choochutakenno Vinthalunnavi Ee Buvilona
Choodaga Endaro Ghanulunnaaru Ee Dharalona
Emi Choochina Evarini Choochina Phalamemi
Naa Kannulaaraa Ninnu Choodaali Yesayyaa
||Rammu||

Naa Roopame Maarunanta Ninnu Choochu Vela
Ninnu Poli Undedananta Neevu Vachchu Vela
Ananthamaina Nee Raajyame Naa Swadeshamayyaa
Anddundu Sarva Sampadalanni Naa Swanthamayyaa
||Rammu||

Amoolyamaina Rathnamulatho Alankarinchabadi
Gorrepilla Deepa Kaanthitho Prakashinchuchunna
Andhakaarame Leni Aa Divya Nagaramandu
Avadhulu Leni Aanandamutho Neetho Nundedanu
||Rammu||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Yesayyaa Naa Yesayyaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Yesayyaa Naa Yesayyaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
