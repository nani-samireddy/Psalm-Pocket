import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Noothana Parachumu Devaa."
}

export default function SongPage() {
  const teluguTitle = "నూతన పరచుము దేవా"
  const englishTitle = "Noothana Parachumu Devaa."
  const teluguLyrics = `
నూతన పరచుము దేవా
నీ కార్యములు నా యెడల (2)
సంవత్సరాలెన్నో జరుగుచున్నను
నూతనపరచుము నా సమస్తము (2)
పాతవి గతించిపోవును – సమస్తం నూతనమగును
నీలో ఉత్సహించుచు – నీకై ఎదురు చూతును
||నూతన||

శాశ్వతమైనది నీదు ప్రేమ
ఎన్నడైన మారనిది నీదు ప్రేమ (2)
దినములు గడచినా సంవత్సరాలెన్ని దొర్లినా
నా యెడ నీదు ప్రేమ నిత్యం నూతనమే (2)
||పాతవి||

ప్రతి ఉదయం నీ వాత్సల్యముతో
నన్ను ఎదుర్కొందువు నీదు కరుణతో (2)
తరములలో ఇలా సంతోషకారణముగా
నన్నిల చేసినావు నీకే స్తోత్రము (2)
||పాతవి||



`
  const englishLyrics = `
Noothana Parachumu Devaa
Nee Kaaryamulu Naa Yedala (2)
Samvathsaraalenno Jaruguchunnanu
Noothanaparachumu Naa Samasthamu (2)
Paathavi Gathinchipovunu – Samastham Noothanamagunu
Neelo Uthsahinchuchu – Neekai Eduru Choothunu
||Noothana||

Shaashwathamainadi Needu Prema
Ennadaina Maaranidi Needu Prema (2)
Dinamulu Gadachinaa Samvathsaraalenni Dorlinaa
Naa Yeda Needu Prema Nithyam Noothame (2)
||Paathavi||

Prathi Udayam Nee Vaathsalyamutho
Nannu Edurkonduvu Needu Karunatho (2)
Tharamulalo Ilaa Santhoshakaaranamugaa
Nannila Chesinaavu Neeke Sthothramu (2)
||Paathavi||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Noothana Parachumu Devaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Noothana Parachumu Devaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
