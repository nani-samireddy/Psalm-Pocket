import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Mellani Swarame."
}

export default function SongPage() {
  const teluguTitle = "మెల్లని స్వరమే"
  const englishTitle = "Mellani Swarame."
  const teluguLyrics = `మెల్లని స్వరమే వినిపించావే
చల్లని చూపుతో దీవించినావే
వాక్యపు ఒడిలో లాలించినావే
ఆత్మీయ బడిలో నన్ను పెంచినావే
నీ మెల్లని స్వరమే చల్లని చూపే నాకు పది వేలయా
నీ మెల్లని స్వరమే చల్లని చూపే నాకు సుభాగ్యమయా (2)
||మెల్లని||

తీయని గీతాన్ని వినిపించాలని
చల్లని వేళలో నిను నేను చేరితిని
అమృత రాగాన్ని వినిపించాలని
చల్లని వేళలో నిను నేను చేరితిని (2)
నాకంటే ముందుగా నీవొచ్చినావే
నీ మాట నా పాటగా మార్చేసినావే (2)
||మెల్లని||

కృంగిన కాలములో వేదనల వేళలో
సోమసిన సమయములో నిను నేను చేరితిని (2)
నా గాథ అంతయు గమనించినావే
నా గుండె మంటలను ఆర్పేసినావే (2)
||మెల్లని||


`
  const englishLyrics = `Mellani Swarame Vinipinchinaave
Challani Chooputho Deevinchinaave
Vaakyapu Odilo Laalinchinaave
Aathmeeya Badilo Nannu Penchinaave
Nee Mellani Swarame Challani Choope Naaku Padi Velayaa
Nee Mellani Swarame Challani Choope Naaku Subhaagyamayaa (2)
||Mellani||

Theeyani Geethaanni Vinipinchaalani
Challani Velalo Ninu Nenu Cherithini
Amrutha Raagaanni Vinipinchaalani
Challani Velalo Ninu Nenu Cherithini (2)
Naakante Mundugaa Neevochchinaave
Nee Maata Naa Paatagaa Maarchesinaave (2)
||Mellani||

Krungina Kaalamulo Vedanala Velalo
Somasina Samayamulo Ninu Nenu Cherithini (2)
Naa Gaadha Anthayu Gamaninchinaave
Naa Gunde Mantalanu Aarpesinaave (2)
||Mellani||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Mellani Swarame."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Mellani Swarame."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
