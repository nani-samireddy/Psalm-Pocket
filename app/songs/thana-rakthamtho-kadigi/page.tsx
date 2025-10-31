import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Thana Rakthamtho Kadigi."
}

export default function SongPage() {
  const teluguTitle = "తన రక్తంతో కడిగి"
  const englishTitle = "Thana Rakthamtho Kadigi."
  const teluguLyrics = `తన రక్తంతో కడిగి
నీ ఆత్మతో నింపావు (2)
యేసయ్యా… నీవే శుద్ధుడా
తన రక్తంతో కడిగి
నీ ఆత్మతో నింపావు (2)
హోసన్నా నా యేసు రాజా
హల్లెలూయా నా జీవన దాతా (4)
యేసయ్యా
సిలువపై వేళాడితివా
నీ కలువరి ప్రేమ చూపించితివి (2)
సిలువపై వేళాడితివా
నా పాపమునంతా కడిగితివి
సిలువపై వేళాడితివా
నీ కలువరి ప్రేమ చూపించితివే
||హోసన్నా||


`
  const englishLyrics = `Thana Rakthamtho Kadigi
Nee Aathmatho Nimpaavu (2)
Yesayyaa… Neeve Shuddhudaa
Thana Rakthamtho Kadigi
Nee Aathmatho Nimpaavu (2)
Hosannaa Naa Yesu Raajaa
Hallelujah Naa Jeevana Dhaathaa (4)
Yesayyaa…
Siluvapai Velaadithivaa
Nee Kaluvari Prema Choopinchithivi (2)
Siluvapai Velaadithivaa
Naa Paapamunanthaa Kadigithivi
Siluvapai Velaadithivaa
Nee Kaluvari Prema Choopinchithive
||Hosannaa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Thana Rakthamtho Kadigi."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Thana Rakthamtho Kadigi."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
