import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Lokamulo Verrivaarini."
}

export default function SongPage() {
  const teluguTitle = "లోకములో వెఱ్ఱివారిని"
  const englishTitle = "Lokamulo Verrivaarini."
  const teluguLyrics = `లోకములో వెఱ్ఱివారిని యోగ్యులుగా చేసావయ్యా యేసయ్యా
విద్య లేని పామరులను పేరు పెట్టి పిలిచావయ్యా
జాలర్లను పిలిచావయ్యా యేసయ్యా
మనుష్యులు పట్టేవారుగా మార్చావయ్యా (2)
నన్ను అట్టి రీతిగా మార్చుమయా
జక్కయ్యను పిలిచావయ్యా యేసయ్యా
నేడు నీతో ఉంటానన్నావయ్యా (2)
నాతో అట్టి రీతిగా ఉండుమయా
సౌలును పిలిచావయ్యా యేసయ్యా
పౌలుగ మార్చావయ్యా (2)
నన్ను అట్టి రీతిగా మార్చుమయా

`
  const englishLyrics = `Lokamulo Verrivaarini Yogyuluga Chesaavayyaa Yesayyaa
Vidya Leni Paamarulanu Peru Petti Pilichaaavayyaa
Jaalarlanu Pilichaavayyaa Yesayyaa
Manushyulu Pattevaarugaa Maarchaavayyaa (2)
Nannu Atti Reethigaa Maarchumayaa
Jakkayyanu Pilichaavayyaa Yesayyaa
Nedu Neetho Untaanannaavayaa (2)
Naatho Atti Reethigaa Undumayaa
Soulunu Pilichaavayyaa Yesayyaa
Pouluga Maarchaavayyaa (2)
Nannu Atti Reethigaa Maarchumayaa

`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Lokamulo Verrivaarini."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Lokamulo Verrivaarini."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
