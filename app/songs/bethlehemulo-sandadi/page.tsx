import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Bethlehemulo Sandadi."
}

export default function SongPage() {
  const teluguTitle = "బెత్లెహేములో సందడి"
  const englishTitle = "Bethlehemulo Sandadi."
  const teluguLyrics = `బెత్లెహేములో సందడి
పశుల పాకలో సందడి
శ్రీ యేసు పుట్టాడని
మహారాజు పుట్టాడని (2)
||బెత్లెహేములో||

ఆకాశములో సందడి
చుక్కలలో సందడి (2)
వెలుగులతో సందడి
మిల మిల మెరిసే సందడి (2)
||బెత్లెహేములో||

దూతల పాటలతో సందడి
సమాధాన వార్తతో సందడి (2)
గొల్లల పరుగులతో సందడి
క్రిస్మస్ పాటలతో సందడి (2)
||బెత్లెహేములో||

దావీదు పురములో సందడి
రక్షకుని వార్తతో సందడి (2)
జ్ఞానుల రాకతో సందడి
లోకమంతా సందడి (2)
||బెత్లెహేములో||


`
  const englishLyrics = `Bethlehemulo Sandadi
Pashula Paakalo Sandadi
Shree Yesu Puttaadani
Maharaaju Puttaadani (2)
||Bethlehemulo||

Aakaashamulo Sandadi
Chukkalalo Sandadi (2)
Velugulatho Sandadi
Mila Mila Merise Sandadi (2)
||Bethlehemulo||

Doothala Paatalatho Sandadi
Samaadhaana Vaarthatho Sandadi (2)
Gollala Parugulatho Sandadi
Christmas Paatalatho Sandadi (2)
||Bethlehemulo||

Daaveedu Puramulo Sandadi
Rakshakuni Vaarthatho Sandadi (2)
Gnaanula Raakatho Sandadi
Lokamanthaa Sandadi (2)
||Bethlehemulo||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Bethlehemulo Sandadi."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Bethlehemulo Sandadi."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
