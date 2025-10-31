import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Krupalanu Thalanchuchu."
}

export default function SongPage() {
  const teluguTitle = "కృపలను తలంచుచు"
  const englishTitle = "Krupalanu Thalanchuchu."
  const teluguLyrics = `
కృపలను తలంచుచు (2)
ఆయుష్కాలమంతా ప్రభుని
కృతజ్ఞతతో స్తుతింతున్ (2)
||కృపలను||

రూపింపబడుచున్న ఏ ఆయుధముండినను (2)
నాకు విరోధమై వర్ధిల్లదు యని
చెప్పిన మాట సత్యం – (2)
||కృపలను||

హల్లెలూయా ఆమెన్ ఆ.. నాకెంతో ఆనందమే (2)
సీయోను నివాసం నాకెంతో ఆనందం
ఆనందమానందమే – (2)
||కృపలను||



`
  const englishLyrics = `
Krupalanu Thalanchuchu (2)
Aayushkaalamanthaa Prabhuni
Kruthagnathatho Sthuthinthun (2)
||Krupalanu||

Roopimpabaduchunna Ae Aayudhamundinanu (2)
Naaku Virodhamai Vardhilladu Yani
Cheppina Maata Sathyam – (2)
||Krupalanu||

Hallelooyaa Aamen Aa.. Naakentho Aanandame (2)
Seeyonu Nivaasam Naakentho Aanandam
Aanandamaanandame – (2)
||Krupalanu||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Krupalanu Thalanchuchu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Krupalanu Thalanchuchu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
