import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Aakaasham Amrutha Jallulu."
}

export default function SongPage() {
  const teluguTitle = "ఆకాశం అమృత జల్లులు"
  const englishTitle = "Aakaasham Amrutha Jallulu."
  const teluguLyrics = `
ఆకాశం అమృత జల్లులు కురిపించింది
ఈ లోకం ఆనందమయమై మురిసింది (2)
అంతు లేని ఈ అనంత జగతిలో
శాంతి కొరవడి మసలుచుండగా (2)
రక్షణకై నిరీక్షణతో (2)
వీక్షించే ఈ అవనిలో (2)
శాంతి సమతల కధిపతి నేడు జన్మించినాడనీ
||ఆకాశం||

పొంతన లేని వింత జగతిలో
పాపాంధకారం ప్రబలి యుండగా (2)
సమ్మతిని మమతలను (2)
పెంచుటకై ఈ పృథివిపై (2)
ఆది దేవుడే ఆదరంబున ఉదయించినాడనీ
||ఆకాశం||



`
  const englishLyrics = `
Aakaasham Amrutha Jallulu Kurpinchindi
Ee Lokam Aanandamayamai Murisindi (2)
Anthu Leni Ee Anantha Jagathilo
Shaanthi Koravadi Masaluchundagaa (2)
Rakshanakai Nireekshanatho (2)
Veekshinche Ee Avanilo (2)
Shaanthi Samathala Kadhipathi Nedu Janminchinaadanee
||Aakaasham||

Ponthana Leni Vintha Jagathilo
Paapaandhakaaram Prabali Yundagaa (2)
Sammathini Mamathalanu (2)
Penchutakai Ee Pruthivipai (2)
Aadi Devude Aadarambuna Udayinchinaadanee
||Aakaasham||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Aakaasham Amrutha Jallulu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Aakaasham Amrutha Jallulu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
