import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Sthothramu Sthuthi Chellinthumu."
}

export default function SongPage() {
  const teluguTitle = "స్తోత్రము స్తుతి చెల్లింతుము"
  const englishTitle = "Sthothramu Sthuthi Chellinthumu."
  const teluguLyrics = `స్తోత్రము స్తుతి చెల్లింతుము నీకే సత్య దేవుడా
యుగయుగాలకు ఆధారమా నీవే అద్వితీయుడా (2)
నీవే మార్గం నీవే జీవం
నీవే సత్యం నీవే సర్వం (2)
||స్తోత్రము||

మరణమైననూ ఎర్ర సంద్రమైననూ
నీ తోడు నాకుండ భయము లేదుగా
శత్రు సైన్యమే నా ఎదుట నిలచినా
బలమైన కోట నీవేగా (2)
నా దుర్గమా నా శైలమా
నా అతిశయమా ఆనందమా (2)
||నీవే||

హింసలైననూ పలు నిందలైననూ
నీ చల్లని రెక్కలే నాకాశ్రయం
చీకటైననూ అగాధమైననూ
నీ క్షమా కిరణమే వెలుగు మార్గము (2)
నీతి సూర్యుడా నా పోషకుడా
నా వైద్యుడా మంచి కాపరి (2)
||నీవే||


`
  const englishLyrics = `Sthothramu Sthuthi Chellinthumu Neeke Sathya Devudaa
Yugayugaalaku Aadhaaramaa Neeve Advitheeyudaa (2)
Neeve Maargam Neeve Jeevam
Neeve Sathyam Neeve Sarvam (2)
||Sthothramu||

Maranamainanu Erra Sandramainanu
Nee Thodu Naakunda Bhayamu Ledugaa
Shathru Sainyame Naa Eduta Nilachinaa
Balamaina Kota Neevegaa (2)
Naa Durgamaa Naa Shailamaa
Naa Athishayamaa Aanandamaa (2)
||Neeve||

Himsalainanu Palu Nindalainanu
Nee Challani Rekkale Naakaashryam
Cheekatainanu Agaadhamainanu
Nee Kshamaa Kiraname Velugu Maargamu (2)
Neethi Sooryudaa Naa Poshakudaa
Naa Vaidyudaa Manchi Kaapari (2)
||Neeve||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Sthothramu Sthuthi Chellinthumu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Sthothramu Sthuthi Chellinthumu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
