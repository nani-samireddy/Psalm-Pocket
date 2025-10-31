import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Varsha Dhaaragaa Raavaa."
}

export default function SongPage() {
  const teluguTitle = "వర్ష ధారగా రావా"
  const englishTitle = "Varsha Dhaaragaa Raavaa."
  const teluguLyrics = `వర్ష ధారగా రావా నా యేసయ్యా
ఎండిపోయిన భూమి నేనయ్యా (2)
ఈ నేలలో పంట లేదయ్యా
నా మనస్సులో శాంతి లేదయ్యా (2)
వర్ష ధారగా రావా నా యేసయ్యా
ఫలింపజేయుమా పరమేశ్వరా (2)
పాపములన్ని పరిహరించుమా
భయములెల్ల పారద్రోలుమా (2)
యేసు నాథుడా నా రక్షకా (4)
నీదు కృపతో ఆదరించుమా (2)
||వర్ష||

మనో వ్యధలను గుణ పరచుమా
తనువు గాయమెల్ల స్వస్థపరచుమా (2)
యేసు నాథుడా పరమ వైద్యుడా (4)
గాయములెల్ల స్వస్థపరచుమా (2)
||వర్ష||


`
  const englishLyrics = `Varsha Dhaaragaa Raavaa Naa Yesayyaa
Endipoyina Bhoomi Nenayyaa (2)
Ee Nelalo Panta Ledayyaa
Naa Manassulo Shaanthi Ledayyaa (2)
Varsha Dhaaraga Raavaa Naa Yesayyaa
Phalimpajeyumaa Parameshwaraa (2)
Paapamulanni Pariharinchumaa
Bhayamulella Paaradrolumaa (2)
Yesu Naathudaa Naa Rakshakaa (4)
Needu Krupatho Aadarinchumaa (2)
||Varsha||

Mano Vyadhalanu Guna Parachumaa
Thanuvu Gaayamella Swasthaparachumaa (2)
Yesu Naathudaa Parama Vaidyudaa (4)
Gaayamulella Swasthaparachumaa (2)
||Varsha||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Varsha Dhaaragaa Raavaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Varsha Dhaaragaa Raavaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
