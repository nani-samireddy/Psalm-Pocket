import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Naa Thandri."
}

export default function SongPage() {
  const teluguTitle = "నా తండ్రి"
  const englishTitle = "Naa Thandri."
  const teluguLyrics = `
నా తండ్రి నన్ను మన్నించు
నీకన్నా ప్రేమించే వారెవరు (2)
లోకం నాదే అని నిన్ను విడిచాను
ఘోర పాపిని నేను యోగ్యతే లేదు
ఓ మోసపోయి తిరిగి వచ్చాను
నీ ప్రేమనే కోరి తిరిగి వచ్చాను
నీదు బిడ్డగా పెరిగి – నీ ప్రేమనే చూడలేకపోయాను
నే చూచినా ఈ లోకం – నన్నెంతో మురిపించింది (2)
నీ బంధం తెంచుకొని – దూరానికే పరిగెత్తాను
నే నమ్మిన ఈ లోకం – శోకమునే చూపించింది
||లోకం||

నీ కన్నులు నా కొరకు – ఎంతగ ఎదురు చూచినవో
నిన్ను మించినా ప్రేమా – ఎక్కడ కనరాలేదు (2)
నే చనిపోయి బ్రతికానని – తిరిగి నీకు దొరికానని
గుండెలకు హత్తుకొంటివే – నీ ప్రేమా ఎంతో చూపితివె
||నా తండ్రి||



`
  const englishLyrics = `
Naa Thandri Nannu Manninchu
Neekanna Preminche Vaarevaru (2)
Lokam Naade Ani Ninnu Vidichaanu
Ghora Paapini Nenu Yogyathe Ledu
O Mosapoyi Thirigi Vachchaanu
Nee Premane Kori Thirigi Vachchaanu
Needu Biddagaa Perigi – Nee Premane Choodalekapoyaanu
Ne Choochina Ee Lokam – Nannentho Muripinchindi (2)
Nee Bandham Thenchukoni – Dooraanike Parigetthaanu
Ne Nammina Ee Lokam – Shokamune Choopinchindi
||Lokam||

Nee Kannulu Naa Koraku -Enthaga Eduru Choochinavo
Ninnu Minchinaa Prema – Ekkada Kanaraaledu (2)
Ne Chanipoyi Brathikaanani – Thirigi Neeku Dorikaanani
Gundelaku Hatthukontive – Nee Premaa Entho Choopithive
||Naa Thandri||



`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Naa Thandri."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Naa Thandri."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
