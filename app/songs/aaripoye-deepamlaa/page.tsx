import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Aaripoye Deepamlaa."
}

export default function SongPage() {
  const teluguTitle = "ఆరిపోయే దీపంలా"
  const englishTitle = "Aaripoye Deepamlaa."
  const teluguLyrics = `ఆరిపోయే దీపంలా
ఆగిపోదా ఈ జీవితం (2)
మారలేని లోకమందు
మారలేవా జీవితాన (2)
మార్చుకో నీ జీవితం
చేర్చుకో ఆ దేవుని (2)
ఆ దేవుని (2)
||ఆరిపోయే||

లోతు లేని లోకమందు
చూడలేవా చోటు కోసం (2)
చూడుమా ఆ దేవుని
వేడుమా ఆ దేవుని (2)
ఆ దేవుని (2)
||ఆరిపోయే||


`
  const englishLyrics = `Aaripoye Deepamlaa
Aagipodaa Ee Jeevitham (2)
Maaraleni Lokamandu
Maaralevaa Jeevithaana (2)
Maarchuko Nee Jeevitham
Cherchuko Aa Devuni (2)
Aa Devuni (2)
||Aaripoye||

Lothu Leni Lokamandu
Choodalevaa Chotu Kosam (2)
Choodumaa Aa Devuni
Vedumaa Aa Devuni (2)
Aa Devuni (2)
||Aaripoye||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Aaripoye Deepamlaa."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Aaripoye Deepamlaa."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
