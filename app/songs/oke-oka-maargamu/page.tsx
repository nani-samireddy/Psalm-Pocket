import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Oke Oka Maargamu."
}

export default function SongPage() {
  const teluguTitle = "ఒకే ఒక మార్గము"
  const englishTitle = "Oke Oka Maargamu."
  const teluguLyrics = `ఒకే ఒక మార్గము
ఒకే ఆధారము
ఒకే పరిహారము
లేదు వేరే మార్గం
క్రీస్తేసే మార్గం (2)
విడువుము నీ మార్గం
||ఒకే ఒక||

లోకం మాయరా
పాపం వీడరా (2)
నీ హృదయమెంతో బలహీనమంతా
పెడ దారి చూపురా (2)
పరికించి చూడుమా
||ఒకే ఒక||


`
  const englishLyrics = `Oke Oka Maargamu
Oke Aadhaaramu
Oke Parihaaramu
Ledu Vere Maargam
Kreesthese Maargam (2)
Viduvumu Nee Maargam
||Oke Oka||

Lokam Maayaraa
Paapam Veedaraa (2)
Nee Hrudayamentho Balaheenamanthaa
Peda Daari Choopuraa (2)
Parikinchi Choodumaa
||Oke Oka||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Oke Oka Maargamu."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Oke Oka Maargamu."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
