import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Sthuthulaku Paathrudu Yesayyaa."
}

export default function SongPage() {
  const teluguTitle = "స్తుతులకు పాత్రుడు యేసయ్యా"
  const englishTitle = "Sthuthulaku Paathrudu Yesayyaa."
  const teluguLyrics = `స్తుతులకు పాత్రుడు యేసయ్యా
స్తుతి కీర్తనలు నీకేనయ్యా (2)
మహిమకు పాత్రుడు ఆయనయ్యా
కీర్తియు ఘనతయు రాజునకే
నే పాడెద ప్రభు సన్నిధిలో
నే ఆడెద ప్రభు సముఖములో
చిన్ని బిడ్డను పోలి నే (2)
స్తుతి చెల్లించెద యేసయ్యా
మహిమకు పాత్రుడు మెస్సయ్యా (2)
నిరతము పాడెద హల్లెలూయా
ఆల్ఫా ఓమెగయు నీవేనయ్యా
||నే పాడెద||


`
  const englishLyrics = `Sthuthulaku Paathrudu Yesayyaa
Sthuthi Keerthanalu Neekenayyaa (2)
Mahimaku Paathrudu Aayanayyaa
Keerthiyu Ghanathayu Raajunake
Ne Paadeda Prabhu Sannidhilo
Ne Aadeda Prabhu Samukhamulo
Chinni Biddanu Poli Ne (2)
Sthuthi Chellincheda Yesayyaa
Mahimaku Paathrudu Messayya (2)
Nirathamu Paadeda Hallelooyaa
Alpha Omegayu Neevenayyaa
||Ne Paadeda||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Sthuthulaku Paathrudu Yesayyaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Sthuthulaku Paathrudu Yesayyaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
