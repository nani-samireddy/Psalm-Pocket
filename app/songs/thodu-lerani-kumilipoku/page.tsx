import SongActions from '@/components/SongActions'

export const metadata = {
  title: "Thodu Lerani Kumilipoku."
}

export default function SongPage() {
  const teluguTitle = "తోడు లేరని కుమిలిపోకు"
  const englishTitle = "Thodu Lerani Kumilipoku."
  const teluguLyrics = `తోడు లేరని కుమిలిపోకు
యేసే నీ తోడు ఉన్నాడు చూడు (2)
ఓహో సోదరా యేసే నీ గురి (2)
||తోడు||

ఆదరణ లేక అల్లాడిపోకు
శోధన వేదనలో కృంగిపోకు (2)
ఆదరించే వాడే యేసు
అల్లాడిపోకు ఓ సోదరా (2) |      |ఓహో సోదరా
|| ||

విడువడు యేసు ఎడబాయడెన్నడు
అనుక్షణము నిన్ను కాపాడును (2)
ఆయన మీదనే భారము మోపు
ఆయనే నిన్ను ఆదుకొంటాడు (2)
||ఓహో సోదరా||


`
  const englishLyrics = `Thodu Lerani Kumilipoku
Yese Nee Thodu Unnaadu Choodu (2)
Oho Sodaraa Yese Nee Guri (2)
||Thodu||

Aadarana Leka Allaadipoku
Shodhana Vedanalo Krungipoku (2)
Aadarinche Vaade Yesu
Allaadipoku O Sodaraa (2)
||Oho Sodaraa||

Viduvadu Yesu Edabaayadennadu
Anukshanamu Ninnu Kaapaadunu (2)
Aayana Meedane Bhaaramu Mopu
Aayane Ninnu Aadukontaadu (2)
||Oho Sodaraa||


`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={"Thodu Lerani Kumilipoku."} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{"Thodu Lerani Kumilipoku."}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
